import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, FileSearch, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import ExtractDocumentClient from "@/components/tools/ExtractDocumentClient";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

export const metadata: Metadata = {
  title: "AI Document Extractor Online Free — Receipts & Invoices to JSON",
  description:
    "Extract structured data from receipts, invoices, and scanned documents in seconds with AI. Upload an image or PDF and get vendor, date, total, and line items as JSON or CSV. Free, no signup needed.",
  keywords: [
    "extract data from receipt",
    "invoice to json",
    "receipt ocr",
    "document data extractor",
    "pdf to structured data",
    "ai receipt reader",
    "invoice parser",
    "receipt scanner",
    "extract invoice data",
    "document ocr free",
    "receipt to spreadsheet",
    "pdf invoice extractor",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/extract-document`,
  },
  openGraph: {
    title: "AI Document Extractor Online Free — Receipts & Invoices to JSON",
    description:
      "Extract structured data from receipts, invoices, and scanned documents in seconds with AI. Upload an image or PDF and get vendor, date, total, and line items as JSON or CSV.",
    url: `${APP_URL}/tools/extract-document`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix AI Document Extractor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Document Extractor Online Free — Receipts & Invoices to JSON",
    description:
      "Extract structured data from receipts, invoices, and scanned documents in seconds with AI. Upload an image or PDF and get vendor, date, total, and line items as JSON or CSV.",
  },
};

const features = [
  {
    icon: <Sparkles className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Powered by Google Gemini",
    description:
      "SammaPix sends your document to Google Gemini Flash which returns a structured JSON object with vendor, date, currency, subtotal, tax, total, and every line item.",
    highlight: true,
  },
  {
    icon: <FileSearch className="h-5 w-5 text-gray-700" strokeWidth={1.5} />,
    title: "Images & PDFs accepted",
    description:
      "Upload a photo of a paper receipt, a scanned invoice image (JPG, PNG, WebP), or a native PDF — the extractor handles all formats without any conversion step.",
    highlight: false,
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-gray-700" strokeWidth={1.5} />,
    title: "Zero-retention privacy",
    description:
      "Your document is sent to Gemini for extraction and immediately discarded. SammaPix never stores your receipts, invoices, or the extracted data.",
    highlight: false,
  },
];

const faqItems = [
  {
    q: "What document types does the extractor support?",
    a: "The extractor works on receipts, invoices, bills, and any scanned document that contains financial data. It accepts JPEG, PNG, WebP, GIF, AVIF images and PDF files up to 20 MB.",
  },
  {
    q: "What data fields are extracted?",
    a: "The AI extracts: document type, vendor name, date, currency, subtotal, tax, total, and a full line-items table (description, quantity, unit price, amount). Missing fields return null rather than invented values.",
  },
  {
    q: "How many extractions can I do for free?",
    a: "Free accounts get 10 AI credits per day after signing in. Pro accounts unlock 200 per day. Signing in is free and requires no credit card.",
  },
  {
    q: "Are my documents stored on your servers?",
    a: "No. Your document is processed in memory for the duration of the API call and immediately discarded. SammaPix operates a strict zero-retention policy for all AI operations.",
  },
];

export default function ExtractDocumentPage() {
  return (
    <main>
      <MetaViewContent contentName="Document Extractor" contentId="extract-document" />

      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("extract-document")}
          name="Document Extractor"
          title="AI Document Extractor."
          sub={"Upload a receipt, invoice, or scanned document &rarr; Gemini AI extracts vendor, date, total, and every line item into structured JSON. Export as CSV in one click. Only a thumbnail is sent to AI; originals stay on device."}
          chips={["Images & PDFs", "JSON & CSV export", "Line-item table", "Zero retention"]}
        />
        <ToolStage kind={toolKind("extract-document")} text={stageText("extract-document")}>
          <ExtractDocumentClient />
        </ToolStage>
      </section>

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="max-w-[760px]">
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How AI document extraction works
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
            Why extract structured data from documents?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-6">
            Manually re-typing data from receipts and invoices into spreadsheets wastes hours. AI
            document extraction reads the document exactly as a human would — recognizing the vendor,
            date, line items, and totals — and returns a clean, machine-readable JSON object in
            seconds. This structured output feeds directly into accounting software, expense
            management tools, or any custom workflow via CSV.
          </p>
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What makes a good document for extraction?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            The clearer the scan or photo, the better the result. A well-lit, straight-on photo of a
            receipt will extract perfectly. Heavily crumpled or blurry scans may yield partial
            results. Native PDFs (digital invoices, not scanned images) produce the most reliable
            structured output because the text is already machine-readable.
          </p>
        </div>
      </section>

      {/* FAQ section */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="max-w-[760px]">
          <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently asked questions
          </h2>
          <div className="space-y-5">
            {faqItems.map((item) => (
              <div key={item.q}>
                <h3 className="font-display m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {item.q}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedTools toolId="extract-document" />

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
                name: "AI Document Extractor",
                item: `${APP_URL}/tools/extract-document`,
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

      {/* Software Application Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "SammaPix AI Document Extractor",
            description:
              "Extract structured data from receipts, invoices, and scanned documents using Google Gemini AI. Returns vendor, date, currency, totals, and line items as JSON.",
            url: `${APP_URL}/tools/extract-document`,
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
              url: `${APP_URL}`,
            },
            featureList: [
              "Google Gemini AI powered",
              "Receipts and invoices",
              "Images and PDFs",
              "JSON and CSV export",
              "Line-items table",
              "Zero retention",
              "Free tier + Pro",
            ],
          }),
        }}
      />
    </main>
  );
}
