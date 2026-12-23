import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers, FileImage, Lock, CheckCircle2, ImageDown } from "lucide-react";
import OpenPsdClient from "@/components/tools/OpenPsdClient";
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
    icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "No Photoshop needed",
    description:
      "Got a .psd but no Photoshop? Open it instantly in your browser and see the image without installing anything.",
  },
  {
    icon: <Layers className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "View image + layers",
    description:
      "See the composited Photoshop image and how many layers the file contains, then export the flattened result.",
  },
  {
    icon: <Lock className="h-5 w-5 text-ink" strokeWidth={1.5} />,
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
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("open-psd")}
          name="Open PSD"
          title="Open PSD Online."
          sub={"Open and view .psd Photoshop files right in your browser — no Photoshop required. See the image and layer count, then download it as PNG or JPG. No signup, no upload, files never leave your device."}
          chips={["No Photoshop", "PSD → PNG / JPG", "Batch + ZIP", "100% private, no upload"]}
        />
        <ToolStage kind={toolKind("open-psd")} text={stageText("open-psd")}>
          <OpenPsdClient />
        </ToolStage>
      </section>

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
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why open PSDs with SammaPix?
          </h2>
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

      {/* Quick answer — AI citation hook */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h3 id="quick-answer" className="text-[15px] md:text-base font-semibold text-ink mb-3">Quick answer</h3>
          <div data-tts-skip className="rounded-2xl bg-paper p-5">
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              To open a PSD file without Photoshop, use SammaPix Open PSD: a free, browser-based PSD viewer. Drop your .psd file and it renders the composited Photoshop image instantly, shows the layer count, and lets you download it as PNG (with transparency) or JPG. You can open several PSDs at once. Nothing is uploaded — the file is read entirely in your browser, so it stays private on your device. No Photoshop, no signup, no install.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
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

      <RelatedTools toolId="open-psd" />
    </main>
  );
}
