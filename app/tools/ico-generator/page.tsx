import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Star, Shield, Layers, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import IcoGeneratorClient from "@/components/tools/IcoGeneratorClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/ico-generator`;

export const metadata: Metadata = {
  title: "Favicon ICO Generator — Free, Browser-Based",
  description:
    "Generate multi-size favicon.ico files from PNG, SVG, JPG, or WebP. Pick sizes (16, 32, 48, 64, 128, 256) and download the .ico instantly. No signup, no upload.",
  keywords: [
    "favicon generator",
    "ico generator",
    "favicon ico",
    "png to ico",
    "svg to ico",
    "multi-size favicon",
    "favicon.ico",
    "website icon",
    "browser tab icon",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Favicon ICO Generator — Free, Browser-Based",
    description:
      "Multi-size favicon.ico from any image — PNG, SVG, JPG, WebP. No upload, no signup.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Favicon ICO Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Favicon ICO Generator — Free, Browser-Based",
    description: "Generate multi-size favicon.ico from any image. Free, no upload.",
  },
};

const features = [
  {
    icon: <Layers className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Multi-size .ico",
    description:
      "Pack 16, 32, 48, 64, 128 and 256 px variants into a single .ico file — browsers pick the sharpest size automatically.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully browser-based",
    description:
      "ICO file is assembled locally with the native Canvas API and a tiny JS encoder. No upload, no server, your image stays on your device.",
  },
  {
    icon: <Star className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Any source format",
    description:
      "Start from PNG, SVG, JPG, WebP or GIF. Transparency is preserved — a square source 512×512 or bigger gives the cleanest result.",
  },
];

export default function IcoGeneratorPage() {
  return (
    <main>
      <MetaViewContent contentName="Favicon ICO Generator" contentId="ico-generator" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("ico-generator")}
          name="Favicon ICO Generator"
          title="Favicon Generator."
          sub={"Build a real multi-size .ico file from any image — 16, 32, 48, 64, 128, 256 px embedded in one file. Works for browsers, Windows shortcuts, macOS dock. PNG, SVG, JPG, WebP and GIF source. No upload."}
          chips={["6 sizes embedded", "PNG · SVG · JPG · WebP · GIF", "Browser-only", "No signup"]}
        />
        <ToolStage kind={toolKind("ico-generator")} text={stageText("ico-generator")}>
          <IcoGeneratorClient />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="Favicon ICO Generator"
        steps={[
          {
            title: "Upload your source image",
            desc: "PNG or SVG work best, but JPG, WebP and GIF are all supported. A square source 512×512 or bigger gives the cleanest result.",
          },
          {
            title: "Pick sizes",
            desc: "16/32/48 cover browser tabs and Windows taskbar. Add 64/128/256 for modern high-DPI displays and Windows 10/11 shortcuts.",
          },
          {
            title: "Download favicon.ico",
            desc: "SammaPix encodes all sizes into one .ico file locally. Drop it in your site root and add one <link> tag.",
          },
        ]}
        proTip={{
          text: "For dark/light mode and modern browsers, also ship a SVG favicon — much smaller and scales infinitely.",
          linkLabel: "Rasterize SVG to PNG",
          linkHref: "/tools/svg-to-png",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why you still need a favicon.ico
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
            Which favicon sizes should I include?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            A modern .ico file is just a container for multiple PNG variants of the same icon.
            Browsers and operating systems each pick the size that best matches where the icon is
            displayed, from a 16×16 slot in a browser tab to a 256×256 shortcut on Windows 11.
          </p>
          <ul className="list-disc pl-5 text-[15px] md:text-base text-grey leading-[1.65] mb-4 space-y-1">
            <li>
              <strong>16×16</strong> — browser tab, bookmark bar (required)
            </li>
            <li>
              <strong>32×32</strong> — Retina browser tabs, macOS Dock at small sizes
            </li>
            <li>
              <strong>48×48</strong> — Windows taskbar (shortcuts)
            </li>
            <li>
              <strong>64×64 &amp; 128×128</strong> — HiDPI operating systems
            </li>
            <li>
              <strong>256×256</strong> — Windows 10/11 large tiles
            </li>
          </ul>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            favicon.ico vs SVG favicon
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Modern browsers also accept an SVG favicon, which is smaller and scales to any size
            perfectly. Use both: a multi-size <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">.ico</code>{" "}
            as a universal fallback plus a <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">.svg</code>{" "}
            for Chrome/Firefox/Edge. Legacy user agents that only read .ico will still get the right icon.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            How do I add the favicon to my site?
          </h3>
          <pre className="text-[13px] leading-[1.65] bg-paper text-ink p-4 overflow-x-auto mb-4">
            <code>{`<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">`}</code>
          </pre>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Drop <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">favicon.ico</code> in
            your site root and add the tags to the document <code>&lt;head&gt;</code>. Clear the browser cache to
            see it update.
          </p>
        </div>
      </section>

      <RelatedTools toolId="ico-generator" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Create a Favicon ICO File",
            description:
              "Build a multi-size favicon.ico from any image using SammaPix. Client-side, no upload, supports PNG, SVG, JPG, WebP and GIF sources.",
            totalTime: "PT1M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix Favicon ICO Generator",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Upload your source image",
                text: "Drop a PNG, SVG, JPG, WebP or GIF. Square images 512×512 or bigger give the cleanest downsampling.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Select favicon sizes",
                text: "Pick which sizes to include (16, 32, 48 recommended as a minimum). Add 64, 128 or 256 for HiDPI displays.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Download favicon.ico",
                text: "The tool encodes all selected sizes into a single .ico file locally. Drop it in your site root and add one <link> tag.",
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
                name: "SammaPix Favicon ICO Generator",
                description:
                  "Generate multi-size favicon.ico files from any image directly in your browser. No upload, no signup.",
                url: TOOL_URL,
                applicationCategory: "DeveloperApplication",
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
                  "PNG/SVG/JPG/WebP/GIF to ICO",
                  "Up to 6 sizes in one file (16/32/48/64/128/256)",
                  "Transparency preserved",
                  "Client-side conversion — no upload",
                  "Built-in HTML integration snippet",
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is this favicon generator really free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup, no limits, no upload. The ICO file is assembled locally in your browser.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What source image should I use?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Square images work best — 512×512 PNG or an SVG is ideal. SammaPix downscales with aspect-ratio preservation so rectangular sources will be padded to square.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Which sizes should I include?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "16, 32 and 48 cover browser tabs, bookmarks and the Windows taskbar. Add 64, 128 and 256 for Windows 10/11 shortcuts and HiDPI displays. Six sizes typically weigh 30-80 KB total.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Does the output ICO preserve transparency?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. The .ico wraps PNG variants which all support 8-bit alpha, so transparent regions remain transparent in the final icon.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "How do I add the favicon to my site?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Drop favicon.ico in your site root and add <link rel='icon' href='/favicon.ico' sizes='any'> to the document head. For modern browsers also ship an SVG favicon alongside it.",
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
                    name: "Favicon ICO Generator",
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
