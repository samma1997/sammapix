import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { COMBOS } from "@/lib/combos";
import { APP_URL } from "@/lib/constants";
import {
  ArrowRight, Upload, Play, Download, Scaling, Minimize2, FileImage, Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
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
  { icon: Upload, title: "Drop your images", desc: "Drag them into the Input node. Nothing is uploaded — it all runs in your browser." },
  { icon: Play, title: "It runs in one pass", desc: "Each image flows through every step on the visual canvas, automatically." },
  { icon: Download, title: "Download", desc: "Grab each result, or the whole batch as a single ZIP." },
];

// Hero pipeline nodes (static markup, animated by CSS)
const HERO_NODES = [
  { label: "Resize", Icon: Scaling, accent: "#0EA5E9" },
  { label: "Compress", Icon: Minimize2, accent: "#F59E0B" },
  { label: "WebP", Icon: FileImage, accent: "#10B981" },
];

export default function CombosHubPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <MetaViewContent contentName="Combos Hub" contentId="combos-hub" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      {/* Local animations — CSS only, SSR-safe */}
      <style>{`
        @keyframes comboFlow { to { stroke-dashoffset: -24; } }
        @keyframes comboFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        @keyframes comboGlow { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: .85; transform: scale(1.06); } }
        @keyframes comboRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        .combo-dots { background-image: radial-gradient(rgba(99,102,241,0.14) 1px, transparent 1px); background-size: 22px 22px; }
        .combo-rise { animation: comboRise .5s cubic-bezier(0.32,0.72,0,1) both; }
        .combo-node { animation: comboFloat 4s ease-in-out infinite; }
        .combo-card { transition: transform .25s cubic-bezier(0.32,0.72,0,1), border-color .25s, box-shadow .25s; }
        .combo-card:hover { transform: translateY(-4px); box-shadow: 0 12px 30px -12px rgba(99,102,241,0.35); }
        @media (prefers-reduced-motion: reduce) { .combo-node, .combo-card, .combo-rise { animation: none !important; } }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative combo-dots border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
        {/* gradient glow */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute left-1/2 top-[-120px] h-[380px] w-[680px] -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: "radial-gradient(closest-side, rgba(99,102,241,0.28), transparent)", animation: "comboGlow 7s ease-in-out infinite" }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center">
          <span className="combo-rise inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/70 dark:bg-white/5 backdrop-blur border border-[#6366F1]/20 text-[#4338CA] dark:text-[#A5B4FC] mb-5">
            <Sparkles className="h-3 w-3" strokeWidth={2} /> {combos.length} one-click combos
          </span>

          <h1 className="combo-rise text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.02] mb-4" style={{ animationDelay: "40ms" }}>
            <span className="text-[#171717] dark:text-[#E5E5E5]">Drop. Run. </span>
            <span style={{ background: "linear-gradient(90deg,#6366F1,#0EA5E9,#10B981)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Download.</span>
          </h1>
          <p className="combo-rise text-sm sm:text-lg text-[#525252] dark:text-[#A3A3A3] leading-relaxed max-w-2xl mx-auto mb-8" style={{ animationDelay: "80ms" }}>
            Pre-built image pipelines that chain several tools into a single pass — on a visual node canvas,
            in batch, <strong className="text-[#171717] dark:text-[#E5E5E5]">entirely in your browser</strong>. Nothing uploaded, no signup.
          </p>

          {/* Animated pipeline */}
          <div className="combo-rise relative mx-auto max-w-3xl rounded-2xl border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white/80 dark:bg-[#141414]/80 backdrop-blur shadow-sm overflow-hidden" style={{ animationDelay: "120ms" }}>
            <div className="flex items-center gap-2 px-3 py-2 border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F5] dark:bg-[#1E1E1E]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
              <span className="text-[11px] font-medium text-[#737373] ml-1">Combo pipeline</span>
              <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded text-[#4338CA] bg-[#6366F1]/12 dark:text-[#A5B4FC]">1 click</span>
            </div>
            <div className="combo-dots px-4 sm:px-8 py-8">
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {/* Input */}
                <PipeNode label="Input" accent="#6366F1" Icon={Upload} />
                {HERO_NODES.map((n, i) => (
                  <React.Fragment key={i}>
                    <FlowLink />
                    <div className="combo-node" style={{ animationDelay: `${i * 0.5}s` }}>
                      <PipeNode label={n.label} accent={n.accent} Icon={n.Icon} />
                    </div>
                  </React.Fragment>
                ))}
                <FlowLink />
                {/* Output */}
                <PipeNode label="Output" accent="#16A34A" Icon={Download} highlight />
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="combo-rise flex items-center justify-center gap-3 mt-8" style={{ animationDelay: "160ms" }}>
            <Link href="/tools/optimize-images" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#171717] dark:bg-white text-white dark:text-[#171717] hover:opacity-90 transition-opacity">
              Try a combo <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link href="/dashboard/studio" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#171717] dark:text-[#E5E5E5] hover:border-[#6366F1] hover:text-[#6366F1] transition-colors">
              Build your own
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="relative p-5 rounded-2xl border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#191919]">
                <span className="absolute top-4 right-4 text-3xl font-extrabold text-[#6366F1]/10 leading-none">{i + 1}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6366F1]/12 text-[#6366F1] mb-3">
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                </span>
                <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1">{s.title}</p>
                <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── ALL COMBOS ───────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between gap-3 mb-5">
          <h2 className="text-lg font-bold text-[#171717] dark:text-[#E5E5E5]">Every combo</h2>
          <Link href="/tools" className="text-xs font-medium text-[#6366F1] hover:underline shrink-0">All tools →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {combos.map((combo) => (
            <Link
              key={combo.slug}
              href={`/tools/${combo.slug}`}
              className="combo-card group p-4 bg-white dark:bg-[#191919] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-2xl hover:border-[#6366F1] dark:hover:border-[#6366F1]"
            >
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] group-hover:text-[#6366F1] transition-colors">
                  {combo.name}
                </p>
                <ArrowRight className="h-4 w-4 text-[#A3A3A3] group-hover:text-[#6366F1] group-hover:translate-x-0.5 transition-all shrink-0" strokeWidth={2} />
              </div>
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
        <div className="mt-8 relative overflow-hidden rounded-2xl border border-[#6366F1]/30 p-6 sm:p-7 combo-dots">
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-[#171717] dark:text-[#E5E5E5] mb-1">Want a recipe that doesn&apos;t exist yet?</p>
              <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-snug max-w-xl">
                Build your own multi-step pipeline on the visual canvas — crop, resize, compress, WebP, watermark, strip EXIF, AI rename and more. Drag nodes, connect, run.
              </p>
            </div>
            <Link href="/dashboard/studio" className="sm:ml-auto shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
              Open Node Studio <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// ── Hero pipeline node ──────────────────────────────────────────────────────
function PipeNode({
  label,
  accent,
  Icon,
  highlight = false,
}: {
  label: string;
  accent: string;
  Icon: LucideIcon;
  highlight?: boolean;
}) {
  return (
    <div
      className="shrink-0 w-[62px] sm:w-[82px] rounded-xl border bg-white dark:bg-[#1E1E1E] px-2 py-2.5 flex flex-col items-center gap-1.5"
      style={{ borderColor: highlight ? "rgba(22,163,74,0.4)" : "#E5E5E5" }}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: `${accent}1F` }}>
        <Icon className="h-3.5 w-3.5" strokeWidth={2} style={{ color: accent }} />
      </span>
      <span className="text-[9px] sm:text-[10px] font-semibold text-[#171717] dark:text-[#E5E5E5] text-center leading-tight">{label}</span>
    </div>
  );
}

// ── Animated flowing connector ──────────────────────────────────────────────
function FlowLink() {
  return (
    <svg width="26" height="20" viewBox="0 0 26 20" className="shrink-0" aria-hidden>
      <line
        x1="1" y1="10" x2="25" y2="10"
        stroke="#10B981" strokeWidth="2" strokeLinecap="round"
        strokeDasharray="5 5"
        style={{ animation: "comboFlow 0.9s linear infinite" }}
      />
      <polyline points="19,5 25,10 19,15" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
