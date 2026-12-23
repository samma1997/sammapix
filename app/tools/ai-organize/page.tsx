import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FolderOpen, Sparkles, CheckCircle2 } from "lucide-react";
import AiOrganizeClient from "@/components/tools/AiOrganizeClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

export const metadata: Metadata = {
  title:
    "AI File Organizer — Sort Any File Type with AI",
  description:
    "Drop hundreds of files — photos, PDFs, documents, videos. AI sorts into smart folders, finds duplicates, and renames based on content. Free browser-based tool.",
  keywords: [
    "ai file organizer",
    "ai file sorter",
    "organize documents",
    "sort pdf files",
    "rename documents ai",
    "ai photo organizer",
    "organize photos automatically",
    "ai sort files into folders",
    "file duplicate finder",
    "bulk file organizer",
    "ai categorize files",
    "document organizer",
    "sort videos photos documents",
    "batch rename files ai",
    "smart file sorter",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/ai-organize`,
  },
  openGraph: {
    title:
      "AI File Organizer — Sort Any File Type with AI",
    description:
      "Drop hundreds of files — photos, PDFs, documents, videos. AI sorts into smart folders, finds duplicates, and renames based on content. Free browser-based tool.",
    url: `${APP_URL}/tools/ai-organize`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI File Organizer - Sort Any File Type with AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "AI File Organizer — Sort Any File Type with AI",
    description:
      "Drop hundreds of files — photos, PDFs, documents, videos. AI sorts into smart folders, finds duplicates, and renames based on content. Free browser-based tool.",
  },
};

const howToSteps = [
  {
    title: "Drop any files",
    desc: "Drag & drop up to 500 files at once. Photos, PDFs, Word, Excel, PowerPoint, videos, audio, code — all supported.",
  },
  {
    title: "AI analyzes everything",
    desc: "Each file is categorized into smart folders (Contracts, Invoices, Travel Photos, etc.), duplicates are found, and descriptive names are generated.",
  },
  {
    title: "Review & download",
    desc: "Browse by category, remove dupes, approve or edit AI names, then download as organized ZIP with folder structure.",
  },
];

const proTip = {
  text: "Works best with 50+ files. Mix photos, documents, and videos — the AI handles all types.",
  linkLabel: "Upgrade to Pro",
  linkHref: "/pricing",
};


const faqItems = [
  {
    q: "What file types does AI Organize support?",
    a: "AI Organize supports virtually all common file types: images (JPG, PNG, WebP, GIF, HEIC, SVG), documents (PDF, DOCX, XLSX, PPTX), text and code files (TXT, MD, CSV, JSON, HTML, CSS, JS, PY, TS), videos (MP4, MOV, WebM, AVI), and audio (MP3, WAV, M4A, OGG).",
  },
  {
    q: "How does AI categorization work for different file types?",
    a: "For images and videos, AI analyzes the visual content (thumbnails and first frames). For documents, spreadsheets, and presentations, it reads extracted text content. The AI creates smart categories like 'Contracts', 'Invoices', 'Travel Photos', 'Product Shots', 'Receipts', 'Code', and more — adapting to your actual content.",
  },
  {
    q: "How many files can I process at once?",
    a: "Free users can process up to 50 files per session with 10 AI credits per day. Pro users get up to 500 files per session with 500 AI credits per day.",
  },
  {
    q: "How does duplicate detection work?",
    a: "For images and videos, duplicates are found using perceptual hashing that compares visual content. For text-based files (documents, code, spreadsheets), duplicates are detected by comparing content similarity, catching files with the same content but different filenames.",
  },
  {
    q: "Do I need an account?",
    a: "Yes. AI Organize uses Gemini AI for categorization and renaming, which requires a free account. Sign up takes 10 seconds with Google.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. File previews are extracted client-side in your browser. Only small thumbnails (for images/videos) or short text excerpts (for documents) are sent to the AI for analysis. Your full files never leave your browser. Duplicate detection runs entirely client-side.",
  },
  {
    q: "Can I organize a mix of different file types?",
    a: "Absolutely — that's the power of AI Organize. Drop photos, PDFs, spreadsheets, and code files all at once. The AI will sort them into contextual categories and suggest descriptive filenames for each.",
  },
];

export default function AiOrganizePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SammaPix AI File Organizer",
    url: `${APP_URL}/tools/ai-organize`,
    description:
      "AI-powered universal file organizer. Sorts photos, documents, videos, and code into smart folders, finds duplicates, and generates descriptive filenames.",
    applicationCategory: "UtilitiesApplication",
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
    featureList: [
      "AI file categorization for all file types",
      "Smart duplicate detection (visual + content)",
      "Descriptive filename generation",
      "ZIP download with folder structure",
      "Support for images, PDFs, documents, videos, audio, code",
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to organize any files with AI using AI Organize",
    description:
      "Sort, deduplicate, and rename hundreds of files — photos, PDFs, documents, videos — in one click with SammaPix AI Organize.",
    totalTime: "PT5M",
    tool: {
      "@type": "SoftwareApplication",
      name: "SammaPix AI File Organizer",
      url: `${APP_URL}/tools/ai-organize`,
    },
    step: howToSteps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.desc,
      url: `${APP_URL}/tools/ai-organize`,
    })),
  };

  return (
    <main>
      <MetaViewContent contentName="AI Organize" contentId="ai-organize" />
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
                name: "AI Organize",
                item: `${APP_URL}/tools/ai-organize`,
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
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("ai-organize")}
          name="AI Organize"
          title="AI Organize."
          sub={"Drop any files — photos, PDFs, documents, videos, audio. AI reads content and creates content-aware smart folders (\"Tax 2026\", \"Travel · Italy\", \"Wedding · Smith\"), finds duplicates, and auto-renames based on content."}
          chips={["Content-aware folders", "Duplicate detection", "Auto-rename", "Any file type"]}
        />
        <ToolStage kind={toolKind("ai-organize")} text={stageText("ai-organize")}>
          <AiOrganizeClient />
        </ToolStage>
      </section>

      <HowToUse toolName="AI Organize" steps={howToSteps} proTip={proTip} />

      <RelatedTools toolId="ai-organize" />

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
