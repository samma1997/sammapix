import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, TrendingUp, Shield, FileImage, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import WebpToJpgClient from "@/components/tools/WebpToJpgClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/webp-to-jpg`;

export const metadata: Metadata = {
  title: "WebP to JPG Converter — Free, Browser-Based",
  description:
    "Convert WebP to JPG online free. Batch up to 20 files, quality control, no signup, no upload. Useful for compatibility with older apps, email clients, and Adobe software.",
  keywords: [
    "webp to jpg",
    "webp to jpg converter",
    "convert webp to jpg",
    "webp to jpg online free",
    "batch webp to jpg",
    "free webp converter",
    "webp to jpeg",
    "webp jpg",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "WebP to JPG Converter — Free, Browser-Based",
    description:
      "Convert WebP to JPG online free. Batch up to 20 files, quality control, no signup, no upload.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix WebP to JPG Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebP to JPG Converter — Free, Browser-Based",
    description: "Convert WebP to JPG online free. Batch, no upload, privacy-first.",
  },
};

const features = [
  {
    icon: <TrendingUp className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Universal compatibility",
    description:
      "JPG is supported by every app, email client, and operating system — including older software that can't open WebP. Convert WebP to JPG when you need maximum compatibility.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully browser-based",
    description:
      "Conversion uses the Canvas API natively in your browser. Your WebP files never leave your device — complete privacy guaranteed.",
  },
  {
    icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Batch + quality control",
    description:
      "Convert up to 20 WebPs at once. Quality slider 50-100%. Choose white or black background for transparent WebP animations or stickers.",
  },
];

export default function WebpToJpgPage() {
  return (
    <main>
      <MetaViewContent contentName="WebP to JPG Converter" contentId="webp-to-jpg" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("webp-to-jpg")}
          name="WebP to JPG Converter"
          title="WebP to JPG."
          sub={"Convert WebP to JPG instantly in your browser. Perfect when you need universal compatibility — Outlook, Photoshop CS6, Lightroom, legacy WordPress, email clients. No upload, no signup, no daily limits."}
          chips={["Batch up to 20", "Quality control", "100% private", "ZIP download"]}
        />
        <ToolStage kind={toolKind("webp-to-jpg")} text={stageText("webp-to-jpg")}>
          <WebpToJpgClient />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="WebP to JPG Converter"
        steps={[
          {
            title: "Drop your WebP files",
            desc: "Drag and drop WebP files onto the upload area — or click to browse. Up to 20 files per batch.",
          },
          {
            title: "Adjust quality and background",
            desc: "Choose JPG quality (50–100%) and background color (white or black) for transparent WebPs. JPG does not support transparency.",
          },
          {
            title: "Convert and download",
            desc: "Click Convert. Files are processed locally in your browser. Download individually or all as a ZIP.",
          },
        ]}
        proTip={{
          text: "For modern browsers and websites, keep images in WebP format — it's 25-35% smaller than JPG at the same quality.",
          linkLabel: "Convert to WebP instead",
          linkHref: "/tools/webp",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why convert WebP to JPG?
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
            When should you convert WebP to JPG?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            WebP is an excellent modern image format — 25-35% smaller than JPG at the same
            quality — but not every program can open it. If you save a WebP from a website and
            try to upload it to an older content management system, edit it in an old version
            of Photoshop, or attach it to an email for a non-tech-savvy recipient, you might
            hit compatibility issues.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Convert WebP to JPG when: you need to upload to a platform that doesn&apos;t support
            WebP, you&apos;re sending a photo to someone on an older device, you want to edit
            in legacy Photoshop versions (pre-2022), you need to print professionally (print
            shops prefer JPG), or you need a universally compatible format for email and
            archival purposes.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Will the JPG file be larger than the original WebP?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Often yes — JPG typically produces 25-35% larger files than WebP at the same
            perceived quality. This is the tradeoff for universal compatibility. You can reduce
            the quality slider (try 85%) to get smaller JPGs. If you need to preserve
            transparency, convert to{" "}
            <Link
              href="/tools/webp-to-png"
              className="underline underline-offset-2 font-semibold text-ink decoration-ink"
            >
              PNG instead
            </Link>
            .
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mt-4">
            Wondering why every image you download is a .webp lately, or how to handle it in
            Photoshop? Read{" "}
            <Link
              href="/blog/how-to-convert-webp-to-jpg-free-no-upload"
              className="underline underline-offset-2 font-semibold text-ink decoration-ink"
            >
              How to Convert WebP to JPG (Free, No Upload)
            </Link>
            .
          </p>
        </div>
      </section>

      <RelatedTools toolId="webp-to-jpg" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Convert WebP to JPG",
            description:
              "Convert WebP images to JPG format using SammaPix. Batch conversion up to 20 files at once, quality control, transparent background handling, all in your browser.",
            totalTime: "PT1M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix WebP to JPG Converter",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your WebP files",
                text: "Drag and drop WebP files onto the upload area. You can convert up to 20 WebPs at once in a single batch.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Adjust quality and background",
                text: "Choose JPG quality between 50 and 100 percent. For transparent WebPs, pick white or black background — JPG does not support transparency.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Convert and download",
                text: "Click Convert. All processing happens locally in your browser. Download converted JPG files individually or all together as a ZIP archive.",
                url: TOOL_URL,
              },
            ],
          }),
        }}
      />

      {/* SoftwareApplication + FAQ + Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                name: "SammaPix WebP to JPG Converter",
                description:
                  "Convert WebP images to JPG format directly in your browser. Batch processing up to 20 files, quality control, transparent background handling, no upload.",
                url: TOOL_URL,
                applicationCategory: "PhotographyApplication",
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
                  "WebP to JPG conversion",
                  "Batch processing up to 20 files",
                  "Quality control (50-100%)",
                  "Transparent background handling",
                  "ZIP download for batches",
                  "Client-side conversion — no upload",
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Why would I convert WebP to JPG?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "JPG is universally compatible with every app, email client, and operating system — including older software that cannot open WebP. Convert when you need to share images with someone on an older device, upload to a platform that doesn't support WebP, or edit in legacy photo software.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Is this WebP to JPG converter really free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup required. Free tier supports up to 20 files per batch. Pro users can process up to 500 files per batch.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are my WebP files uploaded to any server?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. SammaPix converts WebP to JPG entirely in your browser using the Canvas API. Your files never leave your device — complete privacy guaranteed.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What happens to transparent WebPs when converted to JPG?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "JPG does not support transparency. When converting a transparent WebP (common for stickers and graphics), transparent pixels are filled with a solid color — SammaPix lets you choose white (default) or black background. If you need transparency, convert to PNG instead.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Will the JPG be larger than the original WebP?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Typically yes — JPG is 25-35% larger than WebP at the same visual quality. This is the tradeoff for universal compatibility. Reduce the quality slider (try 85%) to get smaller JPGs.",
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
                    name: "WebP to JPG Converter",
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
