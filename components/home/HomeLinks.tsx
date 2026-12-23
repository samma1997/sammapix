// Home · guide e link rapidi (rebrand 2026). Nessuna tavola nel canvas: stile delle altre sezioni.
// Sostituisce 5 sezioni vecchie (Start here, Real results, How it works, Stats bar, Built by a
// photographer: numeri non veri o doppioni) e tiene i link utili a Google: 3 guide del blog e le
// pagine "compress to", "resize", "convert", "passport", "vs", più i workflow WebLift e BlogDrop.
// Tutti i link verificati 200 in locale.
// Guida HEIC: il riassunto vecchio diceva "without software or uploads needed", ma il
// convertitore HEIC usa il server per i file piccoli -> "no software to install".
import Link from "@/components/ui/HoverLink";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";

const GUIDES: { href: string; tag: string; icon: PixelKind; title: string; summary: string }[] = [
  {
    href: "/blog/ai-image-renaming-seo-guide",
    tag: "SEO",
    icon: "img",
    title: "How AI Image Renaming Boosts Your SEO",
    summary: "Turn generic filenames into keyword-rich names that rank in Google Image Search.",
  },
  {
    href: "/blog/compress-images-without-losing-quality",
    tag: "PERFORMANCE",
    icon: "compress",
    title: "Compress Images Without Losing Quality",
    summary: "The right formats, quality settings and tools for fast web images.",
  },
  {
    href: "/blog/iphone-heic-to-jpg-guide",
    tag: "HOW-TO",
    icon: "convert",
    title: "Convert iPhone HEIC Photos to JPG Free",
    summary: "Step-by-step guide, no software to install.",
  },
];

const QUICK: { name: string; href: string }[] = [
  { name: "Compress to 50KB", href: "/compress-to/50kb" },
  { name: "Compress to 100KB", href: "/compress-to/100kb" },
  { name: "Compress to 200KB", href: "/compress-to/200kb" },
  { name: "Resize for Instagram", href: "/resize/instagram" },
  { name: "Resize for YouTube", href: "/resize/youtube-thumbnail" },
  { name: "Resize for TikTok", href: "/resize/tiktok" },
  { name: "HEIC to JPG", href: "/convert/heic-to-jpg" },
  { name: "PNG to WebP", href: "/convert/png-to-webp" },
  { name: "Passport photo US", href: "/passport-photo/us" },
  { name: "Passport photo UK", href: "/passport-photo/uk" },
  { name: "Optimize for Shopify", href: "/optimize-for/shopify" },
  { name: "Image size for Google Ads", href: "/image-size/google-ads" },
  { name: "WebLift workflow", href: "/tools/weblift" },
  { name: "BlogDrop workflow", href: "/tools/blogdrop" },
  { name: "SammaPix vs TinyPNG", href: "/vs/tinypng" },
  { name: "Remove background", href: "/tools/remove-bg" },
  { name: "Color match", href: "/tools/color-match" },
  { name: "Batch rename", href: "/tools/batchname" },
  { name: "AI alt text", href: "/tools/alt-text" },
  { name: "WebP to JPG", href: "/tools/webp-to-jpg" },
  { name: "All passport photos", href: "/passport-photo" },
  { name: "Image sizes", href: "/image-size" },
  { name: "Optimize for platforms", href: "/optimize-for" },
];

// Versione italiana (Home /it): guide del blog italiano e pagine italiane.
const GUIDES_IT: typeof GUIDES = [
  {
    href: "/it/blog/come-ridurre-peso-di-una-foto",
    tag: "GUIDA",
    icon: "compress",
    title: "Come ridurre il peso di una foto senza perdere qualità",
    summary: "Formati, qualità giusta e strumenti per foto leggere.",
  },
  {
    href: "/it/blog/come-convertire-heic-in-jpg",
    tag: "COME FARE",
    icon: "convert",
    title: "Come convertire HEIC in JPG, gratis e senza programmi",
    summary: "Le foto dell’iPhone in JPG, passo per passo.",
  },
  {
    href: "/it/blog/come-fare-una-foto-tessera-a-casa",
    tag: "COME FARE",
    icon: "img",
    title: "Come fare una foto tessera a casa col telefono",
    summary: "Misure giuste e regole, senza andare dal fotografo.",
  },
];

const QUICK_IT: typeof QUICK = [
  { name: "Comprimi immagini", href: "/it/tools/comprimere-immagini" },
  { name: "Comprimi a una dimensione", href: "/it/comprimi-a-dimensione" },
  { name: "Comprimi a 100KB", href: "/it/comprimi-a/100kb" },
  { name: "Comprimi a 200KB", href: "/it/comprimi-a/200kb" },
  { name: "Ridimensiona immagini", href: "/it/ridimensionare-immagini" },
  { name: "Converti formato", href: "/it/convertire-immagini" },
  { name: "Foto tessera", href: "/it/foto-tessera" },
  { name: "Togli lo sfondo", href: "/tools/remove-bg" },
  { name: "Trova duplicati", href: "/tools/twinhunt" },
  { name: "Rinomina con AI", href: "/tools/ai-rename" },
  { name: "Ritaglia e proporzioni", href: "/tools/croproatio" },
  { name: "Filigrana", href: "/tools/stampit" },
];

export default function HomeLinks({ it = false }: { it?: boolean }) {
  const guides = it ? GUIDES_IT : GUIDES;
  const quick = it ? QUICK_IT : QUICK;
  return (
    <section className="bg-white px-[18px] pb-4 pt-6 text-ink md:px-14 md:pb-0 md:pt-6">
      <div className="grid gap-12 border-t-2 border-ink pt-8 md:pt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Guide */}
        <div>
          <div className="flex items-end justify-between gap-6">
            <h2 className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.045em] md:text-[44px]">{it ? "Guide." : "Guides."}</h2>
            <Link href={it ? "/it/blog" : "/blog"} className="whitespace-nowrap text-[15px] font-bold underline decoration-2 underline-offset-4 hover:decoration-lime">
              {it ? "Tutti gli articoli" : "All articles"}
            </Link>
          </div>
          <div className="mt-5 border-t border-ink md:mt-8">
            {guides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="group flex items-start gap-3.5 border-b border-ink px-1 py-4 transition-colors duration-150 hover:bg-paper md:gap-5 md:py-6"
              >
                <PixelIcon kind={g.icon} size={27} className="mt-0.5 hidden md:block" />
                <PixelIcon kind={g.icon} size={18} className="mt-0.5 md:hidden" />
                <span className="flex flex-1 flex-col gap-1.5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-grey md:text-[11px]">{g.tag}</span>
                  <span className="font-display text-lg font-bold leading-tight tracking-[-0.02em] md:text-[22px]">{g.title}</span>
                  <span className="text-sm leading-[1.5] text-grey md:text-base">{g.summary}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center font-display text-lg shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 group-hover:bg-lime"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Link rapidi */}
        <div>
          <div className="flex items-end justify-between gap-6">
            <h2 className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.045em] md:text-[44px]">{it ? "Link rapidi." : "Quick links."}</h2>
            <Link href={it ? "/it/comprimi-a-dimensione" : "/compress-to"} className="whitespace-nowrap text-[15px] font-bold underline decoration-2 underline-offset-4 hover:decoration-lime">
              {it ? "Tutte le dimensioni" : "All sizes"}
            </Link>
          </div>
          <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0 md:mt-8 md:gap-2.5">
            {quick.map((q) => (
              <li key={q.href}>
                <Link
                  href={q.href}
                  className="inline-flex h-10 items-center rounded-full bg-white px-4 text-sm font-semibold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime md:h-11 md:px-[18px] md:text-[15px]"
                >
                  {q.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
