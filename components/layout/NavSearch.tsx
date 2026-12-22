"use client";

// Ricerca del menu (rebrand 2026): scrivi a parole tue o trascina un file.
// Tutto in locale sulla lista vera degli strumenti (lib/tools-metadata).
// Il file trascinato NON viene caricato: si legge solo nome e tipo.
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TOOLS } from "@/lib/tools-metadata";

type Item = { name: string; desc: string; href: string; hay: string };

const ITEMS: Item[] = Object.values(TOOLS).map((t) => ({
  name: t.name,
  desc: t.shortDesc,
  href: t.slug,
  hay: `${t.name} ${t.shortDesc} ${t.id}`.toLowerCase(),
}));

// Parole comuni -> parole che compaiono nei nomi degli strumenti.
const SYNONYMS: Record<string, string> = {
  smaller: "compress",
  lighter: "compress",
  shrink: "compress",
  reduce: "compress",
  "file size": "compress",
  background: "remove background",
  bg: "background",
  unzip: "zip",
  iphone: "heic",
  metadata: "exif",
  gps: "exif",
  bigger: "upscale",
};

function lev(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

const VOCAB = Array.from(new Set(ITEMS.flatMap((i) => i.hay.split(/[^a-z0-9]+/)).filter((w) => w.length > 2)));

// Parole generiche: non dicono quale strumento serve.
const STOP = new Set(
  "a an the my me i to of in on and or for with from into want need how do can make get online free photo photos image images picture pictures pic pics file files".split(" ")
);

function search(q: string): { list: Item[]; fixed?: string } {
  const query = q.toLowerCase().trim();
  if (!query) return { list: [] };
  const boost: string[] = [];
  for (const [k, v] of Object.entries(SYNONYMS)) if (query.includes(k)) boost.push(...v.split(" "));
  let fixed: string | undefined;
  const words = query
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP.has(w) && !(w in SYNONYMS))
    .map((w) => {
      // Correzione errori solo per parole che non esistono nei nomi degli strumenti.
      if (w.length < 4 || VOCAB.includes(w)) return w;
      let best = w, bd = 3;
      for (const v of VOCAB) {
        const d = lev(w, v);
        if (d < bd || (d === bd && best !== w && Math.abs(v.length - w.length) < Math.abs(best.length - w.length))) { bd = d; best = v; }
      }
      if (best !== w) fixed = best;
      return best;
    });
  const score = (it: Item, w: string, weight: number) => {
    const id = it.href.split("/").pop() || "";
    if (id === w) return 5 * weight;
    if (it.name.toLowerCase().includes(w)) return 3 * weight;
    return it.hay.includes(w) ? weight : 0;
  };
  const scored = ITEMS.map((it) => {
    let s = 0;
    for (const w of words) s += score(it, w, 1);
    for (const w of boost) s += score(it, w, 2);
    return { it, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.it.name.length - b.it.name.length);
  return { list: scored.slice(0, 6).map((x) => x.it), fixed };
}

function forFile(name: string): Item[] {
  const ext = (name.split(".").pop() || "").toLowerCase();
  const key = ext === "jpeg" ? "jpg" : ext;
  return ITEMS.filter((i) => i.hay.includes(key)).slice(0, 6);
}

export default function NavSearch({ placeholder }: { placeholder: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const res = useMemo(() => (file ? { list: forFile(file.name) } : search(q)), [q, file]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, []);

  useEffect(() => setSel(0), [q, file]);

  const go = useCallback(
    (it?: Item) => {
      if (!it) return;
      setOpen(false);
      setQ("");
      setFile(null);
      router.push(it.href);
    },
    [router]
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) { setFile({ name: f.name, size: f.size }); setOpen(true); }
  };

  return (
    <div ref={boxRef} className="relative w-full max-w-[520px]" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
      <label className="flex h-11 items-center gap-2.5 rounded-[10px] bg-paper px-3.5 text-sm text-[#8A8A85] focus-within:shadow-[inset_0_0_0_1.5px_#0A0A0A]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        <input
          ref={inputRef}
          value={file ? file.name : q}
          onChange={(e) => { setFile(null); setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, res.list.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === "Enter") go(res.list[sel]);
            if (e.key === "Escape") { setOpen(false); inputRef.current?.blur(); }
          }}
          placeholder={placeholder}
          aria-label="Search tools"
          className="min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-[#8A8A85]"
        />
        <kbd className="hidden rounded-[5px] bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-grey shadow-[inset_0_0_0_1px_#DADAD2] lg:inline">⌘K</kbd>
      </label>

      {open && (q || file) && (
        <div className="absolute left-0 right-0 top-[52px] z-50 overflow-hidden rounded-2xl bg-white shadow-[inset_0_0_0_2px_#0A0A0A,0_18px_40px_rgba(0,0,0,0.12)]">
          {file && (
            <p className="border-b border-hair px-4 py-3 text-sm text-grey">
              <span className="font-mono text-[11px] font-bold uppercase text-ink">{file.name.split(".").pop()}</span>{" "}
              · {(file.size / 1048576).toFixed(1)} MB. Pick what to do with it.
            </p>
          )}
          {res.fixed && (
            <p className="border-b border-hair px-4 py-2.5 text-[13px] text-grey">
              Showing results for <b className="text-ink">{res.fixed}</b>
            </p>
          )}
          {res.list.length === 0 ? (
            <p className="px-4 py-4 text-sm text-grey">No tool found. Try other words, or see all tools.</p>
          ) : (
            <ul role="listbox">
              {res.list.map((it, i) => (
                <li key={it.href}>
                  <button
                    type="button"
                    onMouseEnter={() => setSel(i)}
                    onClick={() => go(it)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left ${i === sel ? "bg-lime" : ""}`}
                  >
                    <span className="flex-1">
                      <span className="block text-[15px] font-bold text-ink">{it.name}</span>
                      <span className="block text-[13px] text-grey">{it.desc}</span>
                    </span>
                    {i === sel && <span className="font-mono text-xs font-bold text-ink">↵</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="flex gap-4 border-t border-hair px-4 py-2.5 font-mono text-[11px] text-grey">
            <span>↑ ↓ move</span><span>↵ open</span><span>esc close</span>
          </div>
        </div>
      )}
    </div>
  );
}
