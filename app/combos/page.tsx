import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { COMBOS } from "@/lib/combos";
import { APP_URL } from "@/lib/constants";
import { ArrowRight, Upload, Play, Download, Layers } from "lucide-react";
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

const STEPS = [
  { icon: "upload" as const, title: "Drop your images", desc: "Drag them into the Input node. Nothing is uploaded — it all runs in your browser." },
  { icon: "play" as const, title: "It runs in one pass", desc: "Each image flows through every step on the visual canvas, automatically." },
  { icon: "download" as const, title: "Download", desc: "Grab each result, or the whole batch as a single ZIP." },
];

const STEP_ICONS = { upload: Upload, play: Play, download: Download };

export default function CombosHubPage() {
  return (
    <main className="min-h-screen">
      <MetaViewContent contentName="Combos Hub" contentId="combos-hub" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#6366F1]/12 text-[#4338CA] dark:text-[#A5B4FC] mb-3">
          <Layers className="h-3 w-3" strokeWidth={2} /> One-click combos
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#171717] dark:text-[#E5E5E5] tracking-tight mb-3 max-w-2xl">
          Pre-built image pipelines. Drop, run, download.
        </h1>
        <p className="text-sm sm:text-base text-[#737373] dark:text-[#A3A3A3] leading-relaxed max-w-2xl">
          A combo chains several tools into one pass — resize <em>and</em> compress <em>and</em> convert, in a single click.
          Each one runs on a visual node canvas, in batch, entirely in your browser. Nothing is uploaded, no signup needed.
          Want a different recipe? <Link href="/dashboard/studio" className="text-[#6366F1] hover:underline">Build your own in Node Studio</Link>.
        </p>

        {/* How it works */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7">
          {STEPS.map((s, i) => {
            const Icon = STEP_ICONS[s.icon];
            return (
              <div key={i} className="p-4 rounded-xl border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#191919]">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#6366F1]/12 text-[#6366F1] text-xs font-bold">{i + 1}</span>
                  <Icon className="h-4 w-4 text-[#6366F1]" strokeWidth={1.75} />
                  <span className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5]">{s.title}</span>
                </div>
                <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* All combos */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5]">All combos ({combos.length})</h2>
          <Link href="/tools" className="text-xs font-medium text-[#6366F1] hover:underline shrink-0">
            All tools →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {combos.map((combo) => (
            <Link
              key={combo.slug}
              href={`/tools/${combo.slug}`}
              className="group p-4 bg-white dark:bg-[#191919] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-xl hover:border-[#6366F1] dark:hover:border-[#6366F1] transition-colors"
            >
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-2 group-hover:text-[#6366F1] transition-colors">
                {combo.name}
              </p>
              <div className="flex flex-wrap items-center gap-1 text-[10px] font-medium text-[#525252] dark:text-[#A3A3A3]">
                {combo.pills.map((pill, i) => (
                  <React.Fragment key={i}>
                    <span className="inline-block px-1.5 py-0.5 rounded bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#333]">
                      {pill.replace(/^\d+\.\s*/, "")}
                    </span>
                    <ArrowRight className="h-2.5 w-2.5 text-[#A3A3A3]" strokeWidth={2.5} />
                  </React.Fragment>
                ))}
                <span className="inline-block px-1.5 py-0.5 rounded bg-[#16A34A]/10 text-[#16A34A]">ZIP</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Build your own */}
        <div className="mt-8 rounded-xl border border-[#6366F1]/30 bg-gradient-to-r from-[#6366F1]/6 to-transparent dark:from-[#6366F1]/12 p-5 flex items-center gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-0.5">Want a different recipe?</p>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-snug">
              Build your own multi-step pipeline on the visual canvas — crop, resize, compress, WebP, watermark, strip EXIF, AI rename and more.
            </p>
          </div>
          <Link href="/dashboard/studio" className="ml-auto shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
            Open Node Studio <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </main>
  );
}
