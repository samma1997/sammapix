// Home italiana (rebrand 2026): stesse sezioni della Home inglese (tavole canvas "Home · …"),
// con i testi in italiano passati con la prop `it`. La vecchia pagina diceva cose false
// ("ogni elaborazione avviene nel tuo browser", "nessun upload"): gli strumenti AI mandano
// una copia al server e il convertitore HEIC usa il server per i file piccoli.
import type { Metadata } from "next";
import HeroFile from "@/components/home/HeroFile";
import HomeTools from "@/components/home/HomeTools";
import HomeWhy from "@/components/home/HomeWhy";
import HomeCombos from "@/components/home/HomeCombos";
import HomePass from "@/components/home/HomePass";
import HomeFaq from "@/components/home/HomeFaq";
import HomeLinks from "@/components/home/HomeLinks";
import { HOME_FAQ_IT } from "@/lib/home-faq";
import { APP_URL, APP_NAME, TOOL_COUNT } from "@/lib/constants";

const EN_URL = `${APP_URL}`;
const IT_URL = `${APP_URL}/it`;
const DESCRIPTION = `Apri RAR, comprimi foto e PDF, converti HEIC e video: ${TOOL_COUNT} strumenti gratis. Quasi tutti lavorano nel browser, senza installare nulla.`;

export const metadata: Metadata = {
  title: "Strumenti gratis per foto, PDF, video e archivi — SammaPix",
  description: DESCRIPTION,
  keywords: [
    "strumenti foto gratis",
    "comprimere immagini online",
    "ridimensionare foto online",
    "convertire HEIC in JPG",
    "aprire file RAR online",
    "comprimere PDF online",
    "rimuovere sfondo foto gratis",
  ],
  alternates: {
    canonical: IT_URL,
    languages: { en: EN_URL, it: IT_URL, "x-default": EN_URL },
  },
  openGraph: {
    title: "Strumenti gratis per foto, PDF, video e archivi — SammaPix",
    description: DESCRIPTION,
    type: "website",
    url: IT_URL,
    siteName: APP_NAME,
    locale: "it_IT",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix, strumenti gratis per i tuoi file" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strumenti gratis per foto, PDF, video e archivi — SammaPix",
    description: DESCRIPTION,
  },
};

export default function HomeIt() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "it",
    mainEntity: HOME_FAQ_IT.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroFile it />
      <HomeTools it />
      <HomeWhy it />
      <HomeCombos it />
      <HomePass it pricingHref="/it/prezzi" />
      <HomeLinks it />
      <HomeFaq it />
    </>
  );
}
