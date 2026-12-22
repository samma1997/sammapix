import React from "react";
import HeroFile from "@/components/home/HeroFile";
import HomeTools from "@/components/home/HomeTools";
import HomeWhy from "@/components/home/HomeWhy";
import HomeCombos from "@/components/home/HomeCombos";
import HomePass from "@/components/home/HomePass";
import HomeFaq from "@/components/home/HomeFaq";
import HomeLinks from "@/components/home/HomeLinks";
import { HOME_FAQ } from "@/lib/home-faq";
import { TOOL_COUNT } from "@/lib/constants";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata = {
  title: "SammaPix — Free AI Photo Tools, Image Compressor & Optimizer",
  description:
    `Compress, rename with AI, resize, convert -- all in one pipeline. ${TOOL_COUNT} free tools, most of them run right in your browser. HEIC and video support included.`,
  keywords: [
    "ai photo workflow",
    "free image tools",
    "photo tools for content creators",
    "browser image processing",
    "sammapix",
  ],
  alternates: { canonical: "https://www.sammapix.com", languages: { en: "https://www.sammapix.com", it: "https://www.sammapix.com/it", "x-default": "https://www.sammapix.com" } },
  openGraph: {
    title: "SammaPix -- AI Photo Workflow for Content Creators",
    description:
      `Compress, rename with AI, resize, convert -- all in one pipeline. ${TOOL_COUNT} free tools, most run in your browser.`,
    url: "https://www.sammapix.com",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix -- AI Photo Workflow Platform for Content Creators",
      },
    ],
  },
};

// ─── FAQ ──────────────────────────────────────────────────────────────────────

// FAQ — Brand/general only.
// Tool-specific FAQs (HEIC, WebP, EXIF, Find Duplicates, Film Filters, AI Rename,
// AI Photo Sort, Web Optimize, image compression, batch Instagram) have been moved
// to the dedicated tool pages to avoid SEO cannibalization of high-intent queries.
// Le domande vengono da components/home/HomeFaq (stesse per pagina e schema FAQPage).
const FAQ_ITEMS = HOME_FAQ.map(({ question, answer }) => ({ question, answer }));


// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "SammaPix",
        url: "https://sammapix.com",
        logo: "https://sammapix.com/icon.svg",
        description:
          `AI-powered photo and video workflow platform for content creators. ${TOOL_COUNT} free browser-based tools.`,
        sameAs: [
          "https://www.instagram.com/lucasammarco.web/",
          "https://lucasammarco.com",
        ],
        founder: {
          "@type": "Person",
          name: "Luca Sammarco",
          url: "https://lucasammarco.com",
          knowsAbout: [
            "Photography",
            "Travel Photography",
            "Web Development",
            "Full-Stack Development",
            "Image Optimization",
          ],
        },
        knowsAbout: [
          "AI photo workflow",
          "Browser-based image processing",
          "Privacy-preserving image tools",
          "Photography workflow optimization",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Support",
          email: "support@sammapix.com",
          url: "https://sammapix.com",
        },
      },
      {
        "@type": "WebSite",
        name: "SammaPix",
        url: "https://sammapix.com",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://sammapix.com/tools?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <HeroFile />

      {/* -- 02 · Tool: ricerca + filtri (rebrand) -- */}
      <HomeTools />

      {/* -- 03 · Perché: lo schema (rebrand) -- */}
      <HomeWhy />

      {/* -- 04 · Combo: la catena (rebrand) -- */}
      <HomeCombos />

      {/* -- 05 · Gratis o Day Pass (rebrand) -- */}
      <HomePass />

      {/* -- Guide e link rapidi (rebrand, sostituisce le sezioni vecchie) -- */}
      <HomeLinks />

      {/* -- 06 · Domande (rebrand) -- */}
      <HomeFaq />
    </>
  );
}
