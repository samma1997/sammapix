"use client";

// Landing offerta email (rebrand 2026, tavola «Offerta email · Modello M»).
// A ogni campagna si cambiano SOLO i 3 campi qui sotto: prezzo del primo anno,
// data di fine, codice sconto (+ il link Stripe che lo applica). Da scaduta il conto
// alla rovescia sparisce e il bottone porta ai Prezzi.
import { useEffect, useState } from "react";
import Link from "next/link";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY, MAX_FILES_PRO, MAX_FILES_REGISTERED, MAX_FILE_SIZE_FREE, MAX_FILE_SIZE_PRO } from "@/lib/constants";
import { FREE_API_OPS_PER_DAY, PRO_API_OPS_PER_DAY } from "@/lib/api/daily";

// ── I 3 campi della campagna ────────────────────────────────────────────────
const PRICE = "$29"; // prezzo del primo anno
const DEADLINE = Date.parse("2026-08-24T23:59:59Z"); // fine (allineata a expires_at del promo su Stripe)
const CODE = "COMEBACK55"; // codice sconto, già applicato dal link qui sotto
const PAY_URL = `https://buy.stripe.com/eVqfZhgCO4h2bYj5NJbII02?prefilled_promo_code=${CODE}`;
// ────────────────────────────────────────────────────────────────────────────

const YEARLY = "$65";
const MB = (b: number) => `${Math.round(b / 1024 / 1024)} MB`;
const pad = (n: number) => String(n).padStart(2, "0");

const ROWS: [string, string, string][] = [
  ["AI credits a day", String(AI_OPS_FREE_PER_DAY), String(AI_OPS_PRO_PER_DAY)],
  ["Files at once", String(MAX_FILES_REGISTERED), String(MAX_FILES_PRO)],
  ["File size", MB(MAX_FILE_SIZE_FREE), MB(MAX_FILE_SIZE_PRO)],
  ["Node Studio steps", "3", "No limit"],
  ["API free units a day", String(FREE_API_OPS_PER_DAY), String(PRO_API_OPS_PER_DAY)],
];

function Price({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-block px-1.5 ${dark ? "text-lime" : "bg-lime shadow-[inset_0_0_0_2px_#0A0A0A]"}`}>{PRICE}</span>
  );
}

export default function OfferClient() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, DEADLINE - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const expired = remaining !== null && remaining <= 0;
  const d = remaining ?? 0;
  const units = [
    { v: Math.floor(d / 86400000), l: "Days" },
    { v: Math.floor((d % 86400000) / 3600000), l: "Hrs" },
    { v: Math.floor((d % 3600000) / 60000), l: "Min" },
    { v: Math.floor((d % 60000) / 1000), l: "Sec" },
  ];
  const ends = new Date(DEADLINE).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
  const kick = expired ? "This offer has ended" : `For SammaPix subscribers · until ${ends}`;
  const cta = expired ? "See Pro plans" : `Get Pro for ${PRICE}`;
  const href = expired ? "/pricing" : PAY_URL;
  const note = expired
    ? `Pro is ${YEARLY} a year or $9 a month — or a Day Pass for $2.99.`
    : `Code ${CODE} is applied at checkout.`;

  const ctaClass =
    "inline-flex h-14 items-center justify-center rounded-xl bg-lime px-6 text-[16px] font-bold text-ink shadow-[inset_0_0_0_2px_#0A0A0A] transition-colors duration-150 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-ink hover:text-lime";

  return (
    <main className="bg-white text-ink">
      <section className="grid gap-8 px-4 pb-14 pt-8 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-14 md:px-14 md:pb-20 md:pt-16">
        <div>
          <p className="m-0 inline-block bg-lime px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em] shadow-[inset_0_0_0_1.5px_#0A0A0A]">
            {kick}
          </p>
          <h1 className="m-0 mt-5 font-display text-[40px] font-bold leading-[0.98] tracking-[-0.05em] md:text-[68px]">
            Your first year
            <br />
            of Pro for <Price />.
          </h1>
          <p className="m-0 mt-4 max-w-[540px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
            A one-time offer for people on the SammaPix list. More AI a day, bigger batches, no limit on Node Studio steps.
          </p>
        </div>

        <div className="rounded-2xl p-5 shadow-[inset_0_0_0_2px_#0A0A0A] md:p-8">
          <div className="flex flex-wrap items-end gap-3">
            <span className="font-display text-[26px] font-bold text-grey line-through">{YEARLY}</span>
            <span className="font-display text-[56px] font-bold leading-none tracking-[-0.05em] md:text-[68px]">
              <Price />
            </span>
            <span className="pb-1 text-[16px] text-grey">first year</span>
          </div>
          <p className="m-0 mt-3 text-[14px] text-grey">Then {YEARLY} a year. Cancel anytime.</p>

          {!expired && (
            <div className="mt-5 grid grid-cols-4 gap-2 md:grid-cols-1" aria-label="Time left" role="timer">
              {units.map((u) => (
                <div key={u.l} className="flex flex-col items-center rounded-xl py-3 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <span className="font-display text-[26px] font-bold tabular-nums leading-none md:text-[30px]">{pad(u.v)}</span>
                  <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-grey">{u.l}</span>
                </div>
              ))}
            </div>
          )}

          <a href={href} className={`${ctaClass} mt-5 w-full`}>{cta}</a>
          <p className="m-0 mt-4 text-[13px] text-grey">{note}</p>
        </div>
      </section>

      <section className="px-4 pb-12 md:px-14 md:pb-16" aria-labelledby="gives">
        <h2 id="gives" className="m-0 font-display text-[30px] font-bold tracking-[-0.045em] md:text-[40px]">What Pro gives you</h2>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-ink font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                <th className="px-4 py-3 font-bold"><span className="sr-only">Feature</span></th>
                <th className="px-4 py-3 font-bold">Free</th>
                <th className="px-4 py-3 font-bold text-lime">Pro</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([l, f, p]) => (
                <tr key={l} className="border-t-[1.5px] border-ink first:border-t-0">
                  <th scope="row" className="px-4 py-4 text-[14px] font-medium">{l}</th>
                  <td className="px-4 py-4 text-[14px] text-grey">{f}</td>
                  <td className="px-4 py-4 font-display text-[18px] font-bold">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 text-[12px] text-grey">Every tool works on Free too. All tools that don’t need AI run in your browser on every plan.</p>
      </section>

      <section className="bg-paper px-4 py-12 md:px-14 md:py-16" aria-labelledby="risk">
        <h2 id="risk" className="m-0 font-display text-[30px] font-bold tracking-[-0.045em] md:text-[40px]">No risk</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            ["7-day money-back", "On your first paid subscription, if Pro isn’t for you."],
            ["Cancel anytime", "From your account, on the billing page."],
            ["Just today?", "A Day Pass gives you Pro for 24 hours, $2.99, paid once."],
          ].map(([t, s]) => (
            <div key={t} className="border-t-2 border-ink pt-4">
              <p className="m-0 font-display text-[20px] font-bold tracking-[-0.02em]">{t}</p>
              <p className="m-0 mt-1 text-[14px] text-grey">{s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-8 md:px-14 md:py-10">
        <div className="flex flex-col gap-5 rounded-2xl bg-ink p-6 text-white md:flex-row md:items-center md:justify-between md:px-9">
          <div>
            <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-lime">{expired ? "Offer ended" : `Ends ${ends}`}</p>
            <p className="m-0 mt-2 font-display text-[28px] font-bold leading-none tracking-[-0.04em] md:text-[36px]">
              Your first year of Pro for <Price dark />.
            </p>
          </div>
          {expired ? (
            <Link href="/pricing" className={`${ctaClass} shrink-0 shadow-none hover:bg-white hover:text-ink`}>{cta}</Link>
          ) : (
            <a href={href} className={`${ctaClass} shrink-0 shadow-none hover:bg-white hover:text-ink`}>{cta}</a>
          )}
        </div>
      </section>
    </main>
  );
}
