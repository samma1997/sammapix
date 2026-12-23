import React from "react";
import type { Metadata } from "next";
import {
  ArrowLeft,
  FileText,
  Upload,
  Copy,
  CheckCircle2,
  Shield,
  Globe,
  Sparkles,
  Camera,
  ScanText,
  FileImage,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import ImageToTextClient from "@/components/tools/ImageToTextClient";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL, AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY, PRICE_PRO_MONTHLY } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

export const metadata: Metadata = {
  title: "Free Image to Text Converter (OCR) Online — Extract Text Instantly",
  description:
    "Convert images to text with AI-powered OCR. Extract text from photos, screenshots, documents, and scanned papers. Free with an account, 10 AI credits a day.",
  keywords: [
    "image to text converter",
    "image to text",
    "ocr online free",
    "extract text from image",
    "photo to text converter",
    "screenshot to text",
    "picture to text",
    "text recognition online",
    "ocr converter free",
    "scan to text online",
    "image text extractor",
    "copy text from image",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/image-to-text`,
  },
  openGraph: {
    title: "Free Image to Text Converter (OCR) Online — Extract Text Instantly",
    description:
      "Convert images to text with AI-powered OCR. Extract text from photos, screenshots, documents, and scanned papers. Free with an account, 10 AI credits a day.",
    url: `${APP_URL}/tools/image-to-text`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix — Free Image to Text Converter (OCR)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Image to Text Converter (OCR) Online — Extract Text Instantly",
    description:
      "Convert images to text with AI-powered OCR. Extract text from photos, screenshots, documents, and scanned papers. Free with an account, 10 AI credits a day.",
  },
};

/* ------------------------------------------------------------------ */
/*  FAQ data (used in both UI and JSON-LD)                            */
/* ------------------------------------------------------------------ */
const faqs = [
  {
    question: "How do I extract text from an image?",
    answer:
      "Upload any image containing text to SammaPix. Our AI-powered OCR engine analyses every pixel of your image, detects text regions, and converts them into editable, copy-paste-ready text. The entire process takes just a few seconds. Simply drag and drop your image, wait for the AI to process it, and copy or download the extracted text.",
  },
  {
    question: "Is image to text conversion accurate?",
    answer:
      "SammaPix uses Google Gemini, one of the most advanced AI models available, for text recognition. Accuracy depends on the quality of the source image: clear, high-resolution images with printed text yield near-perfect results. Low-resolution photos, unusual fonts, or heavy background noise may reduce accuracy. For best results, ensure your image is well-lit and the text is in focus.",
  },
  {
    question: "What image formats are supported?",
    answer:
      "SammaPix accepts all major image formats including JPG/JPEG, PNG, WebP, HEIC (iPhone photos), GIF, BMP, and TIFF. You can also extract text from screenshots taken on any device, scanned documents saved as images, and photos of printed text or signs.",
  },
  {
    question: "Can I extract text from handwritten notes?",
    answer:
      "Yes, with some limitations. The AI can recognize most legible handwriting, but accuracy is highest with printed or typed text. Neat, clearly written handwriting works well, while cursive or messy handwriting may produce less accurate results. For critical documents, always review the extracted text.",
  },
  {
    question: "Is this free?",
    answer:
      `Yes. Free accounts get ${AI_OPS_FREE_PER_DAY} AI operations per day after signing in, which is enough for casual use. Pro accounts ($${PRICE_PRO_MONTHLY}/month) get ${AI_OPS_PRO_PER_DAY} AI operations per day. Each image-to-text extraction uses one AI operation from your daily allowance.`,
  },
];

/* ------------------------------------------------------------------ */
/*  Page component                                                    */
/* ------------------------------------------------------------------ */
export default function ImageToTextPage() {
  return (
    <main>
      <MetaViewContent contentName="Image to Text" contentId="image-to-text" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("image-to-text")}
          name="Image to Text"
          title="Image to Text."
          sub={"Extract editable text from any image — photo, screenshot, receipt, business card, scanned doc. AI-powered OCR with 50+ languages support (Italian, English, French, German, Japanese, Chinese...). Copy or download .txt instantly."}
          chips={["50+ languages", "AI accuracy", "Receipts · docs · cards", "Copy or .txt"]}
        />
        <ToolStage kind={toolKind("image-to-text")} text={stageText("image-to-text")}>
          <ImageToTextClient />
        </ToolStage>
      </section>

      {/* ============================================================ */}
      {/*  HOW IT WORKS — 3 steps                                      */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How image to text conversion works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Step 1 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="h-9 w-9 border border-ink bg-white flex items-center justify-center mb-4">
                <Upload className="h-5 w-5 text-ink" strokeWidth={1.5} />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                1. Upload your image
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Drag and drop a photo, screenshot, or scanned document. Supports JPG, PNG, WebP, HEIC, and more.
              </p>
            </div>
            {/* Step 2 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="h-9 w-9 border border-ink bg-white flex items-center justify-center mb-4">
                <ScanText className="h-5 w-5 text-ink" strokeWidth={1.5} />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                2. AI extracts text
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Google Gemini analyses your image, detects all text regions, and converts them to editable text with high accuracy.
              </p>
            </div>
            {/* Step 3 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Copy className="h-5 w-5 text-ink" strokeWidth={1.5} />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                3. Copy or download
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Copy the extracted text to your clipboard or download it as a text file. Edit inline before exporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  USE CASES                                                    */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What you can extract text from
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
                title: "Scanned documents",
                desc: "Extract text from scanned contracts, invoices, receipts, and PDFs saved as images. Digitize paper documents without retyping.",
              },
              {
                icon: <Smartphone className="h-5 w-5 text-ink" strokeWidth={1.5} />,
                title: "Screenshots",
                desc: "Pull text from screenshots of chat messages, error logs, web pages, or social media posts. Stop retyping what you can see.",
              },
              {
                icon: <Camera className="h-5 w-5 text-ink" strokeWidth={1.5} />,
                title: "Photos of text",
                desc: "Read text from photos of signs, menus, whiteboards, book pages, labels, and packaging. Works with any readable text in images.",
              },
              {
                icon: <FileText className="h-5 w-5 text-ink" strokeWidth={1.5} />,
                title: "Printed documents",
                desc: "Digitize printed letters, articles, and forms. Convert physical text into editable digital content you can search, copy, and share.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  {item.icon}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {item.title}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHY SAMMAPIX — 3 value prop cards                          */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why SammaPix for OCR?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="h-9 w-9 border border-ink bg-white flex items-center justify-center mb-4">
                <Sparkles
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                AI-powered accuracy
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Powered by Google Gemini, our OCR goes beyond traditional character recognition. It understands context, layout, and formatting to deliver highly accurate results.
              </p>
            </div>
            {/* Card 2 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Globe
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                50+ languages
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Extract text in English, Spanish, French, German, Italian, Chinese, Japanese, Arabic, Korean, Russian, and dozens more. Language is detected automatically.
              </p>
            </div>
            {/* Card 3 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Shield
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                Privacy-first
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Your image is sent to Google Gemini for AI analysis and immediately discarded after processing. Nothing is stored permanently on our servers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedTools toolId="image-to-text" />

      {/* ============================================================ */}
      {/*  FAQ                                                          */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-hair">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-[15px] md:text-base font-bold text-ink transition-colors [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex-shrink-0 text-grey group-open:rotate-45 transition-transform text-lg leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] md:text-base text-grey leading-[1.65] pr-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SEO long-form content                                       */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What is OCR and how does image to text conversion work?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            OCR stands for Optical Character Recognition — a technology that converts different types of documents, such as scanned paper documents, photographs of text, or images containing text, into editable and searchable digital text. Traditional OCR systems work by analysing the shapes of characters and matching them against known patterns. Modern AI-based OCR, like the one used by SammaPix, goes much further: it understands the context of the text, recognises complex layouts, and handles multiple languages within the same image.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-6">
            When you upload an image to SammaPix, the AI model processes the entire image at once. Unlike older OCR engines that scan line by line, Gemini understands the visual layout of the document — including columns, tables, headers, and paragraphs — and reconstructs the text in a logical reading order. This results in significantly more accurate text extraction, especially for complex documents like invoices, multi-column articles, or photographs with text at various angles.
          </p>

          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Tips for better text extraction results
          </h2>
          <ul className="text-[15px] md:text-base text-grey leading-[1.65] space-y-2 list-none pl-0 mb-6">
            {[
              "Use high-resolution images — the clearer the text, the better the result",
              "Ensure good lighting when photographing documents — avoid shadows across text",
              "Crop the image to focus on the text area and reduce background noise",
              "Keep the camera parallel to the document to avoid perspective distortion",
              "For handwritten text, ensure each character is clearly separated and legible",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-ink mt-0.5"> - </span>
                {item}
              </li>
            ))}
          </ul>

          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Common use cases for image to text conversion
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Students use OCR to digitize notes from textbooks and whiteboards. Professionals use it to extract data from business cards, receipts, and invoices without manual data entry. Developers use it to pull text from UI screenshots and error messages. Researchers convert scanned academic papers into searchable text for easier citation and reference.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Content creators extract text from social media screenshots to repurpose quotes and captions. Translators use image-to-text conversion as the first step before translating text from signs, menus, or documents in foreign languages. No matter the use case, SammaPix provides fast, accurate text extraction powered by state-of-the-art AI.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STRUCTURED DATA                                              */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                name: "SammaPix Image to Text Converter (OCR)",
                url: `${APP_URL}/tools/image-to-text`,
                description:
                  "Free AI-powered OCR tool that extracts text from images, photos, screenshots, and scanned documents. Supports 50+ languages. Powered by Google Gemini.",
                applicationCategory: "UtilitiesApplication",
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
                  "AI-powered OCR text extraction",
                  "50+ language support",
                  "JPG, PNG, WebP, HEIC format support",
                  "Screenshot text extraction",
                  "Scanned document digitization",
                  "Handwriting recognition",
                  "Copy to clipboard",
                  "Download as text file",
                  "Inline text editing",
                ],
              },
              {
                "@type": "HowTo",
                name: "How to Extract Text from an Image Online",
                description:
                  "Step-by-step guide to convert images to text using SammaPix free OCR tool. Works with photos, screenshots, and scanned documents.",
                totalTime: "PT1M",
                tool: {
                  "@type": "SoftwareApplication",
                  name: "SammaPix Image to Text Converter",
                  url: `${APP_URL}/tools/image-to-text`,
                },
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Upload your image",
                    text: "Drag and drop an image containing text onto the SammaPix upload area, or click to browse your device. Supported formats include JPG, PNG, WebP, HEIC, GIF, BMP, and TIFF.",
                    url: `${APP_URL}/tools/image-to-text`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "AI extracts the text",
                    text: "Google Gemini AI analyses your image, detects all text regions including headings, paragraphs, and labels, and converts them into editable text within seconds.",
                    url: `${APP_URL}/tools/image-to-text`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Copy or download the text",
                    text: "Copy the extracted text to your clipboard with one click, or download it as a plain text file. You can also edit the text inline before exporting.",
                    url: `${APP_URL}/tools/image-to-text`,
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              },
              {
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
                    name: "Image to Text Converter",
                    item: `${APP_URL}/tools/image-to-text`,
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
