import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, APP_NAME } from "@/lib/constants";

const EN_URL = `${APP_URL}/resize`;
const IT_URL = `${APP_URL}/it/ridimensionare-immagini`;

export const metadata: Metadata = {
  title: "Ridimensiona Immagini per Social e E-commerce",
  description:
    "Ridimensiona foto online gratis per Instagram, WhatsApp, TikTok e tutti i social. Nessun upload, nessun software: funziona direttamente nel tuo browser.",
  keywords: [
    "ridimensionare immagini online",
    "ridimensionare foto per instagram",
    "ridimensionare immagine per whatsapp",
    "cambiare dimensione foto online gratis",
    "ridimensionare foto social",
    "dimensioni foto instagram",
    "resize immagini online",
  ],
  alternates: {
    canonical: IT_URL,
    languages: { en: EN_URL, it: IT_URL, "x-default": EN_URL },
  },
  openGraph: {
    title: "Ridimensiona Immagini per Social e E-commerce | SammaPix",
    description:
      "Ridimensiona foto online gratis per Instagram, WhatsApp, TikTok e tutti i social. Nessun upload, tutto nel browser.",
    type: "website",
    url: IT_URL,
    siteName: APP_NAME,
    locale: "it_IT",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Ridimensiona immagini per ogni piattaforma" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ridimensiona Immagini per Social e E-commerce | SammaPix",
    description:
      "Ridimensiona foto online gratis per Instagram, WhatsApp, TikTok e tutti i social. Tutto nel browser.",
  },
};

const PLATFORMS = [
  { slug: "instagram", label: "Instagram", description: "Adatta le tue foto al formato perfetto per il feed, le Stories e i Reels di Instagram." },
  { slug: "facebook", label: "Facebook", description: "Ridimensiona le immagini per post, copertine e annunci Facebook senza perdere un pixel di qualità." },
  { slug: "twitter", label: "Twitter / X", description: "Prepara immagini nelle dimensioni giuste per i post su Twitter / X e cattura l'attenzione al primo sguardo." },
  { slug: "linkedin", label: "LinkedIn", description: "Ottimizza foto e banner per il profilo LinkedIn e i tuoi contenuti professionali." },
  { slug: "youtube-thumbnail", label: "YouTube", description: "Crea miniature YouTube nitide e proporzionate che invogliano al clic fin dalla prima impressione." },
  { slug: "pinterest", label: "Pinterest", description: "Ridimensiona le foto al formato verticale ideale per i Pin di Pinterest e aumenta la visibilità organica." },
  { slug: "tiktok", label: "TikTok", description: "Adatta le immagini al formato verticale di TikTok per cover e contenuti sempre perfetti." },
  { slug: "discord", label: "Discord", description: "Ridimensiona avatar, banner e immagini per i tuoi server Discord nel formato corretto." },
  { slug: "slack", label: "Slack", description: "Prepara avatar e immagini condivise nelle dimensioni ideali per Slack, senza rallentare il canale." },
  { slug: "twitch", label: "Twitch", description: "Crea thumbnail, banner e avatar per il tuo canale Twitch ottimizzati e dal look professionale." },
  { slug: "telegram", label: "Telegram", description: "Ridimensiona le foto per gruppi, canali e profilo Telegram in pochi secondi, direttamente dal browser." },
  { slug: "threads", label: "Threads", description: "Prepara le immagini nelle dimensioni giuste per pubblicare su Threads senza ritagli inattesi." },
  { slug: "mastodon", label: "Mastodon", description: "Adatta foto e avatar al formato corretto per il tuo profilo Mastodon su qualsiasi istanza." },
  { slug: "snapchat", label: "Snapchat", description: "Ottimizza le immagini al formato verticale di Snapchat per Storie e Snap sempre a schermo pieno." },
  { slug: "whatsapp", label: "WhatsApp", description: "Ridimensiona le foto per WhatsApp mantenendo la qualità anche dopo la compressione automatica." },
  { slug: "email-header", label: "Header Email", description: "Crea header email leggeri e proporzionati, compatibili con tutti i principali client di posta." },
  { slug: "ebay", label: "eBay", description: "Prepara le foto dei tuoi prodotti eBay nelle dimensioni raccomandate dalla piattaforma per massimizzare la visibilità." },
  { slug: "amazon", label: "Amazon", description: "Ridimensiona le immagini prodotto per rispettare i requisiti Amazon e migliorare le conversioni in scheda." },
  { slug: "shopify-product", label: "Prodotto Shopify", description: "Ottimizza le foto prodotto per il tuo negozio Shopify, rapide da caricare e sempre nitide su ogni dispositivo." },
  { slug: "etsy-listing", label: "Inserzione Etsy", description: "Prepara le immagini delle inserzioni Etsy nelle proporzioni ideali per valorizzare i tuoi articoli fatti a mano." },
  { slug: "blog-header", label: "Header Blog", description: "Crea immagini header per il blog nelle dimensioni giuste per qualsiasi tema WordPress o CMS." },
  { slug: "passport", label: "Foto Tessera", description: "Ridimensiona la foto al formato tessera richiesto per documenti, candidature e moduli ufficiali online." },
  { slug: "visa", label: "Foto Visto", description: "Adatta la foto al formato esatto richiesto per le domande di visto, rispettando le specifiche di ogni paese." },
];

const EXPLORE = [
  { name: "Guida: come ridimensionare una foto", href: "/it/blog/come-ridimensionare-una-foto" },
  { name: "Comprimi a dimensione", href: "/it/comprimi-a-dimensione" },
  { name: "Comprimi immagini", href: "/it/tools/comprimere-immagini" },
  { name: "Converti formato", href: "/it/convertire-immagini" },
  { name: "Foto tessera", href: "/it/foto-tessera" },
];

export default function RidimensionareImmaginiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SammaPix", item: `${APP_URL}/it` },
          { "@type": "ListItem", position: 2, name: "Ridimensiona", item: IT_URL },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Ridimensiona immagini per ogni piattaforma",
        description:
          "Ridimensiona immagini per social, e-commerce e documenti, gratis e nel browser.",
        url: IT_URL,
        publisher: { "@type": "Organization", name: APP_NAME, url: APP_URL },
        mainEntity: {
          "@type": "ItemList",
          name: "Piattaforme",
          numberOfItems: PLATFORMS.length,
          itemListElement: PLATFORMS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Ridimensiona per ${p.label}`,
            url: `${APP_URL}/resize/${p.slug}`,
            description: p.description,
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
        <span className="text-ink">Ridimensiona</span>
      </nav>

      <h1 className="mb-4 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
        Ridimensiona le foto per ogni piattaforma, gratis
      </h1>
      <p className="mb-10 max-w-[720px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
        Ogni social, ogni marketplace, ogni documento ha le sue dimensioni. Con SammaPix puoi
        ridimensionare le immagini direttamente nel browser, gratis e senza caricare nulla su server
        esterni.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PLATFORMS.map(({ slug, label, description }) => (
          <Link
            key={slug}
            href={`/resize/${slug}`}
            className="group rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors hover:bg-paper"
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[16px] font-bold">{label}</p>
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
