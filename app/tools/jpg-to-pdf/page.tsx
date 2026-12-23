import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Shield, Zap, Layers, CheckCircle2, FileText } from "lucide-react";
import Link from "next/link";
import JpgToPdfClient from "@/components/tools/JpgToPdfClient";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

/* ── Metadata ──────────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: "JPG to PDF Converter Free Online — Merge Images to PDF",
  description:
    "Convert JPG, PNG, and WebP images to a single PDF file. Drag to reorder pages, choose A4 or Letter size. 100% free, browser-based — your images never leave your device.",
  keywords: [
    "jpg to pdf",
    "jpg to pdf converter",
    "image to pdf",
    "png to pdf",
    "convert jpg to pdf",
    "merge images to pdf",
    "combine jpg to pdf",
    "photo to pdf",
    "pictures to pdf free",
    "jpg to pdf online free",
    "image to pdf converter",
    "multiple jpg to pdf",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/jpg-to-pdf`,
  },
  openGraph: {
    title: "JPG to PDF Converter Free Online — Merge Images to PDF",
    description:
      "Convert JPG, PNG, and WebP images to a single PDF. Reorder pages, choose page size. Free, private, browser-based.",
    url: `${APP_URL}/tools/jpg-to-pdf`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix — JPG to PDF Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JPG to PDF Converter Free Online",
    description:
      "Merge multiple JPG/PNG images into one PDF. Free, private, no upload.",
  },
};

/* ── Schema ────────────────────────────────────────────────────────────────── */

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SammaPix JPG to PDF Converter",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any (browser-based)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Convert and merge multiple JPG, PNG, or WebP images into a single PDF document. Runs entirely in your browser for maximum privacy.",
  url: `${APP_URL}/tools/jpg-to-pdf`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I convert multiple JPG images to one PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Drop your JPG or PNG images into SammaPix, drag to reorder them, choose a page size (A4, Letter, or Fit to Image), and click Create PDF. The merged PDF downloads instantly — no signup or upload required.",
      },
    },
    {
      "@type": "Question",
      name: "Is it safe to convert images to PDF online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "With SammaPix, yes. The entire conversion happens inside your browser using the pdf-lib library. Your images are never uploaded to any server. You can disconnect from the internet after the page loads and the tool still works.",
      },
    },
    {
      "@type": "Question",
      name: "What image formats can I convert to PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SammaPix supports JPG/JPEG, PNG, WebP, and GIF. All images are embedded at their original quality into the PDF document.",
      },
    },
    {
      "@type": "Question",
      name: "Can I choose the page order in the PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. After uploading your images, you can drag and drop them into any order you want. The PDF pages will follow the order you set.",
      },
    },
    {
      "@type": "Question",
      name: "What page sizes are available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SammaPix offers A4 (210×297mm), US Letter (8.5×11in), and Fit to Image (each page matches the image dimensions exactly). For A4 and Letter you can also choose portrait, landscape, or auto orientation.",
      },
    },
  ],
};

/* ── Page ───────────────────────────────────────────────────────────────────── */

export default function JpgToPdfPage() {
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
      <MetaViewContent contentName="JPG to PDF" contentCategory="tool" />

      <main className="min-h-screen bg-white dark:bg-[#191919]">
        {/* Hero — Split layout */}
        <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("jpg-to-pdf")}
          name="JPG to PDF"
          title="JPG to PDF."
          sub={"Merge multiple JPG, PNG, or WebP images into a single PDF document. Drag to reorder pages, choose A4 or Letter size, download instantly. 100% private, runs in your browser."}
          chips={["A4 · Letter", "Drag to reorder", "Up to 200 pages", "JPG · PNG · WebP"]}
        />
        <ToolStage kind={toolKind("jpg-to-pdf")} text={stageText("jpg-to-pdf")}>
          <JpgToPdfClient />
        </ToolStage>
      </section>

        {/* How it works */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How to Convert Images to PDF
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Upload images",
                desc: "Drop JPG, PNG, or WebP files. Add as many as you need.",
              },
              {
                step: "2",
                title: "Reorder & configure",
                desc: "Drag images into the right order. Pick A4, Letter, or Fit to Image.",
              },
              {
                step: "3",
                title: "Download PDF",
                desc: "Click Create PDF and your merged document downloads instantly.",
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
          <p className="text-[15px] md:text-base text-grey leading-[1.65] text-center mt-8 max-w-[760px]">
            Combining scans or receipts into one file? Our guide on{" "}
            <Link
              href="/blog/how-to-combine-jpg-images-into-one-pdf"
              className="underline underline-offset-2 font-semibold text-ink decoration-ink"
            >
              how to combine multiple JPGs into one PDF
            </Link>{" "}
            covers page order, bulk batches, and keeping the file small enough to email.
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
          <RelatedTools toolId="jpg-to-pdf" />
        </div>
      </main>
    </>
  );
}
