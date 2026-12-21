import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";
import { sendMetaEvent } from "@/lib/meta-conversions";
import { sendGA4Event, parseGAClientId } from "@/lib/ga4-server";
import { addCredits } from "@/lib/credits";
import { grantDayPass } from "@/lib/day-pass";
import { saveGiftCode, markPaid } from "@/lib/gift-codes";
import {
  sendProUpgradeEmail,
  sendProCancelEmail,
  sendPaymentFailedEmail,
} from "@/lib/email-service";

export const runtime = "nodejs";

// ---------------------------------------------------------------------------
// Idempotency- prevent duplicate event processing via Redis
// ---------------------------------------------------------------------------
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
// 96h: must exceed Stripe's webhook retry window (~72h) so a retry after the
// window can never re-process an event and double-grant credits/day-pass.
const EVENT_TTL_SECONDS = 60 * 60 * 96;

async function isEventProcessed(eventId: string): Promise<boolean> {
  if (!REDIS_URL || !REDIS_TOKEN) return false; // No Redis → skip dedup
  try {
    const res = await fetch(REDIS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${REDIS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["GET", `stripe_event:${eventId}`]),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { result: string | null };
    return data.result !== null;
  } catch {
    return false;
  }
}

async function markEventProcessed(eventId: string): Promise<void> {
  if (!REDIS_URL || !REDIS_TOKEN) return;
  try {
    await fetch(REDIS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${REDIS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["SET", `stripe_event:${eventId}`, "1", "EX", EVENT_TTL_SECONDS]),
    });
  } catch {
    // Best-effort- if Redis fails, we still process the event
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  // Never accept unsigned webhooks, even in development.
  // Missing or placeholder secrets should be an immediate hard failure.
  if (!sig) {
    console.error("[stripe/webhook] Missing Stripe-Signature header");
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const isPlaceholder =
    !webhookSecret ||
    webhookSecret === "whsec_placeholder" ||
    webhookSecret === "whsec_..." ||
    webhookSecret.length < 20;

  if (isPlaceholder) {
    // In development without a configured secret, warn loudly but still reject.
    // Use `stripe listen --forward-to localhost:3000/api/webhook/stripe` locally.
    console.error("[stripe/webhook] STRIPE_WEBHOOK_SECRET is not configured- request rejected");
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("[stripe/webhook] Signature verification failed:", msg);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Idempotency check- skip already-processed events
  if (await isEventProcessed(event.id)) {
    console.log("[stripe/webhook] Duplicate event skipped:", event.id);
    return NextResponse.json({ received: true });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const metadata = session.metadata ?? {};

      // Guard for delayed payment methods (SEPA, bank transfer): a one-time
      // session can "complete" before the money clears. Never grant on unpaid.
      if (session.mode === "payment" && session.payment_status !== "paid") {
        console.warn("[stripe/webhook] session completed but not paid:", session.id);
        break;
      }

      if (metadata.type === "gift") {
        // ----------------------------------------------------------------
        // Gift subscription purchase
        // ----------------------------------------------------------------
        const giftCode = metadata.giftCode;
        if (giftCode) {
          // Ensure the gift code exists in our store (may have been lost on cold start)
          await saveGiftCode(giftCode, {
            code: giftCode,
            senderName: metadata.senderName ?? "Someone",
            senderEmail: metadata.senderEmail ?? session.customer_email ?? "",
            recipientName: metadata.recipientName ?? "",
            recipientEmail: metadata.recipientEmail || undefined,
            message: metadata.message || undefined,
            color: metadata.color ?? "#6366F1",
            months: parseInt(metadata.months ?? "1", 10),
            plan: (metadata.plan as "monthly" | "annual") ?? "monthly",
            stripeSessionId: session.id,
            paid: true,
            redeemed: false,
            redeemerEmail: undefined,
            createdAt: new Date(),
          });
          await markPaid(giftCode);
          console.log(`[stripe/webhook] Gift paid: ${giftCode} from ${metadata.senderEmail} to ${metadata.recipientName}`);
        }
      } else if (metadata.type === "credits") {
        // ----------------------------------------------------------------
        // Credit package purchase
        // ----------------------------------------------------------------
        const userEmail = metadata.userEmail;
        const creditsStr = metadata.credits;
        const creditsAmount = creditsStr ? parseInt(creditsStr, 10) : NaN;

        if (!userEmail || isNaN(creditsAmount) || creditsAmount <= 0) {
          console.error(
            "[stripe/webhook] Credits metadata invalid:",
            { userEmail, credits: creditsStr }
          );
          break;
        }

        const newBalance = await addCredits(userEmail, creditsAmount);
        console.log(
          `[stripe/webhook] +${creditsAmount} credits for ${userEmail} → new balance: ${newBalance}`
        );

        // GA4 purchase event for credit pack
        const gaClientId = parseGAClientId(metadata.ga_cookie) ?? userEmail;
        const amountTotal = (session.amount_total ?? 0) / 100;
        // Awaited: on Vercel an un-awaited fetch is killed when the handler returns
        // (GA4 showed 7 purchases vs ~17 in Stripe, 23 nov–20 dic 2026).
        await sendGA4Event({
          clientId: gaClientId,
          userId: userEmail,
          events: [{
            name: "purchase",
            params: {
              currency: session.currency?.toUpperCase() ?? "USD",
              value: amountTotal,
              transaction_id: session.id,
              item_category: "credits",
              item_name: `${creditsAmount}_credits`,
            },
          }],
        }).catch(() => {});
      } else if (metadata.type === "day_pass") {
        // ----------------------------------------------------------------
        // Day Pass — 24h one-time access (supports guest checkout)
        // metadata.userEmail may be "" for guests who paid without logging in.
        // In that case, fall back to the email Stripe collected at checkout.
        // ----------------------------------------------------------------
        const userEmail =
          (metadata.userEmail || session.customer_details?.email || session.customer_email || "").trim();

        if (!userEmail) {
          console.error(
            "[stripe/webhook] Day Pass: cannot resolve email — metadata.userEmail empty and no customer_details.email on session",
            session.id
          );
          break;
        }

        await grantDayPass(userEmail);
        console.log(`[stripe/webhook] Day Pass granted: ${userEmail} (session ${session.id})`);

        // Lead capture: add the buyer to the Resend audience (even guests who
        // paid without an account). Paying buyers are our highest-value leads.
        try {
          const { addToAudience } = await import("@/lib/resend");
          await addToAudience(userEmail, session.customer_details?.name ?? null);
        } catch (err) {
          console.error("[stripe/webhook] Day Pass: addToAudience failed", err);
        }

        // GA4 purchase event for Day Pass
        const dpGaClientId = parseGAClientId(metadata.ga_cookie) ?? userEmail;
        // Awaited: on Vercel an un-awaited fetch is killed when the handler returns
        // (GA4 showed 7 purchases vs ~17 in Stripe, 23 nov–20 dic 2026).
        await sendGA4Event({
          clientId: dpGaClientId,
          userId: userEmail,
          events: [{
            name: "purchase",
            params: {
              currency: (session.currency ?? "usd").toUpperCase(),
              value: (session.amount_total ?? 299) / 100,
              transaction_id: session.id,
              item_category: "day_pass",
              item_name: "day_pass_24h",
            },
          }],
        }).catch(() => {});
      } else {
        // ----------------------------------------------------------------
        // Pro subscription checkout
        // ----------------------------------------------------------------
        console.log("[stripe/webhook] ✅ New Pro subscription for:", session.customer_email);
        // Plan is detected via Stripe API at next login- no DB needed.

        // Lead capture: add the Pro buyer to the Resend audience too.
        if (session.customer_email) {
          try {
            const { addToAudience } = await import("@/lib/resend");
            await addToAudience(session.customer_email, session.customer_details?.name ?? null);
          } catch (err) {
            console.error("[stripe/webhook] Pro: addToAudience failed", err);
          }
        }

        // Track referral conversion — grant referrer a free Pro month
        if (session.customer_email) {
          try {
            const { trackReferralConversion, checkAndRememberPaymentFingerprint } = await import("@/lib/referral");
            // Use the Stripe customer ID or metadata userId as the userId
            const refUserId = metadata.userId || (typeof session.customer === "string" ? session.customer : "");
            if (refUserId) {
              // Anti-abuse: fetch payment-method fingerprint from the subscription
              // and reject conversion-reward if the same card has already been used
              // by another paying user (catches one-person multi-account farming).
              let fingerprintOk = true;
              try {
                const subId = typeof session.subscription === "string" ? session.subscription : null;
                if (subId) {
                  const sub = await stripe.subscriptions.retrieve(subId, { expand: ["default_payment_method"] });
                  const pm = sub.default_payment_method;
                  const fp = pm && typeof pm !== "string" && pm.type === "card" && pm.card
                    ? pm.card.fingerprint
                    : null;
                  if (fp) {
                    fingerprintOk = await checkAndRememberPaymentFingerprint(refUserId, fp);
                  }
                }
              } catch (fpErr) {
                console.warn("[stripe/webhook] Fingerprint check skipped:", fpErr);
              }

              if (fingerprintOk) {
                const converted = await trackReferralConversion(refUserId);
                if (converted) {
                  console.log("[stripe/webhook] Referral conversion tracked for:", refUserId);
                }
              } else {
                console.warn("[stripe/webhook] Referral conversion BLOCKED (fingerprint reuse):", refUserId);
              }
            }
          } catch (err) {
            console.error("[stripe/webhook] Referral conversion error:", err);
          }
        }

        // Send Pro upgrade email
        if (session.customer_email) {
          sendProUpgradeEmail(
            session.customer_email,
            session.customer_details?.name ?? null
          ).catch((err) =>
            console.error("[stripe/webhook] Failed to send Pro upgrade email:", err)
          );
        }

        // Fire Meta Conversions API events
        const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://sammapix.com").trim();
        const subId = typeof session.subscription === "string" ? session.subscription : session.subscription?.toString();
        let isTrial = false;
        if (subId) {
          try {
            const sub = await stripe.subscriptions.retrieve(subId);
            isTrial = sub.status === "trialing";
          } catch { /* ignore */ }
        }

        if (isTrial) {
          // StartTrial event for free trial signups
          sendMetaEvent({
            eventName: "StartTrial",
            sourceUrl: `${appUrl}/pricing?success=true`,
            email: session.customer_email ?? undefined,
            customData: { currency: "USD", value: 9.00, predicted_ltv: 108.00 },
          }).catch(() => {});
        }

        // Subscribe event (fires for both trial and paid)
        sendMetaEvent({
          eventName: "Subscribe",
          sourceUrl: `${appUrl}/pricing?success=true`,
          email: session.customer_email ?? undefined,
          customData: { currency: "USD", value: 9.00 },
        }).catch(() => {}); // fire-and-forget

        // GA4 purchase event for Pro subscription.
        // For trials, value=0 (no money charged yet) — we'll fire a separate
        // purchase on invoice.paid when the trial converts.
        const gaClientId = parseGAClientId(metadata.ga_cookie) ?? session.customer_email ?? "anonymous";
        const subValue = isTrial ? 0 : (metadata.plan === "annual" ? 65 : 9);
        // Awaited: on Vercel an un-awaited fetch is killed when the handler returns
        // (GA4 showed 7 purchases vs ~17 in Stripe, 23 nov–20 dic 2026).
        await sendGA4Event({
          clientId: gaClientId,
          userId: session.customer_email ?? undefined,
          events: [{
            name: isTrial ? "begin_trial" : "purchase",
            params: {
              currency: "USD",
              value: subValue,
              transaction_id: session.id,
              item_category: "subscription",
              item_name: metadata.plan === "annual" ? "pro_annual" : "pro_monthly",
            },
          }],
        }).catch(() => {});
      }
      break;
    }
    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      console.log("[stripe/webhook] Subscription cancelled:", sub.id);

      // Send Pro cancellation email
      const cancelCustomerId =
        typeof sub.customer === "string" ? sub.customer : sub.customer.id;
      try {
        const cancelCustomer = await stripe.customers.retrieve(cancelCustomerId);
        if (!cancelCustomer.deleted && cancelCustomer.email) {
          sendProCancelEmail(
            cancelCustomer.email,
            cancelCustomer.name ?? null
          ).catch((err) =>
            console.error("[stripe/webhook] Failed to send Pro cancel email:", err)
          );
        }
      } catch (err) {
        console.error("[stripe/webhook] Failed to fetch customer for cancel email:", err);
      }
      break;
    }
    case "customer.subscription.updated": {
      const sub = event.data.object as Stripe.Subscription;
      console.log("[stripe/webhook] Subscription changed:", sub.id, "status:", sub.status);
      // Plan will be re-checked from Stripe at next login.
      break;
    }
    case "invoice.paid": {
      const invoice = event.data.object as Stripe.Invoice;
      // Skip $0 invoices (trial start) — those are tracked as begin_trial above.
      if ((invoice.amount_paid ?? 0) <= 0) break;
      // Skip the very first invoice if it's tied to checkout (already counted).
      // For trial conversions and recurring renewals, fire purchase.
      if (invoice.billing_reason !== "subscription_cycle" && invoice.billing_reason !== "subscription_update") {
        // first_invoice or subscription_create are already covered by checkout.session.completed
        if (invoice.billing_reason === "subscription_create") break;
      }
      const expandedCustomer = typeof invoice.customer === "string" ? null : invoice.customer;
      const paidCustomerEmail =
        invoice.customer_email ??
        (expandedCustomer && !expandedCustomer.deleted ? expandedCustomer.email ?? null : null);
      const value = (invoice.amount_paid ?? 0) / 100;
      // Awaited: on Vercel an un-awaited fetch is killed when the handler returns
      // (GA4 showed 7 purchases vs ~17 in Stripe, 23 nov–20 dic 2026).
      await sendGA4Event({
        clientId: paidCustomerEmail ?? `cus_${invoice.customer}`,
        userId: paidCustomerEmail ?? undefined,
        events: [{
          name: "purchase",
          params: {
            currency: (invoice.currency ?? "usd").toUpperCase(),
            value,
            transaction_id: invoice.id ?? `inv_${Date.now()}`,
            item_category: "subscription_renewal",
            item_name: invoice.billing_reason ?? "renewal",
          },
        }],
      }).catch(() => {});
      console.log(`[stripe/webhook] invoice.paid GA4 purchase fired: $${value} for ${paidCustomerEmail}`);
      break;
    }
    case "invoice.payment_failed": {
      const invoice = event.data.object as Stripe.Invoice;
      const attempt = invoice.attempt_count ?? 0;
      console.log("[stripe/webhook] Payment failed for invoice:", invoice.id, "attempt:", attempt);

      // Anti-abuse / anti-noise: instead of letting Stripe retry a dead card ~9
      // times (noise + Stripe fraud-radar risk + churn abusers who never paid),
      // cancel the subscription after 4 failed attempts. Real customers who fix
      // their card do it in the first tries (observed: a real customer recovered
      // at attempt 2), so this never touches them. isPro is active|trialing only,
      // so access is already revoked the moment the sub goes past_due.
      const subId =
        typeof (invoice as { subscription?: string | Stripe.Subscription | null }).subscription === "string"
          ? ((invoice as { subscription?: string }).subscription as string)
          : ((invoice as { subscription?: Stripe.Subscription | null }).subscription?.id ?? null);
      if (attempt >= 4 && subId) {
        try {
          await stripe.subscriptions.cancel(subId);
          console.log(`[stripe/webhook] Cancelled sub ${subId} after ${attempt} failed attempts (anti-abuse)`);
        } catch (err) {
          console.error("[stripe/webhook] Failed to cancel sub after repeated failures:", err);
        }
      }

      // Dunning email only on the first 3 attempts — never spam 9 emails.
      const failedCustomerId =
        typeof invoice.customer === "string"
          ? invoice.customer
          : invoice.customer?.id;
      if (attempt <= 3 && failedCustomerId) {
        try {
          const failedCustomer = await stripe.customers.retrieve(failedCustomerId);
          if (!failedCustomer.deleted && failedCustomer.email) {
            sendPaymentFailedEmail(
              failedCustomer.email,
              failedCustomer.name ?? null
            ).catch((err) =>
              console.error("[stripe/webhook] Failed to send payment failed email:", err)
            );
          }
        } catch (err) {
          console.error("[stripe/webhook] Failed to fetch customer for payment failed email:", err);
        }
      }
      break;
    }
    case "payment_intent.succeeded": {
      // ----------------------------------------------------------------
      // Express Checkout Day Pass — PaymentIntent path
      //
      // This branch handles Day Passes purchased via the Express Checkout
      // Element (Apple Pay / Google Pay one-tap flow). The standard hosted
      // Checkout Session path still goes through checkout.session.completed
      // above and is NOT touched.
      //
      // IMPORTANT — Stripe Dashboard action required:
      //   The webhook endpoint must have `payment_intent.succeeded` enabled.
      //   Go to Stripe Dashboard → Developers → Webhooks → your endpoint →
      //   "Add events" and add `payment_intent.succeeded`.
      //   This event is NOT in the default set for endpoints created before
      //   the Express Checkout integration was added. Without it this branch
      //   will never fire and express-checkout Day Pass grants will be missed.
      // ----------------------------------------------------------------
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const piMeta = paymentIntent.metadata ?? {};

      // Only handle Day Pass PaymentIntents created by /api/checkout/day-pass/intent.
      if (piMeta.type !== "day_pass") break;

      // Resolve buyer email: prefer metadata (always set for logged-in users),
      // then receipt_email (set from session if logged in, or filled by Stripe
      // from wallet billing details after confirm), then the latest charge's
      // billing_details.email (most reliable fallback for guest wallets).
      let piEmail =
        (piMeta.userEmail || paymentIntent.receipt_email || "").trim();

      if (!piEmail) {
        // Last resort: expand the latest charge and read billing_details.email.
        try {
          const latestChargeId =
            typeof paymentIntent.latest_charge === "string"
              ? paymentIntent.latest_charge
              : paymentIntent.latest_charge?.id;
          if (latestChargeId) {
            const charge = await stripe.charges.retrieve(latestChargeId);
            piEmail = (charge.billing_details?.email ?? "").trim();
          }
        } catch (chargeErr) {
          console.warn(
            "[stripe/webhook] payment_intent.succeeded: could not retrieve charge for email:",
            chargeErr
          );
        }
      }

      if (!piEmail) {
        console.error(
          "[stripe/webhook] Day Pass (PaymentIntent): cannot resolve email — " +
            "metadata.userEmail empty, no receipt_email, and no charge billing_details.email. " +
            "PaymentIntent:",
          paymentIntent.id
        );
        break;
      }

      await grantDayPass(piEmail);
      console.log(
        `[stripe/webhook] Day Pass granted (PaymentIntent): ${piEmail} (${paymentIntent.id})`
      );

      // GA4 purchase event — mirrors EXACTLY the checkout.session.completed
      // day_pass branch above (same params, only transaction_id differs).
      const isVideoVariant = piMeta.variant === "video";
      const dpPiGaClientId =
        parseGAClientId(piMeta.ga_cookie) ?? piEmail;
      // Awaited: on Vercel an un-awaited fetch is killed when the handler returns
      // (GA4 showed 7 purchases vs ~17 in Stripe, 23 nov–20 dic 2026).
      await sendGA4Event({
        clientId: dpPiGaClientId,
        userId: piEmail,
        events: [
          {
            name: "purchase",
            params: {
              currency: (paymentIntent.currency ?? "usd").toUpperCase(),
              value: paymentIntent.amount_received ? paymentIntent.amount_received / 100 : (isVideoVariant ? 4.99 : 2.99),
              transaction_id: paymentIntent.id,
              item_category: "day_pass",
              item_name: "day_pass_24h",
            },
          },
        ],
      }).catch(() => {});
      break;
    }
    default:
      break;
  }

  // Mark event as processed for idempotency
  await markEventProcessed(event.id);

  return NextResponse.json({ received: true });
}
