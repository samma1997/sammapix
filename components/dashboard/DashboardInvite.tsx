"use client";

// Invita un amico (rebrand 2026, tavola "Invite · B · Biglietto").
// Premi veri (lib/referral.ts): 50 crediti all'amico, 25 a te. I mesi Pro vengono contati ma non assegnati da soli.
import React, { useEffect, useState } from "react";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { useInviteLink } from "@/components/dashboard/shell/dash-data";
import { BTN_ON_INK, EASE, H2, MONO, PageHead, useCopy } from "@/components/dashboard/shell/dash-ui";

type Stats = {
  totalReferrals: number; opsEarned: number; conversions: number; pendingMonths: number;
  recentReferrals: { userId: string; email: string; signupAt: number; converted: boolean }[];
};
const SHARE = [
  { id: "X", text: (l: string) => `If you edit photos for work, SammaPix is actually useful: AI rename, compress, HEIC convert. Try it free (50 bonus AI credits): ${l}`, url: (t: string) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(t)}` },
  { id: "LinkedIn", text: (l: string) => `I’ve been using SammaPix to optimize images for the web: AI renaming, compression, HEIC conversion. If you work with images, it’s worth trying: ${l}`, url: (_t: string, l: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(l)}` },
  { id: "WhatsApp", text: (l: string) => `Hey, found this tool for photos. AI rename, compress, HEIC converter, no install. Use my link for 50 free AI credits: ${l}`, url: (t: string) => `https://api.whatsapp.com/send?text=${encodeURIComponent(t)}` },
  { id: "Email", text: (l: string) => `Hey, I’ve been using SammaPix for image optimization. If you sign up through my link you get 50 free AI credits: ${l}`, url: (t: string) => `mailto:?subject=${encodeURIComponent("A tool I’ve been using for photos")}&body=${encodeURIComponent(t)}` },
];
const PILL = `inline-flex h-11 items-center rounded-full px-[18px] text-sm font-bold shadow-[inset_0_0_0_2px_#FFFFFF] transition-[transform,background-color,color] duration-200 ${EASE} active:scale-95`;

export default function DashboardInvite() {
  const inv = useInviteLink();
  const [stats, setStats] = useState<Stats | null>(null);
  const [via, setVia] = useState("X");
  const [native, setNative] = useState(false);
  const [copied, copy] = useCopy();
  const s = SHARE.find((x) => x.id === via)!;
  const link = inv?.link ?? "";
  const text = s.text(link || "your link");

  useEffect(() => {
    setNative(typeof navigator.share === "function");
    fetch("/api/referral/stats").then((r) => (r.ok ? r.json() : null)).then((d) => d && setStats(d)).catch(() => {});
  }, []);

  const send = () => {
    if (via === "LinkedIn") copy(text, "msg"); // LinkedIn accetta solo il link: il testo va incollato
    window.open(s.url(text, link), via === "Email" ? "_self" : "_blank", "noopener,noreferrer");
  };
  const counters: [string, number | undefined][] = [["Friends signed up", stats?.totalReferrals], ["AI credits earned", stats?.opsEarned], ["Friends on Pro", stats?.conversions]];

  return (
    <DashPage>
      <PageHead crumb="Invite" title="Invite a friend" sub="They get 50 AI credits. You get 25 for each friend who signs up." />

      <section className="flex flex-col gap-5 rounded-[22px] bg-ink p-5 text-white md:p-9">
        <div className="flex items-center justify-between gap-3"><span className={`${MONO} text-lime`}>Invite · SammaPix</span><span className={`${MONO} text-[#A3A3A3]`}>{inv?.code}</span></div>
        <div className="grid grid-cols-2 overflow-hidden rounded-[14px] border-2 border-[#333]">
          {[["Your friend gets", 50], ["You get", 25]].map(([t, n], i) => (
            <div key={t} className={`flex flex-col gap-1.5 p-4 md:p-6 ${i ? "border-l-2 border-[#333]" : ""}`}>
              <span className={`${MONO} text-lime`}>{t}</span>
              <span className="font-display text-[60px] font-bold leading-[.9] tracking-[-0.06em] md:text-[88px]">{n}</span>
              <span className="text-[13px] text-[#A3A3A3]">AI credits</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2.5 md:flex-row">
          <input readOnly value={link || "Making your link…"} aria-label="Your invite link" onClick={(e) => e.currentTarget.select()} className="h-[52px] w-full min-w-0 shrink-0 rounded-xl md:w-auto md:flex-1 md:shrink bg-[#1F1F1F] px-4 font-mono text-sm font-semibold text-white shadow-[inset_0_0_0_2px_#333] outline-none md:text-[15px]" />
          <button type="button" onClick={() => copy(link, "link")} disabled={!link} className={`${BTN_ON_INK} h-[52px]`} aria-live="polite">{copied === "link" ? "Copied" : "Copy link"}</button>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Where to share">
            {SHARE.map((x) => <button key={x.id} type="button" role="radio" aria-checked={via === x.id} onClick={() => setVia(x.id)} className={`${PILL} ${via === x.id ? "bg-lime text-ink !shadow-none" : "text-white hover:bg-white hover:text-ink"}`}>{x.id}</button>)}
            {native && <button type="button" disabled={!link} onClick={() => navigator.share({ title: "SammaPix", text: "Try SammaPix free with 50 bonus AI credits.", url: link }).catch(() => {})} className={`${PILL} text-white hover:bg-white hover:text-ink`}>More…</button>}
          </div>
          <div className="flex flex-col gap-3 rounded-xl bg-[#1F1F1F] p-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-lime">Message ready · {via}</span>
            <p className="m-0 break-words text-sm leading-[1.55]">{text}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold">
              <button type="button" onClick={send} disabled={!link} className="text-lime underline underline-offset-4 disabled:opacity-50">Open {via}</button>
              <button type="button" onClick={() => copy(text, "msg")} disabled={!link} className="underline underline-offset-4 disabled:opacity-50">{copied === "msg" ? "Copied" : "Copy the message"}</button>
              {via === "LinkedIn" && <span className="text-[13px] font-normal text-[#A3A3A3]">We copy the message, you paste it there.</span>}
            </div>
          </div>
        </div>
        <span className="text-[13px] leading-normal text-[#A3A3A3]">Up to 50 friends a month.</span>
      </section>

      <section className="flex flex-col gap-3.5">
        <h2 className={H2}>Your invites</h2>
        <dl className="m-0 grid overflow-hidden rounded-[14px] border-[1.5px] border-ink sm:grid-cols-3">
          {counters.map(([k, v], i) => (
            <div key={k} className={`flex flex-row items-center justify-between gap-1.5 p-[18px] sm:flex-col sm:items-start ${i ? "border-t-[1.5px] border-ink sm:border-l-[1.5px] sm:border-t-0" : ""}`}>
              <dt className={`text-grey ${MONO}`}>{k}</dt><dd className="m-0 font-display text-[28px] font-bold leading-none sm:text-[36px]">{v ?? "–"}</dd>
            </div>
          ))}
        </dl>
        {!!stats?.pendingMonths && <p className="m-0 rounded-[14px] bg-lime p-4 text-[15px] font-bold">You have {stats.pendingMonths} free month{stats.pendingMonths > 1 ? "s" : ""} of Pro waiting. Write to support@sammapix.com and we turn it on.</p>}
        {stats?.recentReferrals.length ? (
          <ul className="m-0 list-none p-0">
            {stats.recentReferrals.map((r) => (
              <li key={r.userId} className="flex items-center justify-between gap-3 border-b border-hair py-3 text-[15px]">
                <span className="min-w-0 truncate">{r.email}</span>
                <span className="shrink-0 text-[13px] text-grey">{new Date(r.signupAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {r.converted ? "on Pro" : "signed up"}</span>
              </li>
            ))}
          </ul>
        ) : stats ? (
          <div className="flex flex-col gap-1 rounded-[14px] bg-paper p-[22px] text-center"><span className="text-[15px] font-bold">No invites yet</span><span className="text-sm text-grey">Share your link above. Each friend shows up here.</span></div>
        ) : null}
      </section>
    </DashPage>
  );
}
