import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { COMBOS } from "@/lib/combos";
import AllToolsBrowser from "@/components/tools/AllToolsBrowser";
import { COMBO_GROUPS, COMBO_ITEMS, COMBO_SYNONYMS } from "@/lib/combo-list";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";

export const metadata: Metadata = {
  title: "One-Click Image Combos — Pre-built Pipelines, Free (No Upload)",
  description:
    "Chained image tools that run in one pass: resize + compress + WebP, crop for Instagram, round profile pictures, strip EXIF and more. Drop your images, run, download. Free, batch, 100% in your browser.",
  keywords: [
    "image combo tools",
    "batch image pipeline",
    "one click image tools",
    "resize compress webp combo",
    "image workflow online",
    "multi step image tool free",
  ],
  alternates: { canonical: `${APP_URL}/combos` },
  openGraph: {
    title: "One-Click Image Combos — Pre-built Pipelines, Free",
    description:
      "Chained image tools that run in one pass. Drop, run, download — free, batch, in your browser. Or build your own on the visual canvas.",
    url: `${APP_URL}/combos`,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix one-click image combos" }],
  },
};

const combos = Object.values(COMBOS);

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "One-Click Image Combos",
  url: `${APP_URL}/combos`,
  description: "Pre-built image pipelines that run in one pass, free and in the browser.",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: combos.length,
    itemListElement: combos.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `${APP_URL}/tools/${c.slug}`,
    })),
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to use a one-click image combo",
  step: [
    { "@type": "HowToStep", name: "Drop your images", text: "Drag your images into the Input node. Everything runs in your browser — nothing is uploaded." },
    { "@type": "HowToStep", name: "Run", text: "The pipeline runs automatically, flowing each image through every step in one pass." },
    { "@type": "HowToStep", name: "Download", text: "Download each result or the whole batch as a ZIP." },
  ],
};

export default function CombosHubPage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <MetaViewContent contentName="Combos Hub" contentId="combos-hub" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      {/* Rebrand 2026 · tavola «Combo»: come Tutti i tool, con i passi sotto ogni combo */}
      <section className="px-4 pb-12 pt-7 md:px-14 md:pb-16 md:pt-14">
        <p className="m-0 mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-grey">Combos</p>
        <h1 className="m-0 font-display text-[34px] font-bold leading-[0.98] tracking-[-0.045em] md:text-[64px] md:tracking-[-0.05em]">
          {combos.length} combos.
          <br />
          Several tools, one click.
        </h1>
        <p className="m-0 mt-3 max-w-[720px] text-[15px] leading-[1.5] text-grey md:text-lg">
          Drop your photos once: they come out resized, compressed and converted. Free, in your browser.
        </p>
        <div className="mt-6 md:mt-8">
          <AllToolsBrowser
            items={COMBO_ITEMS}
            groups={COMBO_GROUPS}
            synonyms={COMBO_SYNONYMS}
            one="combo"
            many="combos"
            empty="No combo for that. Try “compress”, “webp” or “instagram”."
          />
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white md:mt-10 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="m-0 font-display text-[24px] font-bold leading-none tracking-[-0.04em] md:text-[30px]">Build your own chain</p>
            <p className="m-0 mt-2 text-[14px] text-[#B5B5B0]">
              Node Studio: put any tools in any order. Free up to 3 steps, as many as you want with Pro or Day Pass.
            </p>
          </div>
          <Link
            href="/dashboard/studio"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-[10px] bg-lime px-6 text-[15px] font-bold text-ink transition-colors duration-150 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-white"
          >
            Open Node Studio
          </Link>
        </div>
      </section>
    </main>
  );
}
