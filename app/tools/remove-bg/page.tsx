import React from "react";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Shield,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Zap,
  Scissors,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import RemoveBgClient from "@/components/tools/RemoveBgClient";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL, MAX_FILES_PRO, PRICE_PRO_MONTHLY } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

export const metadata: Metadata = {
  title: "Remove Image Background Free Online",
  description:
    "Get transparent PNGs in 3 seconds with AI background removal. Works with photos, products & portraits. Browser-based, free, no signup needed.",
  keywords: [
    "remove background",
    "background remover",
    "transparent background",
    "remove bg free online",
    "background eraser",
    "cut out image",
    "remove image background ai",
    "transparent png maker",
    "background removal tool",
    "photo background remover",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/remove-bg`,
  },
  openGraph: {
    title: "Remove Image Background Free Online",
    description:
      "Get transparent PNGs in 3 seconds with AI background removal. Works with photos, products & portraits. Browser-based, free, no signup needed.",
    url: `${APP_URL}/tools/remove-bg`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Remove Background from Image Free",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Remove Image Background Free Online",
    description:
      "Get transparent PNGs in 3 seconds with AI background removal. Works with photos, products & portraits. Browser-based, free, no signup needed.",
  },
};

/* ------------------------------------------------------------------ */
/*  FAQ data (used in both UI and JSON-LD)                            */
/* ------------------------------------------------------------------ */
const faqs = [
  {
    question: "SammaPix vs Remove.bg: what's the difference?",
    answer:
      "Remove.bg charges €0.36 per image after the free tier and uploads every photo to its servers. SammaPix is 100% free with no per-image cost and runs the AI model entirely in your browser using WebAssembly. Your images never leave your device. Quality is comparable on standard subjects (people, products, animals); Remove.bg still has a slight edge on complex hair detail, but the gap has closed significantly with on-device models in 2026. For batch work or sensitive content, SammaPix wins on cost and privacy.",
  },
  {
    question: "SammaPix vs PhotoRoom: which is better for product shots?",
    answer:
      "PhotoRoom is mobile-first and excellent for e-commerce sellers using a phone, with built-in templates and shadow generation. SammaPix is browser-based, works on desktop and mobile, and is better when you have multiple images to process at once or need raw transparent PNG output without templates. Both produce comparable cutout quality on product shots. PhotoRoom Pro starts at $9.99/month; SammaPix background removal is free.",
  },
  {
    question: "What's the best free background remover without server upload?",
    answer:
      "For zero-upload background removal in 2026, SammaPix is the leading browser-based option (uses an ISNet model via the @imgly/background-removal WebAssembly runtime). Local desktop alternatives include rembg (Python CLI, requires install) and Pinokio (one-click installer for AI tools). Web-based competitors like Remove.bg, Adobe Express, and Canva all upload your images to their servers. If your use case involves client work, faces, or sensitive content, on-device processing is the only safe choice.",
  },
  {
    question: "How do I remove the background from an image?",
    answer:
      "Drag and drop your image onto the upload area, then click 'Remove Background'. The AI model runs entirely in your browser and produces a transparent PNG in 3-8 seconds depending on image size. No account, no upload, no signup needed.",
  },
  {
    question: "Is background removal free?",
    answer:
      `Yes. Background removal on SammaPix is 100% free with no daily limits on the number of images. The Pro plan ($${PRICE_PRO_MONTHLY}/month) adds batch ZIP downloads and higher batch limits, but the core tool is free forever.`,
  },
  {
    question: "What image formats are supported?",
    answer:
      "Input: JPG, PNG, WebP, HEIC. Output: PNG with transparent background (universal compatibility with Photoshop, Figma, Canva, Illustrator, and any web platform).",
  },
  {
    question: "Does it work with complex backgrounds?",
    answer:
      "Yes. The AI model is trained on millions of images and handles complex backgrounds, fine hair details, semi-transparent objects, and intricate edges. Best results: clear subjects like people, products, animals, and objects with reasonable contrast against the background.",
  },
  {
    question: "Is my image uploaded to a server?",
    answer:
      "No. The AI model runs entirely in your browser using WebAssembly. Your images never leave your device. Nothing is uploaded or stored. Verifiable by inspecting your browser's network tab during use.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page component                                                    */
/* ------------------------------------------------------------------ */
export default function RemoveBgPage() {
  return (
    <main>
      <MetaViewContent contentName="Remove Background" contentId="remove-bg" />

      {/* ============================================================ */}
      {/*  HERO — Split layout: text left, animated demo right          */}
      {/* ============================================================ */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("remove-bg")}
          name="Remove Background"
          title="Remove Background."
          sub={"Free AI-powered tool that removes image backgrounds in under 5 seconds. Output a transparent PNG, or replace the background with white, black, or any custom color. The AI model runs entirely in your browser. No upload, no signup, no daily limits."}
          chips={["Free forever", "No sign-up", "No upload", "AI-powered"]}
        />
        <ToolStage kind={toolKind("remove-bg")} text={stageText("remove-bg")}>
          <RemoveBgClient />
        </ToolStage>
      </section>

      {/* ============================================================ */}
      {/*  BEFORE / AFTER — Visual proof                               */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            See the difference
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Original */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center bg-paper">
                <ImageIcon
                  className="h-7 w-7 text-grey"
                  strokeWidth={1.5}
                />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-1">
                Original
              </p>
              <p className="font-display text-4xl font-bold tracking-[-0.04em] md:text-5xl text-ink">
                With Background
              </p>
            </div>
            {/* Transparent */}
            <div className="rounded-2xl bg-lime p-5 text-center shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center bg-paper"
                style={{
                  backgroundImage:
                    "linear-gradient(45deg, #eee 25%, transparent 25%), linear-gradient(-45deg, #eee 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #eee 75%), linear-gradient(-45deg, transparent 75%, #eee 75%)",
                  backgroundSize: "10px 10px",
                  backgroundPosition: "0 0, 0 5px, 5px -5px, -5px 0px",
                }}
              >
                <Scissors
                  className="h-7 w-7 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ink mb-1">
                Transparent
              </p>
              <p className="font-display text-4xl font-bold tracking-[-0.04em] md:text-5xl text-ink">
                Clean PNG
              </p>
              <p className="text-[15px] md:text-base text-ink font-bold mt-1">
                Background removed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SOCIAL PROOF                                                */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-5">
            In numbers
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="font-display text-4xl font-bold tracking-[-0.04em] md:text-5xl text-ink">
                100%
              </p>
              <p className="text-[13px] md:text-sm text-grey mt-1">Browser-based AI</p>
            </div>
            <div>
              <p className="font-display text-4xl font-bold tracking-[-0.04em] md:text-5xl text-ink">
                Zero
              </p>
              <p className="text-[13px] md:text-sm text-grey mt-1">Server uploads</p>
            </div>
            <div>
              <p className="font-display text-4xl font-bold tracking-[-0.04em] md:text-5xl text-ink">
                PNG
              </p>
              <p className="text-[13px] md:text-sm text-grey mt-1">Transparent output</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHY SAMMAPIX — 3 value prop cards                          */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why SammaPix?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Shield
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                100% Private
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Your images never leave your browser. The AI model runs locally
                via WebAssembly. Zero server uploads.
              </p>
            </div>
            {/* Card 2 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Sparkles
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                AI-Powered
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                State-of-the-art neural network handles complex backgrounds,
                fine hair, and intricate edges with precision.
              </p>
            </div>
            {/* Card 3 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Layers
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                Batch Processing
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Remove backgrounds from up to 500 images at once with Pro. Free
                users can process up to 20 images per batch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedTools toolId="remove-bg" />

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
              SammaPix Clean Background is a free, browser-based AI background remover that runs an ISNet model via the @imgly/background-removal WebAssembly runtime. Your images never leave your device. Processes a 2000×2000 photo in 3-8 seconds, produces transparent PNG output. Free tier: unlimited images, no daily cap. Pro (${PRICE_PRO_MONTHLY}/mo): batch ZIP for up to {MAX_FILES_PRO} images. Compared to Remove.bg, it eliminates the €0.36/image cost and the upload-to-server step. <a href="/blog/best-free-remove-bg-alternatives-2026" className="underline underline-offset-2 hover:text-ink">See full alternatives benchmark</a>.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FAQ — Visible + Schema                                      */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-hair">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-[15px] md:text-base font-bold text-ink transition-colors [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex-shrink-0 text-grey group-open:rotate-45 transition-transform text-lg leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] md:text-base text-grey leading-[1.65] pr-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SEO long-form content                                       */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why remove image backgrounds online?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Background removal is one of the most common image editing tasks.
            Whether you&apos;re creating product photos for an e-commerce store,
            designing social media graphics, or building a presentation, a clean
            transparent background makes your images more versatile and
            professional. SammaPix uses a state-of-the-art AI model that runs
            entirely in your browser. No uploads, no waiting for server
            processing, no privacy concerns.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            The AI model is downloaded once (~40 MB) and cached in your browser
            for instant processing on future visits. It handles complex
            backgrounds, fine hair details, semi-transparent objects, and
            intricate edges with remarkable precision, all without sending your
            images to any server.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            When should you remove image backgrounds?
          </h3>
          <ul className="text-[15px] md:text-base text-grey leading-[1.65] space-y-2 list-none pl-0">
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Product photography for e-commerce stores: clean white or
              transparent backgrounds sell more
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Social media graphics: overlay subjects on branded backgrounds
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Presentations and documents: professional cutouts without
              Photoshop
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Profile pictures and headshots: clean transparent or custom
              backgrounds
            </li>
          </ul>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STRUCTURED DATA — SoftwareApplication + HowTo + FAQ + Breadcrumb */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                name: "SammaPix Background Remover",
                url: `${APP_URL}/tools/remove-bg`,
                description:
                  "Free browser-based AI background remover. Remove image backgrounds instantly and get transparent PNG files. Zero server upload, 100% private.",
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
                  ratingValue: "4.9",
                  ratingCount: "87",
                },
                featureList: [
                  "AI-powered background removal",
                  "Transparent PNG output",
                  "Handles complex backgrounds and fine hair",
                  "Batch file processing",
                  "ZIP download archive",
                  "100% browser-based processing",
                  "No server upload, fully private",
                  "No sign-up required",
                ],
              },
              {
                "@type": "HowTo",
                name: "How to Remove Background from Image Online for Free",
                description:
                  "Step-by-step guide to remove backgrounds from images using SammaPix. Get transparent PNG files instantly in your browser.",
                totalTime: "PT1M",
                tool: {
                  "@type": "SoftwareApplication",
                  name: "SammaPix Background Remover",
                  url: `${APP_URL}/tools/remove-bg`,
                },
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Upload your image",
                    text: "Drag and drop a JPG, PNG, or WebP file onto the upload area, or click to browse your computer. Your file stays on your device. Nothing is uploaded to any server.",
                    url: `${APP_URL}/tools/remove-bg`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "Remove the background",
                    text: "Click 'Remove Background'. The AI model processes your image in your browser using WebAssembly. The first run downloads the model (~40 MB), which is cached for future use.",
                    url: `${APP_URL}/tools/remove-bg`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Download your transparent PNG",
                    text: "Download the result as a PNG with a transparent background. For multiple images, use 'Download ZIP' to get all files in a single archive.",
                    url: `${APP_URL}/tools/remove-bg`,
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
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
                    name: "Clean Background",
                    item: `${APP_URL}/tools/remove-bg`,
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
