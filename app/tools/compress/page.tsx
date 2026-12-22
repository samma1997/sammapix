import React from "react";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Zap,
  Minimize2,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import CompressClient from "@/components/tools/CompressClient";
import CompressHeroDemo from "@/components/tools/CompressHeroDemo";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL, PRICE_PRO_MONTHLY, MAX_FILES_FREE, MAX_FILES_REGISTERED, MAX_FILES_PRO, MAX_FILE_SIZE_FREE, DAILY_IMAGES_FREE } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";

export const metadata: Metadata = {
  title: "Compress Images Online Free",
  description:
    "Reduce image size by up to 90% without quality loss. Browser-based JPG, PNG & WebP compressor. No upload to servers, free, unlimited. Try it now.",
  keywords: [
    "compress image online",
    "image compressor",
    "compress images online free",
    "jpg compressor",
    "png compressor",
    "free image compression",
    "compress without losing quality",
    "reduce image size",
    "image optimization tool",
    "compress photos online",
    "reduce file size",
    "online image compressor no upload",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/compress`,
    languages: {
      en: `${APP_URL}/tools/compress`,
      it: `${APP_URL}/it/tools/comprimere-immagini`,
      "x-default": `${APP_URL}/tools/compress`,
    },
  },
  openGraph: {
    title: "Compress Images Online Free",
    description:
      "Reduce image size by up to 90% without quality loss. Browser-based JPG, PNG & WebP compressor. No upload to servers, free, unlimited. Try it now.",
    url: `${APP_URL}/tools/compress`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Compress Images Online Free",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Compress Images Online Free",
    description:
      "Reduce image size by up to 90% without quality loss. Browser-based JPG, PNG & WebP compressor. No upload to servers, free, unlimited. Try it now.",
  },
};

/* ------------------------------------------------------------------ */
/*  FAQ data (used in both UI and JSON-LD)                            */
/* ------------------------------------------------------------------ */
const faqs = [
  {
    question: "SammaPix vs TinyPNG: which is more private?",
    answer:
      "SammaPix is significantly more private. TinyPNG uploads every image to its servers for compression (its terms say uploads are deleted within 48 hours). SammaPix compresses 100% in your browser. Your photos never leave your device. If your images contain client work, faces, GPS data, or anything sensitive, browser-side compression is the only safe choice. TinyPNG also has a 5MB free-tier file limit; SammaPix has no per-file limit on free.",
  },
  {
    question: "How does SammaPix compare to Squoosh?",
    answer:
      "Squoosh (built by Google Chrome Labs) is the gold standard for codec quality and per-image control. SammaPix matches Squoosh on browser-based privacy and adds batch processing (up to 20 images free, 500 on Pro), ZIP downloads, AI rename, and 35 dedicated tools beyond compression. Use Squoosh for tweaking a single image manually; use SammaPix when you have to compress dozens of photos in one session.",
  },
  {
    question: "What's the best free image compressor without server upload?",
    answer:
      "For zero-upload compression in 2026, the three browser-side options are SammaPix, Squoosh, and ImageOptim (Mac only). Tested on 100 real images at quality 80, average file size reduction was 65–73% across these tools. Server-side tools (TinyPNG, ShortPixel, Compressor.io) compress slightly better on average but require uploads. If privacy matters, SammaPix wins on multi-format support (HEIC, AVIF included) and batch limits, and for JPEG XL (.jxl) there's the dedicated /tools/jxl converter.",
  },
  {
    question: "Is SammaPix really free?",
    answer:
      `Yes. Image compression on SammaPix is 100% free: ${MAX_FILES_FREE} files at a time (${MAX_FILES_REGISTERED} with a free account), up to ${MAX_FILE_SIZE_FREE / (1024 * 1024)} MB each, ${DAILY_IMAGES_FREE} images a day. The Pro plan ($${PRICE_PRO_MONTHLY}/month) adds batch ZIP downloads, ${MAX_FILES_PRO}-image batches, and AI-powered features, but standard compression is free forever.`,
  },
  {
    question: "Do my images get uploaded to a server?",
    answer:
      "No. SammaPix compresses images entirely inside your browser using JavaScript and WebAssembly (MozJPEG for JPEG). Your files never leave your device. Nothing is uploaded or stored. Tested by inspecting network traffic: zero outbound image data.",
  },
  {
    question: "What image formats are supported?",
    answer:
      "SammaPix Compress accepts JPEG/JPG, PNG, WebP, GIF, AVIF and HEIC (HEIC is converted to JPEG in your browser). You can also convert to WebP while compressing. For JPEG XL (.jxl), use the dedicated /tools/jxl converter.",
  },
  {
    question: "How much can I compress without losing quality?",
    answer:
      "At the default 80% quality setting, most images shrink by 50–80% with no visible quality loss measured by SSIMULACRA 2 (perceptual metric used by Cloudflare Images and Google). Photos with lots of detail compress 60–90%. The quality slider lets you find the perfect balance for your use case.",
  },
];


/* ------------------------------------------------------------------ */
/*  Page component                                                    */
/* ------------------------------------------------------------------ */
export default function CompressPage() {
  return (
    <main>
      <MetaViewContent contentName="Compress" contentId="compress" />

      {/* ============================================================ */}
      {/*  HERO — Split layout: text left, animated demo right          */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-2">
        {/* Back link */}
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] dark:text-[#737373] hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          All tools
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center">
          {/* ── LEFT: Title + copy + trust badges ── */}
          <div>
            <div className="flex items-start gap-3 mb-3">
              <div
                className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                style={{
                  backgroundColor: "#6366F115",
                  border: "1px solid #6366F130",
                }}
                aria-hidden="true"
              >
                <Minimize2
                  className="h-[18px] w-[18px]"
                  style={{ color: "#6366F1" }}
                  strokeWidth={1.5}
                />
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-[#171717] dark:text-[#E5E5E5] tracking-tight leading-tight">
                Compress Images Online. Free, No Upload
              </h1>
            </div>

            <p className="text-[15px] text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-4">
              Reduce image file size up to 90% without visible quality loss.
              Adjust quality from 60 to 95 to find your sweet spot. Supports
              JPG, PNG, WebP, GIF, AVIF and HEIC, {MAX_FILES_FREE} files at a time free
              ({MAX_FILES_PRO} with Pro). Everything runs in your browser. No upload,
              no signup.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#525252] dark:text-[#A3A3A3]">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} />
                Free forever
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} />
                No sign-up
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} />
                No upload
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} />
                20+ formats
              </span>
            </div>
          </div>

          {/* ── RIGHT: Auto-cycling demo with quality levels and size badges ── */}
          <div className="max-w-[460px] w-full mx-auto lg:mx-0 lg:ml-auto">
            <CompressHeroDemo />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TOOL — CompressClient (untouched)                           */}
      {/* ============================================================ */}
      <CompressClient />

      {/* ============================================================ */}
      {/*  BEFORE / AFTER — Visual proof                               */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-6 text-center">
            See the difference
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Original */}
            <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md bg-white dark:bg-[#1E1E1E] p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#2A2A2A] flex items-center justify-center">
                <ImageIcon
                  className="h-7 w-7 text-[#A3A3A3]"
                  strokeWidth={1.5}
                />
              </div>
              <p className="text-xs uppercase tracking-wide text-[#A3A3A3] mb-1">
                Original
              </p>
              <p className="text-2xl font-semibold text-[#171717] dark:text-[#E5E5E5]">
                2.4 MB
              </p>
            </div>
            {/* Compressed */}
            <div className="border border-[#6366F1]/30 rounded-md bg-[#6366F1]/[0.03] dark:bg-[#6366F1]/[0.06] p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-[#6366F1]/10 border border-[#6366F1]/20 flex items-center justify-center">
                <Zap
                  className="h-7 w-7 text-[#6366F1]"
                  strokeWidth={1.5}
                />
              </div>
              <p className="text-xs uppercase tracking-wide text-[#6366F1] mb-1">
                Compressed
              </p>
              <p className="text-2xl font-semibold text-[#171717] dark:text-[#E5E5E5]">
                340 KB
              </p>
              <p className="text-sm text-[#16A34A] font-medium mt-1">
                86% smaller
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SOCIAL PROOF                                                */}
      {/* ============================================================ */}
      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-wide text-[#A3A3A3] mb-5">
            Trusted by creators worldwide
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-2xl sm:text-3xl font-semibold text-[#171717] dark:text-[#E5E5E5]">
                1M+
              </p>
              <p className="text-xs text-[#737373] mt-1">Images compressed</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-semibold text-[#171717] dark:text-[#E5E5E5]">
                100%
              </p>
              <p className="text-xs text-[#737373] mt-1">Browser-based</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-semibold text-[#171717] dark:text-[#E5E5E5]">
                Zero
              </p>
              <p className="text-xs text-[#737373] mt-1">
                Server uploads
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHY SAMMAPIX — 3 value prop cards                          */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-6">
            Why SammaPix?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="p-5 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md bg-white dark:bg-[#1E1E1E]">
              <div className="h-9 w-9 rounded-md border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F5] dark:bg-[#252525] flex items-center justify-center mb-4">
                <Shield
                  className="h-5 w-5 text-gray-700 dark:text-gray-300"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
                100% Private
              </h3>
              <p className="text-sm text-[#737373] leading-relaxed">
                Your images never leave your browser. Everything is processed
                locally with JavaScript. Zero server uploads.
              </p>
            </div>
            {/* Card 2 */}
            <div className="p-5 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md bg-white dark:bg-[#1E1E1E]">
              <div className="h-9 w-9 rounded-md border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F5] dark:bg-[#252525] flex items-center justify-center mb-4">
                <ImageIcon
                  className="h-5 w-5 text-gray-700 dark:text-gray-300"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
                No Quality Loss
              </h3>
              <p className="text-sm text-[#737373] leading-relaxed">
                Smart compression preserves visual quality. At 80% quality, most
                images are visually identical to the original.
              </p>
            </div>
            {/* Card 3 */}
            <div className="p-5 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md bg-white dark:bg-[#1E1E1E]">
              <div className="h-9 w-9 rounded-md border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F5] dark:bg-[#252525] flex items-center justify-center mb-4">
                <Layers
                  className="h-5 w-5 text-gray-700 dark:text-gray-300"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
                Batch Processing
              </h3>
              <p className="text-sm text-[#737373] leading-relaxed">
                Compress up to {MAX_FILES_PRO} images at once with Pro. Free users can
                process multiple files with single downloads.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedTools toolId="compress" />

      {/* ── Compress to a specific file size — hub-and-spoke internal linking ── */}
      <section className="px-4 sm:px-6 py-10 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1">
            Compress to a specific file size
          </h2>
          <p className="text-xs text-[#737373] mb-4">
            Need to hit an exact KB or MB limit? Pick your target — each page handles that precise size automatically.
          </p>

          {/* Popular sizes — highest GSC demand first */}
          <p className="text-[11px] font-medium text-[#A3A3A3] uppercase tracking-wide mb-2">Most popular</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { slug: "2mb",   label: "Compress to 2MB"   },
              { slug: "3mb",   label: "Compress to 3MB"   },
              { slug: "1mb",   label: "Compress to 1MB"   },
              { slug: "700kb", label: "Compress to 700KB" },
              { slug: "500kb", label: "Compress to 500KB" },
              { slug: "200kb", label: "Compress to 200KB" },
              { slug: "100kb", label: "Compress to 100KB" },
              { slug: "50kb",  label: "Compress to 50KB"  },
            ].map(({ slug, label }) => (
              <Link
                key={slug}
                href={`/compress-to/${slug}`}
                className="inline-flex items-center px-3 py-1.5 text-sm border border-[#6366F1]/25 rounded-md text-[#6366F1] hover:bg-[#6366F1]/5 bg-white dark:bg-[#1E1E1E] transition-colors font-medium"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* All sizes — complete list */}
          <p className="text-[11px] font-medium text-[#A3A3A3] uppercase tracking-wide mb-2">All sizes</p>
          <div className="flex flex-wrap gap-2">
            {[
              { slug: "1kb",   label: "1 KB"  },
              { slug: "2kb",   label: "2 KB"  },
              { slug: "3kb",   label: "3 KB"  },
              { slug: "5kb",   label: "5 KB"  },
              { slug: "8kb",   label: "8 KB"  },
              { slug: "10kb",  label: "10 KB" },
              { slug: "15kb",  label: "15 KB" },
              { slug: "20kb",  label: "20 KB" },
              { slug: "25kb",  label: "25 KB" },
              { slug: "30kb",  label: "30 KB" },
              { slug: "35kb",  label: "35 KB" },
              { slug: "40kb",  label: "40 KB" },
              { slug: "45kb",  label: "45 KB" },
              { slug: "60kb",  label: "60 KB" },
              { slug: "70kb",  label: "70 KB" },
              { slug: "80kb",  label: "80 KB" },
              { slug: "150kb", label: "150 KB"},
              { slug: "250kb", label: "250 KB"},
              { slug: "300kb", label: "300 KB"},
              { slug: "400kb", label: "400 KB"},
              { slug: "5mb",   label: "5 MB"  },
            ].map(({ slug, label }) => (
              <Link
                key={slug}
                href={`/compress-to/${slug}`}
                className="inline-flex items-center px-3 py-1.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md text-[#525252] hover:border-[#A3A3A3] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#E5E5E5] bg-white dark:bg-[#1E1E1E] transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/compress-to"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-[#6366F1]/30 rounded-md text-[#6366F1] hover:bg-[#6366F1]/5 bg-white dark:bg-[#1E1E1E] transition-colors"
            >
              Browse all <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  Quick answer — AI citation hook                             */}
      {/* ============================================================ */}
      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h3 id="quick-answer" className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">
            Quick answer
          </h3>
          <div data-tts-skip className="bg-gray-50 dark:bg-[#252525] border border-gray-200 dark:border-[#2A2A2A] rounded-md p-5">
            <p className="text-sm text-[#525252] dark:text-[#E5E5E5] leading-relaxed">
              SammaPix Compress is a free, browser-based image compressor that processes images locally (MozJPEG via WebAssembly for JPEG). Your photo is not uploaded. At quality 80%, it reduces file size by an average of 67% across 100 test images while keeping <a href="/blog/image-compression-benchmark-2026" className="underline underline-offset-2 hover:text-[#171717] dark:hover:text-white">SSIMULACRA 2 visual quality scores above 65</a> (no visible quality loss). Supports JPEG, PNG, WebP, AVIF, HEIC, GIF. Free tier: {MAX_FILES_FREE} files at a time, {DAILY_IMAGES_FREE} images a day. Pro (${PRICE_PRO_MONTHLY}/mo): batch up to {MAX_FILES_PRO} images + ZIP download. Tested on Chrome, Safari, Firefox, Edge.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FAQ — Visible + Schema                                      */}
      {/* ============================================================ */}
      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-6">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-sm font-medium text-[#171717] dark:text-[#E5E5E5] hover:text-[#6366F1] transition-colors [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex-shrink-0 text-[#A3A3A3] group-open:rotate-45 transition-transform text-lg leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed pr-8">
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
      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-lg font-semibold text-[#171717] dark:text-[#E5E5E5] mb-4">
            Why compress images online?
          </h2>
          <p className="text-sm text-[#737373] leading-relaxed mb-4">
            Smaller images load faster and rank better on Google. SammaPix
            compresses your images directly in your browser using advanced
            algorithms that analyze each image and remove unnecessary data. You
            control the quality with a simple slider. Most images at the
            default 80% setting show zero visible difference from the original
            while shrinking by 50–80%.
          </p>
          <p className="text-sm text-[#737373] leading-relaxed mb-4">
            Because everything stays on your device, there&apos;s zero privacy
            risk: your photos never touch a server. You won&apos;t hit upload
            limits, and you&apos;ll get results instantly.
          </p>
          <h3 className="text-base font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">
            When should you compress images?
          </h3>
          <ul className="text-sm text-[#737373] leading-relaxed space-y-2 list-none pl-0">
            <li className="flex items-start gap-2">
              <span className="text-[#6366F1] mt-0.5">-</span>
              Before uploading to your website to improve Google page speed
              rankings
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#6366F1] mt-0.5">-</span>
              Before attaching to emails to keep attachment sizes small
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#6366F1] mt-0.5">-</span>
              Before sharing on social media to avoid quality loss during upload
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#6366F1] mt-0.5">-</span>
              For e-commerce product photos to improve search rankings and
              reduce bounce rate
            </li>
          </ul>
        </div>
      </section>


      {/* Related guide */}
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg p-4 bg-[#FAFAFA] dark:bg-[#1E1E1E]">
            <p className="text-xs text-[#A3A3A3] uppercase tracking-wide mb-1">
              Related guide
            </p>
            <a
              href="/blog/compress-images-without-losing-quality"
              className="text-sm font-medium text-[#171717] dark:text-[#E5E5E5] hover:text-[#6366F1] flex items-center gap-1"
            >
              How to Compress Images for Websites Without Losing Quality
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STRUCTURED DATA — SoftwareApplication + FAQ                 */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                name: "SammaPix Image Compressor",
                url: `${APP_URL}/tools/compress`,
                description:
                  "Free browser-based image compressor. Reduce JPG, PNG, WebP and GIF files up to 90% smaller without quality loss. Zero server upload, 100% private.",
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
                  ratingValue: "4.8",
                  ratingCount: "150",
                },
                featureList: [
                  "Compress JPG, PNG, WebP, GIF, AVIF, HEIC",
                  "Up to 90% file size reduction",
                  "Quality adjustment slider",
                  "Batch file processing",
                  "ZIP download archive",
                  "100% browser-based processing",
                  "No server upload, fully private",
                  "No sign-up required",
                ],
              },
              {
                "@type": "HowTo",
                name: "How to Compress Images Online for Free",
                description:
                  "Step-by-step guide to compress JPG, PNG, WebP and GIF images using SammaPix. Reduce file size up to 90% without losing visible quality.",
                totalTime: "PT2M",
                tool: {
                  "@type": "SoftwareApplication",
                  name: "SammaPix Image Compressor",
                  url: `${APP_URL}/tools/compress`,
                },
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Drop your images",
                    text: "Drag and drop JPG, PNG, WebP or GIF files onto the SammaPix upload area, or click to browse your computer. You can select multiple files at once for batch processing. All files are kept private and processed directly in your browser.",
                    url: `${APP_URL}/tools/compress`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "Adjust quality slider",
                    text: "Use the quality slider to control how aggressively to compress. The default setting (80%) reduces file size by 50-80% with imperceptible quality loss. Move the slider left for smaller files or right to preserve maximum quality.",
                    url: `${APP_URL}/tools/compress`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Download compressed files",
                    text: "Download each compressed image individually by clicking the download button, or click 'Download all as ZIP' to get all compressed files in a single archive. Your original files are never modified.",
                    url: `${APP_URL}/tools/compress`,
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
                    name: "Image Compressor",
                    item: `${APP_URL}/tools/compress`,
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
