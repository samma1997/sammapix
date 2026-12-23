import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Scissors, Shield, Zap, Eye, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import TrimVideoClient from "@/components/tools/TrimVideoClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/trim-video`;
const ACCENT = "#D97706";

export const metadata: Metadata = {
  title: "Trim Video Online — Cut a Clip, Free, No Upload",
  description:
    "Trim and cut a video for free, right in your browser. No upload, no signup, no watermark. Set the start and end with a live preview and export the clip as MP4 with WebCodecs.",
  keywords: [
    "trim video",
    "cut video online",
    "trim video online free",
    "cut video clip",
    "trim mp4",
    "video cutter",
    "shorten video",
    "no upload video trimmer",
  ],
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Trim Video Online — Cut a Clip, No Upload",
    description: "Cut a clip from any video in your browser with a live preview. No upload, no watermark.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix Trim Video" }],
  },
  twitter: { card: "summary_large_image", title: "Trim Video Online — Cut a Clip", description: "Cut a clip from any video in your browser. No upload, no watermark." },
};

const features = [
  { icon: <Eye className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Live preview", description: "Set the start and end with sliders and watch the exact frames update. Hit Preview clip to play just the part you are keeping before you export." },
  { icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Nothing is uploaded", description: "The trim runs entirely in your browser via WebCodecs. Your video never leaves your device, so it stays private with no upload wait." },
  { icon: <Zap className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Fast and clean", description: "SammaPix keeps your video quality and exports a standard MP4 that plays everywhere. No watermark, ever." },
];

export default function TrimVideoPage() {
  return (
    <main>
      <MetaViewContent contentName="Trim Video" contentId="trim-video" />
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("trim-video")}
          name="Trim Video"
          title="Trim Video Free."
          sub={"Cut the exact start and end you want from any video, right in your browser, with a live preview. No upload, no signup, no watermark."}
          chips={["Live preview", "No watermark", "No upload"]}
        />
        <ToolStage kind={toolKind("trim-video")} text={stageText("trim-video")}>
          <TrimVideoClient />
        </ToolStage>
      </section>

      <HowToUse toolName="Trim Video" steps={[
        { title: "Drop your video", desc: "Drag and drop an MP4, MOV, WebM or MKV file. It is read locally and never uploaded." },
        { title: "Set start and end", desc: "Drag the start and end sliders to the moment you want. The preview seeks to each handle, and Preview clip plays just your selection." },
        { title: "Trim and download", desc: "SammaPix exports the selected clip as an MP4 in your browser. Download it." },
      ]} proTip={{ text: "After trimming, you can compress the clip to hit a size limit, or turn a short cut into a GIF.", linkLabel: "Compress video", linkHref: "/tools/compress-video" }} />

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Why trim a video here</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">{f.icon}</div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{f.title}</h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedTools toolId="trim-video" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "SoftwareApplication", name: "SammaPix Trim Video", description: "Trim and cut a video clip in your browser using WebCodecs, with a live preview. No upload, no watermark.", url: TOOL_URL, applicationCategory: "MultimediaApplication", operatingSystem: "Web Browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" }, creator: { "@type": "Organization", name: "SammaPix", url: APP_URL }, featureList: ["Trim MP4, MOV, WebM, MKV", "Set start and end with live preview", "No watermark", "Client-side — no upload"] },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "How do I trim a video online for free?", acceptedAnswer: { "@type": "Answer", text: "Drop your video into SammaPix's Trim Video tool at sammapix.com/tools/trim-video, drag the start and end sliders to the part you want, preview it, and click Trim. The clip is exported as an MP4 entirely in your browser, free, with no signup and no watermark." } },
            { "@type": "Question", name: "Does it add a watermark?", acceptedAnswer: { "@type": "Answer", text: "No. SammaPix never adds a watermark to your trimmed video." } },
            { "@type": "Question", name: "Is my video uploaded to a server?", acceptedAnswer: { "@type": "Answer", text: "No. The trim runs in your browser with WebCodecs. Your file never leaves your device." } },
            { "@type": "Question", name: "Will trimming reduce quality?", acceptedAnswer: { "@type": "Answer", text: "SammaPix preserves your video quality when exporting the clip. Only the time range changes; the picture is not degraded." } },
          ] },
          { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: APP_URL }, { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` }, { "@type": "ListItem", position: 3, name: "Trim Video", item: TOOL_URL } ] },
        ],
      }) }} />
    </main>
  );
}
