import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers, FileImage, Lock, CheckCircle2, ImageDown } from "lucide-react";
import OpenTiffClient from "@/components/tools/OpenTiffClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import OpenFileHeroDemo from "@/components/tools/OpenFileHeroDemo";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";

const PUBLISHED = "2026-12-06";
const LAST_UPDATED = "2026-12-06";

export const metadata: Metadata = {
  title: "Open TIFF Online Free — TIFF Viewer, Convert to PNG/JPG",
  description:
    "Open and view .tif / .tiff files online, free. See the image in your browser and download it as PNG or JPG — no software, no signup, no upload. Files never leave your device.",
  keywords: [
    "open tiff online",
    "tiff viewer",
    "view tiff online",
    "open tif file",
    "tiff to jpg",
    "tiff to png",
    "convert tiff online",
    "tif viewer online",
    "open tiff without photoshop",
    "multipage tiff viewer",
  ],
  alternates: { canonical: `${APP_URL}/tools/open-tiff` },
  openGraph: {
    type: "website",
    url: `${APP_URL}/tools/open-tiff`,
    title: "Open TIFF Online Free — TIFF Viewer, Convert to PNG/JPG",
    description:
      "Open .tif / .tiff files in your browser and download as PNG or JPG. No software, no signup, no upload — files never leave your device.",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix - Open TIFF Online" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open TIFF Online Free — TIFF Viewer, Convert to PNG/JPG",
    description: "Open .tif / .tiff files in your browser and download as PNG or JPG. No upload.",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Open TIFF Online · SammaPix",
  description:
    "Free browser-based TIFF viewer. Open .tif / .tiff files, view the image, and download as PNG or JPG. 100% in-browser, files never uploaded.",
  url: `${APP_URL}/tools/open-tiff`,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web Browser",
  datePublished: PUBLISHED,
  dateModified: LAST_UPDATED,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const faqs = [
  {
    question: "How do I open a TIFF file online?",
    answer:
      "Drop your .tif or .tiff file here. SammaPix decodes it directly in your browser, renders the image, and lets you download it as PNG or JPG. No software to install, no account, and the file is never uploaded — it's processed on your device.",
  },
  {
    question: "Can I convert TIFF to JPG or PNG?",
    answer:
      "Yes. Once the TIFF is rendered, click PNG (lossless, keeps transparency) or JPG (smaller, flattened on white) to download. You can open several TIFFs at once and download them all as a single ZIP.",
  },
  {
    question: "Does it open multi-page TIFFs?",
    answer:
      "It reads multi-page TIFFs and shows the page count. The viewer renders the first page; export it as PNG or JPG. Multi-page export is on the roadmap.",
  },
  {
    question: "Is it free and private?",
    answer:
      "Opening and viewing TIFFs and downloading single images is 100% free, no signup. Everything runs in your browser so your files stay on your device. Downloading the whole batch as one ZIP is a Pro / Day Pass feature.",
  },
  {
    question: "Why won't my browser open TIFF normally?",
    answer:
      "Most browsers (Chrome, Firefox, Edge) can't display .tif / .tiff files natively — they download instead of showing them. This tool decodes the TIFF and renders it so you can actually see it and convert it.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to open a TIFF file online",
  step: [
    { "@type": "HowToStep", name: "Add your TIFF files", text: "Drop one or more .tif / .tiff files into the tool. They render instantly in your browser." },
    { "@type": "HowToStep", name: "View the image", text: "See the TIFF full size, plus the page count for multi-page scans." },
    { "@type": "HowToStep", name: "Download PNG or JPG", text: "Export the image, or grab the whole batch as a single ZIP. Nothing is uploaded." },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 2, name: "Open TIFF Online", item: `${APP_URL}/tools/open-tiff` },
  ],
};

const features = [
  {
    icon: <FileImage className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "Browsers can't open TIFF",
    description:
      "Chrome, Firefox and Edge download .tif files instead of showing them. SammaPix renders the image so you can actually see it.",
  },
  {
    icon: <Layers className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "Scans, prints & cameras",
    description:
      "Open multi-page scanned TIFFs, print-ready files and high-bit-depth camera TIFFs, then export a web-friendly PNG or JPG.",
  },
  {
    icon: <Lock className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "100% private",
    description:
      "TIFFs are often large and sensitive. Yours never leave your device — everything is processed locally in your browser.",
  },
];

export default function OpenTiffPage() {
  return (
    <main>
      <MetaViewContent contentName="Open TIFF" contentId="open-tiff" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-6">
        <Link href="/tools" className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] dark:text-[#737373] hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors mb-2">
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> All tools
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-4 lg:gap-8 items-center">
        <div>
        <div className="flex items-start gap-3 mb-2">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5" style={{ backgroundColor: "#6366F115", border: "1px solid #6366F130" }} aria-hidden="true">
            <ImageDown className="h-4 w-4" style={{ color: "#6366F1" }} strokeWidth={1.5} />
          </div>
          <h1 className="text-xl sm:text-[26px] font-semibold text-[#171717] dark:text-[#E5E5E5] tracking-tight leading-tight">
            Open TIFF Online. View .tif Files
          </h1>
        </div>

        <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3 max-w-2xl">
          Open and view <strong className="text-[#171717] dark:text-[#E5E5E5]">.tif / .tiff files</strong>{" "}
          right in your browser — your browser can&apos;t show them, this can. See the image, then download it as{" "}
          <strong className="text-[#171717] dark:text-[#E5E5E5]">PNG or JPG</strong>. No software, no signup, no upload.
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> No software</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> TIFF → PNG / JPG</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Batch + ZIP</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 100% private, no upload</span>
        </div>
        </div>
        <div className="max-w-[380px] w-full mx-auto lg:mx-0 lg:ml-auto">
          <OpenFileHeroDemo ext="TIFF" fileName="scan.tiff" demoSrc="/demo/cull-japan.webp" caption="TIFF → PNG / JPG · no upload" />
        </div>
        </div>
      </section>

      <OpenTiffClient />

      <HowToUse
        toolName="Open TIFF"
        steps={[
          { title: "Drop your .tif / .tiff file", desc: "Drag in one or more TIFF files, or click to browse. They render instantly in your browser." },
          { title: "View the image", desc: "See the TIFF full size — plus the page count for multi-page scans." },
          { title: "Download PNG or JPG", desc: "Export each image, or grab the whole batch as a single ZIP. Nothing is uploaded." },
        ]}
        proTip={{ text: "Need the exported images smaller for the web? Compress them after downloading.", linkLabel: "Compress images", linkHref: "/tools/compress" }}
      />

      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-6">Why open TIFFs with SammaPix?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className="p-4 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg">
                <div className="mb-2">{f.icon}</div>
                <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1">{f.title}</p>
                <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h3 id="quick-answer" className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">Quick answer</h3>
          <div data-tts-skip className="bg-gray-50 dark:bg-[#252525] border border-gray-200 dark:border-[#2A2A2A] rounded-md p-5">
            <p className="text-sm text-[#525252] dark:text-[#E5E5E5] leading-relaxed">
              To open a TIFF file online, use SammaPix Open TIFF: a free, browser-based TIFF viewer. Browsers can&apos;t display .tif / .tiff files natively, so drop your file here and it decodes and renders the image instantly, then lets you download it as PNG or JPG. It reads multi-page TIFFs and shows the page count. You can open several at once. Nothing is uploaded — the file is read entirely in your browser, so it stays private on your device. No software, no signup.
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

      <RelatedTools toolId="open-tiff" />
    </main>
  );
}
