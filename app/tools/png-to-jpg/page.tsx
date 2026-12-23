import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, TrendingUp, Shield, FileImage, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import PngToJpgClient from "@/components/tools/PngToJpgClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/png-to-jpg`;

export const metadata: Metadata = {
  title: "PNG to JPG Converter — Free Online, Batch, No Upload (2026)",
  description:
    "Convert PNG to JPG free online. Batch convert up to 20 files, quality control 50-100%, no signup, no upload. 100% browser-based — files stay private.",
  keywords: [
    "png to jpg",
    "png to jpg converter",
    "convert png to jpg",
    "png to jpg online free",
    "batch png to jpg",
    "free png converter",
    "png to jpeg",
    "png jpg",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "PNG to JPG Converter — Free, Browser-Based",
    description:
      "Convert PNG to JPG online free. Batch up to 20 files, quality control, no signup, no upload.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix PNG to JPG Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PNG to JPG Converter — Free, Browser-Based",
    description: "Convert PNG to JPG online free. Batch, no upload, privacy-first.",
  },
};

const features = [
  {
    icon: <TrendingUp className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Smaller files",
    description:
      "JPG files are typically 70-90% smaller than PNG for photos. Ideal for email attachments, web uploads, and social media.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully browser-based",
    description:
      "Conversion uses the Canvas API natively in your browser. Your PNG files never leave your device — complete privacy guaranteed.",
  },
  {
    icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Batch + quality control",
    description:
      "Convert up to 20 PNGs at once. Quality slider 50-100%. Choose white or black background for transparent PNGs.",
  },
];

export default function PngToJpgPage() {
  return (
    <main>
      <MetaViewContent contentName="PNG to JPG Converter" contentId="png-to-jpg" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("png-to-jpg")}
          name="PNG to JPG Converter"
          title="PNG to JPG Converter."
          sub={"Convert PNG to JPG instantly in your browser. Reduces file size 70-90% — perfect for screenshots, web uploads, email attachments. Adjustable quality 1-100. No upload, no signup, no daily limits."}
          chips={["70-90% smaller", "Quality 1-100", "Batch up to 20", "100% private"]}
        />
        <ToolStage kind={toolKind("png-to-jpg")} text={stageText("png-to-jpg")}>
          <PngToJpgClient />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="PNG to JPG Converter"
        steps={[
          {
            title: "Drop your PNG files",
            desc: "Drag and drop PNG files onto the upload area — or click to browse. Up to 20 files per batch.",
          },
          {
            title: "Adjust quality and background",
            desc: "Choose quality (50–100%) and background color (white or black) for transparent PNGs. JPG does not support transparency.",
          },
          {
            title: "Convert and download",
            desc: "Click Convert. Files are processed locally in your browser. Download individually or all as a ZIP.",
          },
        ]}
        proTip={{
          text: "For even smaller files, compress the output JPGs with the Image Compressor tool.",
          linkLabel: "Compress images",
          linkHref: "/tools/compress",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why convert PNG to JPG?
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
            When should you convert PNG to JPG?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            PNG is a lossless format designed for graphics with sharp edges, logos and
            screenshots that require transparency. JPG is a lossy format optimized for
            photographic images — it achieves significantly smaller file sizes by discarding
            visually imperceptible details. For most photos, JPG is the better choice because
            the size savings far outweigh the minimal quality loss.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Convert PNG to JPG when: you need to reduce file size for email attachments, you are
            uploading photos to social platforms that don&apos;t need transparency, you want
            faster loading times for web images, or you need a format universally compatible
            with older software.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            What happens to transparent PNGs?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            JPG does not support transparency. When you convert a transparent PNG to JPG, the
            transparent pixels are replaced with a solid color — SammaPix lets you choose white
            (default) or black. If you need to keep transparency, convert to WebP instead using
            our{" "}
            <Link href="/tools/webp" className="underline underline-offset-2 font-semibold text-ink decoration-ink">
              WebP Converter
            </Link>
            .
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mt-4">
            Want the full walkthrough, including bulk conversion and the built-in Windows and Mac
            methods? Read{" "}
            <Link href="/blog/how-to-convert-png-to-jpg-free-no-upload" className="underline underline-offset-2 font-semibold text-ink decoration-ink">
              How to Convert PNG to JPG (Free, No Upload)
            </Link>
            .
          </p>
        </div>
      </section>

      <RelatedTools toolId="png-to-jpg" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Convert PNG to JPG",
            description:
              "Convert PNG images to JPG format using SammaPix. Batch conversion up to 20 files at once, quality control, transparent background handling, all in your browser.",
            totalTime: "PT1M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix PNG to JPG Converter",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your PNG files",
                text: "Drag and drop PNG files onto the upload area. You can convert up to 20 PNGs at once in a single batch.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Adjust quality and background",
                text: "Choose JPG quality between 50 and 100 percent. For transparent PNGs, pick white or black background — JPG does not support transparency.",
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
                name: "SammaPix PNG to JPG Converter",
                description:
                  "Convert PNG images to JPG format directly in your browser. Batch processing up to 20 files, quality control, transparent background handling, no upload.",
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
                  "PNG to JPG conversion",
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
                    name: "Is this PNG to JPG converter really free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup required, no daily limits on free tier (up to 20 files per batch). Pro users can process up to 200 files per batch.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are my PNG files uploaded to any server?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. SammaPix converts PNG to JPG entirely in your browser using the Canvas API. Your files never leave your device — complete privacy guaranteed.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What happens to transparent PNGs when converted to JPG?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "JPG does not support transparency. When converting a transparent PNG, transparent pixels are filled with a solid color — SammaPix lets you choose white (default) or black background. If you need transparency, convert to WebP instead.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "How much smaller is JPG compared to PNG?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "For photographic images, JPG is typically 70-90% smaller than PNG. For graphics with sharp edges (logos, screenshots), the savings are smaller — usually 30-50%. You can adjust the quality slider to control the tradeoff.",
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
                    name: "PNG to JPG Converter",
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
