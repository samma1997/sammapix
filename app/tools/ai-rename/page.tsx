import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Sparkles, Search, Clock, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import AiRenameClient from "@/components/tools/AiRenameClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Rename Photos Online Free — AI Batch Renamer",
  description:
    "Rename photos and images online free. AI reads each photo and writes clear, SEO-friendly filenames. Batch rename 20+ at once — only a small thumbnail goes to the AI, your originals stay on your device.",
  keywords: [
    "image filename seo",
    "rename images for seo",
    "image file naming",
    "seo image filename generator",
    "ai rename photos",
    "seo friendly filenames",
    "image rename tool",
    "ai alt text generator",
    "batch image renaming",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/ai-rename`,
  },
  openGraph: {
    title: "Rename Photos Online Free — AI Batch Renamer",
    description:
      "Rename photos and images online free. AI reads each photo and writes clear, SEO-friendly filenames. Batch rename 20+ at once — only a small thumbnail goes to the AI, your originals stay on your device.",
    url: `${APP_URL}/tools/ai-rename`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix AI Image Renaming Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rename Photos Online Free — AI Batch Renamer",
    description:
      "Rename photos and images online free. AI reads each photo and writes clear, SEO-friendly filenames. Batch rename 20+ at once — only a small thumbnail goes to the AI, your originals stay on your device.",
  },
};

const features = [
  {
    icon: <Sparkles className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Powered by Google Gemini",
    description:
      "SammaPix sends a thumbnail of your image to Google Gemini Flash and generates a descriptive, human-readable filename in seconds.",
    highlight: true,
  },
  {
    icon: <Search className="h-5 w-5 text-gray-700" strokeWidth={1.5} />,
    title: "SEO-optimized filenames",
    description:
      "AI generates filenames that match how people search- descriptive, lowercase, with hyphens. Exactly what Google recommends for image SEO.",
    highlight: false,
  },
  {
    icon: <Clock className="h-5 w-5 text-gray-700" strokeWidth={1.5} />,
    title: "Rename a batch in seconds",
    description:
      "Upload multiple images and rename them all at once. No more manually typing filenames for every product photo or blog image.",
    highlight: false,
  },
];


export default function AiRenamePage() {
  return (
    <main>
      <MetaViewContent contentName="AI Rename" contentId="ai-rename" />
      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("ai-rename")}
          name="AI Rename"
          title="AI Rename."
          sub={"Turn generic names like IMG_4521.jpg into descriptive, keyword-rich filenames that rank in Google Images. Powered by Google Gemini, batch process multiple photos in seconds. 10 free renames per day, no credit card required."}
          chips={["Powered by Gemini", "SEO-optimized", "Batch rename", "Under 3 seconds"]}
        />
        <ToolStage kind={toolKind("ai-rename")} text={stageText("ai-rename")}>
          <AiRenameClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="AI Rename"
        steps={[
          {
            title: "Drop your images",
            desc: "Upload any JPG, PNG or WebP photos. A thumbnail is sent to AI for analysis- your original files stay on your device.",
          },
          {
            title: "AI analyzes content",
            desc: "Google Gemini Flash reads each image visually and generates a descriptive, lowercase, hyphenated filename in under 3 seconds.",
          },
          {
            title: "Get SEO-optimized filenames and alt text",
            desc: "Download your images with new filenames like 'red-ceramic-coffee-cup-morning.jpg'- exactly what Google recommends for image SEO.",
          },
        ]}
        proTip={{
          text: "Combine AI Rename with Compress to optimize AND rename for SEO in one go.",
          linkLabel: "Compress images",
          linkHref: "/tools/compress",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="max-w-[760px]">
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How AI image renaming works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className={`p-5 border  ${
                  f.highlight
                    ? "border-[#E5E5E0] bg-[#F6F6F1]/30"
                    : "border-hair bg-white"
                }`}
              >
                <div
                  className={`h-9 w-9  border flex items-center justify-center mb-4 ${
                    f.highlight
                      ? "border-[#E5E5E0] bg-white"
                      : "border-hair bg-paper"
                  }`}
                >
                  {f.icon}
                </div>
                <h3 className="font-display m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {f.title}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="max-w-[760px]">
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What is AI Image Rename?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-6">
            AI Image Rename is a free tool that uses Google Gemini AI to automatically generate SEO-friendly filenames for your photos. Upload an image, and Gemini analyzes it visually and produces a descriptive, lowercase, hyphenated filename- the exact format Google recommends for image SEO. Free accounts get 10 AI credits per day. Each rename takes under 3 seconds.
          </p>
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why image filenames matter for SEO
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Google uses the image filename as one of the signals to understand
            what an image is about. A filename like{" "}
            <code className="text-xs bg-paper border border-hair px-1.5 py-0.5 font-mono">
              golden-gate-bridge-san-francisco-fog.jpg
            </code>{" "}
            sends a strong relevance signal compared to{" "}
            <code className="text-xs bg-paper border border-hair px-1.5 py-0.5 font-mono">
              IMG_4521.jpg
            </code>
            .
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Manually renaming hundreds of product photos or blog images is
            tedious and time-consuming. SammaPix AI Rename automates this
            entirely- upload your images, click rename, and download files with
            descriptive SEO-optimized filenames.
          </p>
          <h3 className="font-display m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            What does an AI-generated filename look like?
          </h3>
          <div className="border border-hair bg-paper p-4 space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs text-grey font-mono w-28 shrink-0">
                Before:
              </span>
              <code className="text-xs bg-white border border-hair px-2 py-1 font-mono text-grey">
                DSC_0042.jpg
              </code>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-ink font-mono w-28 shrink-0">
                After (AI):
              </span>
              <code className="text-xs bg-white border border-[#E5E5E0] px-2 py-1 font-mono text-ink">
                red-ceramic-coffee-cup-wooden-table-morning-light.jpg
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Related guide */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="max-w-[760px]">
          <div className="border border-hair p-4 bg-paper mt-8">
            <p className="text-xs text-grey uppercase tracking-wide mb-1">📖 Related guide</p>
            <a href="/blog/ai-image-renaming-seo-guide" className="text-sm font-medium text-ink hover:text-ink flex items-center gap-1">
              How to Rename Images for SEO with AI →
            </a>
          </div>
        </div>
      </section>

      <RelatedTools toolId="ai-rename" />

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
                name: "AI Image Rename",
                item: `${APP_URL}/tools/ai-rename`,
              },
            ],
          }),
        }}
      />

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Why do image filenames matter for SEO?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Google uses the image filename as one of the ranking signals to understand what an image is about. A filename like 'golden-gate-bridge-san-francisco-fog.jpg' sends a much stronger relevance signal to search engines than 'IMG_4521.jpg'. Good filenames help your images rank better in Google Images.",
                },
              },
              {
                "@type": "Question",
                name: "How does the AI generate filenames?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix sends a thumbnail of your image to Google Gemini Flash, which analyzes it visually and generates a descriptive, lowercase, hyphenated filename. The AI produces names that match how people search- exactly what Google recommends for image SEO.",
                },
              },
              {
                "@type": "Question",
                name: "How many renames can I do for free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Free accounts get 10 AI credits per day. Each rename takes under 3 seconds. Pro plans unlock 200 renames per day, plus other features like batch processing and zero ads.",
                },
              },
              {
                "@type": "Question",
                name: "Is my image data safe with Google Gemini?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix sends only a thumbnail to Gemini for analysis- never your full-resolution image. The thumbnail is processed by Gemini to generate a filename description, then discarded. Your original images always stay on your device.",
                },
              },
            ],
          }),
        }}
      />

      {/* Software Application Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "SammaPix AI Image Rename",
            description:
              "Automatically rename images with SEO-friendly filenames using Google Gemini AI. Generates descriptive, lowercase, hyphenated filenames optimized for search engines.",
            url: `${APP_URL}/tools/ai-rename`,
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
              ratingCount: "95",
            },
            featureList: [
              "Google Gemini AI powered",
              "SEO-optimized filenames",
              "Alt text generation",
              "Batch renaming",
              "Free tier + Pro",
            ],
          }),
        }}
      />
    </main>
  );
}
