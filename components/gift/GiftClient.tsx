"use client";

// Regala Pro (rebrand 2026, tavola "Gift · A · Banco"): durata, invio, anteprima e i regali fatti o ricevuti.
import React, { useEffect, useState } from "react";
import { useQueryParams } from "@/lib/use-query-params";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { useDashUser } from "@/components/dashboard/shell/dash-data";
import { BTN_LIME, CARD, EASE, H2, LINK, MONO, PageHead, useCopy } from "@/components/dashboard/shell/dash-ui";
import { Logo } from "@/components/brand/Brand";
import { APP_URL, PRICE_PRO_MONTHLY, PRICE_PRO_YEARLY } from "@/lib/constants";

const PLANS = [
  { id: "monthly", months: 1, name: "1 month", big: "1 month", price: PRICE_PRO_MONTHLY },
  { id: "annual", months: 12, name: "1 year", big: "1 year", price: PRICE_PRO_YEARLY },
] as const;
type Mine = {
  sent: { code: string; to: string; months: number; at: string; redeemed: boolean }[];
  received: { code: string; from: string; months: number; at: string }[];
};
const INPUT = "h-[46px] w-full rounded-[10px] bg-white px-3.5 text-sm text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] outline-none placeholder:text-[#737373] focus:shadow-[inset_0_0_0_2.5px_#0A0A0A]";
const long = (m: number) => (m === 12 ? "1 year" : `${m} month${m > 1 ? "s" : ""}`);
const day = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-1.5"><span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">{label}</span>{children}</label>;
}

export default function GiftClient() {
  const { name } = useDashUser();
  const canceled = useQueryParams().get("canceled") === "true";
  const [planId, setPlanId] = useState<"monthly" | "annual">("annual");
  const [byEmail, setByEmail] = useState(true);
  const [from, setFrom] = useState(name ?? "");
  const [to, setTo] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mine, setMine] = useState<Mine | null>(null);
  const [copied, copy] = useCopy();
  const plan = PLANS.find((p) => p.id === planId)!;

  useEffect(() => {
    fetch("/api/gift/mine").then((r) => (r.ok ? r.json() : null)).then((d) => d && setMine(d)).catch(() => {});
  }, []);

  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/gift/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: planId,
          color: "indigo", // il server vuole uno dei suoi nomi; la nuova card è sempre nera e lime
          recipientName: to.trim() || undefined,
          recipientEmail: byEmail ? email.trim() : undefined,
          senderName: from.trim(),
          message: message.trim() || undefined,
        }),
      });
      const d = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
      if (r.ok && d.url) { window.location.href = d.url; return; }
      setError(d.error ?? "The payment page did not open. Please try again.");
    } catch {
      setError("No connection. Please try again.");
    }
    setBusy(false);
  };

  return (
    <DashPage>
      <PageHead crumb="Gifts" title="Gift Pro" sub="Pay once. They get Pro for a month or a year, no card needed on their side." />
      {canceled && <p role="status" className="m-0 rounded-2xl bg-ink px-5 py-4 text-[15px] text-white">Payment stopped. You were not charged.</p>}

      <form onSubmit={pay} className="flex flex-col gap-7">
        <div className="grid items-start gap-7 xl:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-7">
            <section className="flex flex-col gap-3.5">
              <h2 className={H2}>1 · How long</h2>
              <div role="radiogroup" aria-label="How long" className="grid grid-cols-2 gap-2.5">
                {PLANS.map((p) => (
                  <button key={p.id} type="button" role="radio" aria-checked={planId === p.id} onClick={() => setPlanId(p.id)} className={`flex flex-col gap-1.5 rounded-[14px] p-5 text-left shadow-[inset_0_0_0_2px_#0A0A0A] transition-[transform,background-color] duration-200 ${EASE} active:scale-[.98] ${planId === p.id ? "bg-lime" : "bg-white hover:bg-paper"}`}>
                    <span className={MONO}>{p.name}</span>
                    <span className="font-display text-[40px] font-bold leading-none tracking-[-0.04em]">${p.price}</span>
                    <span className="text-[13px]">Paid once</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-3.5">
              <h2 className={H2}>2 · How to send it</h2>
              <div role="radiogroup" aria-label="How to send it" className="inline-flex self-start overflow-hidden rounded-full shadow-[inset_0_0_0_2px_#0A0A0A]">
                {[true, false].map((v) => (
                  <button key={String(v)} type="button" role="radio" aria-checked={byEmail === v} onClick={() => setByEmail(v)} className={`px-[18px] py-2.5 text-sm font-bold transition-colors duration-200 ${EASE} ${byEmail === v ? "bg-ink text-white" : "text-ink hover:bg-paper"}`}>{v ? "Send by email" : "Get a link"}</button>
                ))}
              </div>
              <Field label="Your name"><input required maxLength={100} value={from} onChange={(e) => setFrom(e.target.value)} placeholder="So they know it is you" className={INPUT} autoComplete="name" /></Field>
              <Field label="Their name (optional)"><input maxLength={100} value={to} onChange={(e) => setTo(e.target.value)} placeholder="Their name" className={INPUT} /></Field>
              {byEmail && <Field label="Their email"><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className={INPUT} /></Field>}
              <Field label="Message (optional)"><textarea rows={3} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write something nice" className={`${INPUT} min-h-[96px] resize-y py-3`} /></Field>
              <span className="text-[13px] text-grey">{byEmail ? "We email them the gift after you pay. You also get the link." : "After you pay you get a link to send however you like. It works for one year."}</span>
            </section>
          </div>

          <section className="flex flex-col gap-3.5 xl:sticky xl:top-6">
            <span className={`text-grey ${MONO}`}>Preview</span>
            <div className="flex flex-col gap-5 rounded-[20px] bg-ink p-6 text-white md:p-[30px]">
              <div className="flex items-center gap-2.5"><Logo size={22} /><span className={`${MONO} text-lime`}>Gift</span></div>
              <span className="break-words text-[15px] text-[#A3A3A3]">A gift for {to.trim() || "you"}{from.trim() ? `, from ${from.trim()}` : ""}</span>
              <span className="font-display text-[48px] font-bold leading-[.95] tracking-[-0.05em] md:text-[56px]">{plan.big}<br /><span className="text-lime">of Pro</span></span>
              {message.trim() && <p className="m-0 whitespace-pre-wrap break-words border-t border-[#333] pt-4 text-[15px] leading-normal">{message.trim()}</p>}
              <span className="font-mono text-xs font-bold text-[#A3A3A3]">sammapix.com</span>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-4 border-t-[1.5px] border-ink pt-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-baseline gap-2.5">
            <span className={`text-grey ${MONO}`}>Total</span>
            <span className="font-display text-[34px] font-bold leading-none tracking-[-0.03em]">${plan.price}</span>
            <span className="text-[13px] text-grey">paid once</span>
          </div>
          <button type="submit" disabled={busy} className={`${BTN_LIME} h-[52px] w-full md:w-auto`}>{busy ? "Opening the payment page…" : "Continue to payment"}</button>
        </div>
        {error && <p role="alert" className="m-0 text-sm font-bold text-[#B42318]">{error}</p>}
      </form>

      <section className="flex flex-col gap-3.5">
        <h2 className={H2}>Your gifts</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div className={`${CARD} flex flex-col gap-2 p-5`}>
            <span className={`text-grey ${MONO}`}>Sent</span>
            {mine?.sent.length ? mine.sent.map((g) => (
              <div key={g.code} className="flex items-center justify-between gap-3 border-t border-hair pt-3 text-sm">
                <span className="flex min-w-0 flex-col"><b className="truncate">{long(g.months)} for {g.to}</b><span className="text-[13px] text-grey">{day(g.at)} · {g.redeemed ? "used" : "not used yet"}</span></span>
                {!g.redeemed && <button type="button" onClick={() => copy(`${APP_URL}/gift/redeem/${g.code}`, g.code)} className={`shrink-0 ${LINK}`}>{copied === g.code ? "Copied" : "Copy link"}</button>}
              </div>
            )) : <><span className="text-[15px] font-bold">No gifts sent yet</span><span className="text-sm text-grey">Each gift you buy shows up here with its link.</span></>}
          </div>
          <div className={`${CARD} flex flex-col gap-2 p-5`}>
            <span className={`text-grey ${MONO}`}>Received</span>
            {mine?.received.length ? mine.received.map((g) => (
              <div key={g.code} className="flex flex-col border-t border-hair pt-3 text-sm"><b>{long(g.months)} from {g.from}</b><span className="text-[13px] text-grey">{day(g.at)}</span></div>
            )) : <><span className="text-[15px] font-bold">No gifts received yet</span><span className="text-sm text-grey">When you use a gift, it shows up here.</span></>}
          </div>
        </div>
      </section>
    </DashPage>
  );
}
