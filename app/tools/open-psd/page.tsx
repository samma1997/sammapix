import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers, FileImage, Lock, CheckCircle2, ImageDown } from "lucide-react";
import OpenPsdClient from "@/components/tools/OpenPsdClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import OpenFileHeroDemo from "@/components/tools/OpenFileHeroDemo";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";

const PUBLISHED = "2026-12-06";
const LAST_UPDATED = "2026-12-06";

export const metadata: Metadata = {
  title: "Open PSD Online Free — View Photoshop Files Without Photoshop",
  description:
    "Open and view .psd Photoshop files online, free. Render the image in your browser and download it as PNG or JPG — no Photoshop, no signup, no upload. Files never leave your device.",
  keywords: [
    "open psd online",
    "psd viewer",
    "view psd without photoshop",
    "open psd file online",
    "psd to png",
    "psd to jpg",
    "photoshop file viewer",
    "open photoshop file online",
    "psd opener",
    "convert psd online",
  ],
  alternates: { canonical: `${APP_URL}/tools/open-psd` },
  openGraph: {
    type: "website",
    url: `${APP_URL}/tools/open-psd`,
    title: "Open PSD Online Free — View Photoshop Files Without Photoshop",
    description:
      "Open .psd files in your browser and download as PNG or JPG. No Photoshop, no signup, no upload — files never leave your device.",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix - Open PSD Online" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open PSD Online Free — View Photoshop Files Without Photoshop",
    description:
      "Open .psd files in your browser and download as PNG or JPG. No Photoshop, no upload.",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Open PSD Online · SammaPix",
  description:
    "Free browser-based PSD viewer. Open Photoshop .psd files, view the image and layer count, and download as PNG or JPG. 100% in-browser, files never uploaded.",
  url: `${APP_URL}/tools/open-psd`,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web Browser",
  datePublished: PUBLISHED,
  dateModified: LAST_UPDATED,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const faqs = [
  {
    question: "How do I open a PSD file without Photoshop?",
    answer:
      "Drop your .psd file here. SammaPix reads it directly in your browser, renders the composited image, and lets you download it as PNG or JPG. No Photoshop, no account, and the file is never uploaded — it's processed entirely on your device.",
  },
  {
    question: "Can I convert PSD to PNG or JPG?",
    answer:
      "Yes. Once the PSD is rendered, click PNG (keeps transparency) or JPG (flattened on white) to download. You can open several PSDs at once and download them all as a single ZIP.",
  },
  {
    question: "Is it free, and are my files private?",
    answer:
      "Opening and viewing PSDs and downloading single images is 100% free with no signup. Everything runs in your browser — your files never leave your device. Downloading the whole batch as one ZIP is a Pro / Day Pass feature.",
  },
  {
    question: "My PSD shows an error — why?",
    answer:
      "SammaPix reads the saved composite preview inside the PSD. If a file was exported without 'Maximize Compatibility', it may not contain one. Re-save it from Photoshop with Maximize Compatibility turned on and it will open.",
  },
  {
    question: "Does it keep my layers?",
    answer:
      "The viewer shows how many layers the PSD has and renders the final flattened image. Editing individual layers requires a full editor; this tool is for quickly viewing and exporting the composed image.",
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
  name: "How to open a PSD file without Photoshop",
  step: [
    { "@type": "HowToStep", name: "Add your photos", text: "Drop one or more .psd files into the tool. They render instantly in your browser." },
    { "@type": "HowToStep", name: "View image and layers", text: "See the composited Photoshop image and how many layers the file has." },
    { "@type": "HowToStep", name: "Download PNG or JPG", text: "Export the image, or grab the whole batch as a single ZIP. Nothing is uploaded." },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 2, name: "Open PSD Online", item: `${APP_URL}/tools/open-psd` },
  ],
};

const features = [
  {
    icon: <FileImage className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "No Photoshop needed",
    description:
      "Got a .psd but no Photoshop? Open it instantly in your browser and see the image without installing anything.",
  },
  {
    icon: <Layers className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "View image + layers",
    description:
      "See the composited Photoshop image and how many layers the file contains, then export the flattened result.",
  },
  {
    icon: <Lock className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "100% private",
    description:
      "PSDs can be big and sensitive. Yours never leave your device — everything is processed locally in your browser.",
  },
];

export default function OpenPsdPage() {
  return (
    <main>
      <MetaViewContent contentName="Open PSD" contentId="open-psd" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-6">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] dark:text-[#737373] hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          All tools
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-4 lg:gap-8 items-center">
        <div>
        <div className="flex items-start gap-3 mb-2">
          <div
            className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
            style={{ backgroundColor: "#6366F115", border: "1px solid #6366F130" }}
            aria-hidden="true"
          >
            <ImageDown className="h-4 w-4" style={{ color: "#6366F1" }} strokeWidth={1.5} />
          </div>
          <h1 className="text-xl sm:text-[26px] font-semibold text-[#171717] dark:text-[#E5E5E5] tracking-tight leading-tight">
            Open PSD Online. View Photoshop Files
          </h1>
        </div>

        <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3 max-w-2xl">
          Open and view <strong className="text-[#171717] dark:text-[#E5E5E5]">.psd Photoshop files</strong>{" "}
          right in your browser — no Photoshop required. See the image and layer count, then download it as{" "}
          <strong className="text-[#171717] dark:text-[#E5E5E5]">PNG or JPG</strong>. No signup, no upload, files never leave your device.
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> No Photoshop</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> PSD → PNG / JPG</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Batch + ZIP</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 100% private, no upload</span>
        </div>
        </div>
        <div className="max-w-[380px] w-full mx-auto lg:mx-0 lg:ml-auto">
          <OpenFileHeroDemo ext="PSD" fileName="poster.psd" demoSrc="/demo/cull-italy.webp" caption="Photoshop PSD → PNG / JPG · no upload" />
        </div>
        </div>
      </section>

      <OpenPsdClient />

      <HowToUse
        toolName="Open PSD"
        steps={[
          { title: "Drop your .psd file", desc: "Drag in one or more Photoshop files, or click to browse. They render instantly in your browser." },
          { title: "View the image + layers", desc: "See the composited Photoshop image and how many layers the file has." },
          { title: "Download PNG or JPG", desc: "Export each image, or grab the whole batch as a single ZIP. Nothing is uploaded." },
        ]}
        proTip={{
          text: "Need the exported images smaller for the web? Compress them after downloading.",
          linkLabel: "Compress images",
          linkHref: "/tools/compress",
        }}
      />

      {/* Features */}
      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-6">
            Why open PSDs with SammaPix?
          </h2>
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

      {/* Quick answer — AI citation hook */}
      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h3 id="quick-answer" className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">Quick answer</h3>
          <div data-tts-skip className="bg-gray-50 dark:bg-[#252525] border border-gray-200 dark:border-[#2A2A2A] rounded-md p-5">
            <p className="text-sm text-[#525252] dark:text-[#E5E5E5] leading-relaxed">
              To open a PSD file without Photoshop, use SammaPix Open PSD: a free, browser-based PSD viewer. Drop your .psd file and it renders the composited Photoshop image instantly, shows the layer count, and lets you download it as PNG (with transparency) or JPG. You can open several PSDs at once. Nothing is uploaded — the file is read entirely in your browser, so it stays private on your device. No Photoshop, no signup, no install.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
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

      <RelatedTools toolId="open-psd" />
    </main>
  );
}
