"use client";

// /try-pro — dalla tavola canvas "TryPro-A-Prezzo" (rebrand 2026).
// Prezzi e posti Founding dai dati veri (useFoundingStatus), limiti da lib/constants.

import { useState } from "react";
import Link from "next/link";
import MetaAddToWishlist from "@/components/tracking/MetaAddToWishlist";
import CheckoutButton from "@/components/ui/CheckoutButton";
import {
  AI_OPS_FREE_PER_DAY,
  AI_OPS_PRO_PER_DAY,
  MAX_FILES_REGISTERED,
  MAX_FILES_PRO,
  MAX_FILE_SIZE_FREE,
  MAX_FILE_SIZE_PRO,
  DAY_PASS_PRICE,
} from "@/lib/constants";
import { PRO_API_OPS_PER_DAY } from "@/lib/api/daily";
import { useFoundingStatus, applyFoundingDiscount } from "@/lib/hooks/useFoundingStatus";

const MB = (b: number) => `${Math.round(b / (1024 * 1024))} MB`;
const usd = (cents: number) => `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;

const ROWS: [string, string, string][] = [
  ["AI credits a day", String(AI_OPS_FREE_PER_DAY), String(AI_OPS_PRO_PER_DAY)],
  ["Files at once", String(MAX_FILES_REGISTERED), String(MAX_FILES_PRO)],
  ["File size", MB(MAX_FILE_SIZE_FREE), MB(MAX_FILE_SIZE_PRO)],
  ["Node Studio steps", "3", "No limit"],
  ["API free units a day", "25", String(PRO_API_OPS_PER_DAY)],
];

const mono = "font-mono text-[11px] font-bold tracking-[0.06em]";
const h2 = "m-0 font-display text-[30px] font-bold leading-none tracking-[-0.045em] text-ink md:text-[40px]";
const cta =
  "inline-flex h-[60px] w-full items-center justify-center rounded-xl bg-lime px-7 text-[17px] font-bold text-ink shadow-[inset_0_0_0_2px_#0A0A0A] transition-colors duration-150 hover:bg-ink hover:text-lime md:w-auto";

export default function TryProPage() {
  const [yearly, setYearly] = useState(false);
  const founding = useFoundingStatus();
  const isFounding = !!(
    founding &&
    founding.active &&
    founding.spotsLeft > 0 &&
    (founding.percentOff > 0 || founding.amountOff > 0)
  );

  const base = yearly ? 6500 : 900;
  const final = isFounding ? applyFoundingDiscount(base, founding) : base;
  const per = yearly ? "a year" : "a month";
  const offLabel = founding?.percentOff ? `${founding.percentOff}% OFF` : founding ? `${usd(founding.amountOff)} OFF` : "";
  const note = yearly
    ? `That is ${usd(Math.round(final / 12))} a month. First 7 days free.`
    : "First 7 days free. Cancel anytime.";

  return (
    <div className="min-h-screen bg-white text-ink">
      <MetaAddToWishlist />

      {/* 01 · Prezzo */}
      <section className="grid grid-cols-1 items-center gap-8 px-[18px] py-10 md:grid-cols-2 md:gap-14 md:px-14 md:py-16">
        <div className="flex flex-col gap-[22px]">
          {isFounding && (
            <span className="inline-flex flex-wrap items-center gap-x-2.5 self-start bg-lime px-3 py-2 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <span className="font-mono text-xs font-bold tracking-[0.06em]">FOUNDING OFFER · {offLabel}</span>
              <span className="font-mono text-xs font-semibold tracking-[0.06em]">
                · {founding!.spotsLeft} OF {founding!.totalSpots} LEFT
              </span>
            </span>
          )}
          <h1 className="m-0 font-display text-[44px] font-bold leading-[0.95] tracking-[-0.055em] md:text-[76px]">
            Try Pro free
            <br />
            for 7 days.
          </h1>
          <p className="m-0 max-w-[560px] text-[17px] leading-normal text-grey md:text-[19px]">
            More AI a day, bigger batches, no limit on Node Studio steps. $0 today, cancel anytime in the first week.
          </p>
        </div>

        <div className="flex flex-col gap-5 rounded-[18px] p-6 shadow-[inset_0_0_0_2px_#0A0A0A] md:p-8">
          <div
            className="inline-flex self-start overflow-hidden rounded-full shadow-[inset_0_0_0_2px_#0A0A0A]"
            role="group"
            aria-label="Billing period"
          >
            {[false, true].map((y) => (
              <button
                key={String(y)}
                type="button"
                aria-pressed={yearly === y}
                onClick={() => setYearly(y)}
                className={`px-[18px] py-2.5 text-sm font-bold transition-colors duration-150 ${
                  yearly === y ? "bg-ink text-white" : "bg-transparent text-ink hover:bg-paper"
                }`}
              >
                {y ? "Yearly" : "Monthly"}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline gap-3">
              {isFounding && <span className="text-[22px] text-grey line-through md:text-[26px]">{usd(base)}</span>}
              <span className="font-display text-[64px] font-bold leading-[0.9] tracking-[-0.06em] md:text-[84px]">
                {usd(final)}
              </span>
              <span className="text-base text-grey">{per}</span>
            </div>
            <span className="text-sm text-grey">{note}</span>
          </div>

          <CheckoutButton plan={yearly ? "annual" : "monthly"} className={cta}>
            Start 7-day free trial · $0 today
          </CheckoutButton>
          <span className="text-sm text-grey">
            Cancel anytime in the first 7 days and you pay nothing. Or{" "}
            <Link href="/tools" className="text-ink underline underline-offset-2">
              try the tools first
            </Link>
            .
          </span>
        </div>
      </section>

      {/* 02 · Cosa dà il Pro */}
      <section className="flex flex-col gap-7 px-[18px] py-12 md:px-14 md:py-[72px]">
        <h2 className={h2}>What Pro gives you</h2>
        <div className="overflow-hidden rounded-[14px] shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-3 bg-ink px-[18px] py-3">
            <span />
            <span className={`${mono} text-[#A3A3A3]`}>FREE</span>
            <span className={`${mono} text-lime`}>PRO</span>
          </div>
          {ROWS.map(([label, free, pro]) => (
            <div key={label} className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-3 border-t border-ink px-[18px] py-4">
              <span className="text-[14px] md:text-[15px]">{label}</span>
              <span className="text-base text-grey">{free}</span>
              <span className="font-display text-lg font-bold md:text-xl">{pro}</span>
            </div>
          ))}
        </div>
        <span className="text-[13px] text-grey">
          Every tool works on Free too. All tools that don&rsquo;t need AI run in your browser on every plan.
        </span>
      </section>

      {/* 03 · La settimana gratis */}
      <section className="flex flex-col gap-7 bg-paper px-[18px] py-12 md:px-14 md:py-[72px]">
        <h2 className={h2}>How the free week works</h2>
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl shadow-[inset_0_0_0_2px_#0A0A0A] md:grid-cols-3">
          {[
            { k: "TODAY", t: "$0", d: "Pro opens. Card needed, nothing charged.", lime: true },
            { k: "DAY 1 TO 7", t: "Use it for real", d: "Cancel anytime this week and you pay nothing." },
            {
              k: "AFTER DAY 7",
              t: `${usd(final)} ${per}`,
              d: isFounding ? "With the Founding offer, while spots last." : "Until you cancel.",
            },
          ].map((s, i) => (
            <div
              key={s.k}
              className={`flex flex-col gap-2 p-6 ${s.lime ? "bg-lime" : "bg-white"} ${
                i > 0 ? "shadow-[inset_0_2px_0_#0A0A0A] md:shadow-[inset_2px_0_0_#0A0A0A]" : ""
              }`}
            >
              <span className={`${mono} text-ink`}>{s.k}</span>
              <span className="font-display text-[26px] font-bold tracking-[-0.03em] md:text-[30px]">{s.t}</span>
              <span className={`text-sm leading-normal ${s.lime ? "text-ink" : "text-grey"}`}>{s.d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 04 · Nessun rischio */}
      <section className="flex flex-col gap-7 px-[18px] py-12 md:px-14 md:py-[72px]">
        <h2 className={h2}>No risk</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { t: "7-day free trial", d: "On the monthly and on the yearly plan." },
            { t: "Money-back guarantee", d: "On your first paid subscription, if Pro isn’t for you." },
            {
              t: "Just today?",
              d: `A Day Pass gives you Pro for 24 hours, ${usd(DAY_PASS_PRICE)}, paid once.`,
              href: "/pricing#day-pass",
            },
          ].map((c) => (
            <div key={c.t} className="flex flex-col gap-1.5 border-t-2 border-ink pt-3.5">
              <span className="font-display text-[22px] font-bold">{c.t}</span>
              <span className="text-[15px] leading-normal text-grey">
                {c.d}
                {c.href && (
                  <>
                    {" "}
                    <Link href={c.href} className="text-ink underline underline-offset-2">
                      See the Day Pass
                    </Link>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 05 · Chiusura */}
      <section className="px-[18px] pb-12 pt-4 md:px-14 md:py-8">
        <div className="flex flex-col items-start justify-between gap-[18px] rounded-[18px] bg-ink p-6 text-white md:flex-row md:items-center md:p-9">
          <div className="flex flex-col gap-2">
            <span className={`${mono} text-lime`}>
              {isFounding
                ? `${founding!.spotsLeft} OF ${founding!.totalSpots} FOUNDING SPOTS LEFT`
                : "PRO · 7 DAYS FREE"}
            </span>
            <h2 className="m-0 font-display text-[30px] font-bold leading-none tracking-[-0.04em] text-white md:text-[40px]">
              Try Pro for a week. Free.
            </h2>
          </div>
          <CheckoutButton plan={yearly ? "annual" : "monthly"} className={cta}>
            Start 7-day free trial · $0 today
          </CheckoutButton>
        </div>
      </section>
    </div>
  );
}
