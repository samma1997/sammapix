"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { DashPage, DAY_PASS, mb } from "@/components/dashboard/shell/DashAside";
import { BTN_ON_INK, EASE, LINK, MONO, PageHead, useDayPass } from "@/components/dashboard/shell/dash-ui";
import {
  AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY, MAX_FILES_PRO, MAX_FILES_REGISTERED,
  MAX_FILE_SIZE_FREE, MAX_FILE_SIZE_PRO, TRIAL_DAYS,
} from "@/lib/constants";
import { useFoundingStatus, applyFoundingDiscount } from "@/lib/hooks/useFoundingStatus";
import { fireBeginCheckoutEvent } from "@/lib/checkout-tracking";

// Free a sinistra, Pro a destra (rebrand 2026, tavola "Upgrade · B · Bilancia").
const ROWS: [string, string | number, string | number][] = [
  ["AI credits a day", AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY],
  ["Photos at once", MAX_FILES_REGISTERED, MAX_FILES_PRO],
  ["Size per photo", mb(MAX_FILE_SIZE_FREE), mb(MAX_FILE_SIZE_PRO)],
  ["Node Studio steps", 3, "No limit"],
  ["API free units a day", 25, 500],
];

export default function DashboardUpgrade() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  // Default to annual (better LTV, fixes churn) unless the user explicitly asked monthly.
  const initialAnnual = planParam !== "monthly";

  const [loading, setLoading] = useState(false);
  const [annual, setAnnual] = useState(initialAnnual);
  const [error, setError] = useState<string | null>(null);
  const [autoStarting, setAutoStarting] = useState<null | "annual" | "monthly">(
    planParam === "annual" || planParam === "monthly" ? planParam : null
  );
  const savePercent = Math.round((1 - 65 / (9 * 12)) * 100);
  const [dayBusy, dayPass] = useDayPass("dashboard_upgrade");
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Founding deal status — drives discounted price + counter.
  // Require a real discount to avoid showing "lock $9/mo forever" when the
  // cached API response from before the percentOff rollout is still served.
  const founding = useFoundingStatus();
  const isFounding = !!(
    founding &&
    founding.active &&
    founding.spotsLeft > 0 &&
    (founding.percentOff > 0 || founding.amountOff > 0)
  );
  const monthlyBaseCents = 900;
  const annualBaseCents = 6500;
  const monthlyFinalCents = applyFoundingDiscount(monthlyBaseCents, founding);
  const annualFinalCents = applyFoundingDiscount(annualBaseCents, founding);
  const monthlyFinal = (monthlyFinalCents / 100).toFixed(monthlyFinalCents % 100 === 0 ? 0 : 2);
  const annualFinal = (annualFinalCents / 100).toFixed(annualFinalCents % 100 === 0 ? 0 : 2);

  const handleCheckout = async (planOverride?: "annual" | "monthly") => {
    setAutoStarting(null);
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    setLoading(true);
    setError(null);
    try {
      const planToSend = planOverride ?? (annual ? "annual" : "monthly");
      // Fire GA4/Meta begin_checkout — previously this flow (manual click
      // and auto-resume after signin) was invisible to analytics, hiding
      // the fact that users actually were arriving at Stripe.
      fireBeginCheckoutEvent(planToSend);
      const res = await fetch("/api/checkout", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planToSend }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error ?? "Could not start checkout. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Auto-checkout when arriving from /pricing or upsell modal with ?plan=X.
  // Preserves intent across the signin redirect — eliminates the second click
  // that was making Stripe sessions expire (ux-researcher A/B-1).
  useEffect(() => {
    if (!autoStarting) return;
    autoTimerRef.current = setTimeout(() => {
      handleCheckout(autoStarting);
    }, 700);
    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStarting]);

  const handleCancelAuto = () => {
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    setAutoStarting(null);
  };

  const price = annual ? annualFinal : monthlyFinal;
  const perMonth = (annualFinalCents / 1200).toFixed(2);

  return (
    <DashPage>
      {autoStarting && (
        <div role="status" className="flex items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-4 text-[15px] text-white">
          <span>Opening the payment page for Pro {autoStarting === "annual" ? "yearly" : "monthly"}…</span>
          <button type="button" onClick={handleCancelAuto} className="shrink-0 font-bold text-lime underline underline-offset-4">Stop</button>
        </div>
      )}

      <PageHead crumb="Upgrade" title="Go Pro" sub={`More AI, bigger batches, longer chains. Try it free for ${TRIAL_DAYS} days.`} />

      <div className="grid items-start gap-4 md:grid-cols-[1fr_1.2fr]">
        <section className="order-2 flex flex-col gap-3.5 rounded-[18px] p-6 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:order-1">
          <span className={`text-grey ${MONO}`}>Free · now</span>
          <span className="font-display text-[44px] font-bold leading-none tracking-[-0.05em]">$0</span>
          {ROWS.map(([k, a]) => <div key={k} className="flex justify-between border-t border-hair pt-2.5 text-sm"><span className="text-grey">{k}</span><b>{a}</b></div>)}
        </section>

        <section className="order-1 flex flex-col gap-3.5 rounded-[18px] bg-ink p-6 text-white md:order-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`${MONO} text-lime`}>Pro</span>
            {isFounding && <span className={`${MONO} bg-lime px-2 py-1 text-ink`}>Founding price · {founding!.spotsLeft} left</span>}
          </div>
          <div role="radiogroup" aria-label="Billing" className="inline-flex self-start overflow-hidden rounded-full shadow-[inset_0_0_0_2px_#FFFFFF]">
            {[false, true].map((y) => (
              <button key={String(y)} type="button" role="radio" aria-checked={annual === y} onClick={() => setAnnual(y)} className={`px-[18px] py-2.5 text-sm font-bold transition-colors duration-200 ${EASE} ${annual === y ? "bg-lime text-ink" : "text-white hover:text-lime"}`}>
                {y ? `Yearly · save ${savePercent}%` : "Monthly"}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-[64px] font-bold leading-[.9] tracking-[-0.06em] md:text-[80px]">${price}</span>
              <span className="text-base text-[#A3A3A3]">{annual ? "a year" : "a month"}</span>
              {isFounding && <s className="text-base text-[#A3A3A3]">${annual ? 65 : 9}</s>}
            </div>
            <span className="text-sm text-[#A3A3A3]">
              {annual ? `That is $${perMonth} a month.` : `Or $${annualFinal} a year and save ${savePercent}%.`}
              {isFounding ? " This price stays as long as you do." : ""}
            </span>
          </div>
          {ROWS.map(([k, , b]) => <div key={k} className="flex justify-between border-t border-[#333] pt-2.5 text-sm"><span className="text-[#A3A3A3]">{k}</span><b className="text-lime">{b}</b></div>)}
          <button type="button" onClick={() => handleCheckout()} disabled={loading} className={`${BTN_ON_INK} mt-1 h-[54px] text-base`}>
            {loading ? "Opening the payment page…" : `Start ${TRIAL_DAYS}-day free trial`}
          </button>
          <span className="text-[13px] text-[#A3A3A3]">You pay nothing during the trial. Cancel any time. After the first payment, 7 days to ask for your money back.</span>
          {error && <span role="alert" className="text-sm font-bold text-lime">{error}</span>}
        </section>
      </div>

      <section className="flex flex-col items-start gap-1.5 rounded-[14px] bg-paper px-5 py-[18px]">
        <span className="text-[15px] font-bold">Need it just for today?</span>
        <span className="text-sm text-grey">A Day Pass gives you Pro for 24 hours, {DAY_PASS}, paid once.</span>
        <button type="button" onClick={dayPass} disabled={dayBusy} className={`mt-1 ${LINK}`}>{dayBusy ? "Opening the payment page…" : "Get a Day Pass"}</button>
      </section>
    </DashPage>
  );
}
