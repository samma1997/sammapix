"use client";

// Pannello che scende dalla ricerca: lascia un file, poi scegli cosa farci.
// Il tool scelto si apre con il file già dentro (lib/dashboard/file-handoff): il file passa
// solo nella memoria di questa scheda. Qui si leggono soltanto nome, tipo e peso.
// Caricato a parte da NavSearch, solo quando la ricerca si apre.
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PixelIcon from "@/components/brand/PixelIcon";
import { searchTools } from "@/components/layout/NavSearch";
import { TOOL_COUNT } from "@/lib/constants";
import { dashTool, describeFile, fileSize, toolIcon, type FileAction } from "@/lib/dashboard/dash-tools";

const EASE = "ease-[cubic-bezier(.32,.72,0,1)]";
const MONO = "font-mono text-[11px] font-bold uppercase tracking-[0.06em]";

// Gli strumenti più cercati del sito (dati Google, dicembre 2026).
const POPULAR: [string, string, string][] = [
  ["unrar", "Open a RAR", "Apri un RAR"],
  ["compress", "Compress photos", "Comprimi foto"],
  ["croproatio", "Crop a photo", "Ritaglia una foto"],
  ["iso-extractor", "Open an ISO", "Apri una ISO"],
  ["twinhunt", "Find duplicate photos", "Trova foto doppie"],
  ["pdf-merge", "Join PDFs", "Unisci PDF"],
];

const IT: Record<string, string> = {
  "Make it smaller": "Rendilo più leggero",
  "Resize it": "Ridimensiona",
  "Crop it": "Ritaglia",
  "Get it ready for the web": "Preparalo per il web",
  "Remove location & EXIF": "Togli posizione ed EXIF",
  "Rename it with AI": "Rinomina con l'AI",
  "Convert to JPG": "Converti in JPG",
  "Turn it into a PNG": "Trasforma in PNG",
  "Turn it into an MP4": "Trasforma in MP4",
  "Join with other PDFs": "Unisci ad altri PDF",
  "Split the pages": "Dividi le pagine",
  "Turn pages into images": "Pagine in immagini",
  "Sign it": "Firma",
  "Add a password": "Metti una password",
  "Cut a part": "Taglia una parte",
  "Turn it into a GIF": "Trasforma in GIF",
  "Take the audio out": "Estrai l'audio",
  "Mute it": "Togli l'audio",
  "Turn speech into text": "Trascrivi il parlato",
  "Open it": "Apri",
  "Turn it into a ZIP": "Trasforma in ZIP",
  "Turn it into a PDF": "Trasforma in PDF",
  "Convert it": "Converti",
  "Format and check it": "Formatta e controlla",
  "Look at it in 3D": "Guardalo in 3D",
};

// Mentre trascini il browser dice solo il tipo, non il nome: bastano questi.
const MIME: Record<string, string> = {
  "application/pdf": "pdf", "image/heic": "heic", "image/heif": "heic", "image/svg+xml": "svg", "image/gif": "gif", "image/tiff": "tiff",
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "application/json": "json", "text/plain": "txt",
  "application/vnd.rar": "rar", "application/x-rar-compressed": "rar", "application/x-7z-compressed": "7z",
  "application/vnd.android.package-archive": "apk", "application/java-archive": "jar",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
export function extFromMime(m: string): string {
  return MIME[m] ?? (m.startsWith("video/") ? "mp4" : m.startsWith("audio/") ? "mp3" : "");
}

function actionsFor(name: string): FileAction[] {
  const info = describeFile(name);
  if (info.type) return info.type.actions;
  // Gli ZIP si aprono già da soli su ogni computer: meglio nessun consiglio che uno sbagliato.
  if (!info.ext || info.ext === "zip") return [];
  return searchTools(info.ext).list
    .filter((t) => t.name.toLowerCase().split(/[^a-z0-9]+/).includes(info.ext))
    .map((t) => ({ title: t.name, slug: t.href.split("/").pop() || "" }));
}

type Props = {
  it: boolean;
  files: File[];
  dragMime: string | null; // non nullo = un file sta passando sopra la pagina
  popular: boolean;
  fresh: boolean; // file appena arrivato
  onFiles: (f: File[]) => void;
  onPick: (slug: string, files: File[]) => void;
  onClose: () => void;
  to?: (href: string) => string; // nella dashboard i tool si aprono dentro la dashboard
};

export default function NavDrop({ it, files, dragMime, popular, fresh, onFiles, onPick, onClose, to = (h) => h }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const firstAction = useRef<HTMLButtonElement>(null);
  const [over, setOver] = useState<string | null>(null); // "zone" oppure lo slug sotto il file
  const tt = (en: string, itText: string) => (it ? itText : en);
  const first = files[0];

  // Con un file appena scelto, Invio apre subito l'azione più comune.
  useEffect(() => { if (first && fresh) firstAction.current?.focus({ preventScroll: true }); }, [first, fresh]);
  useEffect(() => { if (dragMime === null) setOver(null); }, [dragMime]);

  const picker = (
    <input
      ref={input} type="file" multiple data-nav-file="" className="hidden"
      onChange={(e) => { const l = Array.from(e.target.files ?? []); if (l.length) onFiles(l); e.target.value = ""; }}
    />
  );

  const tiles = (list: FileAction[], drop: boolean) => (
    <div className="grid gap-2 sm:grid-cols-2">
      {list.map((a, i) => {
        const on = drop ? over === a.slug : i === 0;
        return (
          <button
            key={a.slug}
            ref={i === 0 && !drop ? firstAction : undefined}
            data-first-action={i === 0 && !drop ? "" : undefined}
            type="button"
            onClick={() => onPick(a.slug, files)}
            onDragOver={(e) => { e.preventDefault(); setOver(a.slug); }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              e.nativeEvent.stopPropagation();
              const l = Array.from(e.dataTransfer.files);
              if (l.length) onPick(a.slug, l);
            }}
            className={`group flex min-h-[56px] items-center gap-3 rounded-xl p-2.5 text-left shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-[transform,background-color,color] duration-200 ${EASE} active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${on ? "bg-ink text-white" : "bg-white text-ink hover:bg-ink hover:text-white"}`}
          >
            <span className="pointer-events-none inline-flex h-9 w-9 shrink-0 items-center justify-center bg-lime"><PixelIcon kind={toolIcon(a.slug)} size={20} /></span>
            <span className="pointer-events-none flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-sm font-bold leading-tight">{it ? IT[a.title] ?? a.title : a.title}</span>
              <span className={`truncate text-xs ${on ? "text-[#A3A3A3]" : "text-grey group-hover:text-[#A3A3A3]"}`}>{dashTool(a.slug)?.name}</span>
            </span>
            <span aria-hidden="true" className="pointer-events-none pr-1 text-sm">→</span>
          </button>
        );
      })}
    </div>
  );

  if (first) {
    const info = describeFile(first.name);
    const actions = actionsFor(first.name);
    return (
      <div className="flex flex-col gap-3.5 p-4" aria-live="polite">
        {picker}
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-lime shadow-[inset_0_0_0_1.5px_#0A0A0A]"><PixelIcon kind={info.type?.icon ?? "app"} size={24} /></span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate text-sm font-bold text-ink">{first.name}</span>
            <span className="text-xs text-grey">{fileSize(files.reduce((n, f) => n + f.size, 0))}{files.length > 1 ? ` · ${files.length} ${tt("files", "file")}` : ""}</span>
          </span>
          <button type="button" onClick={() => input.current?.click()} className="shrink-0 text-[13px] font-bold text-ink underline underline-offset-4">{tt("Change", "Cambia")}</button>
        </div>
        <p className="m-0 font-display text-xl font-bold tracking-[-0.035em] text-ink">
          {actions.length ? tt("What do you want to do with it?", "Che cosa vuoi farci?") : tt("We have no tool for this kind of file yet.", "Non abbiamo ancora uno strumento per questo tipo di file.")}
        </p>
        {actions.length > 0 && tiles(actions, false)}
        <p className="m-0 text-[13px] text-grey">
          {actions.length > 0 && <>{tt("Your file stays on this device until you pick a tool.", "Il file resta sul tuo dispositivo finché non scegli uno strumento.")} </>}
          <Link href={to("/tools")} onClick={onClose} className="font-bold text-ink underline underline-offset-2">{tt(`See all ${TOOL_COUNT} tools`, `Vedi tutti i ${TOOL_COUNT} strumenti`)}</Link>
        </p>
      </div>
    );
  }

  const ext = dragMime ? extFromMime(dragMime) : "";
  const targets = ext ? actionsFor(`x.${ext}`).slice(0, 4) : [];
  const zone = over === "zone";
  return (
    <div className="flex flex-col gap-3.5 p-4">
      {picker}
      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver("zone"); }}
        onDragLeave={() => setOver(null)}
        className={`group flex w-full items-center gap-4 rounded-xl p-4 text-left shadow-[inset_0_0_0_2px_#0A0A0A] transition-colors duration-200 ${EASE} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${zone ? "bg-ink text-white" : "bg-lime text-ink hover:bg-ink hover:text-white"} ${dragMime !== null ? "py-7" : ""}`}
      >
        <span className={`pointer-events-none inline-flex h-12 w-12 shrink-0 items-center justify-center ${zone ? "bg-lime" : "bg-ink group-hover:bg-lime [&_path]:fill-lime group-hover:[&_path]:fill-ink"}`}><PixelIcon kind="dl" size={26} /></span>
        <span className="pointer-events-none flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-display text-xl font-bold leading-none tracking-[-0.035em]">
            {dragMime !== null ? (zone ? tt("Let go.", "Lascialo.") : tt("Drop it here", "Lascialo qui")) : (
              <><span className="md:hidden">{tt("Choose a file", "Scegli un file")}</span><span className="hidden md:inline">{tt("Drop a file here", "Trascina qui un file")}</span></>
            )}
          </span>
          <span className="text-[13px] leading-snug">{tt("We show what you can do with it.", "Ti mostriamo che cosa puoi farci.")}</span>
        </span>
        {dragMime === null && <span className="pointer-events-none hidden shrink-0 text-sm font-bold underline underline-offset-4 md:inline">{tt("Choose file", "Scegli file")}</span>}
      </button>
      {targets.length > 0 && (
        <>
          <p className={`m-0 text-grey ${MONO}`}>{tt("Or drop it straight on", "Oppure lascialo direttamente su")}</p>
          {tiles(targets, true)}
        </>
      )}
      {popular && dragMime === null && (
        <div className="flex flex-col gap-2">
          <p className={`m-0 text-grey ${MONO}`}>{tt("Most used", "Più usati")}</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR.map(([slug, en, itText]) => (
              <Link key={slug} href={to(`/tools/${slug}`)} prefetch={false} onClick={onClose} className="inline-flex min-h-[36px] items-center rounded-full bg-white px-3 text-[13px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime">
                {tt(en, itText)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
