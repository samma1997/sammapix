import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PenTool, FileImage, Lock, CheckCircle2, ImageDown } from "lucide-react";
import OpenAiClient from "@/components/tools/OpenAiClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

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
    icon: <PenTool className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "No Illustrator needed",
    description:
      "Got a .ai file but no Illustrator? Open it instantly in your browser and see the artwork without installing anything.",
  },
  {
    icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Export PNG or JPG",
    description:
      "Render the first artboard at high resolution and download it as a web-friendly PNG or JPG in one click.",
  },
  {
    icon: <Lock className="h-5 w-5 text-ink" strokeWidth={1.5} />,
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

      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("open-ai")}
          name="Open AI File"
          title="Open AI File Online."
          sub={"Open and view Adobe Illustrator .ai files right in your browser — no Illustrator required. See the artwork, then download it as PNG or JPG. No signup, no upload, files never leave your device."}
          chips={["No Illustrator", "AI → PNG / JPG", "Batch + ZIP", "100% private, no upload"]}
        />
        <ToolStage kind={toolKind("open-ai")} text={stageText("open-ai")}>
          <OpenAiClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="Open AI File"
        steps={[
          { title: "Drop your .ai file", desc: "Drag in one or more Illustrator files, or click to browse. They render instantly in your browser." },
          { title: "View the artwork", desc: "See the first artboard full size, plus how many artboards the file has." },
          { title: "Download PNG or JPG", desc: "Export each image, or grab the whole batch as a single ZIP. Nothing is uploaded." },
        ]}
        proTip={{ text: "Need the exported images smaller for the web? Compress them after downloading.", linkLabel: "Compress images", linkHref: "/tools/compress" }}
      />

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Why open .ai files with SammaPix?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <div className="mb-2">{f.icon}</div>
                <p className="text-[15px] md:text-base font-semibold text-ink mb-1">{f.title}</p>
                <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h3 id="quick-answer" className="text-[15px] md:text-base font-semibold text-ink mb-3">Quick answer</h3>
          <div data-tts-skip className="rounded-2xl bg-paper p-5">
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              To open an Adobe Illustrator .ai file without Illustrator, use SammaPix Open AI File: a free, browser-based .ai viewer. Drop your .ai file and it renders the artwork instantly (from the PDF-compatible data Illustrator saves by default), shows the artboard count, and lets you download it as PNG or JPG. You can open several at once. Nothing is uploaded — the file is read entirely in your browser, so it stays private on your device. No Illustrator, no signup, no install.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.question}>
              <p className="text-[15px] md:text-base font-semibold text-ink mb-1">{f.question}</p>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools toolId="open-ai" />
    </main>
  );
}
