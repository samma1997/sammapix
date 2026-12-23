import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles, CheckCircle2, Layers } from "lucide-react";
import SmartSortClient from "@/components/tools/SmartSortClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "AI Photo Sort - AI Image Categorizer & Sorter",
  description:
    "AI analyzes your images and automatically sorts them into categories like landscapes, portraits, food, screenshots, and more. Download organized as ZIP with folder structure.",
  keywords: [
    "ai image categorizer",
    "sort photos by category",
    "auto organize photos",
    "ai photo sorter",
    "image classification tool",
    "organize photos automatically",
    "photo category sorter",
    "ai image organizer",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/smartsort`,
  },
  openGraph: {
    title: "AI Photo Sort - AI Image Categorizer & Sorter",
    description:
      "AI analyzes images and sorts them into categories. Download as ZIP with folder structure.",
    url: `${APP_URL}/tools/smartsort`,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Photo Sort - AI Image Categorizer & Sorter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Photo Sort - AI Image Categorizer & Sorter",
    description:
      "AI analyzes your images and automatically sorts them into categories like landscapes, portraits, food, screenshots, and more. Download organized as ZIP with folder structure.",
  },
};

const howToSteps = [
  { title: "Drop your images", desc: "Add photos, screenshots, documents, or any image files." },
  { title: "AI categorizes", desc: "Gemini AI analyzes each image and assigns a category like Landscape, Portrait, Food, Screenshot, etc." },
  { title: "Download sorted", desc: "Download all files as ZIP organized into folders by category, or download individual categories." },
];

const proTip = {
  text: "Unlimited AI categorization on Pro. Free gets 10/day.",
  linkLabel: "Upgrade to Pro",
  linkHref: "/pricing",
};


const faqItems = [
  {
    q: "What categories does SmartSort use?",
    a: "SmartSort categorizes images into: Landscape, Portrait, Food, Architecture, Screenshot, Document, Product, Animal, Art, and Other.",
  },
  {
    q: "How accurate is the AI categorization?",
    a: "SmartSort uses Google Gemini AI which achieves high accuracy. Each result includes a confidence score so you can review uncertain categorizations.",
  },
  {
    q: "Do I need an account?",
    a: "Yes. SmartSort uses AI and requires a free account. Free plan includes 10 AI credits per day. Pro is unlimited.",
  },
  {
    q: "Is my data safe?",
    a: "Only a small thumbnail is sent to Gemini for analysis. Your full-resolution images stay in your browser and are never uploaded to our servers.",
  },
];

export default function SmartSortPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SammaPix AI Photo Sort",
    url: `${APP_URL}/tools/smartsort`,
    description: "AI-powered image categorizer. Sorts photos into folders by content.",
    applicationCategory: "PhotographyApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    operatingSystem: "Web Browser",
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
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to sort images with AI using SmartSort",
    step: howToSteps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.desc,
    })),
  };

  return (
    <main>
      <MetaViewContent contentName="SmartSort" contentId="smartsort" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is SmartSort?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SmartSort is a free AI-powered image categorizer by SammaPix. It analyzes your photos using Google Gemini AI and automatically sorts them into categories like Landscape, Portrait, Food, Architecture, and more.",
                },
              },
              {
                "@type": "Question",
                name: "How does AI sorting work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SmartSort sends a small thumbnail of each image to Google Gemini AI for analysis. The AI identifies the content and assigns a category. Your full-resolution images never leave your browser.",
                },
              },
              {
                "@type": "Question",
                name: "Is SmartSort free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, SmartSort is free. A free account is required since it uses AI. Free users get 10 AI credits per day. Pro users get unlimited categorization.",
                },
              },
              {
                "@type": "Question",
                name: "What file types does SmartSort support?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SmartSort supports JPG, PNG, WebP, GIF, and HEIC image files. It categorizes any image format your browser can display and downloads organized results as a ZIP with folder structure.",
                },
              },
              {
                "@type": "Question",
                name: "What categories does SmartSort use?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SmartSort categorizes images into: Landscape, Portrait, Food, Architecture, Screenshot, Document, Product, Animal, Art, and Other. Each result includes a confidence score.",
                },
              },
            ],
          }),
        }}
      />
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
                name: "AI Photo Sort",
                item: `${APP_URL}/tools/smartsort`,
              },
            ],
          }),
        }}
      />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("smartsort")}
          name="SmartSort"
          title="AI Photo Sort."
          sub={"Drop images → Gemini AI categorizes each into Landscape, Portrait, Food, Architecture, Animal, Document, Art and more. Each result includes a confidence score. Download as ZIP with folder structure."}
          chips={["10 categories", "Confidence scores", "ZIP folder structure", "JPG · PNG · HEIC"]}
        />
        <ToolStage kind={toolKind("smartsort")} text={stageText("smartsort")}>
          <SmartSortClient />
        </ToolStage>
      </section>

      <HowToUse toolName="SmartSort" steps={howToSteps} proTip={proTip} />

      <section className="max-w-[760px] px-[18px] md:px-14 pb-10">
        <p className="text-[15px] md:text-base text-grey leading-[1.65] text-center">
          Want the full workflow? Read{" "}
          <Link
            href="/blog/how-to-organize-photos-by-category-with-ai"
            className="underline underline-offset-2 font-semibold text-ink decoration-ink"
          >
            how to automatically organize photos by category with AI
          </Link>
          , including what to do after sorting.
        </p>
      </section>

      <RelatedTools toolId="smartsort" />

      {/* FAQ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently Asked Questions
          </h2>
          <dl className="divide-y divide-hair">
            {faqItems.map((item) => (
              <div key={item.q} className="py-4">
                <dt className="text-[15px] md:text-base font-bold text-ink mb-1">
                  {item.q}
                </dt>
                <dd className="text-[15px] md:text-base text-grey">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
