import { NextRequest, NextResponse } from "next/server";
import { resend } from "@/lib/resend";
import { exec } from "@/lib/redis";
import { buildComboEmailHtml, COMBO_NEWSLETTER_SUBJECT } from "@/lib/emails/combo-newsletter";

export const runtime = "nodejs";
export const maxDuration = 60;

// How many to send per day. Keep under the Resend free daily cap (100/day),
// leaving headroom for the lifecycle drip that also sends.
const BATCH = 80;
const SENT_KEY = "combo:newsletter:sent";
const FROM = process.env.RESEND_FROM || "Luca at SammaPix <luca@sammapix.com>";

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");
  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Kill switch via Redis (toggle without a redeploy):
  //   start:  SET combo:campaign:active 1
  //   pause:  DEL combo:campaign:active
  const active = await exec<string>(["GET", "combo:campaign:active"]);
  if (active !== "1") {
    return NextResponse.json({ active: false, sent: 0, note: "SET combo:campaign:active 1 to start" });
  }

  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!audienceId) return NextResponse.json({ error: "No audience ID" }, { status: 500 });

  try {
    const { data } = await resend.contacts.list({ audienceId });
    const contacts = data?.data ?? [];
    if (contacts.length === 0) return NextResponse.json({ sent: 0, total: 0 });

    // Who already got the combo newsletter (never double-send).
    const alreadySent = new Set((await exec<string[]>(["SMEMBERS", SENT_KEY])) ?? []);

    // Eligible = has email, not unsubscribed, not already sent.
    // Order newest-first (recent contacts are the most engaged proxy).
    const eligible = contacts
      .filter((c) => c.email && !c.unsubscribed && !alreadySent.has(c.email))
      .sort((a, b) => {
        const da = new Date((a as unknown as Record<string, string>).created_at ?? 0).getTime();
        const db = new Date((b as unknown as Record<string, string>).created_at ?? 0).getTime();
        return db - da;
      })
      .slice(0, BATCH);

    const html = buildComboEmailHtml();
    let sent = 0;
    for (const c of eligible) {
      const email = c.email as string;
      try {
        const res = await resend.emails.send({ from: FROM, to: email, subject: COMBO_NEWSLETTER_SUBJECT, html });
        if (res.error) {
          // Likely the daily quota is reached — stop cleanly, resume tomorrow.
          console.warn("[combo-newsletter] send error, stopping:", JSON.stringify(res.error));
          break;
        }
        await exec(["SADD", SENT_KEY, email]);
        sent++;
        await new Promise((r) => setTimeout(r, 120)); // stay under the rate limit
      } catch (err) {
        console.error("[combo-newsletter] send failed:", email, err);
      }
    }

    const remaining = contacts.filter((c) => c.email && !c.unsubscribed).length - (alreadySent.size + sent);
    return NextResponse.json({ sent, remaining: Math.max(0, remaining), total: contacts.length });
  } catch (err) {
    console.error("[combo-newsletter] cron error:", err);
    return NextResponse.json({ error: "cron failed" }, { status: 500 });
  }
}
