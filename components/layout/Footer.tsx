import React from "react";
import Link from "@/components/ui/HoverLink";
import { counterpartPath } from "@/lib/i18n-routes";
import { Logo, Wordmark } from "@/components/brand/Brand";
import { TOOL_COUNT } from "@/lib/constants";

// Footer (rebrand 2026, tavola canvas "Home · 06 faq + footer · C · Footer gigante").

type L = { href: string; label: string };

const ALL_TOOLS = `All ${TOOL_COUNT} tools →`;

const COLS: { title: string; links: L[] }[] = [
  {
    title: "Tools",
    links: [
      { href: "/tools/compress", label: "Compress" },
      { href: "/tools/webp", label: "WebP Convert" },
      { href: "/tools/heic", label: "HEIC Converter" },
      { href: "/tools/ai-rename", label: "AI Rename" },
      { href: "/tools/exif", label: "EXIF Remover" },
      { href: "/tools/filmlab", label: "Film Filters" },
      { href: "/tools/stampit", label: "Watermark" },
      { href: "/tools/croproatio", label: "Crop & Ratio" },
      { href: "/tools/twinhunt", label: "Find Duplicates" },
      { href: "/tools/geosort", label: "Sort by Location" },
      { href: "/tools/travelmap", label: "Photo Map" },
      { href: "/tools/resizepack", label: "Batch Resize" },
      { href: "/tools/cull", label: "Cull" },
      { href: "/tools/unrar", label: "Open RAR" },
      { href: "/tools/pdf-merge", label: "Merge PDF" },
      { href: "/tools", label: ALL_TOOLS },
    ],
  },
  {
    title: "Convert",
    links: [
      { href: "/convert/heic-to-jpg", label: "HEIC to JPG" },
      { href: "/convert/png-to-webp", label: "PNG to WebP" },
      { href: "/convert/jpg-to-webp", label: "JPG to WebP" },
      { href: "/tools/gif-to-mp4", label: "GIF to MP4" },
      { href: "/tools/zip-creator", label: "Folder to ZIP" },
      { href: "/compress-to", label: "Compress to Size" },
      { href: "/convert", label: "All converters →" },
    ],
  },
  {
    title: "Resize for social",
    links: [
      { href: "/resize/instagram", label: "Instagram" },
      { href: "/resize/whatsapp", label: "WhatsApp" },
      { href: "/resize/tiktok", label: "TikTok" },
      { href: "/resize/youtube-thumbnail", label: "YouTube" },
      { href: "/crop", label: "Crop by Ratio" },
      { href: "/resize", label: "All sizes →" },
    ],
  },
  {
    title: "Combos",
    links: [
      { href: "/tools/optimize-images", label: "Optimize images" },
      { href: "/tools/resize-compress", label: "Resize + compress" },
      { href: "/tools/strip-exif-compress", label: "Strip EXIF + compress" },
      { href: "/tools/crop-resize", label: "Crop + resize" },
      { href: "/combos", label: "All combos →" },
    ],
  },
  {
    title: "SammaPix",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/blog", label: "Blog" },
      { href: "/about", label: "About" },
      { href: "/glossary", label: "Glossary" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/for-ai-agents", label: "For AI Agents" },
      { href: "/chrome", label: "Chrome extension" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

const SOCIAL: L[] = [
  { href: "https://github.com/samma1997/sammapix", label: "GitHub" },
  { href: "https://www.instagram.com/lucasammarco.web/", label: "Instagram" },
];

const IT: Record<string, string> = {
  Tools: "Strumenti",
  Convert: "Converti",
  "Resize for social": "Ridimensiona per i social",
  Combos: "Combo",
  Legal: "Note legali",
  Compress: "Comprimi",
  "WebP Convert": "Converti WebP",
  "HEIC Converter": "Convertitore HEIC",
  "AI Rename": "Rinomina con AI",
  "EXIF Remover": "Rimuovi EXIF",
  "Film Filters": "Filtri analogici",
  Watermark: "Filigrana",
  "GIF to MP4": "Da GIF a MP4",
  "Folder to ZIP": "Da cartella a ZIP",
  "Crop & Ratio": "Ritaglia e proporzioni",
  "Find Duplicates": "Trova duplicati",
  "Sort by Location": "Ordina per luogo",
  "Photo Map": "Mappa foto",
  "Batch Resize": "Ridimensiona in blocco",
  Cull: "Selezione scatti",
  "Open RAR": "Apri RAR",
  "Merge PDF": "Unisci PDF",
  [ALL_TOOLS]: `Tutti i ${TOOL_COUNT} strumenti →`,
  "HEIC to JPG": "HEIC in JPG",
  "PNG to WebP": "PNG in WebP",
  "JPG to WebP": "JPG in WebP",
  "Compress to Size": "Comprimi a dimensione",
  "All converters →": "Tutti i convertitori →",
  "Crop by Ratio": "Ritaglia per proporzioni",
  "All sizes →": "Tutte le dimensioni →",
  "Optimize images": "Ottimizza immagini",
  "Resize + compress": "Ridimensiona + comprimi",
  "Strip EXIF + compress": "Togli EXIF + comprimi",
  "Crop + resize": "Ritaglia + ridimensiona",
  "All combos →": "Tutte le combo →",
  Pricing: "Prezzi",
  About: "Chi siamo",
  Glossary: "Glossario",
  "Privacy Policy": "Privacy",
  "Terms of Service": "Termini di servizio",
};

export default function Footer({ locale = "en" }: { locale?: string }) {
  const isIt = locale === "it";
  const tr = (s: string) => (isIt && IT[s] ? IT[s] : s);
  const locHref = (h: string) => (isIt ? counterpartPath(h)?.href ?? h : h);

  const social = (
    <div className="flex gap-[18px] text-sm text-white">
      {SOCIAL.map((s) => (
        <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
          {s.label}
        </a>
      ))}
    </div>
  );

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="flex flex-col gap-[26px] px-[18px] pb-7 pt-8 md:gap-14 md:px-14 md:pb-10 md:pt-[72px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex max-w-[420px] flex-col gap-[18px]">
            <Link href={isIt ? "/it" : "/"} aria-label="SammaPix home" className="flex items-center gap-3">
              <Logo size={40} className="h-8 w-8 md:h-10 md:w-10" />
              <Wordmark size={22} className="h-[17px] w-auto md:h-[22px]" />
            </Link>
            <p className="hidden text-base leading-normal text-[#A3A3A3] md:block">
              {isIt
                ? `Qualsiasi file, sistemato in pochi secondi. ${TOOL_COUNT} strumenti, quasi tutti girano nel tuo browser.`
                : `Any file. Fixed in seconds. ${TOOL_COUNT} tools, most of them run right in your browser.`}
            </p>
          </div>
          <div className="hidden md:block">{social}</div>
        </div>

        <nav className="grid grid-cols-2 gap-x-4 gap-y-[26px] md:grid-cols-[1.3fr_repeat(5,1fr)] md:gap-8" aria-label="Footer">
          {COLS.map((c) => (
            <div key={c.title} className="flex flex-col gap-2.5 md:gap-3.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-lime md:text-[11px]">{tr(c.title)}</span>
              {c.links.map((l) => (
                <Link key={l.href} href={locHref(l.href)} className="text-sm text-[#D4D4D4] hover:text-white md:text-base">
                  {tr(l.label)}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="mt-2 hidden text-lime md:block" aria-hidden="true">
          <Wordmark size={200} className="h-auto w-full" />
        </div>

        <div className="flex flex-col gap-1.5 border-t border-[#333] pt-4 text-[13px] text-[#A3A3A3] md:flex-row md:justify-between md:pt-[22px] md:text-sm">
          <span>{isIt ? "Fatto da un fotografo a cui serviva." : "Built by a photographer who needed this."}</span>
          <span>
            &copy; 2026 SammaPix · by{" "}
            <a href="https://lucasammarco.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-lime">Luca Sammarco</a>
            {isIt ? " · anche di Luca: " : " · also by Luca: "}
            <a href="https://sammagym.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-lime">SammaGym</a>
          </span>
          <div className="md:hidden">{social}</div>
        </div>
      </div>
      {/* Honeypot link — invisible to humans, followed by bots/scrapers */}
      <a href="/sp-trap" rel="nofollow noindex" tabIndex={-1} aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 0, height: 0, overflow: "hidden" }}>Site administration</a>
    </footer>
  );
}
