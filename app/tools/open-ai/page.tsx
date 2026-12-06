import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PenTool, FileImage, Lock, CheckCircle2, ImageDown } from "lucide-react";
import OpenAiClient from "@/components/tools/OpenAiClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import OpenFileHeroDemo from "@/components/tools/OpenFileHeroDemo";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";

const PUBLISHED = "2026-12-06";
const LAST_UPDATED = "2026-12-06";

export const metadata: Metadata = {
  title: "Open AI File Online Free — View Illustrator (.ai) Without Illustrator",
  description:
    "Open and view Adobe Illustrator .ai files online, free. See the artwork in your browser and download it as PNG or JPG — no Illustrator, no signup, no upload. Files never leave your device.",
  keywords: [
    "open ai file online",
    "ai file viewer",
    "view ai file",
    "open illustrator file online",
    "ai to png",
    "ai to jpg",
    "open ai file without illustrator",
    "illustrator file viewer",
    "convert ai to jpg",
    "ai file opener",
  ],
  alternates: { canonical: `${APP_URL}/tools/open-ai` },
  openGraph: {
    type: "website",
    url: `${APP_URL}/tools/open-ai`,
    title: "Open AI File Online Free — View Illustrator (.ai) Without Illustrator",
    description:
      "Open Adobe Illustrator .ai files in your browser and download as PNG or JPG. No Illustrator, no signup, no upload — files never leave your device.",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix - Open AI File Online" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open AI File Online Free — View Illustrator (.ai) Without Illustrator",
    description: "Open Adobe Illustrator .ai files in your browser and download as PNG or JPG. No upload.",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Open AI File Online · SammaPix",
  description:
    "Free browser-based Adobe Illustrator .ai viewer. Open .ai files, view the artwork, and download as PNG or JPG. 100% in-browser, files never uploaded.",
  url: `${APP_URL}/tools/open-ai`,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web Browser",
  datePublished: PUBLISHED,
  dateModified: LAST_UPDATED,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const faqs = [
  {
    question: "How do I open an .ai file without Illustrator?",
    answer:
      "Drop your Adobe Illustrator .ai file here. SammaPix renders it directly in your browser and lets you download the artwork as PNG or JPG. No Illustrator, no account, and the file is never uploaded — it's processed on your device.",
  },
  {
    question: "Can I convert an AI file to JPG or PNG?",
    answer:
      "Yes. Once the .ai file is rendered, click PNG (lossless) or JPG (smaller, flattened on white) to download. You can open several .ai files at once and download them all as a single ZIP.",
  },
  {
    question: "My .ai file shows an error — why?",
    answer:
      "SammaPix opens .ai files that contain a PDF-compatible stream, which Illustrator saves by default. Very old files, or ones saved without 'Create PDF Compatible File', can't be read. Re-save it from Illustrator with that option on and it will open.",
  },
  {
    question: "Is it free, and are my files private?",
    answer:
      "Opening and viewing .ai files and downloading single images is 100% free, no signup. Everything runs in your browser so your files stay on your device. Downloading the whole batch as one ZIP is a Pro / Day Pass feature.",
  },
  {
    question: "Does it open all artboards?",
    answer:
      "The viewer renders the first artboard and shows how many artboards the file has. Multi-artboard export is on the roadmap.",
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
  name: "How to open an AI file without Illustrator",
  step: [
    { "@type": "HowToStep", name: "Add your .ai files", text: "Drop one or more Illustrator .ai files into the tool. They render instantly in your browser." },
    { "@type": "HowToStep", name: "View the artwork", text: "See the first artboard full size, plus how many artboards the file has." },
    { "@type": "HowToStep", name: "Download PNG or JPG", text: "Export the image, or grab the whole batch as a single ZIP. Nothing is uploaded." },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 2, name: "Open AI File Online", item: `${APP_URL}/tools/open-ai` },
  ],
};

const features = [
  {
    icon: <PenTool className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "No Illustrator needed",
    description:
      "Got a .ai file but no Illustrator? Open it instantly in your browser and see the artwork without installing anything.",
  },
  {
    icon: <FileImage className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "Export PNG or JPG",
    description:
      "Render the first artboard at high resolution and download it as a web-friendly PNG or JPG in one click.",
  },
  {
    icon: <Lock className="h-5 w-5 text-gray-700 dark:text-gray-400" strokeWidth={1.5} />,
    title: "100% private",
    description:
      "Design files can be confidential. Yours never leave your device — everything is processed locally in your browser.",
  },
];

export default function OpenAiPage() {
  return (
    <main>
      <MetaViewContent contentName="Open AI File" contentId="open-ai" />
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
            Open AI File Online. View Illustrator Files
          </h1>
        </div>

        <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3 max-w-2xl">
          Open and view Adobe Illustrator <strong className="text-[#171717] dark:text-[#E5E5E5]">.ai files</strong>{" "}
          right in your browser — no Illustrator required. See the artwork, then download it as{" "}
          <strong className="text-[#171717] dark:text-[#E5E5E5]">PNG or JPG</strong>. No signup, no upload, files never leave your device.
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> No Illustrator</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> AI → PNG / JPG</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> Batch + ZIP</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> 100% private, no upload</span>
        </div>
        </div>
        <div className="max-w-[380px] w-full mx-auto lg:mx-0 lg:ml-auto">
          <OpenFileHeroDemo ext="AI" fileName="logo.ai" demoSrc="/demo/cull-france.webp" caption="Illustrator .ai → PNG / JPG · no upload" />
        </div>
        </div>
      </section>

      <OpenAiClient />

      <HowToUse
        toolName="Open AI File"
        steps={[
          { title: "Drop your .ai file", desc: "Drag in one or more Illustrator files, or click to browse. They render instantly in your browser." },
          { title: "View the artwork", desc: "See the first artboard full size, plus how many artboards the file has." },
          { title: "Download PNG or JPG", desc: "Export each image, or grab the whole batch as a single ZIP. Nothing is uploaded." },
        ]}
        proTip={{ text: "Need the exported images smaller for the web? Compress them after downloading.", linkLabel: "Compress images", linkHref: "/tools/compress" }}
      />

      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-6">Why open .ai files with SammaPix?</h2>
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
              To open an Adobe Illustrator .ai file without Illustrator, use SammaPix Open AI File: a free, browser-based .ai viewer. Drop your .ai file and it renders the artwork instantly (from the PDF-compatible data Illustrator saves by default), shows the artboard count, and lets you download it as PNG or JPG. You can open several at once. Nothing is uploaded — the file is read entirely in your browser, so it stays private on your device. No Illustrator, no signup, no install.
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

      <RelatedTools toolId="open-ai" />
    </main>
  );
}
