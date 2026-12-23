"use client";

// Pagina /tools · elenco (rebrand 2026, tavola «Tutti i tool»): barra di ricerca che capisce
// parole normali, filtri per gruppo, gruppi con icona pixel e nomi come elenco semplice.
// Sul telefono ogni gruppo mostra 3 tool + «See all».
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/ui/HoverLink";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import { searchTools } from "@/components/layout/NavSearch";
import { ALL_TOOLS, GROUPS, SYNONYMS } from "@/lib/all-tools";

// Riusato anche da /combos: stessi gruppi/ricerca, con i passi sotto il nome (sub).
export type BrowserGroup = { key: string; title: string; desc: string; icon: PixelKind };
export type BrowserItem = { g: string; name: string; href: string; sub?: string };

const STOP = ["my", "a", "the", "to", "for", "make", "an", "of", "file", "files", "i", "want", "how"];

export default function AllToolsBrowser({
  items = ALL_TOOLS,
  groups = GROUPS,
  synonyms = SYNONYMS,
  one = "tool",
  many = "tools",
  empty = "No tool for that yet. Try “compress”, “rar” or “pdf”.",
  start = "all",
}: {
  items?: BrowserItem[];
  groups?: BrowserGroup[];
  synonyms?: Record<string, string>;
  one?: string;
  many?: string;
  empty?: string;
  start?: string; // gruppo già scelto all'apertura
} = {}) {
  const [q, setQ] = useState("");
  const [f, setF] = useState<string>(start);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  // ⌘K / Ctrl+K porta alla barra.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        e.stopPropagation();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  const { shown, hint } = useMemo(() => {
    const raw = q.trim().toLowerCase();
    const mapped: string[] = [];
    const words = raw.split(/\s+/).filter(Boolean).map((w) => {
      if (synonyms[w]) { mapped.push(`${w} → ${synonyms[w]}`); return synonyms[w]; }
      return w;
    });
    const keys = words.filter((w) => !STOP.includes(w));
    let shown = items.filter((t) => (f === "all" || t.g === f) && keys.every((w) => `${t.name} ${t.sub ?? ""}`.toLowerCase().includes(w)));
    // Nessun nome uguale: si prova la ricerca del menu (italiano, sinonimi, errori di battitura).
    if (raw && !shown.length) {
      const found = searchTools(raw, 6).list.map((i) => i.href.split("/").pop());
      shown = items.filter((t) => (f === "all" || t.g === f) && found.includes(t.href.split("/").pop()));
    }
    const n = shown.length;
    const hint = raw ? `${n} ${n === 1 ? one : many}${mapped.length ? ` · understood: ${mapped.join(", ")}` : ""}` : "";
    return { shown, hint };
  }, [q, f, items, synonyms, one, many]);

  const searching = q.trim() !== "" || f !== "all";
  const chip = (k: string, label: string) => (
    <button
      key={k}
      type="button"
      onClick={() => setF(k)}
      aria-pressed={f === k}
      className={`h-9 whitespace-nowrap rounded-full px-3.5 text-[13px] font-semibold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 ease-[cubic-bezier(.32,.72,0,1)] md:h-10 md:px-4 md:text-sm ${f === k ? "bg-ink text-white" : "bg-white text-ink hover:bg-lime"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <label className="flex h-14 items-center gap-3 rounded-xl px-4 shadow-[inset_0_0_0_2px_#0A0A0A] focus-within:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_4px_#CCFF4D] md:h-16 md:px-5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span className="sr-only">Search {many}</span>
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search or say what you need"
          className="min-w-0 flex-1 bg-transparent text-base font-semibold text-ink outline-none placeholder:font-normal placeholder:text-[#8A8A85] md:text-lg"
        />
        <span className="hidden gap-1 md:flex" aria-hidden="true">
          <kbd className="rounded border border-hair px-1.5 font-mono text-[11px] text-grey">⌘</kbd>
          <kbd className="rounded border border-hair px-1.5 font-mono text-[11px] text-grey">K</kbd>
        </span>
      </label>
      <p className="m-0 min-h-[18px] font-mono text-[11px] font-semibold text-grey md:text-xs" aria-live="polite">{hint}</p>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {chip("all", `All ${items.length}`)}
        {groups.map((g) => chip(g.key, g.title))}
      </div>

      <div className="mt-3 md:mt-6">
        {groups.map((g) => {
          const list = shown.filter((t) => t.g === g.key);
          if (!list.length) return null;
          const all = searching || open[g.key];
          return (
            <section key={g.key} className="flex flex-col gap-3 border-t-2 border-ink py-6 md:gap-4 md:py-8" aria-labelledby={`g-${g.key}`}>
              <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-lime shadow-[inset_0_0_0_2px_#0A0A0A] md:h-16 md:w-16">
                  <PixelIcon kind={g.icon} size={22} className="md:hidden" />
                  <PixelIcon kind={g.icon} size={36} className="hidden md:block" />
                </span>
                <div className="flex flex-col gap-0.5 md:gap-1.5">
                  <h2 id={`g-${g.key}`} className="m-0 font-display text-lg font-bold leading-[1.1] tracking-[-0.03em] md:text-[28px]">{g.title}</h2>
                  <p className="m-0 text-xs text-grey md:text-[15px]">{g.desc}</p>
                  <p className="m-0 hidden font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey md:block">{list.length} {many}</p>
                </div>
              </div>
              <ul className="m-0 grid list-none grid-cols-1 p-0 md:grid-cols-3 md:gap-x-8">
                {list.map((t, i) => (
                  <li key={t.href} className={!all && i >= 3 ? "hidden md:block" : undefined}>
                    <Link
                      href={t.href}
                      className={`group flex items-center justify-between gap-2 border-b border-hair py-3 text-sm font-bold text-ink transition-[background-color,padding] duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime hover:pl-3 md:text-[15px] ${t.sub ? "" : "md:justify-start"}`}
                    >
                      {t.sub ? (
                        <span className="flex flex-col gap-0.5">
                          {t.name}
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-grey group-hover:text-ink">{t.sub}</span>
                        </span>
                      ) : (
                        t.name
                      )}
                      <span aria-hidden="true" className="text-grey group-hover:text-ink">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {!all && list.length > 3 && (
                <button type="button" onClick={() => setOpen((o) => ({ ...o, [g.key]: true }))} className="self-start text-[13px] font-bold text-ink underline decoration-[1.5px] underline-offset-[3px] md:hidden">
                  See all {list.length}
                </button>
              )}
            </section>
          );
        })}
        {!shown.length && <p className="m-0 border-t-2 border-ink py-8 text-base text-ink">{empty}</p>}
      </div>
    </div>
  );
}
