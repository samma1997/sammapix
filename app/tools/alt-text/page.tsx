import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Sparkles, Globe, Eye, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import AltTextClient from "@/components/tools/AltTextClient";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "AI Alt Text Generator Online Free",
  description:
    "Generate WCAG-compliant alt text for images in 2 seconds with AI. Batch process 20+ images at once. Browser-based, free, no signup needed.",
  keywords: [
    "ai alt text generator",
    "image alt text",
    "alt text generator free",
    "accessibility alt text",
    "seo alt text",
    "image description generator",
    "auto alt text",
    "ai image description",
    "wcag alt text",
    "batch alt text",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/alt-text`,
  },
  openGraph: {
    title: "AI Alt Text Generator Online Free",
    description:
      "Generate WCAG-compliant alt text for images in 2 seconds with AI. Batch process 20+ images at once. Browser-based, free, no signup needed.",
    url: `${APP_URL}/tools/alt-text`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix AI Alt Text Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Alt Text Generator Online Free",
    description:
      "Generate WCAG-compliant alt text for images in 2 seconds with AI. Batch process 20+ images at once. Browser-based, free, no signup needed.",
  },
};

const features = [
  {
    icon: <Sparkles className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Powered by Google Gemini",
    description:
      "SammaPix sends a thumbnail of your image to Google Gemini Flash which returns a concise, descriptive alt text optimized for both accessibility and SEO.",
    highlight: true,
  },
  {
    icon: <Eye className="h-5 w-5 text-gray-700" strokeWidth={1.5} />,
    title: "WCAG 2.1 compliant",
    description:
      "Generated alt texts follow web accessibility guidelines- descriptive, meaningful, and appropriate length (50-125 characters) for screen readers.",
    highlight: false,
  },
  {
    icon: <Globe className="h-5 w-5 text-gray-700" strokeWidth={1.5} />,
    title: "SEO-optimized output",
    description:
      "Alt text doubles as image SEO signal. Get descriptions that help your images rank in Google Image Search while serving accessibility requirements.",
    highlight: false,
  },
];


export default function AltTextPage() {
  return (
    <main>
      <MetaViewContent contentName="AI Alt Text" contentId="alt-text" />

      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("alt-text")}
          name="AI Alt Text"
          title="AI Alt Text."
          sub={"Upload images → Gemini AI generates WCAG 2.1 AA-compliant alt text in seconds. Edit inline, download as CSV/JSON for bulk CMS import. Only thumbnails sent to AI, originals stay on device."}
          chips={["WCAG 2.1 AA", "Batch 20+", "Edit inline", "CSV · JSON"]}
        />
        <ToolStage kind={toolKind("alt-text")} text={stageText("alt-text")}>
          <AltTextClient />
        </ToolStage>
      </section>

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="max-w-[760px]">
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How AI alt text generation works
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
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="max-w-[760px]">
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What is alt text and why does it matter?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-6">
            Alt text (alternative text) is an HTML attribute added to image tags that describes the image for screen readers used by visually impaired users. It is also a key SEO signal - Google uses alt text to understand the content and context of images on your page.
          </p>
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What makes good alt text?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Good alt text is specific, concise, and describes the key visual content without starting with &quot;image of&quot; or &quot;photo of&quot;. WCAG guidelines recommend 50-125 characters for most images. SammaPix AI generates alt texts that follow these conventions automatically.
          </p>
          <div className="border border-hair bg-paper p-4 space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-xs text-grey font-mono w-20 shrink-0 mt-0.5">Bad:</span>
              <code className="text-xs bg-white border border-hair px-2 py-1 font-mono text-grey">
                image.jpg
              </code>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xs text-grey font-mono w-20 shrink-0 mt-0.5">Better:</span>
              <code className="text-xs bg-white border border-hair px-2 py-1 font-mono text-grey">
                Photo of a dog
              </code>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xs text-ink font-mono w-20 shrink-0 mt-0.5">AI output:</span>
              <code className="text-xs bg-white border border-[#E5E5E0] px-2 py-1 font-mono text-ink">
                Golden retriever puppy playing with a red ball on green grass in bright sunlight
              </code>
            </div>
          </div>
        </div>
      </section>

      <RelatedTools toolId="alt-text" />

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
                name: "AI Alt Text Generator",
                item: `${APP_URL}/tools/alt-text`,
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
                name: "What is alt text used for?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Alt text (alternative text) serves two purposes: it describes images for screen readers used by visually impaired users (accessibility), and it tells search engines what an image depicts (SEO). Both use cases benefit from descriptive, specific alt text.",
                },
              },
              {
                "@type": "Question",
                name: "How long should alt text be?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "WCAG recommends keeping alt text concise- typically 50-125 characters. SammaPix AI generates alt texts within this range automatically. Decorative images that convey no information can use empty alt text (alt='').",
                },
              },
              {
                "@type": "Question",
                name: "How many alt texts can I generate for free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Free accounts get 10 AI credits per day after signing in. Pro accounts unlock 200 per day. Signing in is free- no credit card required.",
                },
              },
              {
                "@type": "Question",
                name: "Are my images sent to a server?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Only a small thumbnail (max 512px) is sent to Google Gemini for analysis. Your original full-resolution images never leave your device. The thumbnail is processed and immediately discarded.",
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
            name: "SammaPix AI Alt Text Generator",
            description:
              "Automatically generate accessibility-compliant alt text for images using Google Gemini AI. Produces 50-125 character descriptions optimized for screen readers and SEO.",
            url: `${APP_URL}/tools/alt-text`,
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
            featureList: [
              "Google Gemini AI powered",
              "WCAG 2.1 compliant alt text",
              "50-125 character output",
              "Inline editing",
              "CSV and JSON export",
              "Batch processing",
              "Free tier + Pro",
            ],
          }),
        }}
      />
    </main>
  );
}
