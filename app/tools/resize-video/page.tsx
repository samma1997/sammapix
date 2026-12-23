import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Scaling, Shield, Zap, Gauge, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import ResizeVideoClient from "@/components/tools/ResizeVideoClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/resize-video`;
const ACCENT = "#2563EB";

export const metadata: Metadata = {
  title: "Resize Video Online — Change Resolution, Free, No Upload",
  description:
    "Resize a video to 1080p, 720p, 480p or 360p in your browser. No upload, no signup. SammaPix changes the resolution with WebCodecs and keeps the aspect ratio, 100% private.",
  keywords: [
    "resize video",
    "change video resolution",
    "resize video online",
    "make video smaller resolution",
    "1080p to 720p video",
    "downscale video",
    "reduce video resolution",
    "resize mp4",
  ],
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Resize Video Online — Change Resolution, No Upload",
    description: "Resize a video to 1080p, 720p, 480p or 360p in your browser. Aspect kept, no upload.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix Resize Video" }],
  },
  twitter: { card: "summary_large_image", title: "Resize Video Online — Change Resolution", description: "Resize video to 1080p/720p/480p/360p in your browser. No upload." },
};

const features = [
  { icon: <Gauge className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Clean presets", description: "Resize to 1080p, 720p, 480p or 360p with one tap. The aspect ratio is always preserved, so nothing gets stretched." },
  { icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Nothing is uploaded", description: "The resize runs entirely in your browser via WebCodecs. Your video stays on your device, private and fast." },
  { icon: <Zap className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Smaller files too", description: "Lower resolution means a much smaller file. Dropping 4K to 1080p alone removes around 75% of the data before any quality compression." },
];

export default function ResizeVideoPage() {
  return (
    <main>
      <MetaViewContent contentName="Resize Video" contentId="resize-video" />
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("resize-video")}
          name="Resize Video"
          title="Resize Video Free."
          sub={"Change a video’s resolution to 1080p, 720p, 480p or 360p, right in your browser. Aspect ratio kept, no upload, no signup."}
          chips={["Aspect kept", "Smaller files", "No upload"]}
        />
        <ToolStage kind={toolKind("resize-video")} text={stageText("resize-video")}>
          <ResizeVideoClient />
        </ToolStage>
      </section>

      <HowToUse toolName="Resize Video" steps={[
        { title: "Drop your video", desc: "Drag and drop an MP4, MOV, WebM or MKV file. It is read locally and never uploaded." },
        { title: "Pick a resolution", desc: "Choose 1080p, 720p, 480p or 360p. The aspect ratio is preserved automatically." },
        { title: "Resize and download", desc: "The video is re-encoded with WebCodecs at the new resolution, then download your MP4." },
      ]} proTip={{ text: "For sharing on chat or social, 720p is usually the sweet spot — clearly sharp on phones while much lighter than 1080p or 4K.", linkLabel: "Compress to a target size", linkHref: "/tools/compress-video" }} />

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Why resize a video in your browser</h2>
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

      <RelatedTools toolId="resize-video" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "SoftwareApplication", name: "SammaPix Resize Video", description: "Change a video's resolution to 1080p, 720p, 480p or 360p in your browser using WebCodecs. Aspect ratio preserved, no upload.", url: TOOL_URL, applicationCategory: "MultimediaApplication", operatingSystem: "Web Browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" }, creator: { "@type": "Organization", name: "SammaPix", url: APP_URL }, featureList: ["Resize to 1080p / 720p / 480p / 360p", "Aspect ratio preserved", "WebCodecs hardware-accelerated", "Client-side — no upload"] },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "How do I change a video's resolution?", acceptedAnswer: { "@type": "Answer", text: "Drop your video into SammaPix's Resize Video tool at sammapix.com/tools/resize-video and pick 1080p, 720p, 480p or 360p. The video is re-encoded at the new resolution with the aspect ratio preserved, entirely in your browser with nothing uploaded." } },
            { "@type": "Question", name: "Will resizing distort the video?", acceptedAnswer: { "@type": "Answer", text: "No. SammaPix preserves the original aspect ratio, computing the matching width for the height you choose, so the picture is never stretched." } },
            { "@type": "Question", name: "Does resizing make the file smaller?", acceptedAnswer: { "@type": "Answer", text: "Yes, significantly. Lower resolution has far fewer pixels to store. Going from 4K to 1080p removes about 75% of the data on its own." } },
            { "@type": "Question", name: "Is my video uploaded?", acceptedAnswer: { "@type": "Answer", text: "No. The resize runs in your browser with WebCodecs. Your file never leaves your device." } },
          ] },
          { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: APP_URL }, { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` }, { "@type": "ListItem", position: 3, name: "Resize Video", item: TOOL_URL } ] },
        ],
      }) }} />
    </main>
  );
}
