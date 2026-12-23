import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Film, Shield, TrendingUp, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import GifToMp4Client from "@/components/tools/GifToMp4Client";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/gif-to-mp4`;

export const metadata: Metadata = {
  title: "GIF to MP4 Converter Online Free — No Upload, Batch",
  description:
    "Convert animated GIF to MP4 (or WebM) online free. Shrink GIFs by 80-90% with high/balanced/small quality presets. Batch, no signup, no upload.",
  keywords: [
    "gif to mp4",
    "gif to mp4 converter",
    "convert gif to mp4",
    "gif to mp4 online free",
    "animated gif to video",
    "gif to webm",
    "reduce gif size",
    "twitter gif",
    "compress animated gif",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "GIF to MP4 Converter Online Free — No Upload, Batch",
    description:
      "Convert animated GIF to MP4 online free. 80-90% smaller files, batch, no upload.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix GIF to MP4 Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GIF to MP4 Converter Online Free — No Upload, Batch",
    description: "Convert animated GIF to MP4. Batch, no upload, 80-90% smaller files.",
  },
};

const features = [
  {
    icon: <TrendingUp className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "80-90% smaller",
    description:
      "Modern video codecs (H.264, VP9) crush animated GIFs. A 10 MB GIF typically ends up at 1-2 MB as MP4 with no perceived quality loss.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully browser-based",
    description:
      "Uses the browser ImageDecoder + MediaRecorder APIs. No FFmpeg upload, no server. Your GIFs never leave your device.",
  },
  {
    icon: <Film className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Batch + quality presets",
    description:
      "Convert up to 10 GIFs per batch (100 on Pro). Pick High (8 Mbps), Balanced (3.5 Mbps), or Small (1.5 Mbps) based on your target.",
  },
];

export default function GifToMp4Page() {
  return (
    <main>
      <MetaViewContent contentName="GIF to MP4 Converter" contentId="gif-to-mp4" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("gif-to-mp4")}
          name="GIF to MP4 Converter"
          title="GIF to MP4."
          sub={"Convert animated GIFs to MP4 or WebM instantly — 80-90% smaller files, same visuals. Perfect for Twitter/X, Reddit, WhatsApp, web embed. No upload, no signup."}
          chips={["MP4 + WebM", "Same visuals", "Browser-only", "Twitter-ready"]}
        />
        <ToolStage kind={toolKind("gif-to-mp4")} text={stageText("gif-to-mp4")}>
          <GifToMp4Client />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="GIF to MP4 Converter"
        steps={[
          {
            title: "Drop your GIF files",
            desc: "Drag and drop animated .gif files — up to 10 per batch (100 on Pro). Max 50 MB each.",
          },
          {
            title: "Pick a quality preset",
            desc: "High (8 Mbps) for crisp detail, Balanced (3.5 Mbps) for general use, Small (1.5 Mbps) for maximum savings.",
          },
          {
            title: "Convert and download",
            desc: "Conversion runs locally via ImageDecoder + MediaRecorder. Download MP4 (or WebM on unsupported browsers) individually or as ZIP.",
          },
        ]}
        proTip={{
          text: "For Twitter, Discord, and most social platforms, MP4 auto-plays like a GIF but loads 10x faster.",
          linkLabel: "Compress more",
          linkHref: "/tools/compress",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why convert GIF to MP4?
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
            Why MP4 replaced GIF on the web
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            GIF is a 1987 format. It stores each frame as an indexed-palette bitmap and uses a
            tiny 256-color table per frame. For animations longer than a second or two, this
            is wildly inefficient — colorful footage can hit 10 MB for a 3-second clip. Modern
            video codecs (H.264 in MP4, VP9 in WebM) use motion estimation, predictive frames,
            and entropy coding to compress the same content 10-20x smaller with no visible loss.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Twitter, Discord, Slack, Reddit and most modern sites already convert your uploaded
            GIF to MP4 silently. Doing it ahead of time saves upload bandwidth, lets you embed
            the video yourself with controls, and passes through Content Delivery Networks more
            efficiently.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            MP4 vs WebM — which does SammaPix produce?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            SammaPix picks MP4 (H.264) where the browser supports encoding it natively. On
            Chrome, Edge, and modern Safari that&apos;s the default. On Firefox the browser may
            fall back to WebM (VP8/VP9) — still playable in every modern app and 80-90%
            smaller than the source GIF.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Do the animations still auto-play?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Yes. Every social network treats uploaded MP4 exactly like a GIF for short silent
            clips: auto-play, loop, muted by default. If you embed it in your own HTML,
            add{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">
              autoplay loop muted playsinline
            </code>{" "}
            on the video tag.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  Quick answer — AI citation hook                             */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h3 id="quick-answer" className="text-[15px] md:text-base font-semibold text-ink mb-3">
            Quick answer
          </h3>
          <div data-tts-skip className="rounded-2xl bg-paper p-5">
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              SammaPix GIF to MP4 converts animated GIF files to MP4 (or WebM) for free, entirely in your browser using the ImageDecoder and MediaRecorder APIs — your files never leave your device. MP4 files produced by modern H.264 encoding are typically 80-90% smaller than the source GIF while keeping the same visuals. The free tier supports up to 10 GIFs per batch (100 on Pro) with three quality presets: High (8 Mbps), Balanced (3.5 Mbps), and Small (1.5 Mbps). The resulting MP4 auto-plays silently on Twitter, Discord, Reddit, and all major platforms just like a GIF.
            </p>
          </div>
        </div>
      </section>

      <RelatedTools toolId="gif-to-mp4" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Convert GIF to MP4",
            description:
              "Convert animated GIF to MP4 or WebM using SammaPix. Batch up to 10 files, 3 quality presets, fully client-side.",
            totalTime: "PT2M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix GIF to MP4 Converter",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your GIF files",
                text: "Drag and drop animated .gif files onto the upload area. You can convert up to 10 GIFs per batch on the Free plan and 100 on Pro.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Pick a quality preset",
                text: "Choose High, Balanced, or Small based on the target bitrate (8/3.5/1.5 Mbps). Balanced is a good default.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Convert and download",
                text: "Conversion runs locally in your browser using ImageDecoder + MediaRecorder. Download MP4 files individually or all as a ZIP archive.",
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
                name: "SammaPix GIF to MP4 Converter",
                description:
                  "Convert animated GIF to MP4 or WebM directly in your browser. Batch processing, 3 quality presets, no upload.",
                url: TOOL_URL,
                applicationCategory: "MultimediaApplication",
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
                  "GIF to MP4 conversion",
                  "Fallback to WebM",
                  "Batch up to 10 files (100 on Pro)",
                  "Quality presets (High / Balanced / Small)",
                  "Up to 50 MB per file",
                  "ZIP download for batches",
                  "Client-side conversion — no upload",
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is this GIF to MP4 converter really free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup required. Free tier supports up to 10 GIFs per batch, 50 MB each; Pro lifts batch to 100.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are my GIFs uploaded to a server?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. SammaPix uses the browser ImageDecoder and MediaRecorder APIs to convert GIF to MP4 locally. Your files never leave your device — complete privacy guaranteed.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Why is MP4 so much smaller than GIF?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "GIF uses a 256-color palette per frame and no inter-frame compression. MP4 (H.264) and WebM (VP9) use motion estimation and predictive frames, delivering the same visual quality at 10-20x smaller file size.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Will the video auto-play like a GIF?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. Every modern social platform (Twitter, Discord, Slack, Reddit) auto-plays muted MP4 just like GIFs. In your own HTML use attributes autoplay, loop, muted, and playsinline on the video tag.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What if my browser doesn't support the conversion?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "SammaPix requires a browser with ImageDecoder support (Chrome, Edge, Safari 17+). If your browser can't encode H.264 MP4, SammaPix falls back to WebM — still playable everywhere.",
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
                    name: "GIF to MP4 Converter",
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
