import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, FileText, Shield, Stamp, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import PdfWatermarkClient from "@/components/tools/PdfWatermarkClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/pdf-watermark`;

export const metadata: Metadata = {
  title: "Watermark a PDF Online Free: No Upload",
  description:
    "Add a text or image watermark to every PDF page in your browser. CONFIDENTIAL, DRAFT, logo — choose opacity, rotation and position. No upload, 100% private.",
  keywords: [
    "watermark pdf",
    "add watermark to pdf",
    "pdf watermark online",
    "stamp pdf confidential",
    "add logo to pdf",
    "watermark pdf no upload",
    "pdf watermark free",
    "add draft watermark to pdf",
    "confidential watermark pdf",
    "pdf stamp online",
    "watermark pdf browser",
    "add text watermark pdf",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Watermark a PDF Online Free: No Upload",
    description:
      "Add text or image watermarks to every page of a PDF in your browser. Choose opacity, rotation and position. 100% private — your file never leaves your device.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Watermark PDF Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Watermark a PDF Free — No Upload",
    description:
      "Stamp CONFIDENTIAL, DRAFT, or your logo on every PDF page locally. No upload, no signup.",
  },
};

const features = [
  {
    icon: <Stamp className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Text and image watermarks",
    description:
      "Choose between a text watermark (CONFIDENTIAL, DRAFT, or any custom text) or upload a PNG/JPG logo. Control font size, color, opacity, rotation, and position.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully private, no upload",
    description:
      "Everything runs in your browser via pdf-lib. Your PDF and logo never leave your device, are never stored on a server, and require no account to use.",
  },
  {
    icon: <FileText className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Three placement modes",
    description:
      "Center (diagonal stamp), Tile (repeated pattern across the whole page) or Bottom. Combine with opacity and rotation for exactly the look you need.",
  },
];

export default function PdfWatermarkPage() {
  return (
    <main>
      <MetaViewContent contentName="PDF Watermark" contentId="pdf-watermark" />

      {/* Hero — split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("pdf-watermark")}
          name="PDF Watermark"
          title="Watermark a PDF."
          sub={"Stamp a watermark on every page of a PDF directly in your browser. No upload required — everything runs locally using pdf-lib. Choose text (CONFIDENTIAL, DRAFT, custom) or upload a logo, then control opacity, rotation and position."}
          chips={["Text and image watermarks", "Center / Tile / Bottom", "Opacity and rotation controls", "100% private"]}
        />
        <ToolStage kind={toolKind("pdf-watermark")} text={stageText("pdf-watermark")}>
          <PdfWatermarkClient />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="PDF Watermark"
        steps={[
          {
            title: "Drop your PDF",
            desc: "Drag and drop any PDF onto the upload area or click to browse. The tool reads the file instantly in your browser — no upload to any server.",
          },
          {
            title: "Choose watermark type and settings",
            desc: "Select Text to stamp CONFIDENTIAL, DRAFT or any custom text, then set color, font size, opacity, rotation and position. Select Image to upload a PNG/JPG logo with its own opacity and scale.",
          },
          {
            title: "Download the watermarked PDF",
            desc: "Click Add Watermark. The stamp is drawn on every page and the file downloads instantly. Text stays selectable on the rest of the document.",
          },
        ]}
        proTip={{
          text: "Need to protect the watermarked PDF with a password too? Try PDF Protect after.",
          linkLabel: "See PDF Protect",
          linkHref: "/tools/pdf-protect",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why watermark a PDF in your browser?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  {f.icon}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {f.title}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How PDF watermarking works
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            A PDF watermark is text or an image drawn directly onto every page of the document.
            Unlike a header or footer in a word processor, a PDF watermark is embedded into the
            page content layer itself using{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">page.drawText()</code>
            {" "}or{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">page.drawImage()</code>
            {" "}from the pdf-lib library. This tool runs entirely client-side: the PDF is never
            sent anywhere.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Which opacity should I use?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            For a <strong className="text-ink">subtle background stamp</strong>
            {" "}(barely visible, useful for internal drafts), set opacity between 10 and 20%.
            For a <strong className="text-ink">clearly visible confidential mark</strong>,
            use 30 to 50%. Full opacity (100%) is rarely used for watermarks — it obscures the
            underlying text. The default of 25% is a good starting point for most documents.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Text watermark vs. image watermark
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Use a <strong className="text-ink">text watermark</strong> for
            status labels (CONFIDENTIAL, DRAFT, COPY, SAMPLE) — they render crisply at any zoom
            level because they are drawn as vector text using the embedded Helvetica Bold font.
            Use an <strong className="text-ink">image watermark</strong> to
            stamp a company logo or signature. PNG is recommended for logos with transparency;
            JPEG works for photos. The image is embedded into the PDF and scaled to the
            percentage you choose.
          </p>
        </div>
      </section>

      <RelatedTools toolId="pdf-watermark" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Add a Watermark to a PDF",
            description:
              "Add a text or image watermark to every page of a PDF directly in your browser with SammaPix. No upload required, 100% private.",
            totalTime: "PT1M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix PDF Watermark",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your PDF",
                text: "Drag and drop your PDF onto the upload area or click to browse. The tool reads the file instantly in your browser, no server upload.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Choose watermark type and settings",
                text: "Select Text (CONFIDENTIAL, DRAFT, custom text) or Image (PNG/JPG logo). Set opacity, rotation and position.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Download the watermarked PDF",
                text: "Click Add Watermark and download your PDF with the stamp applied on every page.",
                url: TOOL_URL,
              },
            ],
          }),
        }}
      />

      {/* SoftwareApplication + FAQPage + BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["SoftwareApplication", "BusinessApplication"],
                name: "SammaPix PDF Watermark",
                description:
                  "Add text or image watermarks to every page of a PDF in your browser. Choose from text presets (CONFIDENTIAL, DRAFT) or upload a logo PNG/JPG. Control opacity, rotation and position. No upload, 100% private.",
                url: TOOL_URL,
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web Browser",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
                author: {
                  "@type": "Person",
                  name: "Luca Sammarco",
                  url: "https://lucasammarco.com",
                },
                creator: {
                  "@type": "Organization",
                  name: "SammaPix",
                  url: APP_URL,
                },
                featureList: [
                  "Text watermarks: CONFIDENTIAL, DRAFT, COPY, SAMPLE or custom",
                  "Image watermarks: embed PNG or JPG logo at any scale",
                  "3 position modes: Center, Tile (repeat), Bottom",
                  "Opacity control from 5% to 100%",
                  "Rotation control from -90° to +90°",
                  "Client-side, no upload, no server, 100% private",
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is this PDF watermark tool free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup, no watermark on the output (unless you add one yourself), no upload. Works on any PDF up to 100 MB.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are my PDF files uploaded to a server?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. SammaPix processes PDFs entirely in your browser using the pdf-lib library. Your document and logo never leave your device and are never stored on any server.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What file formats can I use for the image watermark?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "PNG and JPG are supported. PNG is recommended for logos with transparent backgrounds. JPEG works for photographic watermarks.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is the difference between Center, Tile and Bottom?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Center places a single watermark diagonally across the middle of each page. Tile repeats the watermark in a grid pattern covering the entire page. Bottom places it horizontally at the bottom of each page.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Will adding a watermark change the existing PDF content?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "The tool draws on top of each page without modifying existing content. Original text stays selectable and searchable, hyperlinks remain active, and images are untouched.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is the file size limit?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Up to 100 MB per PDF. Processing happens inside your browser tab, so keep the tab active while the file is being processed.",
                    },
                  },
                ],
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: APP_URL,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Tools",
                    item: `${APP_URL}/tools`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "Watermark PDF",
                    item: TOOL_URL,
                  },
                ],
              },
            ],
          }),
        }}
      />
    </main>
  );
}
