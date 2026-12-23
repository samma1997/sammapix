"use client";

// Home · 02 tool (rebrand 2026, tavola canvas "Home · 02 tool · D · Ricerca + filtri").
// Senza ricerca mostra i 30 strumenti scelti nella tavola; scrivendo cerca tra TUTTI
// gli strumenti con la stessa ricerca del menu (components/layout/NavSearch).
import React, { useEffect, useMemo, useState } from "react";
import Link from "@/components/ui/HoverLink";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import { ITEMS, searchTools, type Item } from "@/components/layout/NavSearch";
import { TOOL_COUNT } from "@/lib/constants";

type Kind = Extract<PixelKind, "arch" | "img" | "pdf" | "vid" | "app">;
const TAG: Record<Kind, string> = { arch: "ARCHIVE", img: "IMAGE", pdf: "PDF", vid: "VIDEO", app: "APP / DISK" };
const TAG_IT: Record<Kind, string> = { arch: "ARCHIVIO", img: "IMMAGINE", pdf: "PDF", vid: "VIDEO", app: "APP / DISCO" };
const FILTER_IT: Record<string, string> = { all: "Tutti", arch: "Archivi", img: "Immagini", pdf: "PDF", vid: "Video", app: "App e dischi" };
// Nomi italiani dei 30 strumenti scelti (stesso ordine di PICKS).
const PICK_IT: Record<string, string> = {
  unrar: "Apri RAR", "open-7z": "Apri 7Z", "tar-gz": "Apri tar.gz", "rar-to-zip": "Da RAR a ZIP", "7z-to-zip": "Da 7Z a ZIP", "zip-creator": "Crea uno ZIP",
  compress: "Comprimi immagine", heic: "Da HEIC a JPG", webp: "Convertitore WebP", "png-to-jpg": "Da PNG a JPG", resizepack: "Ridimensiona in blocco", croproatio: "Ritaglia e proporzioni",
  "pdf-merge": "Unisci PDF", "pdf-compress": "Comprimi PDF", "pdf-split": "Dividi PDF", "pdf-to-image": "Da PDF a immagine", "pdf-sign": "Firma PDF", "pdf-unlock": "Sblocca PDF",
  "compress-video": "Comprimi video", "convert-video": "Converti video", "resize-video": "Ridimensiona video", "gif-to-mp4": "Da GIF a MP4", "apk-extractor": "Estrai APK", "ipa-extractor": "Estrai IPA",
  "iso-extractor": "Estrai ISO", "minecraft-extractor": "File di Minecraft", "raw-converter": "Convertitore RAW", "rotate-image": "Ruota immagine", "jpg-to-pdf": "Da JPG a PDF", "pdf-rotate": "Ruota PDF",
  "open-cab": "Apri CAB", "qr-code-generator": "Genera codice QR",
};
const FILTERS: { k: Kind | "all"; label: string }[] = [
  { k: "all", label: "All" },
  { k: "arch", label: "Archives" },
  { k: "img", label: "Images" },
  { k: "pdf", label: "PDF" },
  { k: "vid", label: "Video" },
  { k: "app", label: "Apps & disks" },
];

const ARCH = ["unrar", "open-7z", "zip-creator", "tar-gz", "rar-to-zip", "7z-to-zip", "tar-to-zip", "extract-jar", "open-gz", "open-xz", "open-cab"];
const VID = ["compress-video", "convert-video", "video-to-gif", "mute-video", "resize-video", "trim-video", "extract-audio", "gif-to-mp4", "ai-label-video", "transcribe"];
const APP = ["apk-extractor", "ipa-extractor", "iso-extractor", "minecraft-extractor", "3d-viewer", "qr-code-generator", "qr-code-reader", "barcode-generator", "barcode-reader", "hash-generator", "url-encode-decode", "password-generator", "json-formatter"];

const idOf = (it: Item) => it.href.split("/").pop() || "";
function kindOf(it: Item): Kind {
  const id = idOf(it);
  if (ARCH.includes(id)) return "arch";
  if (VID.includes(id)) return "vid";
  if (APP.includes(id)) return "app";
  if (id.includes("pdf") || id === "extract-document") return "pdf";
  return "img";
}

// I 30 della tavola, nello stesso ordine, con il nome scritto nella tavola.
const PICKS: [string, string][] = [
  ["unrar", "Open RAR"], ["open-7z", "Open 7Z"], ["tar-gz", "Open tar.gz"], ["rar-to-zip", "RAR to ZIP"],
  ["7z-to-zip", "7Z to ZIP"], ["zip-creator", "Create a ZIP"], ["compress", "Compress image"], ["heic", "HEIC to JPG"],
  ["webp", "WebP converter"], ["png-to-jpg", "PNG to JPG"], ["resizepack", "Batch resize"], ["croproatio", "Crop & ratio"],
  ["pdf-merge", "Merge PDF"], ["pdf-compress", "Compress PDF"], ["pdf-split", "Split PDF"], ["pdf-to-image", "PDF to image"],
  ["pdf-sign", "Sign PDF"], ["pdf-unlock", "Unlock PDF"], ["compress-video", "Compress video"], ["convert-video", "Convert video"],
  ["resize-video", "Resize video"], ["gif-to-mp4", "GIF to MP4"], ["apk-extractor", "APK extractor"], ["ipa-extractor", "IPA extractor"],
  ["iso-extractor", "ISO extractor"], ["minecraft-extractor", "Minecraft files"], ["raw-converter", "RAW converter"], ["rotate-image", "Rotate image"],
  ["jpg-to-pdf", "JPG to PDF"], ["pdf-rotate", "Rotate PDF"], ["open-cab", "CAB opener"], ["qr-code-generator", "QR code generator"],
];
const BY_ID = new Map(ITEMS.map((it) => [idOf(it), it]));
const PICKED = PICKS.flatMap(([id, label]) => {
  const it = BY_ID.get(id);
  return it ? [{ ...it, name: label }] : [];
});

export default function HomeTools({ it: itLang = false }: { it?: boolean }) {
  const [f, setF] = useState<Kind | "all">("all");
  const [q, setQ] = useState("");
  const [short, setShort] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 767px)");
    const on = () => setShort(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  const { list, hint } = useMemo(() => {
    const query = q.trim();
    if (query) {
      const r = searchTools(query, 40);
      const l = r.list.filter((it) => f === "all" || kindOf(it) === f).slice(0, 16);
      const notes = [...r.understood, ...(r.fixed ? [`showing results for ${r.fixed}`] : [])];
      return { list: l, hint: itLang
        ? `${l.length} ${l.length === 1 ? "strumento" : "strumenti"}${notes.length ? " · capito: " + notes.join(", ") : ""}`
        : `${l.length} ${l.length === 1 ? "tool" : "tools"}${notes.length ? " · understood: " + notes.join(", ") : ""}` };
    }
    if (f === "all") return { list: itLang ? PICKED.map((p) => ({ ...p, name: PICK_IT[idOf(p)] ?? p.name })) : PICKED, hint: "" };
    return { list: ITEMS.filter((it) => kindOf(it) === f).slice(0, 16), hint: "" };
  }, [q, f, itLang]);

  return (
    <section className="bg-white pb-10 pt-9 text-ink md:px-14 md:py-[88px]">
      <h2 className="mx-[18px] mb-4 font-display text-[32px] font-bold leading-none tracking-[-0.04em] md:mx-0 md:mb-7 md:text-[52px] md:tracking-[-0.045em]">
        {itLang ? `${TOOL_COUNT} strumenti. Scegli il tuo.` : `${TOOL_COUNT} tools. Pick yours.`}
      </h2>

      <div className="sticky top-14 z-10 bg-white px-[18px] pb-3 md:static md:p-0">
        <label className="flex h-14 items-center gap-3.5 rounded-[14px] bg-white px-4 shadow-[inset_0_0_0_2px_#0A0A0A] transition-shadow duration-200 focus-within:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_4px_#CCFF4D] md:h-[68px] md:px-[22px]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={itLang
              ? (short ? "Cerca o scrivi cosa ti serve" : "Cerca uno strumento o scrivi cosa ti serve, es. “rendi la foto più leggera”")
              : (short ? "Search or say what you need" : "Search a tool or say what you need — e.g. “make photo smaller”")}
            aria-label={itLang ? "Cerca strumenti" : "Search tools"}
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium outline-none placeholder:text-[#8A8A85] md:text-lg"
          />
        </label>
        <p aria-live="polite" className="m-0 mt-3 min-h-6 text-[15px] text-grey">{hint}</p>
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto px-[18px] md:mb-7 md:mt-1 md:flex-wrap md:gap-2.5 md:overflow-visible md:px-0">
        {FILTERS.map(({ k, label }) => (
          <button
            key={k}
            type="button"
            onClick={() => setF(k)}
            aria-pressed={f === k}
            className={`inline-flex h-10 shrink-0 items-center gap-2.5 rounded-full px-3.5 text-sm font-semibold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 md:h-12 md:px-[18px] md:text-[15px] ${f === k ? "bg-ink text-white" : "bg-white text-ink hover:bg-paper"}`}
          >
            {k !== "all" && (
              <span className={`inline-flex ${f === k ? "bg-white p-[3px]" : ""}`}>
                <PixelIcon kind={k} size={18} className="md:h-[27px] md:w-[27px]" />
              </span>
            )}
            {itLang ? FILTER_IT[k] : label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="mx-[18px] py-10 text-lg md:mx-0">{itLang ? "Ancora nessuno strumento per questo. Prova “comprimi”, “rar” o “pdf”." : "No tool for that yet. Try “compress”, “rar” or “pdf”."}</p>
      ) : (
        <>
          {/* Computer: griglia a 4 con linee nere */}
          <div className="hidden grid-cols-4 border-l border-t border-ink md:grid">
            {list.map((it) => {
              const k = kindOf(it);
              return (
                <Link key={it.href} href={it.href} className="group flex items-center gap-3.5 border-b border-r border-ink p-[18px] transition-colors duration-150 hover:bg-lime">
                  <PixelIcon kind={k} size={27} />
                  <span className="flex flex-col gap-1">
                    <span className="text-[17px] font-bold">{it.name}</span>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-grey">{(itLang ? TAG_IT : TAG)[k]}</span>
                  </span>
                </Link>
              );
            })}
          </div>
          {/* Telefono: elenco */}
          <div className="mx-[18px] border-t-2 border-ink md:hidden">
            {list.slice(0, q ? 16 : 9).map((it) => (
              <Link key={it.href} href={it.href} className="flex items-center gap-3 border-b border-[#D9D9D2] px-1 py-3 text-[15px] font-semibold">
                <PixelIcon kind={kindOf(it)} size={18} />
                <span className="flex-1">{it.name}</span>→
              </Link>
            ))}
          </div>
        </>
      )}

      <Link href="/tools" className="mx-[18px] mt-4 flex h-[52px] items-center justify-between rounded-xl px-4 text-[15px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] md:mx-0 md:mt-5 md:inline-flex md:h-auto md:rounded-none md:px-0 md:underline md:decoration-2 md:underline-offset-4 md:shadow-none">
        <span className="md:hidden">{itLang ? `Mostra tutti i ${TOOL_COUNT}` : `Show all ${TOOL_COUNT}`}</span>
        <span className="hidden md:inline">{itLang ? `Vedi tutti i ${TOOL_COUNT} strumenti` : `See all ${TOOL_COUNT} tools`}</span>
        <span className="md:hidden">→</span>
      </Link>
    </section>
  );
}
