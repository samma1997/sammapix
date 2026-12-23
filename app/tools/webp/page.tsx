import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, TrendingUp, Shield, FileImage, FileImage as WebpIcon, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import WebpClient from "@/components/tools/WebpClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Convert to WebP Online Free",
  description:
    "Convert JPG, PNG & HEIC to WebP in seconds. Cut file size by 50% with 15+ format options. Browser-based, free, no signup needed.",
  keywords: [
    "webp converter",
    "convert to webp",
    "jpg to webp",
    "png to webp",
    "free webp converter",
    "online webp conversion",
    "convert image online",
    "web performance",
    "modern image format",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/webp`,
  },
  openGraph: {
    title: "Convert to WebP Online Free",
    description:
      "Convert JPG, PNG & HEIC to WebP in seconds. Cut file size by 50% with 15+ format options. Browser-based, free, no signup needed.",
    url: `${APP_URL}/tools/webp`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix WebP Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convert to WebP Online Free",
    description:
      "Convert JPG, PNG & HEIC to WebP in seconds. Cut file size by 50% with 15+ format options. Browser-based, free, no signup needed.",
  },
};

const features = [
  {
    icon: <TrendingUp className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Up to 30% smaller files",
    description:
      "WebP consistently produces smaller files than JPEG and PNG at equivalent visual quality, improving your Core Web Vitals score.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully browser-based",
    description:
      "Conversion uses the Canvas API natively in your browser. No files are sent to any server, your images stay private.",
  },
  {
    icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "JPG · PNG · GIF supported",
    description:
      "Convert from JPEG, PNG, and GIF to WebP. Batch-process multiple images at once and download as a ZIP archive.",
  },
];


export default function WebpPage() {
  return (
    <main>
      <MetaViewContent contentName="WebP Converter" contentId="webp" />
      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("webp")}
          name="WebP Converter"
          title="Convert to WebP."
          sub={"Convert JPG, PNG, GIF and HEIC to WebP instantly. Cut file size 25–65% with the same visual quality, improve Core Web Vitals and page speed. Everything runs in your browser. No upload, no signup, batch processing for free."}
          chips={["Free forever", "No sign-up", "No upload", "Batch ZIP"]}
        />
        <ToolStage kind={toolKind("webp")} text={stageText("webp")}>
          <WebpClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="WebP Converter"
        steps={[
          {
            title: "Drop your images",
            desc: "Drag and drop JPG, PNG or GIF files onto the upload area, or click to select them.",
          },
          {
            title: "Files convert automatically",
            desc: "Each file is converted to WebP instantly in your browser using the Canvas API. No settings needed.",
          },
          {
            title: "Download WebP files",
            desc: "Download each converted file individually or get them all in a single ZIP archive.",
          },
        ]}
        proTip={{
          text: "Compress your WebP files further with the Image Compressor to get the smallest possible size.",
          linkLabel: "Compress images",
          linkHref: "/tools/compress",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why convert to WebP?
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
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What is WebP and why does it matter?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            WebP is a modern image format developed by Google that provides
            superior compression for web images. It supports both lossy and
            lossless compression, transparency (like PNG), and animation (like
            GIF), all in a single format that is 25–34% smaller than JPEG.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Google PageSpeed Insights and Lighthouse actively flag JPEG and PNG
            images and suggest converting to WebP or AVIF. Serving WebP images
            can directly improve your Core Web Vitals, particularly Largest
            Contentful Paint (LCP).
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Is WebP supported by all browsers?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Yes. WebP has been supported by Chrome, Firefox, Safari (since
            version 14), Edge, and all modern mobile browsers since 2020. It is
            safe to use WebP as your primary image format for all web projects
            today.
          </p>
        </div>
      </section>

      {/* Related guide */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <div className="rounded-2xl bg-paper p-5 mt-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-1">📖 Related guide</p>
            <a href="/blog/best-image-format-for-web-2026" className="text-[15px] md:text-base font-bold text-ink flex items-center gap-1">
              How to Convert JPG to WebP (and Why You Should) →
            </a>
          </div>
        </div>
      </section>

      <RelatedTools toolId="webp" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Convert Images to WebP",
            description: "Convert JPG, PNG and GIF images to WebP format using SammaPix. WebP files are 25-35% smaller than JPEG at the same quality, improving page load speed and Core Web Vitals.",
            totalTime: "PT2M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix WebP Converter",
              url: `${APP_URL}/tools/webp`
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your images",
                text: "Drag and drop JPG, PNG or GIF files onto the SammaPix converter, or click to browse your computer. You can upload multiple files at once for batch conversion. The tool processes everything locally in your browser.",
                url: `${APP_URL}/tools/webp`
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Files convert automatically",
                text: "Each file is instantly converted to WebP format using the browser's Canvas API. No additional settings are needed - the tool automatically uses the optimal compression level (85% quality by default). Conversion typically takes just 1-2 seconds per image.",
                url: `${APP_URL}/tools/webp`
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Download WebP files",
                text: "Download each converted WebP file individually, or click 'Download all as ZIP' to get all converted images in a single archive. The files are ready to use immediately on your website or in your projects.",
                url: `${APP_URL}/tools/webp`
              }
            ]
          }),
        }}
      />

      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                name: "SammaPix WebP Converter",
                description:
                  "Convert JPG, PNG and GIF images to WebP format directly in your browser. WebP files are 25-35% smaller than JPEG with same visual quality.",
                url: `${APP_URL}/tools/webp`,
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
                  url: `${APP_URL}`,
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "4.7",
                  ratingCount: "120",
                },
                featureList: [
                  "JPG/PNG/GIF to WebP conversion",
                  "25-35% file size reduction",
                  "Batch processing",
                  "Quality control slider",
                  "ZIP download",
                  "Browser-based conversion",
                ],
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Is WebP better than JPEG?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes, for web use. WebP consistently produces 25-35% smaller files than JPEG at equivalent visual quality. It also supports transparency like PNG and animation like GIF. The only reason not to use WebP is if you need to support very old browsers (pre-2020)."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do all browsers support WebP in 2026?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. WebP is supported by Chrome, Firefox, Safari (since version 14), Edge, and all modern mobile browsers. Since 2020, support has been essentially universal across all devices released in the last 5+ years."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Does converting to WebP lose quality?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "No. SammaPix converts images to WebP with 85% quality by default, which is visually indistinguishable from the original. You can adjust the quality slider from 0-100% to control the tradeoff between file size and visual fidelity."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How much smaller is WebP than JPEG?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "On average, a WebP file is 25-35% smaller than an equivalent JPEG at the same perceived quality. For example, a 1MB JPEG typically converts to 650-750KB in WebP. The exact savings depend on the image content, but WebP is consistently smaller."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: `${APP_URL}`,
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
                    name: "WebP Converter",
                    item: `${APP_URL}/tools/webp`,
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
