import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ComboClient from "@/components/tools/ComboClient";
import ComboFlowDemo from "@/components/tools/ComboFlowDemo";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import { ArrowLeft, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import MetaViewContent from "@/components/tracking/MetaViewContent";

const PUBLISHED = "2026-12-07";

export const metadata: Metadata = {
  title: "Resize and Compress Images Online Free (Batch, No Upload)",
  description:
    "Resize and compress your images in one click — two steps, one upload. Shrink dimensions to web-friendly size and cut file weight up to 80%. Batch, free, 100% in-browser, no upload.",
  keywords: [
    "resize and compress image",
    "resize and compress online",
    "compress and resize image",
    "reduce image size online",
    "resize compress batch",
    "shrink image dimensions and file size",
  ],
  alternates: { canonical: `${APP_URL}/tools/resize-compress` },
  openGraph: {
    title: "Resize and Compress Images Online Free (Batch, No Upload)",
    description:
      "Resize + compress your images in one click. Web-friendly dimensions and up to 80% smaller files. Batch, free, in-browser.",
    url: `${APP_URL}/tools/resize-compress`,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix Resize and Compress" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resize and Compress Images Online Free (Batch, No Upload)",
    description: "Resize + compress your images in one click. Batch, free, in-browser.",
  },
};

// The preset combo pipeline (no AI → fully public, no login).
const STEPS = [
  { id: "resize", label: "Resize (max 1920px)", enabled: true, isAi: false, settings: { maxWidthOrHeight: 1920 } },
  { id: "compress", label: "Compress (80%)", enabled: true, isAi: false, settings: { quality: 80 } },
];

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Resize and Compress · SammaPix",
  description:
    "Free browser-based combo tool that resizes images to a web-friendly size and compresses them in one step. 100% in-browser, no upload.",
  url: `${APP_URL}/tools/resize-compress`,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web Browser",
  datePublished: PUBLISHED,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to resize and compress images online",
  step: [
    { "@type": "HowToStep", name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
    { "@type": "HowToStep", name: "Run the combo", text: "The images are resized to a web-friendly 1920px, then compressed to 80% quality — in one pass." },
    { "@type": "HowToStep", name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
  ],
};

const faqs = [
  {
    question: "What does 'resize and compress' do in one step?",
    answer:
      "It runs two operations in a single pass: first it resizes each image down to a web-friendly size (max 1920px on the longest side), then it compresses it to about 80% quality. The result is a much smaller file that still looks great — ideal for websites, email and sharing.",
  },
  {
    question: "Is it free, and are my images private?",
    answer:
      "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro.",
  },
  {
    question: "Can I choose the exact size or quality?",
    answer:
      "This combo uses a web-friendly preset (1920px, 80%). To pick exact dimensions, quality, or to build your own multi-step pipeline (crop, watermark, WebP, rename…), use Node Studio with a Pro or Day Pass.",
  },
  {
    question: "What formats can I use?",
    answer:
      "JPG, PNG and WebP images. HEIC files from iPhone are converted automatically before the combo runs.",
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
    { "@type": "ListItem", position: 2, name: "Resize and Compress", item: `${APP_URL}/tools/resize-compress` },
  ],
};

export default function ResizeCompressPage() {
  return (
    <main>
      <MetaViewContent contentName="Resize and Compress" contentId="resize-compress" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-6">
        <Link href="/tools" className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] dark:text-[#737373] hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors mb-2">
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> All tools
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-4 lg:gap-8 items-center">
        <div>
        <div className="flex items-start gap-3 mb-2">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5" style={{ backgroundColor: "#6366F115", border: "1px solid #6366F130" }} aria-hidden="true">
            <Layers className="h-4 w-4" style={{ color: "#6366F1" }} strokeWidth={1.5} />
          </div>
          <h1 className="text-xl sm:text-[26px] font-semibold text-[#171717] dark:text-[#E5E5E5] tracking-tight leading-tight">
            Resize and Compress. One Click, Two Steps
          </h1>
        </div>

        <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3 max-w-2xl">
          A combo that does both at once: <strong className="text-[#171717] dark:text-[#E5E5E5]">resize</strong> your
          images to a web-friendly size, then <strong className="text-[#171717] dark:text-[#E5E5E5]">compress</strong>{" "}
          them up to 80% smaller — in a single pass, in batch. No signup, no upload, everything runs in your browser.
        </p>

        {/* Visual of the combo steps */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] mb-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">1. Resize 1920px</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">2. Compress 80%</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#16A34A]/10 text-[#16A34A]">Download ZIP</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 2 steps · 1 click</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Batch</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Up to 80% smaller</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 100% private, no upload</span>
        </div>
        </div>
        <div className="max-w-[400px] w-full mx-auto lg:mx-0 lg:ml-auto">
          <ComboFlowDemo
            nodes={[{ label: "Resize", icon: "resize" }, { label: "Compress", icon: "compress" }]}
            demoSrc="/demo/cull-italy.webp"
          />
        </div>
        </div>
      </section>

      <ComboClient
        toolName="Resize and Compress"
        steps={STEPS}
        requiresLogin={false}
        hasAiSteps={false}
      />

      {/* Upgrade nudge: custom pipelines → Node Studio (subscription path) */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-2">
        <div className="rounded-xl border border-[#6366F1]/30 bg-gradient-to-r from-[#6366F1]/6 to-transparent dark:from-[#6366F1]/12 p-4 flex items-center gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-0.5">Want your own combo?</p>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-snug">
              Build custom multi-step pipelines (crop, WebP, watermark, strip EXIF, AI rename…) on a visual canvas with Node Studio.
            </p>
          </div>
          <Link href="/dashboard/studio" className="ml-auto shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
            Open Node Studio <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <HowToUse
        toolName="Resize and Compress"
        steps={[
          { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
          { title: "Run the combo", desc: "Each image is resized to a web-friendly 1920px, then compressed to 80% quality, in one pass." },
          { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
        ]}
        proTip={{ text: "Need exact sizes or your own multi-step pipeline? Build it on the visual canvas.", linkLabel: "Open Node Studio", linkHref: "/dashboard/studio" }}
      />

      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h3 id="quick-answer" className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">Quick answer</h3>
          <div data-tts-skip className="bg-gray-50 dark:bg-[#252525] border border-gray-200 dark:border-[#2A2A2A] rounded-md p-5">
            <p className="text-sm text-[#525252] dark:text-[#E5E5E5] leading-relaxed">
              To resize and compress images in one step, use SammaPix Resize and Compress — a free combo that runs both operations in a single pass. It resizes each image to a web-friendly 1920px, then compresses it to about 80% quality, cutting file size dramatically while keeping it sharp. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup. For exact sizes or custom pipelines, use Node Studio.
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

      <RelatedTools toolId="resize-compress" />
    </main>
  );
}
