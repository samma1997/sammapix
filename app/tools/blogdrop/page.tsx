import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ComboClient from "@/components/tools/ComboClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import { ArrowLeft, FileText, CheckCircle2 } from "lucide-react";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "BlogDrop - Blog Image Optimizer: Compress, Resize & SEO",
  description:
    "Optimize blog images instantly. Compress, resize to 1200px, convert to WebP, and AI-generate SEO filenames in one click. Free WordPress & CMS tool.",
  keywords: [
    "blog image optimizer",
    "blog image resize compress",
    "seo blog images",
    "wordpress image optimization",
    "blog photo preparation",
    "resize compress webp blog",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/blogdrop`,
  },
  openGraph: {
    title: "Blog Ready - Blog-Ready Images in One Drop",
    description:
      "Blog-ready images in one drop. Compress, resize, WebP, SEO names.",
    url: `${APP_URL}/tools/blogdrop`,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix BlogDrop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BlogDrop - Blog Image Optimizer: Compress, Resize & SEO",
    description:
      "Optimize blog images instantly. Compress, resize to 1200px, convert to WebP, and AI-generate SEO filenames in one click. Free WordPress & CMS tool.",
  },
};

const STEPS = [
  { id: "compress", label: "Compress (80%)", enabled: true, isAi: false },
  { id: "resize", label: "Resize (max 1200px)", enabled: true, isAi: false },
  { id: "webp", label: "Convert to WebP", enabled: true, isAi: false },
  { id: "ai-rename", label: "AI Rename (SEO blog)", enabled: true, isAi: true },
];

const features = [
  {
    title: "Blog-optimized sizing",
    description:
      "Automatically resize to 1200px max width, the optimal size for most blog layouts and CMS platforms.",
  },
  {
    title: "SEO-ready filenames",
    description:
      "AI generates blog-appropriate, keyword-rich filenames that help your images rank in Google Image search.",
  },
  {
    title: "4-step pipeline, zero effort",
    description:
      "Compress, resize, convert, and rename all happen automatically. Upload and download, that's it.",
  },
];


export default function BlogDropPage() {
  return (
    <main>
      <MetaViewContent contentName="BlogDrop" contentId="blogdrop" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("blogdrop")}
          name="BlogDrop"
          title="BlogDrop."
          sub={"Drop blog photos → get them compressed, resized to 1200px, converted to WebP, with AI SEO filenames + alt text. One click, ready for WordPress, Ghost, Medium, Substack."}
          chips={["4 steps · 1 click", "Resize to 1200px", "AI alt text", "90%+ smaller"]}
        />
        <ToolStage kind={toolKind("blogdrop")} text={stageText("blogdrop")}>
          <ComboClient
        toolName="BlogDrop"
        steps={STEPS}
        requiresLogin={true}
        hasAiSteps={true}
      />
        </ToolStage>
      </section>

      <HowToUse
        toolName="BlogDrop"
        steps={[
          {
            title: "Drop your blog images",
            desc: "Drag and drop photos destined for your blog posts.",
          },
          {
            title: "Hit Process All",
            desc: "BlogDrop compresses, resizes to 1200px, converts to WebP, and generates SEO blog filenames.",
          },
          {
            title: "Download and publish",
            desc: "Download individually or as ZIP. Upload directly to WordPress, Ghost, or any CMS.",
          },
        ]}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why use BlogDrop?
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
            Not sure what dimensions to use? Read{" "}
            <Link
              href="/blog/what-size-should-blog-images-be"
              className="underline underline-offset-2 font-semibold text-ink decoration-ink"
            >
              what size blog images should be
            </Link>{" "}
            for the exact width, file size, and format to aim for.
          </p>
        </div>
      </section>

      <RelatedTools toolId="blogdrop" />

      {/* FAQ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Frequently asked questions</h2>
          <dl className="divide-y divide-hair">
            {[
              { q: "What CMS platforms does BlogDrop work with?", a: "BlogDrop outputs optimized WebP images with SEO filenames that work with any CMS -- WordPress, Ghost, Webflow, Squarespace, or any platform that accepts image uploads." },
              { q: "Why 1200px max width?", a: "1200px is the standard content width for most blog layouts. Images wider than 1200px add file size without any visual benefit on most screens." },
              { q: "Do I need an account?", a: "Yes, because BlogDrop includes AI Rename for SEO filenames. A free account is required for AI steps. You get 10 free AI credits per day." },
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
                name: "What is BlogDrop?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "BlogDrop is a free combo tool by SammaPix that optimizes images for blog posts. It compresses, resizes to 1200px, converts to WebP, and AI-generates SEO-friendly filenames -- all in one click.",
                },
              },
              {
                "@type": "Question",
                name: "How does BlogDrop work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Drop your images and BlogDrop runs a 4-step pipeline: compress at 80% quality, resize to max 1200px width, convert to WebP format, and AI-rename with SEO blog keywords. Download individually or as ZIP.",
                },
              },
              {
                "@type": "Question",
                name: "Is BlogDrop free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, BlogDrop is free. Since it includes AI Rename, a free account is required. Free users get 10 AI credits per day. Pro users get unlimited credits.",
                },
              },
              {
                "@type": "Question",
                name: "What formats does BlogDrop support?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "BlogDrop accepts JPG, PNG, WebP, and GIF images. Output is always optimized WebP with SEO-friendly filenames, ready for WordPress, Ghost, Webflow, or any CMS.",
                },
              },
              {
                "@type": "Question",
                name: "What CMS platforms does BlogDrop work with?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "BlogDrop outputs optimized WebP images with SEO filenames that work with any CMS -- WordPress, Ghost, Webflow, Squarespace, or any platform that accepts image uploads.",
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
                name: "Blog Ready",
                item: `${APP_URL}/tools/blogdrop`,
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
            name: "SammaPix Blog Ready",
            url: `${APP_URL}/tools/blogdrop`,
            description:
              "Blog-ready images in one drop. Compress, resize to 1200px, convert to WebP, and AI-rename for SEO.",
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
              "Resize to max 1200px",
              "Convert to WebP",
              "AI-generated SEO blog filenames",
              "Batch processing",
              "ZIP download",
            ],
          }),
        }}
      />
    </main>
  );
}
