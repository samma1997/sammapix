"use client";

// Ricerca del menu (rebrand 2026): scrivi a parole tue o trascina un file.
// Tutto in locale sulla lista vera degli strumenti (lib/tools-metadata).
// Al clic (o trascinando un file sulla pagina) scende NavDrop: lasci il file, scegli cosa farci
// e il tool si apre con il file già dentro.
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { TOOLS } from "@/lib/tools-metadata";
import { getFavoriteSlugs, getRecentSlugs } from "@/lib/dashboard/tool-history";
import { keepFiles, setHandoff, useKeptFiles } from "@/lib/dashboard/file-handoff";

const NavDrop = dynamic(() => import("@/components/layout/NavDrop"), { ssr: false, loading: () => <div className="h-[112px]" /> });

export type Item = { name: string; desc: string; href: string; hay: string };

export const ITEMS: Item[] = Object.values(TOOLS).map((t) => ({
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
  combine: "merge",
  join: "merge",
  android: "apk",
  signature: "sign",
  movie: "video",
  clip: "video",
  // Italiano (Home /it e chi scrive in italiano)
  comprim: "compress",
  ridurre: "compress",
  riduci: "compress",
  "peso": "compress",
  alleggerisci: "compress",
  ridimension: "resize",
  converti: "convert",
  leggera: "compress",
  unisci: "merge",
  dividi: "split",
  ritaglia: "crop",
  ruota: "rotate",
  sfondo: "remove background",
  firma: "sign",
  sblocca: "unlock",
  apri: "open",
  metadati: "exif",
  filigrana: "watermark",
  trascrivi: "transcribe",
  estrai: "extract",
  testo: "text",
  tessera: "passport",
  ingrandisci: "upscale",
};

// Frasi che dicono da sole lo strumento giusto: vanno in cima, nell'ordine scritto.
const INTENTS: [RegExp, string[]][] = [
  [/\b(rename|rinomin\w*)/, ["ai-rename", "batchname"]],
  [/\b(audio|voice|video|speech|voce)\b.*\b(text|testo)\b|subtitle|sottotitol/, ["transcribe"]],
  [/\b(enlarge|bigger|upscal\w*|ingrand\w*)/, ["upscale", "photo-enhance"]],
  [/\b(blur|sfoca\w*|censor\w*|censur\w*|hide|nascond\w*)\b.*\b(face|faces|viso|visi|volto|volti|faccia|facce|plate|targa)\b/, ["blur-censor", "pixelate-image"]],
  [/\b(duplicat\w*|double|doppi\w*|same photos?)\b/, ["twinhunt"]],
  [/\bpdf\b.*\b(to|in|into|a)\b.*\b(jpg|jpeg|png|image|images|photo|foto|immagin\w*)\b/, ["pdf-to-image"]],
  [/\b(jpg|jpeg|png|image|images|photo|photos|foto|immagin\w*)\b.*\b(to|in|into|a)\b.*\bpdf\b/, ["jpg-to-pdf"]],
  [/\b(mirror|flip|specchi\w*|capovolg\w*)/, ["flip-image"]],
  [/^(rotate|ruota)( (photo|image|foto|immagine))?$/, ["rotate-image"]],
  [/\b(filters?|filtr[oi]|film look|lut)\b/, ["filmlab"]],
  [/\b(website|web ?site|sito( web)?)\b/, ["optimize-images", "weblift"]],
  [/\b(mute|muto|remove sound|no sound|senza audio|togli audio)\b/, ["mute-video"]],
  [/\b(mp3)\b/, ["extract-audio"]],
  [/^(make )?zip$/, ["zip-creator"]],
  [/\b(raw|cr2|cr3|nef|arw|dng)\b/, ["raw-converter"]],
];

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
  "a an the my me i to of in on and or for with from into want need how do can make get online free photo photos image images picture pictures pic pics file files foto immagine immagini una uno il lo la le gli di da per con come voglio gratis".split(" ")
);

export function searchTools(q: string, limit = 6, usual: string[] = []): { list: Item[]; fixed?: string; understood: string[] } {
  const query = q.toLowerCase().trim();
  if (!query) return { list: [], understood: [] };
  const boost: string[] = [];
  const understood: string[] = [];
  for (const [k, v] of Object.entries(SYNONYMS))
    if (query.includes(k)) { boost.push(...v.split(" ")); understood.push(`${k} → ${v}`); }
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
  const wanted = INTENTS.flatMap(([re, slugs]) => (re.test(query) ? slugs : []));
  if (wanted.length) fixed = undefined;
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
    const id = it.href.split("/").pop() || "";
    const rank = wanted.indexOf(id);
    if (rank >= 0) s += 100 - rank;
    // A parità di risultato passa davanti quello che usi di solito.
    if (s > 0 && usual.includes(id)) s += 0.5;
    return { it, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.it.name.length - b.it.name.length);
  return { list: scored.slice(0, limit).map((x) => x.it), fixed, understood };
}

const TRY = ["open rar", "compress jpg", "merge pdf"];
const TRY_IT = ["apri rar", "comprimi jpg", "unisci pdf"];

export default function NavSearch({ placeholder, variant = "nav", toHref }: { placeholder: string; variant?: "nav" | "hero" | "dash"; toHref?: (href: string) => string }) {
  const dash = variant === "dash";
  const hero = variant === "hero";
  const it = (usePathname() || "").startsWith("/it");
  const tt = (en: string, itText: string) => (it ? itText : en);
  const fileRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const files = useKeptFiles(); // resta qui anche cambiando pagina, finché non lo togli
  const [fresh, setFresh] = useState(false); // appena arrivato: Invio apre la prima azione
  const file = files[0] ?? null;
  const [dragMime, setDragMime] = useState<string | null>(null); // un file sta passando sopra la pagina
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // Nella dashboard: prima di scrivere si vedono gli ultimi tool usati, poi i preferiti.
  const [mine, setMine] = useState<string[]>([]);
  useEffect(() => {
    if (dash && open) setMine([...new Set([...getRecentSlugs().slice(0, 4), ...getFavoriteSlugs(), ...getRecentSlugs()])]);
  }, [dash, open]);
  const own = useMemo(
    () => mine.map((s) => ITEMS.find((i) => i.href.split("/").pop() === s)).filter((i): i is Item => !!i).slice(0, 6),
    [mine]
  );
  const empty = !q.trim();
  const take = useCallback((l: File[]) => { if (l.length) { keepFiles(l); setQ(""); setFresh(true); setOpen(true); } }, []);

  const res = useMemo(
    () => (empty ? (file ? { list: [], fixed: undefined } : { list: own, fixed: undefined }) : searchTools(q, 6, mine)),
    [q, file, empty, own, mine]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!hero && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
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
  }, [hero]);

  useEffect(() => setSel(0), [q, file]);

  // Un file trascinato sulla pagina fa scendere il pannello da solo. Se la pagina ha già il suo
  // posto per i file (un tool), quello ha la precedenza e qui conta solo la barra.
  useEffect(() => {
    if (hero) return;
    const hasFiles = (e: DragEvent) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
    const mine = () => !!boxRef.current?.offsetParent && !document.querySelector('main input[type="file"]:not([data-nav-file])');
    const onOver = (e: DragEvent) => {
      if (!hasFiles(e) || !mine()) return;
      e.preventDefault();
      setDragMime((m) => m ?? e.dataTransfer?.items[0]?.type ?? "");
    };
    const onLeave = (e: DragEvent) => { if (!e.relatedTarget) setDragMime(null); };
    // Dopo gli altri: il riquadro sotto il file deve ancora esserci quando lo riceve.
    const onEnd = () => setTimeout(() => setDragMime(null), 0);
    const onDropPage = (e: DragEvent) => {
      if (e.defaultPrevented || !hasFiles(e) || !mine()) return;
      e.preventDefault();
      take(Array.from(e.dataTransfer!.files));
    };
    window.addEventListener("dragover", onOver);
    window.addEventListener("dragleave", onLeave);
    window.addEventListener("drop", onEnd, true);
    window.addEventListener("drop", onDropPage);
    return () => {
      window.removeEventListener("dragover", onOver);
      window.removeEventListener("dragleave", onLeave);
      window.removeEventListener("drop", onEnd, true);
      window.removeEventListener("drop", onDropPage);
    };
  }, [hero, take]);

  useEffect(() => { if (!open) setFresh(false); }, [open]);

  const go = useCallback(
    (it?: Item) => {
      if (!it) return;
      setOpen(false);
      setQ("");
      if (files.length) setHandoff(files, it.href.split("/").pop() || "", true);
      router.push(toHref ? toHref(it.href) : it.href);
    },
    [router, toHref, files]
  );

  const pick = useCallback(
    (slug: string, list: File[]) => {
      setHandoff(list, slug);
      setOpen(false);
      setQ("");
      setDragMime(null);
      router.push(toHref ? toHref(`/tools/${slug}`) : `/tools/${slug}`);
    },
    [router, toHref]
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.nativeEvent.stopPropagation(); // il file è per la ricerca, non per il tool della pagina
    take(Array.from(e.dataTransfer.files));
  };

  return (
    <div ref={boxRef} className={`relative w-full ${hero ? "flex max-w-[760px] flex-col" : dash ? "" : "max-w-[520px]"}`} onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
      <label
        className={
          hero
            ? "group flex h-[58px] items-center gap-3 rounded-[14px] bg-white pl-4 pr-2 text-ink shadow-[inset_0_0_0_2px_#0A0A0A] transition-shadow duration-200 hover:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_4px_#CCFF4D] focus-within:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_4px_#CCFF4D] md:h-[72px] md:pl-[22px]"
            : dash
              ? "flex h-[46px] items-center gap-2.5 rounded-xl bg-white px-4 text-[15px] text-[#737373] shadow-[inset_0_0_0_1.5px_#0A0A0A] focus-within:shadow-[inset_0_0_0_1.5px_#0A0A0A,0_0_0_4px_#CCFF4D]"
              : "flex h-11 items-center gap-2.5 rounded-[10px] bg-paper px-3.5 text-sm text-[#8A8A85] focus-within:shadow-[inset_0_0_0_1.5px_#0A0A0A]"
        }
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        {file && (
          <span className={`inline-flex min-w-0 shrink items-center gap-1 rounded-md bg-lime pl-2 font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] ${hero ? "h-10 max-w-[45%] text-sm" : "h-8 max-w-[48%] text-[13px]"}`}>
            <span className="truncate">{file.name}</span>
            {files.length > 1 && <span className="shrink-0">+{files.length - 1}</span>}
            <button
              type="button"
              aria-label={tt(`Remove ${file.name}`, `Togli ${file.name}`)}
              onClick={(e) => { e.preventDefault(); keepFiles([]); setFresh(false); inputRef.current?.focus(); }}
              className="inline-flex h-8 w-7 shrink-0 items-center justify-center text-base leading-none hover:text-grey"
            >
              ×
            </button>
          </span>
        )}
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, res.list.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === "Enter") {
              if (file && empty) boxRef.current?.querySelector<HTMLButtonElement>("[data-first-action]")?.click();
              else go(res.list[sel]);
            }
            if (e.key === "Escape") { setOpen(false); inputRef.current?.blur(); }
          }}
          placeholder={file ? tt("What now?", "E adesso?") : placeholder}
          aria-label={tt("Search tools", "Cerca strumenti")}
          className={`min-w-0 flex-1 bg-transparent text-ink outline-none ${hero ? "text-base font-medium placeholder:text-ink md:text-lg" : "placeholder:text-[#8A8A85]"}`}
        />
        {hero && !q && !file && (
          <span aria-hidden="true" className="relative hidden h-[22px] w-[150px] font-mono text-sm text-[#8A8A85] lg:block">
            {(it ? TRY_IT : TRY).map((t, i) => (
              <span key={t} className="hero-try absolute left-0 top-0 whitespace-nowrap" style={{ animationDelay: `${i * 3}s` }}>{tt("try", "prova")} “{t}”</span>
            ))}
          </span>
        )}
        {hero && (
          <>
            <input
              ref={fileRef}
              type="file"
              multiple
              data-nav-file=""
              className="hidden"
              onChange={(e) => {
                take(Array.from(e.target.files ?? []));
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="hidden h-14 shrink-0 items-center gap-2 rounded-[10px] bg-ink px-[22px] text-base font-bold text-white transition-transform duration-200 [transition-timing-function:cubic-bezier(.32,.72,0,1)] active:scale-[.97] md:inline-flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 16V4M6 10l6-6 6 6M4 20h16" /></svg>
              {tt("Choose file", "Scegli file")}
            </button>
          </>
        )}
        <kbd className={hero ? "hidden" : "hidden rounded-[5px] bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-grey shadow-[inset_0_0_0_1px_#DADAD2] lg:inline"}>⌘K</kbd>
      </label>

      {hero && (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="order-first mb-2.5 flex h-[58px] w-full items-center justify-center gap-2.5 rounded-xl bg-ink text-[17px] font-bold text-white md:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 16V4M6 10l6-6 6 6M4 20h16" /></svg>
          {tt("Choose a file", "Scegli un file")}
        </button>
      )}
      {dragMime !== null && <div aria-hidden="true" className="nav-scrim pointer-events-none fixed inset-x-0 bottom-0 top-14 z-40 bg-ink/40 lg:top-[72px]" />}
      {(dragMime !== null || (open && (!empty || !!file || !hero))) && (
        <div className={`absolute left-0 right-0 z-50 text-left ${hero ? "top-[134px] md:top-[80px]" : "top-[52px]"} nav-drop max-h-[calc(100dvh-130px)] overflow-y-auto rounded-2xl bg-white shadow-[inset_0_0_0_2px_#0A0A0A,0_18px_40px_rgba(0,0,0,0.12)]`}>
          {(empty || dragMime !== null) && (
            <NavDrop
              it={it}
              files={dragMime !== null ? [] : files}
              dragMime={dragMime}
              popular={!own.length}
              fresh={fresh}
              onFiles={take}
              onPick={pick}
              to={toHref}
              onClose={() => setOpen(false)}
            />
          )}
          {empty && !file && own.length > 0 && dragMime === null && (
            <p className="m-0 border-y border-hair px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Your tools</p>
          )}
          {res.fixed && (
            <p className="border-b border-hair px-4 py-2.5 text-[13px] text-grey">
              {tt("Showing results for", "Risultati per")} <b className="text-ink">{res.fixed}</b>
            </p>
          )}
          {dragMime !== null || (empty && (file || !own.length)) ? null : res.list.length === 0 ? (
            <p className="px-4 py-4 text-sm text-grey">{tt("No tool found. Try other words, or see all tools.", "Nessuno strumento trovato. Prova altre parole o guarda tutti gli strumenti.")}</p>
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
          {dragMime === null && res.list.length > 0 && <div className="flex gap-4 border-t border-hair px-4 py-2.5 font-mono text-[11px] text-grey">
            <span>↑ ↓ {tt("move", "sposta")}</span><span>↵ {tt("open", "apri")}</span><span>esc {tt("close", "chiudi")}</span>
          </div>}
        </div>
      )}
    </div>
  );
}
