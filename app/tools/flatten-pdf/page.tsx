import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import FlattenPdfClient from "@/components/tools/FlattenPdfClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/flatten-pdf`;

export const metadata: Metadata = {
  title: "Flatten a PDF Online Free: No Upload",
  description:
    "Flatten PDF form fields in your browser — filled values become permanent, the document looks the same on every reader. No upload, no signup, no Adobe.",
  keywords: [
    "flatten pdf",
    "flatten pdf online",
    "flatten pdf form",
    "make pdf non-editable",
    "flatten pdf fillable form",
    "flatten pdf no upload",
    "pdf flatten fields",
    "lock pdf form fields",
    "pdf non-editable online free",
    "flatten form fields pdf browser",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "Flatten a PDF Online Free — No Upload",
    description:
      "Merge form fields into static content so your PDF looks identical on every reader. 100% in your browser — no upload, no account.",
    url: TOOL_URL,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flatten a PDF Online Free — No Upload",
    description:
      "Flatten PDF form fields in your browser — filled values become permanent and non-editable.",
  },
};

// ── JSON-LD Schemas ───────────────────────────────────────────────────────────

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": ["SoftwareApplication", "BusinessApplication"],
  name: "Flatten PDF Online Free",
  description:
    "Flatten PDF form fields in your browser so filled values become permanent and non-editable. No upload, no account required.",
  url: TOOL_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web Browser",
  browserRequirements: "Requires JavaScript",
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
    "Flatten interactive form fields (text, checkboxes, dropdowns)",
    "Filled values become permanent — no more editable fields",
    "Honest handling: alerts you if no form fields are found",
    "Supports PDFs up to 100 MB",
    "100% client-side — your PDF never leaves your device",
    "No signup, no Adobe Acrobat needed",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does flattening a PDF mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Flattening a PDF merges interactive form fields (text boxes, checkboxes, radio buttons, dropdowns) into the static page content. The filled values become a permanent part of the page and can no longer be edited. The document then looks identical on every PDF reader and printer.",
      },
    },
    {
      "@type": "Question",
      name: "Is this tool free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Flatten PDF is completely free. No account, no subscription, and no file upload required. Everything runs in your browser using pdf-lib.",
      },
    },
    {
      "@type": "Question",
      name: "Is my PDF uploaded to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Your PDF is processed entirely inside your browser using pdf-lib. No data is sent to any server — your file never leaves your device.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if my PDF has no form fields?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The tool honestly informs you that no interactive fields were found. It will still produce a clean re-saved copy of the PDF, which can help with compatibility or reduce file clutter, but no fields will be removed because there are none to remove.",
      },
    },
    {
      "@type": "Question",
      name: "Why should I flatten a PDF before sending it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Once you flatten a filled form, recipients cannot accidentally or deliberately change the values. The document also renders consistently across all PDF viewers, including those that handle form fields differently (or not at all). It is the recommended step before archiving, printing, or submitting a completed PDF form.",
      },
    },
    {
      "@type": "Question",
      name: "Can I flatten a password-protected PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This tool uses pdf-lib with ignoreEncryption:true, so it can open many PDFs that have usage restrictions. However, PDFs that require a password to open cannot be processed. If your PDF opens freely in a PDF reader, it will work here.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tools",
      item: `${APP_URL}/tools`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Flatten PDF",
      item: TOOL_URL,
    },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to flatten a PDF online free",
  description:
    "Merge PDF form fields into permanent static content in your browser — no upload, no Adobe.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Upload your PDF",
      text: "Drag and drop your PDF into the upload area or click to browse. The tool supports PDFs up to 100 MB. It reads the file and detects whether it has interactive form fields.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Click Flatten PDF",
      text: 'Click the "Flatten PDF" button. The tool uses pdf-lib to merge all form fields into the page content. If no fields are found, it produces a clean re-saved copy and tells you honestly.',
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download the flattened PDF",
      text: "Click Download to save the flattened PDF to your device. The filled values are now permanent and the document looks the same on every PDF reader.",
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function FlattenPdfPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* ── Hero split ── */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("flatten-pdf")}
          name="Flatten a PDF Online Free"
          title="Flatten a PDF Online Free."
          sub={"Merge form fields into the page so filled values become permanent and non-editable. Your PDF looks the same on every reader and printer. 100% in your browser — no upload, no account, no Adobe."}
          chips={["100% Free", "No Upload", "No Signup", "Form Fields Locked", "Works on Mobile"]}
        />
        <ToolStage kind={toolKind("flatten-pdf")} text={stageText("flatten-pdf")}>
          <FlattenPdfClient />
        </ToolStage>
      </section>

      {/* Related tools */}
      <div className="max-w-[760px] px-[18px] md:px-14 py-10">
        <RelatedTools toolId="flatten-pdf" />
      </div>

      {/* FAQ */}
      <div className="border-t border-ink bg-paper">
        <div className="max-w-[760px] px-[18px] md:px-14 py-10">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "What does flattening a PDF mean?",
                a: "Flattening merges interactive form fields — text boxes, checkboxes, radio buttons, dropdowns — into the static page content. The filled values become a permanent part of the page and can no longer be edited. The document then looks identical on every PDF reader and printer.",
              },
              {
                q: "Is this tool free?",
                a: "Yes, completely free. No account, no subscription, and no file upload required. Everything runs in your browser using pdf-lib.",
              },
              {
                q: "Is my PDF uploaded to a server?",
                a: "No. Your PDF is processed entirely inside your browser. No data is sent to any server — your file never leaves your device.",
              },
              {
                q: "What happens if my PDF has no form fields?",
                a: "The tool honestly tells you that no interactive fields were found. It still produces a clean re-saved copy and downloads it, but it will note that no fields were flattened.",
              },
              {
                q: "Why should I flatten a PDF before sending it?",
                a: "Flattening prevents recipients from changing the filled values, ensures consistent rendering across all PDF viewers (including those that handle form fields poorly), and is the recommended step before archiving or submitting a completed PDF form.",
              },
              {
                q: "Can I flatten a password-protected PDF?",
                a: "PDFs with usage restrictions (printing, copying, editing locked) can usually be processed. PDFs that require a password to open cannot. If your PDF opens freely in a PDF reader, it will work here.",
              },
            ].map(({ q, a }) => (
              <div
                key={q}
                className="border-b border-hair pb-5 last:border-0 last:pb-0"
              >
                <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">
                  {q}
                </p>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                  {a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Internal link block */}
      <div className="max-w-[760px] px-[18px] md:px-14 py-8">
        <p className="text-[13px] md:text-sm text-grey">
          Looking for other PDF tools? Try{" "}
          <Link
            href="/tools/pdf-protect"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Password Protect PDF
          </Link>{" "}
          to lock your flattened document,{" "}
          <Link
            href="/tools/pdf-watermark"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Watermark PDF
          </Link>{" "}
          to stamp CONFIDENTIAL before sharing, or{" "}
          <Link
            href="/tools/pdf-compress"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Compress PDF
          </Link>{" "}
          to reduce file size after flattening.
        </p>
      </div>
    </>
  );
}
