"use client";

// Pezzi comuni delle tavole "Dashboard" (rebrand 2026): titolo pagina, barra crediti, bottoni.
import React, { useCallback, useState } from "react";
import Link from "next/link";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY } from "@/lib/constants";
import { EASE, MONO } from "./dash-css";
import { useAiUsage, useIsPro } from "./dash-data";

export { EASE, MONO, LINK, BTN_LIME, BTN_ON_INK, CARD, H2 } from "./dash-css";

export function PageHead({ crumb, title, sub }: { crumb: string; title: string; sub?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-grey ${MONO}`}>
        <Link href="/dashboard" className="hover:text-ink">Dashboard</Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{crumb}</span>
      </nav>
      <h1 className="m-0 font-display text-[34px] font-bold leading-none tracking-[-0.05em] md:text-[52px]">{title}</h1>
      {sub && <p className="m-0 max-w-[640px] text-[15px] leading-normal text-grey md:text-[17px]">{sub}</p>}
    </div>
  );
}

/** Barra "AI credits today": sempre 10 tacche, quelle lime sono le azioni già usate. */
export function CreditsBar({ dark = false }: { dark?: boolean }) {
  const { used, limit } = useAiUsage();
  const pro = useIsPro();
  const on = used === null ? 0 : used === 0 ? 0 : Math.max(1, Math.round((used / limit) * 10));
  const soft = dark ? "text-[#A3A3A3]" : "text-grey";
  return (
    <div className={`flex flex-col gap-2 ${dark ? "text-white" : "text-ink"}`}>
      <div className="flex items-baseline justify-between gap-3">
        <span className={`${MONO} ${dark ? "text-lime" : "text-grey"}`}>AI credits today</span>
        <span className="font-display text-lg font-bold">
          {used ?? "–"} <span className={`text-[13px] ${soft}`}>of {limit} used</span>
        </span>
      </div>
      <div className="flex gap-[3px]" role="img" aria-label={used === null ? "Loading" : `${used} of ${limit} used today`}>
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 flex-1 transition-colors duration-300 ${EASE} ${i < on ? `bg-lime ${dark ? "" : "shadow-[inset_0_0_0_1px_#0A0A0A]"}` : dark ? "bg-[#333]" : "bg-hair"}`}
          />
        ))}
      </div>
      <span className={`text-xs ${soft}`}>
        {pro ? `Starts again from zero at midnight UTC.` : `${AI_OPS_FREE_PER_DAY} new ones at midnight UTC. Pro: ${AI_OPS_PRO_PER_DAY} a day.`}
      </span>
    </div>
  );
}

/** Copia negli appunti con conferma per 1,8 secondi. */
export function useCopy(): [string | null, (text: string, tag?: string) => void] {
  const [tag, setTag] = useState<string | null>(null);
  const copy = useCallback(async (text: string, t = "1") => {
    try {
      await navigator.clipboard.writeText(text);
      setTag(t);
      setTimeout(() => setTag(null), 1800);
    } catch {
      window.prompt("Copy this:", text);
    }
  }, []);
  return [tag, copy];
}

/** Parte il Day Pass (Stripe); se qualcosa va storto si finisce sulla pagina prezzi. */
export function useDayPass(source: string): [boolean, () => void] {
  const [busy, setBusy] = useState(false);
  const start = useCallback(async () => {
    setBusy(true);
    try {
      const r = await fetch("/api/checkout/day-pass", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source }),
      });
      const d = (await r.json().catch(() => ({}))) as { url?: string };
      window.location.href = d.url ?? "/pricing";
    } catch {
      window.location.href = "/pricing";
    }
  }, [source]);
  return [busy, start];
}
