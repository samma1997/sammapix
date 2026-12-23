import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, APP_NAME } from "@/lib/constants";

const EN_URL = `${APP_URL}/convert`;
const IT_URL = `${APP_URL}/it/convertire-immagini`;

export const metadata: Metadata = {
  title: "Convertitore Immagini Online Gratis",
  description:
    "Converti HEIC, PNG, WebP, AVIF e decine di altri formati, gratis e senza installare nulla. Quasi tutto avviene nel browser; le foto HEIC fino a 4,4 MB passano dal nostro server.",
  keywords: [
    "convertire immagini online",
    "convertitore immagini gratis",
    "convertire heic in jpg",
    "convertire png in jpg",
    "convertire foto iphone in jpg",
    "convertire webp in jpg",
    "convertire immagini browser",
    "convertitore formato immagini",
  ],
  alternates: {
    canonical: IT_URL,
    languages: { en: EN_URL, it: IT_URL, "x-default": EN_URL },
  },
  openGraph: {
    title: "Convertitore Immagini Online Gratis | SammaPix",
    description:
      "Converti HEIC, PNG, WebP, AVIF e decine di formati, gratis e senza installare nulla.",
    type: "website",
    url: IT_URL,
    siteName: APP_NAME,
    locale: "it_IT",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Convertitore immagini online gratis" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertitore Immagini Online Gratis | SammaPix",
    description:
      "Converti HEIC, PNG, WebP, AVIF e decine di formati, gratis e senza installare nulla.",
  },
};

const CONVERSIONS = [
  { pair: "heic-to-jpg", from: "HEIC", to: "JPG", description: "Trasforma le foto iPhone dal formato HEIC in JPG, compatibile con qualsiasi dispositivo e programma." },
  { pair: "heic-to-png", from: "HEIC", to: "PNG", description: "Converti le foto HEIC dell'iPhone in PNG senza perdita di qualità, ideale per l'editing professionale." },
  { pair: "png-to-webp", from: "PNG", to: "WebP", description: "Riduci il peso dei file PNG fino all'80% convertendoli in WebP, il formato ideale per il web." },
  { pair: "jpg-to-webp", from: "JPG", to: "WebP", description: "Ottieni file fino al 35% più leggeri convertendo i JPG in WebP, senza rinunciare alla qualità visiva." },
  { pair: "jpeg-to-webp", from: "JPEG", to: "WebP", description: "Converti i tuoi JPEG in WebP per accelerare il caricamento delle pagine e risparmiare banda." },
  { pair: "webp-to-jpg", from: "WebP", to: "JPG", description: "Converti le immagini WebP in JPG per renderle apribili con qualsiasi app o dispositivo." },
  { pair: "png-to-jpg", from: "PNG", to: "JPG", description: "Riduci il peso dei PNG tra il 60 e l'80% convertendoli in JPG, la scelta più comoda per condividere." },
  { pair: "gif-to-webp", from: "GIF", to: "WebP", description: "Converti GIF animate o statiche in WebP per file più leggeri che mantengono l'animazione." },
  { pair: "webp-to-png", from: "WebP", to: "PNG", description: "Converti le immagini WebP in PNG senza perdita di qualità, pronte per la stampa o l'editing." },
  { pair: "avif-to-jpg", from: "AVIF", to: "JPG", description: "Trasforma i file AVIF di nuova generazione in JPG, supportato da qualsiasi dispositivo e programma." },
  { pair: "tiff-to-jpg", from: "TIFF", to: "JPG", description: "Converti i pesanti file TIFF in JPG leggero, perfetto per inviare e condividere online." },
  { pair: "svg-to-png", from: "SVG", to: "PNG", description: "Trasforma la grafica vettoriale SVG in un'immagine PNG a pixel, pronta per ogni contesto d'uso." },
  { pair: "bmp-to-jpg", from: "BMP", to: "JPG", description: "Converti i vecchi file BMP in JPG compresso per ridurne drasticamente le dimensioni." },
  { pair: "jpg-to-png", from: "JPG", to: "PNG", description: "Converti le foto JPG in PNG senza perdita di qualità, ideale per l'editing e i progetti grafici." },
  { pair: "png-to-ico", from: "PNG", to: "ICO", description: "Trasforma una qualsiasi immagine PNG in un'icona ICO, pronta da usare come favicon sul sito." },
  { pair: "webp-to-gif", from: "WebP", to: "GIF", description: "Converti le immagini WebP in GIF, compatibile con tutti i browser e le applicazioni." },
  { pair: "raw-to-jpg", from: "RAW", to: "JPG", description: "Converti i file RAW della fotocamera (CR2, NEF, ARW) in JPG condivisibili e leggeri." },
  { pair: "tiff-to-png", from: "TIFF", to: "PNG", description: "Converti i file TIFF in PNG senza perdita di qualità, un formato compatto e adatto al web." },
  { pair: "bmp-to-png", from: "BMP", to: "PNG", description: "Trasforma i file BMP non compressi in PNG lossless, con dimensioni molto più contenute." },
  { pair: "gif-to-jpg", from: "GIF", to: "JPG", description: "Converti le immagini GIF statiche in JPG per una resa cromatica superiore e file più compatti." },
  { pair: "avif-to-png", from: "AVIF", to: "PNG", description: "Trasforma i file AVIF di nuova generazione in PNG modificabile e senza perdita di qualità." },
  { pair: "heic-to-webp", from: "HEIC", to: "WebP", description: "Converti le foto HEIC dell'iPhone in WebP ottimizzato per il web, direttamente nel browser." },
  { pair: "svg-to-jpg", from: "SVG", to: "JPG", description: "Converti la grafica vettoriale SVG in un'immagine JPG compatta e pronta da condividere." },
];

const EXPLORE = [
  { name: "Guida: come convertire HEIC in JPG", href: "/it/blog/come-convertire-heic-in-jpg" },
  { name: "Comprimi immagini", href: "/it/tools/comprimere-immagini" },
  { name: "Comprimi a dimensione", href: "/it/comprimi-a-dimensione" },
  { name: "Ridimensiona immagini", href: "/it/ridimensionare-immagini" },
];

export default function ConvertireImmaginiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SammaPix", item: `${APP_URL}/it` },
          { "@type": "ListItem", position: 2, name: "Converti immagini", item: IT_URL },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Convertitore immagini online",
        description: "Converti immagini tra formati (HEIC, JPG, PNG, WebP, AVIF), gratis e nel browser.",
        url: IT_URL,
        publisher: { "@type": "Organization", name: APP_NAME, url: APP_URL },
        mainEntity: {
          "@type": "ItemList",
          name: "Conversioni di formato",
          numberOfItems: CONVERSIONS.length,
          itemListElement: CONVERSIONS.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Converti ${c.from} in ${c.to}`,
            url: `${APP_URL}/convert/${c.pair}`,
            description: c.description,
          })),
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 text-ink md:px-14 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        <Link href="/it" className="hover:text-ink">
          {APP_NAME}
        </Link>
        <span>/</span>
        <span className="text-ink">Converti immagini</span>
      </nav>

      <h1 className="mb-4 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
        Converti le tue immagini online, gratis e nel browser
      </h1>
      <p className="mb-10 max-w-[720px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
        Trasforma le tue foto da un formato all'altro, gratis e senza installare nulla. Quasi tutte
        le conversioni avvengono nel browser, sul tuo dispositivo. Le foto HEIC fino a 4,4 MB vengono
        convertite sul nostro server, quelle più grandi nel browser.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CONVERSIONS.map(({ pair, from, to, description }) => (
          <Link
            key={pair}
            href={`/convert/${pair}`}
            className="group rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors hover:bg-paper"
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[16px] font-bold">
                {from} in {to}
              </p>
              <ArrowRight
                className="h-3.5 w-3.5 text-grey transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] group-hover:translate-x-0.5 group-hover:text-ink"
                strokeWidth={1.5}
              />
            </div>
            <p className="text-[13px] leading-relaxed text-grey">{description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-12 border-t-[1.5px] border-ink pt-8">
        <h2 className="mb-4 font-display text-[24px] font-bold tracking-[-0.04em] md:text-[30px]">Esplora altro</h2>
        <div className="flex flex-wrap gap-2">
          {EXPLORE.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors hover:bg-lime"
            >
              {l.name} <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
