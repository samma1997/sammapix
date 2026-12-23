import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ComboClient from "@/components/tools/ComboClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import { ArrowLeft, Globe, CheckCircle2 } from "lucide-react";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Web Optimize - Compress, Convert to WebP & AI Rename",
  description:
    "Compress, convert to WebP, and AI-rename images for the web in one click. Free combo tool for web developers and content creators.",
  keywords: [
    "web image optimizer",
    "compress convert webp rename",
    "image optimization pipeline",
    "webp seo rename tool",
    "one click image optimize",
    "web performance images",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/weblift`,
  },
  openGraph: {
    title: "Web Optimize - Compress, Convert to WebP & AI Rename",
    description:
      "Compress, convert to WebP, and AI-rename images for the web in one click.",
    url: `${APP_URL}/tools/weblift`,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix WebLift" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Optimize - Compress, Convert to WebP & AI Rename",
    description:
      "Compress, convert to WebP, and AI-rename images for the web in one click. Free combo tool for web developers and content creators.",
  },
};

const STEPS = [
  { id: "compress", label: "Compress (80%)", enabled: true, isAi: false },
  { id: "webp", label: "Convert to WebP", enabled: true, isAi: false },
  { id: "ai-rename", label: "AI Rename (SEO)", enabled: true, isAi: true },
];

const features = [
  {
    title: "One-click web optimization",
    description:
      "Compress, convert to WebP, and generate SEO-friendly filenames automatically. No manual steps needed.",
  },
  {
    title: "AI-powered SEO filenames",
    description:
      "Gemini AI analyzes your image and generates descriptive, keyword-rich filenames optimized for search engines.",
  },
  {
    title: "Smaller files, faster sites",
    description:
      "WebP + 80% quality compression reduces file sizes by up to 70% with no visible quality loss.",
  },
];


export default function WebLiftPage() {
  return (
    <main>
      <MetaViewContent contentName="WebLift" contentId="weblift" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("weblift")}
          name="WebLift"
          title="WebLift."
          sub={"Combo tool for web developers and content creators: compress + convert to WebP + AI-rename in a single workflow. SEO-friendly filenames (no more IMG_4012.jpg), bulk batch processing."}
          chips={["3 steps · 1 click", "Bulk batch", "WebP output", "AI SEO filenames"]}
        />
        <ToolStage kind={toolKind("weblift")} text={stageText("weblift")}>
          <ComboClient
        toolName="WebLift"
        steps={STEPS}
        requiresLogin={true}
        hasAiSteps={true}
      />
        </ToolStage>
      </section>

      <HowToUse
        toolName="WebLift"
        steps={[
          {
            title: "Drop your images",
            desc: "Drag and drop JPG, PNG, or other image files onto the upload area.",
          },
          {
            title: "Hit Process All",
            desc: "WebLift compresses at 80% quality, converts to WebP, then AI-renames with SEO-friendly names.",
          },
          {
            title: "Download optimized images",
            desc: "Download each file individually or grab everything as a ZIP archive.",
          },
        ]}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why use WebLift?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {f.title}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] text-center mt-8 max-w-[760px]">
            Want the full method? Read{" "}
            <Link
              href="/blog/how-to-batch-prepare-images-for-website"
              className="underline underline-offset-2 font-semibold text-ink decoration-ink"
            >
              how to batch-prepare images for your website
            </Link>{" "}
            covering resize, compress, WebP, and rename in one pass.
          </p>
        </div>
      </section>

      <RelatedTools toolId="weblift" />

      {/* FAQ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Frequently asked questions</h2>
          <dl className="divide-y divide-hair">
            {[
              { q: "Do I need an account to use WebLift?", a: "Yes, because WebLift includes AI Rename which sends a thumbnail to Google Gemini. A free account is required to prevent API abuse. The compression and WebP conversion steps run entirely in your browser." },
              { q: "Can I disable individual steps?", a: "Yes. Each step (Compress, Convert to WebP, AI Rename) can be toggled on or off before processing. If you disable AI Rename, no login is required." },
              { q: "How much smaller will my images be?", a: "Typically 60-70% smaller. The compression step reduces file size by 50-80%, and WebP conversion adds another 25-34% reduction compared to JPEG." },
            ].map((faq) => (
              <div key={faq.q} className="py-4">
                <dt className="text-[15px] md:text-base font-bold text-ink mb-1">{faq.q}</dt>
                <dd className="text-[15px] md:text-base text-grey leading-[1.65]">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is WebLift?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "WebLift is a free combo tool by SammaPix that optimizes images for the web in one click. It compresses, converts to WebP, and AI-generates SEO-friendly filenames automatically.",
                },
              },
              {
                "@type": "Question",
                name: "How does WebLift improve web performance?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "WebLift reduces image file sizes by up to 70% through compression at 80% quality and WebP conversion. Smaller images mean faster page loads and better Core Web Vitals scores.",
                },
              },
              {
                "@type": "Question",
                name: "Is WebLift free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, WebLift is free. Since it includes AI Rename, a free account is required. Free users get 10 AI credits per day. You can disable AI Rename to use it without an account.",
                },
              },
              {
                "@type": "Question",
                name: "What metrics does WebLift analyze?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "WebLift shows before/after file sizes, compression ratio percentage, and format conversion details. It processes JPG, PNG, WebP, and GIF images into optimized WebP output.",
                },
              },
              {
                "@type": "Question",
                name: "Can I disable individual steps?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Each step (Compress, Convert to WebP, AI Rename) can be toggled on or off before processing. If you disable AI Rename, no login is required.",
                },
              },
            ],
          }),
        }}
      />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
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
                name: "Web Optimize",
                item: `${APP_URL}/tools/weblift`,
              },
            ],
          }),
        }}
      />

      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "SammaPix Web Optimize",
            url: `${APP_URL}/tools/weblift`,
            description:
              "Combo tool: compress images, convert to WebP, and AI-rename with SEO-friendly filenames in one click.",
            applicationCategory: "PhotographyApplication",
            operatingSystem: "Web Browser",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" },
            creator: {
              "@type": "Organization",
              name: "SammaPix",
              url: `${APP_URL}`,
            },
            featureList: [
              "Compress at 80% quality",
              "Convert to WebP format",
              "AI-generated SEO filenames",
              "Batch processing",
              "ZIP download",
            ],
          }),
        }}
      />
    </main>
  );
}
