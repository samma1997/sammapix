"use client";

// Impostazioni (rebrand 2026, tavola "Settings · C · Tessera"): tessera del membro in alto,
// poi lavoro, piano, uso di oggi e privacy.
import { setOwnKey } from "@/lib/own-key-client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import PixelIcon from "@/components/brand/PixelIcon";
import { DashPage, mb } from "@/components/dashboard/shell/DashAside";
import { initials, useCredits } from "@/components/dashboard/shell/dash-data";
import { BTN_LIME, CARD, CreditsBar, EASE, H2, LINK, MONO, PageHead } from "@/components/dashboard/shell/dash-ui";
import {
  AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY, MAX_FILES_PRO, MAX_FILES_REGISTERED,
  MAX_FILE_SIZE_FREE, MAX_FILE_SIZE_PRO, PRICE_PRO_MONTHLY,
} from "@/lib/constants";
import { PERSONAS, PERSONA_KEY } from "@/lib/dashboard/dash-tools";
import type { Persona } from "@/types/persona";

interface Props { userName: string | null; userEmail: string | null; userImage: string | null; userPlan: string }
const BOX = `${CARD} flex flex-col gap-4 p-5 md:p-[26px]`;
const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between gap-4 border-b border-hair py-3.5 text-[15px]"><dt className="text-grey">{k}</dt><dd className="m-0 text-right font-bold">{v}</dd></div>
);

export default function DashboardSettings({ userName, userEmail, userImage, userPlan }: Props) {
  const pro = userPlan === "pro";
  const via = userImage?.includes("avatars.githubusercontent.com") ? "GitHub" : userImage?.includes("googleusercontent.com") ? "Google" : null;
  const credits = useCredits();
  const [persona, setPersona] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { setPersona(localStorage.getItem(PERSONA_KEY)); }, []);
  const pick = (p: Persona) => {
    localStorage.setItem(PERSONA_KEY, p);
    setPersona(p);
    window.dispatchEvent(new CustomEvent("sammapix-persona-change", { detail: p }));
  };

  const billing = async () => {
    setOpening(true);
    setError(null);
    try {
      const r = await fetch("/api/billing/portal", { method: "POST" });
      const d = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
      if (d.url) { window.location.href = d.url; return; }
      setError(d.error ?? "The billing page did not open. Please try again.");
    } catch {
      setError("No connection. Please try again.");
    }
    setOpening(false);
  };

  return (
    <DashPage>
      <PageHead crumb="Settings" title="Settings" />

      <section className="flex flex-col gap-6 rounded-[20px] bg-ink p-5 text-white md:p-8 xl:flex-row xl:items-center xl:gap-7">
        <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-7">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center bg-lime font-display text-xl font-bold text-ink md:h-[72px] md:w-[72px] md:text-[26px]">{initials(userName, userEmail)}</span>
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className={`${MONO} text-lime`}>SammaPix member</span>
            <span className="break-words font-display text-[28px] font-bold leading-none tracking-[-0.04em] md:text-[40px]">{userName ?? userEmail?.split("@")[0]}</span>
            <span className="break-words text-sm text-[#A3A3A3]">{userEmail}{via ? ` · signed in with ${via}` : ""}</span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 xl:w-[300px]">
          <span className={`${MONO} text-lime`}>Plan</span>
          <span className="mb-1 font-display text-[26px] font-bold leading-none">{pro ? "Pro" : "Free"}</span>
          <CreditsBar dark />
        </div>
      </section>

      <section className={BOX}>
        <h2 className={H2}>Preferences</h2>
        <div className="flex flex-col gap-2.5">
          <span className={`text-grey ${MONO}`}>Your role</span>
          <span className="text-[13px] text-grey">We use it to suggest tools on your dashboard. It stays in this browser.</span>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Your role">
            {PERSONAS.map((p) => (
              <button key={p.id} type="button" role="radio" aria-checked={persona === p.id} onClick={() => pick(p.id)} className={`rounded-full px-3.5 py-2.5 text-sm font-bold shadow-[inset_0_0_0_2px_#0A0A0A] transition-[transform,background-color] duration-200 ${EASE} active:scale-95 ${persona === p.id ? "bg-lime" : "bg-white hover:bg-paper"}`}>{p.label}</button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className={BOX}>
          <h2 className={H2}>Plan</h2>
          <dl className="m-0">
            <Row k="Current plan" v={pro ? "Pro" : "Free"} />
            <Row k="AI credits" v={`${pro ? AI_OPS_PRO_PER_DAY : AI_OPS_FREE_PER_DAY} a day`} />
            <Row k="Photos at once" v={String(pro ? MAX_FILES_PRO : MAX_FILES_REGISTERED)} />
            <Row k="Size per photo" v={mb(pro ? MAX_FILE_SIZE_PRO : MAX_FILE_SIZE_FREE)} />
          </dl>
          <div className="mt-auto flex flex-col items-start gap-3">
            {pro ? (
              <button type="button" onClick={billing} disabled={opening} className={`${BTN_LIME} h-[46px]`}>{opening ? "Opening…" : "Manage billing"}</button>
            ) : (
              <Link href="/dashboard/upgrade" className={`${BTN_LIME} h-[46px]`}>See Pro · ${PRICE_PRO_MONTHLY} a month</Link>
            )}
            <span className="text-[13px] text-grey">{pro ? "Invoices, card and cancellation, on Stripe." : "On Pro, this is where you manage billing on Stripe."}</span>
            {error && <span role="alert" className="text-[13px] font-bold text-[#B42318]">{error}</span>}
          </div>
        </section>

        <section className={BOX}>
          <h2 className={H2}>Usage today</h2>
          <CreditsBar />
          <div className="flex items-baseline justify-between border-t border-hair pt-3.5">
            <span className="text-[15px] text-grey">Credits you own</span>
            <span className="font-display text-[22px] font-bold">{credits === null ? "–" : credits.toLocaleString("en-US")}</span>
          </div>
          <Link href="/dashboard/credits" className={`self-start ${LINK}`}>Buy credits</Link>
        </section>
      </div>

      <section className={BOX}>
        <h2 className={H2}>Data &amp; privacy</h2>
        <div className="flex items-start gap-3.5 rounded-xl p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <PixelIcon kind="lock" size={26} />
          <div className="flex flex-col gap-1">
            <span className="text-[15px] font-bold">Compress, resize, convert</span>
            <span className="text-sm leading-normal text-grey">They run in your browser. Your photo is not uploaded. The exceptions, like HEIC, say so on their page.</span>
          </div>
        </div>
        <div className="flex items-start gap-3.5 rounded-xl p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <PixelIcon kind="ai" size={26} />
          <div className="flex flex-col gap-1">
            <span className="text-[15px] font-bold">AI tools (rename, alt text…)</span>
            <span className="text-sm leading-normal text-grey">A copy of the file goes to our server and to Google Gemini, so the AI can read it.</span>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-2.5 rounded-xl p-4 shadow-[inset_0_0_0_2px_#0A0A0A] sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <span className="text-[15px] font-bold">Delete your account</span>
            <span className="text-sm text-grey">Write to support@sammapix.com and we delete it.</span>
          </div>
          <a href="mailto:support@sammapix.com?subject=Delete%20my%20account" className={LINK}>Email support</a>
        </div>
        <button type="button" onClick={() => { setOwnKey(null); signOut({ callbackUrl: "/" }); }} className="self-start text-sm font-bold underline-offset-4 hover:underline">Sign out</button>
      </section>
    </DashPage>
  );
}
