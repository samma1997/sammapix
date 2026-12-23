import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import PdfSignClient from "@/components/tools/PdfSignClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/pdf-sign`;

export const metadata: Metadata = {
  title: "Sign a PDF Online Free: No Upload",
  description:
    "Draw or upload a signature and embed it on any PDF page — 100% in your browser. No upload, no account, no Adobe. Free visual e-signature tool.",
  keywords: [
    "sign pdf online",
    "sign pdf free",
    "add signature to pdf",
    "esign pdf free",
    "draw signature on pdf",
    "pdf signature online no upload",
    "sign pdf no account",
    "pdf digital signature free",
    "electronic signature pdf browser",
    "sign pdf without uploading",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "Sign a PDF Online Free — Draw or Upload Signature",
    description:
      "Add a visual signature to any PDF page in your browser. Draw or upload PNG. No file upload, no signup, no Adobe.",
    url: TOOL_URL,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign a PDF Online Free — Draw or Upload Signature",
    description:
      "Draw or upload a signature and embed it on any PDF page — 100% in your browser.",
  },
};

// ── JSON-LD Schemas ───────────────────────────────────────────────────────────

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": ["SoftwareApplication", "BusinessApplication"],
  name: "Sign PDF Online Free",
  description:
    "Draw or upload a signature and embed it on any PDF page — 100% in your browser. No upload, no account required.",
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
    "Draw signature with mouse or touch",
    "Upload PNG or JPG signature image",
    "Embed signature on any page",
    "4 position presets (bottom-right, bottom-left, center, bottom-center)",
    "Adjustable signature width and height",
    "100% client-side — PDF never leaves your device",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this tool free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Sign PDF is completely free. No account, no subscription, and no file upload required. Everything runs in your browser.",
      },
    },
    {
      "@type": "Question",
      name: "Is my PDF uploaded to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Your PDF and signature are processed entirely inside your browser using pdf-lib and the HTML Canvas API. No data is sent to any server.",
      },
    },
    {
      "@type": "Question",
      name: "Is this a legal or digital signature?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. This tool adds a visual signature image (like a drawn or scanned handwritten signature) overlaid on a PDF page. It is NOT a cryptographic or certificate-based digital signature as defined by eIDAS, Adobe Sign, or DocuSign. For legally-binding electronic signatures, use a qualified trust service provider.",
      },
    },
    {
      "@type": "Question",
      name: "Can I draw my signature on mobile?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The drawing canvas supports both mouse and touch input. On mobile, use your finger or a stylus to draw your signature.",
      },
    },
    {
      "@type": "Question",
      name: "What image formats can I upload as a signature?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can upload PNG or JPG images. PNG with a transparent background gives the cleanest result — the background is invisible on the PDF.",
      },
    },
    {
      "@type": "Question",
      name: "Does signing change the PDF text or other pages?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The signature is embedded only on the page you select. All other pages and the text content remain completely unchanged.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "Sign PDF", item: TOOL_URL },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to sign a PDF online free",
  description:
    "Draw or upload a signature and embed it on any PDF page, entirely in your browser.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Upload your PDF",
      text: "Drag and drop your PDF file into the upload area or click to browse. Supports up to 100 MB.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Create your signature",
      text: 'Choose "Draw signature" to sign with your mouse or finger, or "Upload image" to use a PNG/JPG of your signature. Select the page and position.',
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download the signed PDF",
      text: 'Click "Sign PDF". The signature is embedded on your chosen page and the file downloads immediately — no upload, no account needed.',
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PdfSignPage() {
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
          kind={toolKind("pdf-sign")}
          name="Sign a PDF Online Free"
          title="Sign a PDF Online Free."
          sub={"Draw a signature with your mouse or finger, or upload a PNG/JPG of your signature. Embed it on any PDF page in seconds. No upload. No account. No Adobe."}
          chips={["100% Free", "No Upload", "No Signup", "Draw or Upload", "Works on Mobile"]}
        />
        <ToolStage kind={toolKind("pdf-sign")} text={stageText("pdf-sign")}>
          <PdfSignClient />
        </ToolStage>
      </section>

      {/* ── Related tools ── */}
      <div>
        <RelatedTools toolId="pdf-sign" />
      </div>

      {/* ── SEO content ── */}
      <div className="bg-white border-t border-ink">
        <div className="max-w-[760px] px-[18px] md:px-14 py-12 space-y-10">

          {/* About */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Sign a PDF without uploading or installing anything
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-3">
              SammaPix Sign PDF runs entirely in your browser using pdf-lib and the HTML Canvas API. Your document and signature image are processed locally — no file ever leaves your device, no server receives it, and no account is required.
            </p>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              Draw your signature with your mouse or finger directly on the canvas, or upload a PNG/JPG scan of your handwritten signature. Choose which page to sign, pick a position preset (bottom-right is the most common), adjust the size, and click Sign PDF.
            </p>
          </section>

          {/* Two modes */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Draw vs Upload — which to use?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">Draw signature</p>
                <p className="text-[13px] md:text-sm text-grey leading-[1.65]">
                  Best for quick signing on desktop or tablet. Use your mouse, trackpad, or a stylus. The canvas exports as a transparent PNG, so your drawn signature blends cleanly into the PDF background.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">Upload image</p>
                <p className="text-[13px] md:text-sm text-grey leading-[1.65]">
                  Best when you have a scanned or photographed signature. Use a PNG with transparent background for the cleanest result. JPG works too, but the white background will be visible on the PDF.
                </p>
              </div>
            </div>
          </section>

          {/* Honesty section */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Visual signature vs digital signature — what is the difference?
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-3">
              This tool creates a <strong>visual signature</strong> — an image of your handwritten signature embedded onto a PDF page. It looks like a signature and can satisfy many informal signing needs (internal approvals, forms that only require a signature image, personal documents).
            </p>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              A <strong>cryptographic digital signature</strong> (as defined by eIDAS, the EU electronic signature regulation, or standards used by Adobe Sign, DocuSign, and qualified trust service providers) binds your identity to the document using a digital certificate and is legally equivalent to a handwritten signature in most jurisdictions. If you need that level of legal assurance, use a qualified e-signature service.
            </p>
          </section>

          {/* Related tools */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Related PDF tools
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { href: "/tools/pdf-protect", label: "PDF Protect", desc: "Add a password after signing" },
                { href: "/tools/pdf-watermark", label: "PDF Watermark", desc: "Stamp CONFIDENTIAL on every page" },
                { href: "/tools/redact-pdf", label: "Redact PDF", desc: "Remove sensitive text before signing" },
                { href: "/tools/pdf-compress", label: "PDF Compress", desc: "Reduce file size after signing" },
                { href: "/tools/pdf-merge", label: "Merge PDF", desc: "Combine signed documents" },
                { href: "/tools/pdf-rotate", label: "Rotate PDF", desc: "Fix orientation before signing" },
              ].map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
                >
                  <p className="text-[13px] md:text-sm font-semibold text-ink mb-0.5">{t.label}</p>
                  <p className="text-[13px] text-grey">{t.desc}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Is this tool completely free?",
                  a: "Yes. Sign PDF is free with no hidden limits, no account required, and no file upload. The PDF and signature are processed locally in your browser.",
                },
                {
                  q: "Is this a legal e-signature?",
                  a: "No. This tool adds a visual signature image to your PDF — it is not a cryptographic digital signature compliant with eIDAS, Adobe Sign, or DocuSign standards. For legally binding e-signatures, use a qualified trust service provider.",
                },
                {
                  q: "Does my file get uploaded anywhere?",
                  a: "No. Your PDF never leaves your device. All processing happens in the browser using pdf-lib and the HTML Canvas API.",
                },
                {
                  q: "Can I sign on mobile?",
                  a: "Yes. The drawing canvas supports touch input, so you can sign with your finger on any smartphone or tablet.",
                },
                {
                  q: "What is the maximum file size?",
                  a: "Up to 100 MB. For very large PDFs, the page thumbnails may take a few seconds to render.",
                },
                {
                  q: "What format should my signature image be in?",
                  a: "PNG with a transparent background gives the cleanest result — the background disappears on the PDF. JPG also works but includes a white background rectangle.",
                },
              ].map(({ q, a }) => (
                <div key={q} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">{q}</p>
                  <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
