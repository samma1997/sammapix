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
  title: "Remove Metadata and Compress Images Online Free (No Upload)",
  description:
    "Strip EXIF metadata and compress your images in one click — remove GPS, camera and date data, then shrink the file up to 80%. Batch, free, 100% in-browser, no upload.",
  keywords: [
    "remove metadata and compress image",
    "strip exif and compress",
    "remove exif compress online",
    "delete metadata compress photo",
    "strip gps data and compress",
    "clean metadata image online free",
  ],
  alternates: { canonical: `${APP_URL}/tools/strip-exif-compress` },
  openGraph: {
    title: "Remove Metadata and Compress Images Online Free (No Upload)",
    description:
      "Strip EXIF + compress in one click. Remove GPS/camera data and cut file size up to 80%. Batch, free, in-browser.",
    url: `${APP_URL}/tools/strip-exif-compress`,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix Strip EXIF and Compress" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Remove Metadata and Compress Images Online Free (No Upload)",
    description: "Strip EXIF + compress in one click. Batch, free, in-browser.",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Strip EXIF and Compress · SammaPix",
  description:
    "Free browser-based combo that removes all EXIF metadata and compresses images in one step. 100% in-browser, no upload.",
  url: `${APP_URL}/tools/strip-exif-compress`,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web Browser",
  datePublished: PUBLISHED,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to remove metadata and compress images online",
  step: [
    { "@type": "HowToStep", name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
    { "@type": "HowToStep", name: "Run the combo", text: "All EXIF metadata (GPS, camera, date) is stripped, then each image is compressed to 80% — in one pass." },
    { "@type": "HowToStep", name: "Download", text: "Download each clean image or the whole batch as a ZIP. Nothing is uploaded." },
  ],
};

const faqs = [
  {
    question: "What does 'remove metadata and compress' do?",
    answer:
      "It runs two operations in a single pass: first it strips all EXIF metadata — GPS location, camera model, serial number, date and time — from every image, then it compresses the file to about 80% quality. You get privacy-safe, lighter images ready to share.",
  },
  {
    question: "Which metadata gets removed?",
    answer:
      "All embedded EXIF data: GPS coordinates, camera make/model, lens, exposure settings, software, and timestamps. The visible image is untouched; only the hidden data is cleared.",
  },
  {
    question: "Is it free, and are my images private?",
    answer:
      "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server, which is exactly what you want when scrubbing private metadata. For very large batches you may be prompted to grab a Day Pass or Pro.",
  },
  {
    question: "Can I add more steps?",
    answer:
      "Yes — each node on the canvas has its own settings. To add resize, WebP, watermark or your own pipeline, use Node Studio with a Pro or Day Pass.",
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
    { "@type": "ListItem", position: 2, name: "Strip EXIF and Compress", item: `${APP_URL}/tools/strip-exif-compress` },
  ],
};

export default function StripExifCompressPage() {
  return (
    <main>
      <MetaViewContent contentName="Strip EXIF and Compress" contentId="strip-exif-compress" />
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
                Remove Metadata and Compress. One Click, Two Steps
              </h1>
            </div>

            <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3 max-w-2xl">
              A privacy combo that does both at once: <strong className="text-[#171717] dark:text-[#E5E5E5]">strip all EXIF</strong>{" "}
              metadata (GPS, camera, date), then <strong className="text-[#171717] dark:text-[#E5E5E5]">compress</strong> up to 80%
              smaller — single pass, in batch. No signup, no upload, everything runs in your browser.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] mb-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">1. Strip EXIF</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">2. Compress 80%</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#16A34A]/10 text-[#16A34A]">Download ZIP</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 2 steps · 1 click</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Batch</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> GPS + camera data removed</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 100% private, no upload</span>
            </div>
          </div>

          <ComboFlowDemo
            nodes={[
              { label: "Strip EXIF", icon: "exif" },
              { label: "Compress", icon: "compress" },
            ]}
            demoSrc="/demo/cull-japan.webp"
          />
        </div>
      </section>

      <ComboStudio
        toolName="Strip EXIF and Compress"
        steps={[
          { kind: "exif-strip" },
          { kind: "compress", config: { quality: 80 } },
        ]}
      />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-2">
        <div className="rounded-xl border border-[#6366F1]/30 bg-gradient-to-r from-[#6366F1]/6 to-transparent dark:from-[#6366F1]/12 p-4 flex items-center gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-0.5">Want your own combo?</p>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-snug">
              Build custom multi-step pipelines (resize, WebP, crop, watermark, AI rename…) on a visual canvas with Node Studio.
            </p>
          </div>
          <Link href="/dashboard/studio" className="ml-auto shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
            Open Node Studio <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <HowToUse
        toolName="Strip EXIF and Compress"
        steps={[
          { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
          { title: "Run the combo", desc: "All EXIF metadata is stripped, then each image is compressed to 80%, in one pass." },
          { title: "Download", desc: "Download each clean image or the whole batch as a single ZIP." },
        ]}
        proTip={{ text: "Need resize, WebP or extra steps? Build your own pipeline on the visual canvas.", linkLabel: "Open Node Studio", linkHref: "/dashboard/studio" }}
      />

      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h3 id="quick-answer" className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">Quick answer</h3>
          <div data-tts-skip className="bg-gray-50 dark:bg-[#252525] border border-gray-200 dark:border-[#2A2A2A] rounded-md p-5">
            <p className="text-sm text-[#525252] dark:text-[#E5E5E5] leading-relaxed">
              To remove metadata and compress images, use SammaPix Strip EXIF and Compress — a free combo that strips all EXIF data (GPS, camera, date) and then compresses each image to about 80% in a single pass. Because everything runs in your browser and nothing is uploaded, it's genuinely private — the safest way to scrub location data before sharing. It works in batch and needs no signup.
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

      <RelatedTools toolId="strip-exif-compress" />
    </main>
  );
}
