import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Shield,
  Zap,
  ImageIcon,
} from "lucide-react";
import PhotoEnhanceClient from "@/components/tools/PhotoEnhanceClient";
import RelatedTools from "@/components/tools/RelatedTools";
import HowToUse from "@/components/tools/HowToUse";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

export const metadata: Metadata = {
  title: "Batch AI Photo Enhancer Free — Enhance 20 Photos at Once",
  description:
    "Drop 20+ photos. AI cleans up JPEG compression, sharpens grain, and upscales 2x in batch. Download as ZIP. 100% browser-based, no upload, no signup. Best for WhatsApp photo dumps, screenshot batches, and old scans.",
  keywords: [
    "batch ai photo enhancer",
    "bulk photo enhancer",
    "ai photo enhancer free",
    "improve image quality batch",
    "enhance multiple photos online",
    "ai image enhancer batch",
    "photo quality enhancer ai",
    "sharpen multiple photos",
    "remove jpeg artifacts bulk",
    "ai image upscaler 2x batch",
    "photo enhancer free no signup",
    "improve old photo quality",
    "enhance whatsapp photos batch",
  ],
  alternates: { canonical: `${APP_URL}/tools/photo-enhance` },
  openGraph: {
    title: "Batch AI Photo Enhancer Free — Enhance 20 Photos at Once",
    description:
      "Drop 20+ photos. AI enhances them in batch, downloads as ZIP. 100% browser-based, no upload, no signup, free.",
    url: `${APP_URL}/tools/photo-enhance`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix AI Photo Enhancer Free Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Batch AI Photo Enhancer Free — 20 Photos at Once",
    description:
      "Drop 20+ photos, AI enhances them in batch, download as ZIP. Runs in your browser. No upload, no signup.",
  },
};

const faqs = [
  {
    question: "How does the AI photo enhancer work?",
    answer:
      "SammaPix uses Swin2SR, an open-source vision transformer, when your device's graphics chip supports it, and a lighter ESRGAN model on older browsers. The model removes JPEG compression artifacts, sharpens blur, and upscales images 2x. Everything runs directly in your browser. Your photos never leave your device.",
  },
  {
    question: "Is it really free? Any signup needed?",
    answer:
      "Yes, 100% free with no signup, no watermark, no upload. The AI model runs entirely in your browser. You can enhance as many photos as you want with no daily limit.",
  },
  {
    question: "What kinds of photos does it improve best?",
    answer:
      "Best results on: photos compressed by WhatsApp or messaging apps, screenshots that look soft, old scanned photos with grain, low-resolution thumbnails, and slightly blurry shots. It works less well on deeply damaged photos with scratches, tears, or severe color fading — those need specialized restoration models.",
  },
  {
    question: "How long does it take?",
    answer:
      "It depends on your device and on the size of the photo. On a recent computer or phone count from a few seconds to about half a minute per photo, on older devices it can take longer. The first photo takes longer because the AI model (about 8 MB) is loaded first, then your browser keeps it.",
  },
  {
    question: "What format is the output?",
    answer:
      "Output is always PNG at 2x the input size. Photos longer than 1024px are first reduced to 1024px, so the result is up to 2048px on the long side. PNG is lossless, preserving the AI enhancement without any compression damage. If you need a smaller file for the web, run the result through our free Compress tool.",
  },
  {
    question: "Does it remove scratches or restore black-and-white photos to color?",
    answer:
      "No — Swin2SR is designed for general enhancement (JPEG cleanup, sharpening, upscaling), not for damage repair or colorization. Scratch removal and B&W colorization require specialized models we're evaluating for a future Pro tier.",
  },
];

const howToSteps = [
  {
    title: "Drop multiple photos",
    desc: "Select 5, 10, 20 photos at once. JPG, PNG, or WebP, up to 15 MB each.",
  },
  {
    title: "Click Enhance",
    desc: "The AI processes the whole batch sequentially in your browser, one photo after the other.",
  },
  {
    title: "Download as ZIP",
    desc: "When the batch finishes, download all enhanced photos as a single ZIP. Or download individually.",
  },
];

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SammaPix AI Photo Enhancer",
  applicationCategory: "PhotographyApplication",
  operatingSystem: "Any",
  url: `${APP_URL}/tools/photo-enhance`,
  description:
    "Free browser-based AI photo enhancer. Sharpens blurry photos, removes JPEG compression artifacts, upscales 2x. No upload, no signup.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "AI super-resolution 2x",
    "JPEG compression artifact removal",
    "Blur sharpening",
    "Browser-based (no upload)",
    "Privacy-preserving (zero data leaves device)",
  ],
};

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
  name: "How to enhance a photo with AI for free",
  step: howToSteps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.title,
    text: s.desc,
  })),
};

export default function PhotoEnhancePage() {
  return (
    <main>
      <MetaViewContent contentName="Photo Enhance" contentId="photo-enhance" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* ============================================================ */}
      {/*  HERO                                                         */}
      {/* ============================================================ */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("photo-enhance")}
          name="Photo Enhance"
          title="Batch AI Photo Enhancer."
          sub={"Drop 20+ photos at once. AI cleans up JPEG compression, removes grain, sharpens soft details, and upscales 2x — for every photo in the batch. Download the whole result as a ZIP. Runs 100% in your browser. No upload, no signup, no watermark."}
          chips={["Batch up to 20 (500 Pro)", "Download as ZIP", "No upload, no signup", "AI super-resolution 2x"]}
        />
        <ToolStage kind={toolKind("photo-enhance")} text={stageText("photo-enhance")}>
          <PhotoEnhanceClient />
        </ToolStage>
      </section>

      {/* ============================================================ */}
      {/*  HOW TO USE                                                  */}
      {/* ============================================================ */}
      <HowToUse steps={howToSteps} toolName="AI Photo Enhancer" />

      {/* ============================================================ */}
      {/*  USE CASES                                                   */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
          When to use AI photo enhancement
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
            <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">
              📱 WhatsApp-compressed photos
            </p>
            <p className="text-[13px] md:text-sm text-grey leading-[1.65]">
              Photos sent over WhatsApp lose detail to aggressive compression. The
              enhancer rebuilds sharpness and removes blocky artifacts.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
            <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">
              🖼️ Old scanned photos
            </p>
            <p className="text-[13px] md:text-sm text-grey leading-[1.65]">
              Family photos scanned at low DPI come out grainy and soft. AI enhancement
              cleans up the grain and adds sharpness.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
            <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">
              💻 Low-res screenshots
            </p>
            <p className="text-[13px] md:text-sm text-grey leading-[1.65]">
              Screenshots used in blog posts or social cards look small and pixelated.
              Upscale 2x while staying sharp.
            </p>
          </div>
        </div>

        <div className="mt-6 p-4 rounded-2xl shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <p className="text-[15px] md:text-base font-semibold text-[#B42318] mb-1.5">
            ❌ When NOT to use this tool
          </p>
          <ul className="text-[13px] md:text-sm text-ink leading-[1.65] space-y-1 list-disc pl-4">
            <li>
              <strong>Motion-blurred photos</strong> (someone or something moved while shooting) —
              needs DeblurGAN-class model.
            </li>
            <li>
              <strong>Defocus blur</strong> (out-of-focus subject) — same, requires dedicated model.
            </li>
            <li>
              <strong>Heavily damaged old photos</strong> (scratches, tears, severe fading) — needs
              CodeFormer or Bringing Old Photos Back to Life.
            </li>
            <li>
              <strong>Photos already sharp</strong> — output will look almost identical to input.
              The tool is for cleaning up <em>compression and grain</em>, not creative enhancement.
            </li>
          </ul>
          <p className="text-[13px] md:text-sm text-ink mt-2 leading-[1.65]">
            All of the above will be supported in a future <strong>Pro tier</strong> using
            specialized server-side models.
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
              SammaPix AI Photo Enhancer is a free, browser-based batch tool that improves photo quality using Swin2SR, an open-source vision transformer. It removes JPEG compression artifacts, sharpens grain and soft details, and upscales images 2x — processing up to 20 photos at once on the free tier (500 on Pro). The AI runs entirely in your browser, so your photos never leave your device. Output is lossless PNG at 2x the input dimensions.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FAQ                                                         */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <details
              key={i}
              className="group border-b border-ink"
            >
              <summary className="cursor-pointer p-4 text-[15px] md:text-base font-bold text-ink hover:bg-paper">
                {f.question}
              </summary>
              <div className="px-4 pb-4 text-[15px] md:text-base text-grey leading-[1.65]">
                {f.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  RELATED                                                     */}
      {/* ============================================================ */}
      <RelatedTools toolId="photo-enhance" />
    </main>
  );
}
