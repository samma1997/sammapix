"use client";

// Pagina tool · domande (rebrand 2026): stesse tendine della Home (components/home/HomeFaq.tsx),
// con le domande del tool. Le stesse domande vanno nello schema FAQPage della pagina.
import { useState } from "react";

export type Qa = { q: string; a: string };

export default function ToolFaq({ title, items }: { title: string; items: Qa[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-white px-[18px] py-9 text-ink md:px-14 md:py-[72px]">
      <h2 className="m-0 font-display text-[26px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">{title}</h2>
      <div className="mt-4 grid border-t-2 border-ink md:mt-7 md:grid-cols-2 md:gap-x-12">
        {items.map((it, i) => {
          const on = open === i;
          return (
            <div key={it.q} className="border-b border-ink">
              <button
                type="button"
                onClick={() => setOpen(on ? null : i)}
                aria-expanded={on}
                aria-controls={`tfaq-${i}`}
                className="flex w-full items-center gap-3 px-1 py-3 text-left text-sm font-bold transition-colors duration-150 hover:bg-paper md:py-4 md:text-[17px]"
              >
                <span className="flex-1">{it.q}</span>
                <span className="font-display text-[22px] font-medium" aria-hidden="true">{on ? "−" : "+"}</span>
              </button>
              <div
                id={`tfaq-${i}`}
                className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none"
                style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="m-0 pb-4 pr-1 text-sm leading-[1.6] text-grey md:pb-5 md:text-base">{it.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
