// Comprimi immagini (versione italiana, rebrand 2026): stesse parti della pagina inglese
// /tools/compress (ToolHero + ToolStage + ToolFaq). La vecchia pagina diceva "nessun limite
// di file nella versione gratuita": falso, il limite è MAX_FILES_FREE (Pro: MAX_FILES_PRO).
import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CompressClient from "@/components/tools/CompressClient";
import ToolHero from "@/components/tool-ui/ToolHero";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageTextIt } from "@/lib/tool-kind";
import { APP_URL, MAX_FILES_FREE, MAX_FILES_PRO, MAX_FILE_SIZE_FREE, MAX_FILE_SIZE_PRO } from "@/lib/constants";

const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const EN_URL = `${APP_URL}/tools/compress`;
const IT_URL = `${APP_URL}/it/tools/comprimere-immagini`;
const MB = Math.round(MAX_FILE_SIZE_FREE / (1024 * 1024));
const DESCRIPTION = `Riduci il peso di JPG, PNG e WebP direttamente nel browser, senza caricare le foto su un server. Gratis, ${MAX_FILES_FREE} foto alla volta, senza registrazione.`;

export const metadata: Metadata = {
  title: "Comprimi Immagini Online Gratis",
  description: DESCRIPTION,
  keywords: [
    "comprimere immagini online",
    "ridurre dimensione foto",
    "comprimere jpg online gratis",
    "comprimere foto senza perdere qualità",
    "ridurre peso immagini",
    "comprimere png online",
    "comprimere webp gratis",
  ],
  alternates: { canonical: IT_URL, languages: { en: EN_URL, it: IT_URL, "x-default": EN_URL } },
  openGraph: {
    title: "Comprimi Immagini Online Gratis | SammaPix",
    description: DESCRIPTION,
    url: IT_URL,
    siteName: "SammaPix",
    locale: "it_IT",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix, comprimi immagini online gratis" }],
  },
  twitter: { card: "summary_large_image", title: "Comprimi Immagini Online Gratis | SammaPix", description: DESCRIPTION },
};

const POINTS = [
  {
    title: "Le foto restano sul tuo dispositivo",
    body: "La compressione avviene nel browser. Il file non viene inviato a nessun server.",
  },
  {
    title: "Fino al 90% in meno di peso",
    body: "Con qualità 80 la differenza di solito non si vede a occhio nudo. Puoi scegliere la qualità da 60 a 95.",
  },
  {
    title: "JPG, PNG, WebP, GIF, AVIF e HEIC",
    body: "Un solo strumento per i formati più diffusi.",
  },
  {
    title: `${MAX_FILES_FREE} foto alla volta, gratis`,
    body: `Senza account: ${MAX_FILES_FREE} foto alla volta, fino a ${MB} MB l’una. Con Pro o Day Pass: ${MAX_FILES_PRO} alla volta e download ZIP.`,
  },
];

const FAQS = [
  {
    q: "Come funziona la compressione nel browser?",
    a: "Carichi l’immagine nella pagina, il browser la comprime sul tuo computer o telefono e scarichi il file più leggero. Il file non passa da nessun server.",
  },
  {
    q: "Le mie foto vengono caricate su un server?",
    a: "No. Con questo strumento la compressione avviene tutta nel browser. Altri servizi, come TinyPNG, caricano le foto sui propri server.",
  },
  {
    q: "Posso comprimere più immagini insieme?",
    a: `Sì: ${MAX_FILES_FREE} alla volta nella versione gratuita, ${MAX_FILES_PRO} con Pro o Day Pass, che aggiungono anche il download di tutto in un unico ZIP.`,
  },
  {
    q: "Si nota la differenza di qualità?",
    a: "Con qualità 80 nella maggior parte dei casi no. Puoi confrontare l’originale e il file compresso prima di scaricarlo.",
  },
  {
    q: "C’è un limite di peso?",
    a: `Gratis fino a ${MB} MB per foto. Con Pro o Day Pass fino a ${Math.round(MAX_FILE_SIZE_PRO / (1024 * 1024))} MB.`,
  },
];

export default function ComprimereImmaginiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        inLanguage: "it",
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SammaPix", item: `${APP_URL}/it` },
          { "@type": "ListItem", position: 2, name: "Comprimi immagini", item: IT_URL },
        ],
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          it
          kind={toolKind("compress")}
          name="Comprimi"
          title="Comprimi le immagini online."
          sub={`Riduci il peso di JPG, PNG, WebP, GIF, AVIF e HEIC fino al 90% senza perdita visibile. ${MAX_FILES_FREE} foto alla volta gratis (${MAX_FILES_PRO} con Pro). Tutto nel browser, senza caricare niente e senza registrazione.`}
          chips={["Gratis", "Senza account", "Niente upload", "6 formati"]}
        />
        <ToolStage kind={toolKind("compress")} text={stageTextIt("compress")}>
          <CompressClient />
        </ToolStage>
      </section>

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <h2 className="m-0 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] md:text-[40px]">Perché comprimere qui.</h2>
        <div className="mt-6 grid border-l border-t border-ink md:mt-9 md:grid-cols-2">
          {POINTS.map((p) => (
            <div key={p.title} className="border-b border-r border-ink p-5 md:p-7">
              <h3 className="m-0 font-display text-lg font-bold tracking-[-0.02em] md:text-[22px]">{p.title}</h3>
              <p className="m-0 mt-2 text-[15px] leading-[1.55] text-grey md:text-base">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ToolFaq title="Domande." items={FAQS} />
    </main>
  );
}
