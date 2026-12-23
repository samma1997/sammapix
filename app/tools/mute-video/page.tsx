import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, VolumeX, Shield, Zap, Lock, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import MuteVideoClient from "@/components/tools/MuteVideoClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/mute-video`;
const ACCENT = "#64748B";

export const metadata: Metadata = {
  title: "Mute Video Online — Remove Audio, Free, No Upload",
  description:
    "Remove the audio from a video for free, right in your browser. No upload, no signup. SammaPix strips the sound track instantly without re-encoding the video, so quality stays identical.",
  keywords: [
    "mute video",
    "remove audio from video",
    "remove sound from video",
    "mute video online",
    "silence video",
    "delete audio from video",
    "mute mp4",
    "remove audio from mp4 online free",
  ],
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: "Mute Video Online — Remove Audio, No Upload",
    description: "Strip the audio from any video in your browser. Instant, no re-encode, no upload.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix Mute Video" }],
  },
  twitter: { card: "summary_large_image", title: "Mute Video Online — Remove Audio", description: "Remove audio from any video in your browser. Instant, no upload." },
};

const features = [
  { icon: <Zap className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Instant, no quality loss", description: "Only the audio track is dropped. The video is copied untouched, not re-encoded, so it finishes almost instantly and the picture stays identical." },
  { icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Nothing is uploaded", description: "The whole thing runs in your browser via WebCodecs. Your video never leaves your device, which is faster and fully private." },
  { icon: <Lock className="h-5 w-5 text-ink" strokeWidth={1.5} />, title: "Great for privacy", description: "Remove background conversations, music with copyright issues, or any sound you do not want to share before posting a clip." },
];

export default function MuteVideoPage() {
  return (
    <main>
      <MetaViewContent contentName="Mute Video" contentId="mute-video" />
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("mute-video")}
          name="Mute Video"
          title="Mute Video Free."
          sub={"Remove the audio track from any video, right in your browser. Instant, no quality loss, no upload, no signup."}
          chips={["Instant", "No quality loss", "No upload"]}
        />
        <ToolStage kind={toolKind("mute-video")} text={stageText("mute-video")}>
          <MuteVideoClient />
        </ToolStage>
      </section>

      <HowToUse toolName="Mute Video" steps={[
        { title: "Drop your video", desc: "Drag and drop an MP4, MOV, WebM or MKV file. It is read locally and never uploaded." },
        { title: "Remove the audio", desc: "Click Remove audio. The video is kept exactly as is and only the sound track is dropped." },
        { title: "Download", desc: "The muted MP4 is ready almost instantly since the video is not re-encoded. Download it." },
      ]} proTip={{ text: "Muting does not change the picture at all. If you also want a smaller file, compress the muted video afterwards.", linkLabel: "Compress video", linkHref: "/tools/compress-video" }} />

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Why mute a video here</h2>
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

      <RelatedTools toolId="mute-video" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "SoftwareApplication", name: "SammaPix Mute Video", description: "Remove the audio track from a video in your browser using WebCodecs. Instant, no re-encode, no upload.", url: TOOL_URL, applicationCategory: "MultimediaApplication", operatingSystem: "Web Browser", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" }, creator: { "@type": "Organization", name: "SammaPix", url: APP_URL }, featureList: ["Remove audio from MP4, MOV, WebM, MKV", "No re-encode — instant, no quality loss", "Client-side — no upload"] },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "How do I remove the audio from a video?", acceptedAnswer: { "@type": "Answer", text: "Drop your video into SammaPix's Mute Video tool at sammapix.com/tools/mute-video and click Remove audio. The audio track is dropped and the video is copied untouched, so it is near-instant with no quality loss, and nothing is uploaded." } },
            { "@type": "Question", name: "Does muting reduce the video quality?", acceptedAnswer: { "@type": "Answer", text: "No. The video stream is copied as is, not re-encoded. Only the audio is removed, so the picture is byte-for-byte identical." } },
            { "@type": "Question", name: "Is my video uploaded?", acceptedAnswer: { "@type": "Answer", text: "No. The whole process runs in your browser with WebCodecs. Your file never leaves your device." } },
            { "@type": "Question", name: "Is it free?", acceptedAnswer: { "@type": "Answer", text: "Yes, completely free with no signup. Free covers videos up to 500 MB; larger files are available with Pro or a Video Day Pass." } },
          ] },
          { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: APP_URL }, { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` }, { "@type": "ListItem", position: 3, name: "Mute Video", item: TOOL_URL } ] },
        ],
      }) }} />
    </main>
  );
}
