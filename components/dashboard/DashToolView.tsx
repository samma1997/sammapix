"use client";

// Tool aperto dentro la dashboard (rebrand 2026, tavola "Dash · Tool"): testa con stella,
// i 3 passi e il riquadro lime (gli stessi delle pagine pubbliche), a destra limiti e altri tool.
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PixelIcon from "@/components/brand/PixelIcon";
import ToolStage from "@/components/tool-ui/ToolStage";
import { DashPage, PlanCard } from "@/components/dashboard/shell/DashAside";
import { useIsPro } from "@/components/dashboard/shell/dash-data";
import { BTN_ON_INK, CreditsBar, EASE, LINK, MONO, useDayPass } from "@/components/dashboard/shell/dash-ui";
import { PRICE_PRO_MONTHLY } from "@/lib/constants";
import { DASH_TOOLS, dashTool, toolIcon } from "@/lib/dashboard/dash-tools";
import { chainHref, stepName, usualChain, usualNext } from "@/lib/dashboard/for-you";
import { isFavorite, recordToolWork, toggleFavorite } from "@/lib/dashboard/tool-history";
import { limitsFor } from "@/lib/dashboard/tool-limits";
import { stageText, toolKind } from "@/lib/tool-kind";
import { TOOLS } from "@/lib/tools-metadata";

// Tool che usano le azioni AI del giorno.
const AI = new Set(["ai-rename", "alt-text", "ai-organize", "image-to-text", "extract-document", "transcribe", "smartsort", "weblift", "blogdrop"]);

function Limits({ slug }: { slug: string }) {
  const pro = useIsPro();
  const [busy, dayPass] = useDayPass(`dashboard_tool_${slug}`);
  const rows = limitsFor(slug);
  if (!rows.length && !AI.has(slug)) return <PlanCard />;
  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-ink p-5 text-white" aria-label="Your limits">
      <span className={`${MONO} text-lime`}>Your limits · {pro ? "Pro" : "Free"}</span>
      {AI.has(slug) && <div className="border-b border-[#333] pb-3"><CreditsBar dark /></div>}
      {rows.map(([k, a, b]) => (
        <div key={k} className="flex justify-between gap-3 text-[13px]">
          <span className="text-[#A3A3A3]">{k}</span><span className="font-bold">{pro ? b : a === b ? a : `${a} → ${b}`}</span>
        </div>
      ))}
      {!pro && (
        <>
          <Link href="/dashboard/upgrade" className={`${BTN_ON_INK} mt-1 h-[46px] text-sm`}>Go Pro · ${PRICE_PRO_MONTHLY} a month</Link>
          <button type="button" onClick={dayPass} disabled={busy} className="text-[13px] text-[#A3A3A3] underline-offset-4 hover:text-white hover:underline">{busy ? "Opening the payment page…" : "or a Day Pass for 24 hours"}</button>
        </>
      )}
    </section>
  );
}

export default function DashToolView({ slug, label, tagline, steps, proTip, children }: {
  slug: string;
  label: string;
  tagline: string;
  steps?: { title: string; desc: string }[];
  proTip?: { text: string; linkLabel: string; linkHref: string };
  children: React.ReactNode;
}) {
  const pro = useIsPro();
  const [fav, setFav] = useState(false);
  // Le abitudini di chi usa il tool: cosa apre dopo, e la catena che fa a mano.
  const [next, setNext] = useState<string | null>(null);
  const [chain, setChain] = useState<string[] | null>(null);
  useEffect(() => {
    const read = () => { setFav(isFavorite(slug)); setNext(usualNext(slug)); setChain(usualChain(slug)); };
    read();
    window.addEventListener("sammapix-tools-changed", read);
    return () => window.removeEventListener("sammapix-tools-changed", read);
  }, [slug]);


  // "Usato" vuol dire che il tool ha ricevuto qualcosa, non che la pagina è stata aperta. Una volta per visita.
  const work = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = work.current;
    if (!el) return;
    const kinds = ["change", "input", "drop"] as const;
    const off = () => kinds.forEach((k) => el.removeEventListener(k, once));
    const once = () => { off(); recordToolWork(slug); };
    kinds.forEach((k) => el.addEventListener(k, once));
    return off;
  }, [slug]);

  const kind = toolKind(slug);
  const me = dashTool(slug);
  const related = (TOOLS[slug]?.relatedTools ?? []).map((id) => dashTool(id)).filter((t): t is NonNullable<typeof t> => !!t && t.slug !== slug);
  const list = (related.length >= 3 ? related : [...related, ...DASH_TOOLS.filter((t) => t.g === me?.g && t.slug !== slug && !related.includes(t))]).slice(0, 4);
  const usual = next ? dashTool(next) : undefined;
  const more = usual ? [usual, ...list.filter((t) => t.slug !== usual.slug)].slice(0, 4) : list;
  const same = kind === "img" ? "Same images, other tool" : kind === "pdf" ? "Same PDF, other tool" : kind === "vid" ? "Same video, other tool" : "Other tools like this";

  const aside = (
    <aside className="flex w-full shrink-0 flex-col gap-4 lg:sticky lg:top-6 lg:w-[290px] xl:w-[320px]">
      <Limits slug={slug} />
      {chain && (
        <section className="flex flex-col gap-3 rounded-[14px] bg-lime p-[18px] shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <span className={MONO}>Your usual steps</span>
          <span className="font-display text-xl font-bold leading-tight tracking-[-0.03em]">{chain.map(stepName).join(" → ")}</span>
          <span className="text-[13px] leading-normal">You often use them one after the other. Node Studio does them in one go.</span>
          <Link href={chainHref(chain)} className="inline-flex h-11 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white hover:bg-white hover:text-ink">Open this chain</Link>
        </section>
      )}
      {more.length > 0 && (
        <section className="flex flex-col rounded-[14px] p-[18px] shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <h2 className={`m-0 mb-2.5 text-grey ${MONO}`}>{same}</h2>
          {more.map((t) => (
            <Link key={t.slug} href={t.href} className={`flex items-center gap-2.5 border-t border-hair py-2.5 text-sm font-semibold transition-[background-color,padding] duration-200 ${EASE} hover:bg-lime hover:px-2`}>
              <PixelIcon kind={toolIcon(t.slug)} size={18} /><span className="flex min-w-0 flex-1 flex-col">{t.name}{t.slug === next && <span className="text-xs font-normal text-grey">You often use it next</span>}</span><span aria-hidden="true">→</span>
            </Link>
          ))}
        </section>
      )}
      {proTip && !(pro && proTip.linkHref === "/dashboard/upgrade") && (
        <section className="flex flex-col items-start gap-1.5 rounded-[14px] bg-paper p-[18px]">
          <span className={`text-grey ${MONO}`}>Tip</span>
          <p className="m-0 text-sm leading-normal">{proTip.text}</p>
          <Link href={proTip.linkHref} className={LINK}>{proTip.linkLabel}</Link>
        </section>
      )}
    </aside>
  );

  return (
    <DashPage aside={aside}>
      <div className="flex flex-col gap-5 md:gap-6">
        <Link href="/dashboard" className="self-start text-sm font-bold underline-offset-4 hover:underline">← Dashboard</Link>
        <div className="flex items-start gap-4">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center bg-lime shadow-[inset_0_0_0_2px_#0A0A0A] md:h-14 md:w-14"><PixelIcon kind={toolIcon(slug)} size={30} /></span>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <h1 className="m-0 font-display text-[28px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">{label}</h1>
            {tagline && <p className="m-0 max-w-[720px] text-[15px] leading-normal text-grey">{tagline}</p>}
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(slug)}
            aria-pressed={fav}
            aria-label={fav ? "Remove from favourites" : "Add to favourites"}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-[transform,background-color] duration-200 ${EASE} hover:bg-lime active:scale-90 ${fav ? "bg-lime" : ""}`}
          >
            <span aria-hidden="true">{fav ? "★" : "☆"}</span>
          </button>
        </div>
      </div>

      <div ref={work}><ToolStage kind={kind} text={stageText(slug)} slug={slug}>{children}</ToolStage></div>

      {steps && steps.length > 0 && (
        <details className="group border-y border-ink">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-bold [&::-webkit-details-marker]:hidden">
            How it works <span aria-hidden="true" className="text-xl leading-none transition-transform duration-200 group-open:rotate-45">+</span>
          </summary>
          <ol className="m-0 grid list-none gap-5 p-0 pb-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-1.5">
                <span className={`text-grey ${MONO}`}>Step {i + 1}</span>
                <span className="text-[15px] font-bold">{s.title}</span>
                <span className="text-sm leading-normal text-grey">{s.desc}</span>
              </li>
            ))}
          </ol>
        </details>
      )}
    </DashPage>
  );
}
