import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Shield, Zap, Sparkles, CheckCircle2, FileImage } from "lucide-react";
import Link from "next/link";
import JxlConverterClient from "@/components/tools/JxlConverterClient";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

/* ── Metadata ──────────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: "JPEG XL (JXL) Converter Free Online — Convert JXL to JPG, PNG, WebP",
  description:
    "Convert JPEG XL (.jxl) files to JPG, PNG, or WebP — or convert JPG/PNG to JXL. The next-gen image format with 30-60% smaller files. 100% free, browser-based, no upload.",
  keywords: [
    "jxl converter",
    "jpeg xl converter",
    "jxl to jpg",
    "jxl to png",
    "jxl to webp",
    "jpg to jxl",
    "png to jxl",
    "convert jxl",
    "jpeg xl to jpg",
    "jxl converter online",
    "jxl file converter",
    "open jxl file",
    "jpeg xl converter free",
    "convert jpeg xl online",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/jxl`,
  },
  openGraph: {
    title: "JPEG XL (JXL) Converter Free Online",
    description:
      "Convert JXL to JPG/PNG/WebP or JPG/PNG to JXL. Next-gen format, 30-60% smaller files. Free, private, browser-based.",
    url: `${APP_URL}/tools/jxl`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix — JPEG XL Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JPEG XL (JXL) Converter Free Online",
    description:
      "Convert JXL files to JPG/PNG/WebP or vice versa. Free, no upload.",
  },
};

/* ── Schema ────────────────────────────────────────────────────────────────── */

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SammaPix JPEG XL Converter",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any (browser-based)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Convert JPEG XL (JXL) files to JPG, PNG, or WebP — and convert standard images to JPEG XL. Runs entirely in your browser using WebAssembly for maximum privacy.",
  url: `${APP_URL}/tools/jxl`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is JPEG XL (JXL)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "JPEG XL is a next-generation image format designed to replace JPEG, PNG, and GIF. It offers 30-60% better compression than JPEG at the same visual quality, supports lossless compression, transparency, animation, and HDR. It was standardized as ISO 18181 in 2022.",
      },
    },
    {
      "@type": "Question",
      name: "Which browsers support JPEG XL?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Safari 17+ (macOS Sonoma, iOS 17) supports JPEG XL natively. Chrome is in the process of re-adding JXL support after initially removing it. Firefox supports it behind a flag. SammaPix uses WebAssembly to decode and encode JXL in any modern browser, regardless of native support.",
      },
    },
    {
      "@type": "Question",
      name: "How much smaller are JXL files compared to JPEG?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At the same visual quality, JPEG XL files are typically 30-60% smaller than JPEG. For lossless compression, JXL is about 35% smaller than PNG. JXL also supports lossless transcoding from existing JPEG files with an additional 20% size reduction.",
      },
    },
    {
      "@type": "Question",
      name: "Is it safe to convert JXL files online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "With SammaPix, yes. The conversion runs entirely inside your browser using WebAssembly (libjxl compiled to WASM). Your images are never uploaded to any server.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert JPG or PNG to JPEG XL?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. SammaPix supports both directions: JXL to JPG/PNG/WebP, and JPG/PNG/WebP to JXL. Use the direction toggle at the top of the tool to switch between modes.",
      },
    },
  ],
};

/* ── Page ───────────────────────────────────────────────────────────────────── */

export default function JxlConverterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MetaViewContent contentName="JXL Converter" contentCategory="tool" />

      <main className="min-h-screen bg-white dark:bg-[#191919]">
        {/* Hero — Split layout: text left, animated demo right */}
        <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("jxl")}
          name="JXL Converter"
          title="JPEG XL Converter."
          sub={"Convert JXL ↔ JPG / PNG / WebP. JPEG XL is the next-gen image format with 30-60% smaller files at the same quality. WebAssembly-powered, runs entirely in your browser."}
          chips={["Next-Gen", "Encode + Decode", "WASM-powered", "No upload", "Lossless option"]}
        />
        <ToolStage kind={toolKind("jxl")} text={stageText("jxl")}>
          <JxlConverterClient />
        </ToolStage>
      </section>

        {/* How it works */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How to Convert JPEG XL Files
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Choose direction",
                desc: "Select JXL → Image to convert .jxl files, or Image → JXL to create JXL files.",
              },
              {
                step: "2",
                title: "Drop your files",
                desc: "Add .jxl files or JPG/PNG/WebP images depending on your chosen direction.",
              },
              {
                step: "3",
                title: "Convert & download",
                desc: "Click Convert and download your files individually or as a ZIP archive.",
              },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-paper text-sm font-bold text-ink mb-3">
                  {s.step}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {s.title}
                </h3>
                <p className="text-xs text-grey leading-[1.65]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What is JXL section */}
        <section className="max-w-[760px] px-[18px] md:px-14 pb-8">
          <div className="border border-hair p-6 bg-paper">
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Why JPEG XL?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-xs text-grey leading-relaxed">
              <div>
                <p className="font-medium text-ink mb-1">Superior compression</p>
                <p>30&ndash;60% smaller than JPEG at equivalent quality. Even better than WebP and AVIF for photographic content.</p>
              </div>
              <div>
                <p className="font-medium text-ink mb-1">Lossless &amp; lossy</p>
                <p>Supports both modes. Lossless JXL is 35% smaller than PNG. Can also losslessly recompress existing JPEG files.</p>
              </div>
              <div>
                <p className="font-medium text-ink mb-1">HDR &amp; wide color</p>
                <p>Native support for HDR, 10-bit and higher color depth, and wide color gamuts like Display P3.</p>
              </div>
              <div>
                <p className="font-medium text-ink mb-1">Growing browser support</p>
                <p>Safari 17+ supports JXL natively. Chrome is re-adding support. An ISO standard (18181) since 2022.</p>
              </div>
            </div>
          </div>
          <p className="text-[15px] md:text-base text-grey mt-4 text-center">
            New to the format or stuck with a .jxl that will not open? Read{" "}
            <Link href="/blog/what-is-a-jxl-file-how-to-open-convert" className="text-ink hover:underline">
              What Is a JXL File? How to Open &amp; Convert It
            </Link>
            .
          </p>
        </section>

        {/* FAQ */}
        <section className="max-w-[760px] px-[18px] md:px-14 pb-12">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqSchema.mainEntity.map((faq, i) => (
              <details
                key={i}
                className="group border border-hair"
              >
                <summary className="flex items-center justify-between px-4 py-3 cursor-pointer text-sm font-medium text-ink hover:bg-paper">
                  {faq.name}
                  <span className="text-grey group-open:rotate-45 transition-transform text-lg leading-none">
                    +
                  </span>
                </summary>
                <div className="px-4 pb-4 text-xs text-grey leading-relaxed">
                  {faq.acceptedAnswer.text}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related tools */}
        <div className="max-w-[760px] px-[18px] md:px-14 pb-16">
          <RelatedTools toolId="jxl" />
        </div>
      </main>
    </>
  );
}
