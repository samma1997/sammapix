"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export type LegalSection = { n: string; label: string; id?: string };

const LONG_DATE = { en: "Last updated · December 23, 2026", it: "Ultimo aggiornamento · 23 dicembre 2026" };

/**
 * Privacy and Terms (canvas "Legal-B-InBreve"): chips open one section at a time.
 * The whole text is always in the HTML (search engines, no-JS and print see all of it);
 * a CSS rule hides the sections that are not open. `children` is the .legal body, whose
 * <section>s are in the same order as `sections`.
 */
export default function LegalPage({
  doc,
  locale = "en",
  title,
  sections,
  start = 0,
  children,
}: {
  doc: "privacy" | "terms";
  locale?: "en" | "it";
  title: string;
  sections: LegalSection[];
  start?: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(start); // -1 = everything
  const it = locale === "it";

  // /privacy#cookies (linked from the cookie bar) opens that section.
  useEffect(() => {
    const read = () => {
      const i = sections.findIndex((s) => s.id && `#${s.id}` === window.location.hash);
      if (i >= 0) {
        setOpen(i);
        document.getElementById("legal-text")?.scrollIntoView();
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [sections]);

  const chip = (on: boolean) =>
    `rounded-full px-[13px] py-[7px] text-left text-[14px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 ${on ? "bg-lime" : "bg-white hover:bg-paper"}`;

  const short = it
    ? [
        ["Resta da te", "La maggior parte dei tool lavora nel tuo browser. La tua foto non esce da lì."],
        ["Parte una copia", "I tool AI, e i file HEIC fino a 4,4 MB, mandano una copia a un server per fare il lavoro."],
        ["I tuoi dati", "Puoi chiederci che cosa abbiamo su di te, e chiederci di cancellarlo."],
      ]
    : [
        ["Stays with you", "Most tools work inside your browser. Your photo doesn’t leave it."],
        ["A copy is sent", "AI tools, and HEIC files up to 4.4 MB, send a copy to a server to do the job."],
        ["Your data", "You can ask what we hold about you, and ask us to delete it."],
      ];

  return (
    <div className="flex flex-col gap-[22px] bg-white px-4 pb-10 pt-6 text-ink md:gap-9 md:px-14 md:pb-16 md:pt-14">
      <style>{open >= 0 ? `@media screen{#legal-text>section:not(:nth-of-type(${open + 1})){display:none}#legal-text>section{border-top:0;padding-top:0;margin-top:0}}` : ""}</style>
      <noscript>
        <style>{`#legal-text>section{display:block!important}`}</style>
      </noscript>

      <header className="flex flex-col gap-4">
        <nav className="flex gap-2" aria-label={it ? "Documenti legali" : "Legal documents"}>
          <Link href={it ? "/it/privacy" : "/privacy"} aria-current={doc === "privacy" ? "page" : undefined} className={`${chip(doc === "privacy")} !px-[18px] !py-2 !text-[15px]`}>Privacy</Link>
          <Link href={it ? "/it/termini" : "/terms"} aria-current={doc === "terms" ? "page" : undefined} className={`${chip(doc === "terms")} !px-[18px] !py-2 !text-[15px]`}>{it ? "Termini" : "Terms"}</Link>
        </nav>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.95] tracking-[-0.055em] md:text-[76px]">{title}</h1>
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">{LONG_DATE[locale]}</p>
      </header>

      {doc === "privacy" && (
        <section className="flex flex-col gap-[18px] rounded-[20px] bg-ink p-5 text-white md:p-8" aria-labelledby="in-short">
          <h2 id="in-short" className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#A3A3A3]">{it ? "In breve" : "In short"}</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {short.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-2.5 rounded-[14px] bg-[#1A1A1A] p-4 md:p-[22px]">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime">{k}</span>
                <span className="text-[16px] leading-[1.45] md:text-[18px]">{v}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <nav className="flex flex-wrap gap-2" aria-label={it ? "Sezioni" : "Sections"}>
        {sections.map((s, i) => (
          <button key={s.n + s.label} type="button" aria-pressed={open === i} onClick={() => setOpen(i)} className={chip(open === i)}>
            {s.n} {s.label}
          </button>
        ))}
        <button type="button" aria-pressed={open === -1} onClick={() => setOpen(-1)} className={chip(open === -1)}>{it ? "Tutto il testo" : "Show everything"}</button>
      </nav>

      <div id="legal-text" className="blog-art legal max-w-[820px] scroll-mt-24 space-y-10 border-t border-ink pt-6">
        {children}
      </div>
    </div>
  );
}
