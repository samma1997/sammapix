import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ComboStudio from "@/components/tools/ComboStudio";
import ComboFlowDemo from "@/components/tools/ComboFlowDemo";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import { ArrowLeft, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import MetaViewContent from "@/components/tracking/MetaViewContent";

const PUBLISHED = "2026-12-07";

export const metadata: Metadata = {
  title: "Optimize Images for Web Online Free (Resize + Compress + WebP)",
  description:
    "Optimize your images for the web in one click — resize to a web-friendly size, compress up to 80%, and convert to WebP. Batch, free, 100% in-browser, no upload.",
  keywords: [
    "optimize images for web",
    "image optimizer online",
    "optimize images online free",
    "resize compress convert webp",
    "web image optimizer",
    "batch image optimizer",
  ],
  alternates: { canonical: `${APP_URL}/tools/optimize-images` },
  openGraph: {
    title: "Optimize Images for Web Online Free (Resize + Compress + WebP)",
    description:
      "Resize, compress and convert to WebP in one click. Up to 80% smaller, web-ready. Batch, free, in-browser.",
    url: `${APP_URL}/tools/optimize-images`,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix Optimize Images for Web" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Optimize Images for Web Online Free (Resize + Compress + WebP)",
    description: "Resize, compress and convert to WebP in one click. Batch, free, in-browser.",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Optimize Images for Web · SammaPix",
  description:
    "Free browser-based combo that resizes, compresses and converts images to WebP for the web in one step. 100% in-browser, no upload.",
  url: `${APP_URL}/tools/optimize-images`,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web Browser",
  datePublished: PUBLISHED,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to optimize images for the web online",
  step: [
    { "@type": "HowToStep", name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
    { "@type": "HowToStep", name: "Run the combo", text: "Each image is resized to a web-friendly 1920px, compressed to 80%, then converted to WebP — in one pass." },
    { "@type": "HowToStep", name: "Download", text: "Download each WebP or the whole batch as a ZIP. Nothing is uploaded." },
  ],
};

const faqs = [
  {
    question: "What does 'optimize images for web' do here?",
    answer:
      "It runs three operations in a single pass: it resizes each image to a web-friendly size (max 1920px on the longest side), compresses it to about 80% quality, then converts it to WebP — the most efficient web format. The result is a dramatically lighter file that still looks sharp, ready to drop into a website.",
  },
  {
    question: "Why WebP?",
    answer:
      "WebP is typically 25-35% smaller than JPEG at the same quality and is supported by every modern browser. Combined with resizing and compression, it's the single biggest win for page-speed and Core Web Vitals.",
  },
  {
    question: "Is it free, and are my images private?",
    answer:
      "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro.",
  },
  {
    question: "Can I change the size, quality or format?",
    answer:
      "Yes — each node on the canvas has its own settings. To add more steps (crop, watermark, strip EXIF, AI rename…) or build your own pipeline, use Node Studio with a Pro or Day Pass.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 2, name: "Optimize Images for Web", item: `${APP_URL}/tools/optimize-images` },
  ],
};

export default function OptimizeImagesPage() {
  return (
    <main>
      <MetaViewContent contentName="Optimize Images for Web" contentId="optimize-images" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-6">
        <Link href="/tools" className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] dark:text-[#737373] hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors mb-3">
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> All tools
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-5 lg:gap-8 items-center">
          <div>
            <div className="flex items-start gap-3 mb-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5" style={{ backgroundColor: "#6366F115", border: "1px solid #6366F130" }} aria-hidden="true">
                <Layers className="h-4 w-4" style={{ color: "#6366F1" }} strokeWidth={1.5} />
              </div>
              <h1 className="text-xl sm:text-[26px] font-semibold text-[#171717] dark:text-[#E5E5E5] tracking-tight leading-tight">
                Optimize Images for Web. One Click, Three Steps
              </h1>
            </div>

            <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3 max-w-2xl">
              The full web-ready combo: <strong className="text-[#171717] dark:text-[#E5E5E5]">resize</strong> to a
              web-friendly size, <strong className="text-[#171717] dark:text-[#E5E5E5]">compress</strong> up to 80%, then
              convert to <strong className="text-[#171717] dark:text-[#E5E5E5]">WebP</strong> — in a single pass, in batch.
              No signup, no upload, everything runs in your browser.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] mb-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">1. Resize 1920px</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">2. Compress 80%</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">3. WebP</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#16A34A]/10 text-[#16A34A]">Download ZIP</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 3 steps · 1 click</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Batch</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Smaller + WebP</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 100% private, no upload</span>
            </div>
          </div>

          <ComboFlowDemo
            nodes={[
              { label: "Resize", icon: "resize" },
              { label: "Compress", icon: "compress" },
              { label: "WebP", icon: "webp" },
            ]}
            demoSrc="/demo/cull-thailand.webp"
          />
        </div>
      </section>

      <ComboStudio
        toolName="Optimize Images for Web"
        steps={[
          { kind: "resize", config: { maxPx: 1920 } },
          { kind: "compress", config: { quality: 80 } },
          { kind: "webp", config: { quality: 85 } },
        ]}
      />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-2">
        <div className="rounded-xl border border-[#6366F1]/30 bg-gradient-to-r from-[#6366F1]/6 to-transparent dark:from-[#6366F1]/12 p-4 flex items-center gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-0.5">Want your own combo?</p>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-snug">
              Build custom multi-step pipelines (crop, watermark, strip EXIF, AI rename…) on a visual canvas with Node Studio.
            </p>
          </div>
          <Link href="/dashboard/studio" className="ml-auto shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
            Open Node Studio <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <HowToUse
        toolName="Optimize Images for Web"
        steps={[
          { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
          { title: "Run the combo", desc: "Each image is resized to 1920px, compressed to 80%, then converted to WebP, in one pass." },
          { title: "Download", desc: "Download each WebP or the whole batch as a single ZIP." },
        ]}
        proTip={{ text: "Need different sizes or extra steps? Build your own pipeline on the visual canvas.", linkLabel: "Open Node Studio", linkHref: "/dashboard/studio" }}
      />

      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h3 id="quick-answer" className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">Quick answer</h3>
          <div data-tts-skip className="bg-gray-50 dark:bg-[#252525] border border-gray-200 dark:border-[#2A2A2A] rounded-md p-5">
            <p className="text-sm text-[#525252] dark:text-[#E5E5E5] leading-relaxed">
              To optimize images for the web, use SammaPix Optimize Images — a free combo that resizes to a web-friendly 1920px, compresses to about 80% quality, and converts to WebP in a single pass. WebP alone is 25-35% smaller than JPEG, so the three steps together give the biggest page-speed win. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <h2 className="text-xl font-semibold text-[#171717] dark:text-[#E5E5E5] mb-5">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.question}>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1">{f.question}</p>
              <p className="text-sm text-[#525252] dark:text-[#A3A3A3] leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools toolId="optimize-images" />
    </main>
  );
}
