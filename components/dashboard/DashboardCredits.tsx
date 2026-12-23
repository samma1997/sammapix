"use client";

// Crediti AI (rebrand 2026, tavola "Credits · A · Banco"). I pacchetti devono restare uguali a lib/credits.ts.
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import OwnKeyCard from "@/components/dashboard/OwnKeyCard";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { useCredits } from "@/components/dashboard/shell/dash-data";
import { BTN_LIME, CARD, CreditsBar, EASE, H2, MONO, PageHead } from "@/components/dashboard/shell/dash-ui";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY } from "@/lib/constants";

const PACKS = [
  { id: "credits_1000", name: "Starter", credits: 1000, usd: 5, each: "$0.005" },
  { id: "credits_5000", name: "Standard", credits: 5000, usd: 20, each: "$0.004" },
  { id: "credits_25000", name: "Scale", credits: 25000, usd: 79, each: "$0.00316" },
] as const;
type PackId = (typeof PACKS)[number]["id"];

const STEPS = [
  ["Free ones first", `${AI_OPS_FREE_PER_DAY} a day, ${AI_OPS_PRO_PER_DAY} with Pro. New ones at midnight UTC.`],
  ["Then your credits", "1 credit per AI action, only when the daily ones run out."],
  ["They never expire", "Unused credits stay in your account."],
];
const USES = ["AI Rename", "AI Alt Text", "AI Organize", "AI Photo Sort", "Image to Text", "Extract Document", "Transcribe"];
const FAQ = [
  ["Do credits expire?", "No. Once bought, they stay in your account."],
  ["Can I use credits without Pro?", "Yes, credits work on any plan. You can buy them on Free and use them right away."],
  ["What happens to the free daily ones I don’t use?", "They start again at midnight UTC and do not add up. Bought credits do."],
];

export default function DashboardCredits({ purchased, canceled }: { purchased: number | null; canceled: boolean }) {
  const balance = useCredits();
  const pro = (useSession().data?.user as { plan?: string } | undefined)?.plan === "pro";
  const [sel, setSel] = useState<PackId>("credits_5000");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pack = PACKS.find((p) => p.id === sel)!;

  const buy = async () => {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/credits/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId: sel }),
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
      <PageHead crumb="Credits" title="AI credits" sub="For when the free daily ones are not enough. They never expire." />

      {purchased ? (
        <p role="status" className="m-0 rounded-2xl bg-ink px-5 py-4 text-[15px] text-white"><b className="text-lime">Done.</b> {purchased.toLocaleString("en-US")} credits are being added to your account.</p>
      ) : canceled ? (
        <p role="status" className="m-0 rounded-2xl bg-ink px-5 py-4 text-[15px] text-white">Payment stopped. You were not charged.</p>
      ) : null}

      <section className={`${CARD} flex flex-col gap-6 p-5 md:flex-row md:items-center md:justify-between md:p-[26px]`}>
        <div className="flex flex-col gap-1.5">
          <span className={`text-grey ${MONO}`}>Your credits</span>
          <span className="font-display text-[52px] font-bold leading-[.95] tracking-[-0.05em] md:text-[64px]">{balance === null ? "–" : balance.toLocaleString("en-US")}</span>
        </div>
        <div className="w-full md:max-w-[320px]"><CreditsBar /></div>
      </section>

      <section className="flex flex-col gap-[18px]">
        <h2 className={H2}>Choose a package</h2>
        <div role="radiogroup" aria-label="Credit package" className="grid gap-3 md:grid-cols-3 md:gap-4">
          {PACKS.map((p) => {
            const on = p.id === sel;
            return (
              <button key={p.id} type="button" role="radio" aria-checked={on} onClick={() => setSel(p.id)} className={`flex flex-col gap-2 rounded-2xl p-5 text-left shadow-[inset_0_0_0_2px_#0A0A0A] transition-[transform,background-color] duration-200 ${EASE} active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${on ? "bg-lime" : "bg-white hover:bg-paper"}`}>
                <span className="flex w-full items-center justify-between">
                  <span className={MONO}>{p.name}</span>
                  <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full shadow-[inset_0_0_0_2px_#0A0A0A]">{on && <span className="h-2 w-2 rounded-full bg-ink" />}</span>
                </span>
                <span className="font-display text-[34px] font-bold leading-none tracking-[-0.04em] xl:text-[40px]">{p.credits.toLocaleString("en-US")}</span>
                <span className={`text-[13px] ${on ? "" : "text-grey"}`}>credits</span>
                <span className="mt-1 flex w-full flex-wrap items-baseline justify-between gap-x-2 border-t border-ink pt-2.5">
                  <span className="font-display text-[26px] font-bold">${p.usd}</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em]">{p.each} / credit</span>
                </span>
                {p.id === "credits_25000" && <span className="self-start bg-ink px-[7px] py-[3px] font-mono text-[10px] font-bold uppercase text-lime">Lowest price per credit</span>}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
          <button type="button" onClick={buy} disabled={busy} className={`${BTN_LIME} h-14 w-full md:w-auto`}>{busy ? "Opening the payment page…" : `Buy ${pack.credits.toLocaleString("en-US")} credits · $${pack.usd}`}</button>
          <span className="text-[13px] text-grey">Secure payment with Stripe. One time, no subscription.</span>
        </div>
        {error && <p role="alert" className="m-0 text-sm font-bold text-[#B42318]">{error}</p>}
      </section>

      <section className="flex flex-col gap-[18px]">
        <h2 className={H2}>How credits are used</h2>
        <ol className="m-0 grid list-none overflow-hidden rounded-2xl border-2 border-ink p-0 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <li key={t} className={`flex flex-col gap-2 p-5 ${i === 1 ? "border-y-2 border-ink bg-lime md:border-x-2 md:border-y-0" : ""}`}>
              <span className={MONO}>Step {i + 1}</span>
              <span className="font-display text-xl font-bold tracking-[-0.02em]">{t}</span>
              <span className={`text-sm leading-normal ${i === 1 ? "" : "text-grey"}`}>{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className={H2}>What uses credits</h2>
        <ul className="m-0 list-none p-0">
          {USES.map((u) => <li key={u} className="flex items-center justify-between border-b border-hair py-3 text-[15px]"><span>{u}</span><span className={MONO}>1 credit</span></li>)}
        </ul>
      </section>

      <OwnKeyCard pro={pro} />

      <section className="flex flex-col gap-[18px]">
        <h2 className={H2}>Questions</h2>
        <dl className="m-0 border-t-2 border-ink">
          {FAQ.map(([q, a]) => <div key={q} className="border-b border-hair py-4"><dt className="text-[17px] font-bold">{q}</dt><dd className="m-0 mt-1.5 text-sm leading-normal text-grey">{a}</dd></div>)}
        </dl>
      </section>
    </DashPage>
  );
}
