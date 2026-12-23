"use client";

// Home · 06 domande (rebrand 2026, tavola "Home · 06 FAQ · C · Footer gigante": due colonne a tendina).
// Le risposte della tavola contenevano cose false (mai caricato, solo anteprima 512 px,
// 100 MB / 1 GB, offline, "no ads" col Pro): riscritte coi fatti del codice.
//   - AI: tutte le route app/api/ai usano Google Gemini (GoogleGenerativeAI) e chiedono l'accesso;
//     AI Rename e Alt Text mandano 512 px, Smart Sort e Image to Text il file intero;
//     HEIC Converter usa il server (app/api/heic-convert) per i file piccoli.
//   - Nessun salvataggio di file nelle route AI (niente blob/storage).
//   - La pubblicità si vede solo a chi non ha fatto l'accesso (components/ads): niente "no ads" col Pro.
//   - "Does SammaPix work offline?" non è verificato -> sostituita da "Is SammaPix open source?" (repo pubblico).
// Le stesse domande alimentano lo schema FAQPage in app/page.tsx.
import { useState } from "react";
import PixelIcon from "@/components/brand/PixelIcon";
import { HOME_FAQ, HOME_FAQ_IT } from "@/lib/home-faq";

function Item({ q, open, onToggle, id }: { q: (typeof HOME_FAQ)[number]; open: boolean; onToggle: () => void; id: string }) {
  return (
    <div className="border-b border-ink">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center gap-3 px-1 py-3.5 text-left text-[15px] font-bold transition-colors duration-150 hover:bg-paper md:gap-[18px] md:py-[22px] md:text-xl"
      >
        <PixelIcon kind={q.icon} size={18} className="md:hidden" />
        <PixelIcon kind={q.icon} size={27} className="hidden md:block" />
        <span className="flex-1">{q.question}</span>
        <span className="font-display text-[22px] font-medium md:text-[28px]" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div
        id={id}
        className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="m-0 pb-4 pl-[34px] pr-1 text-sm leading-[1.6] text-grey md:pb-6 md:pl-[49px] md:text-[17px]">{q.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function HomeFaq({ it = false }: { it?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const toggle = (i: number) => setOpen((o) => (o === i ? null : i));
  return (
    <section className="bg-white px-[18px] pb-8 pt-10 text-ink md:px-14 md:pb-20 md:pt-24">
      <h2 className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.045em] md:text-[52px]">{it ? "Domande." : "Questions."}</h2>
      <div className="mt-4 grid border-t-2 border-ink md:mt-9 md:grid-cols-2 md:gap-x-12">
        {(it ? HOME_FAQ_IT : HOME_FAQ).map((q, i) => (
          <Item key={q.question} q={q} id={`faq-${i}`} open={open === i} onToggle={() => toggle(i)} />
        ))}
      </div>
    </section>
  );
}
