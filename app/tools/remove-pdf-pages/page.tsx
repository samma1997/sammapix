import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Trash2, Shield, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import RemovePdfPagesClient from "@/components/tools/RemovePdfPagesClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/remove-pdf-pages`;

export const metadata: Metadata = {
  title: "Delete PDF Pages Online Free: No Upload",
  description:
    "Remove or delete pages from a PDF in your browser. Click thumbnails to mark pages, then delete them instantly. No upload, no signup, 100% private.",
  keywords: [
    "delete pdf pages",
    "remove pages from pdf",
    "delete pages from pdf online",
    "remove pdf page free",
    "pdf page remover",
    "no upload pdf editor",
    "delete page from pdf",
    "remove pdf pages online free",
    "pdf page deleter",
    "extract pages pdf",
    "pdf delete page browser",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Delete PDF Pages Online Free — No Upload",
    description:
      "Remove any pages from a PDF in your browser. Click thumbnails to mark pages for deletion. Instant, private, no signup.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Delete PDF Pages Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Delete PDF Pages Online Free — No Upload",
    description: "Remove pages from a PDF in your browser. Instant, private, no signup.",
  },
};

const features = [
  {
    icon: <Trash2 className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Click to mark, delete instantly",
    description:
      "Thumbnails of every page are rendered in your browser. Click any page to mark it for removal. You can also type a range like \"2, 5-7\" to select multiple pages at once.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Fully private — no upload",
    description:
      "Everything runs in your browser using pdf-lib and pdf.js. Your PDF never leaves your device and is never stored on any server. No account required.",
  },
  {
    icon: <FileText className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "At least 1 page is guaranteed",
    description:
      "The tool prevents you from accidentally removing all pages. If you mark every page, the Remove button stays disabled and an honest warning appears.",
  },
];

export default function RemovePdfPagesPage() {
  return (
    <main>
      <MetaViewContent contentName="Delete PDF Pages" contentId="remove-pdf-pages" />

      {/* Hero — split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("remove-pdf-pages")}
          name="Delete PDF Pages"
          title="Delete PDF Pages."
          sub={"Upload a PDF and click any page thumbnail to mark it for deletion. Type a range like 2, 5-7 to mark multiple pages at once. Then click Remove pages — a new PDF with only the pages you kept downloads instantly. Runs entirely in your browser with no upload."}
          chips={["Visual thumbnail selection", "Range input (e.g. 2, 5-7)", "Up to 100 MB", "100% private"]}
        />
        <ToolStage kind={toolKind("remove-pdf-pages")} text={stageText("remove-pdf-pages")}>
          <RemovePdfPagesClient />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="Delete PDF Pages"
        steps={[
          {
            title: "Drop your PDF",
            desc: "Drag and drop any PDF (up to 100 MB) onto the upload area or click to browse. Thumbnails of every page are rendered instantly in your browser.",
          },
          {
            title: "Mark pages for deletion",
            desc: "Click any page thumbnail to mark it with a red overlay. Click again to unmark. Or type a range like \"3, 7-9\" in the quick-select box and click Add.",
          },
          {
            title: "Remove and download",
            desc: "Click Remove N pages. A new PDF containing only the pages you kept downloads immediately. At least 1 page must remain.",
          },
        ]}
        proTip={{
          text: "Need to reduce the file size of the resulting PDF? Use PDF Compress — it works great after removing pages.",
          linkLabel: "See PDF Compress",
          linkHref: "/tools/pdf-compress",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why delete PDF pages in your browser?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  {f.icon}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{f.title}</h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            When do you need to delete pages from a PDF?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            The most common scenario is a scanned document where some pages were included by mistake —
            blank pages, duplicate scans, or confidential pages that should not be shared.
            Another frequent use case is trimming a long report before sending it to a client:
            you keep only the relevant sections and discard the rest.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            How does deleting pages from a PDF work in a browser?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            This tool uses{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">pdf-lib</code>{" "}
            to parse the source PDF, copy every page you chose to keep into a new document
            (using <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">copyPages</code>),
            and save it. Page thumbnails are rendered by{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">pdf.js</code>{" "}
            locally in a canvas element. The entire process happens inside your browser tab —
            no bytes are ever sent to a server.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            What is the difference between deleting pages and splitting a PDF?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Deleting pages removes specific pages and gives you a single PDF with everything else.
            Splitting a PDF produces multiple separate files — one per page or per range.
            If you want to extract a subset of pages into their own file, use{" "}
            <Link href="/tools/pdf-split" className="underline hover:text-grey">
              PDF Split
            </Link>
            . If you want to combine multiple PDFs into one, use{" "}
            <Link href="/tools/pdf-merge" className="underline hover:text-grey">
              PDF Merge
            </Link>
            .
          </p>
        </div>
      </section>

      <RelatedTools toolId="remove-pdf-pages" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Delete Pages from a PDF Online",
            description:
              "Remove specific pages from a PDF in your browser with SammaPix. No upload required, 100% private, instant download.",
            totalTime: "PT1M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix Delete PDF Pages",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your PDF",
                text: "Drag and drop your PDF onto the upload area or click to browse. Thumbnails of every page are rendered instantly in your browser.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Mark pages for deletion",
                text: "Click any page thumbnail to mark it with a red overlay. Or type a page range like \"2, 5-7\" in the quick-select input.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Remove and download",
                text: "Click Remove N pages. A new PDF with only the remaining pages downloads immediately to your device.",
                url: TOOL_URL,
              },
            ],
          }),
        }}
      />

      {/* SoftwareApplication + FAQPage + BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["SoftwareApplication", "BusinessApplication"],
                name: "SammaPix Delete PDF Pages",
                description:
                  "Remove or delete pages from a PDF in your browser. Click thumbnails to mark pages, or type a range. Instant, private, no upload.",
                url: TOOL_URL,
                applicationCategory: "BusinessApplication",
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
                  url: APP_URL,
                },
                featureList: [
                  "Visual thumbnail selection — click to mark pages",
                  "Range input shortcut (e.g. 2, 5-7)",
                  "At least 1 page guaranteed to remain",
                  "Client-side, no upload, no server",
                  "Supports PDFs up to 100 MB",
                  "Instant download, no signup required",
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is this PDF page remover free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup, no watermark, no upload. You can delete pages from any PDF up to 100 MB.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are my PDF files uploaded to a server?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. Everything runs in your browser using pdf-lib and pdf.js. Your PDF never leaves your device and is never stored anywhere.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Can I remove multiple pages at once?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. Click as many thumbnails as you want to mark them for deletion. You can also type a range like \"2, 5-7\" in the quick-select box to mark several pages at once.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What happens if I try to delete all pages?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "The Remove button is disabled and a warning appears. At least 1 page must remain in the output PDF. This prevents you from creating an empty file by mistake.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Will removing pages reduce the file size?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. The output file contains only the pages you kept, so it is proportionally smaller. For further reduction, use PDF Compress after removing pages.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What is the difference between deleting pages and splitting a PDF?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Deleting pages removes specific pages and keeps the rest in a single PDF. Splitting produces multiple separate files — one per page or per range. Use PDF Split to extract a subset into its own file.",
                    },
                  },
                ],
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: APP_URL,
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
                    name: "Delete PDF Pages",
                    item: TOOL_URL,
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
