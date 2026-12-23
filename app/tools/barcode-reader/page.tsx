import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import BarcodeReaderClient from "@/components/tools/BarcodeReaderClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/barcode-reader`;

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Free Barcode Reader: Scan EAN/UPC From Image",
  description:
    "Decode EAN-13, UPC-A, CODE128, CODE39, ITF, QR and more from any image. 100% in your browser — no upload, no app, no signup required.",
  keywords: [
    "barcode reader",
    "barcode reader online",
    "scan barcode from image",
    "decode ean upc",
    "read barcode from picture",
    "barcode scanner no app",
    "ean 13 reader online",
    "upc barcode decoder",
    "code128 reader",
    "barcode reader no upload",
    "free barcode scanner browser",
    "online barcode decoder",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Free Barcode Reader: Scan EAN/UPC From Image",
    description:
      "Upload an image containing a barcode and decode it instantly in your browser. EAN-13, UPC-A, CODE128, QR and more — nothing is uploaded.",
    url: TOOL_URL,
    type: "website",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix — free browser tools, no upload" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Barcode Reader — Scan EAN/UPC From Image, No Upload",
    description:
      "Decode EAN, UPC, CODE128, QR barcodes from images or camera. No upload, no app. 100% in your browser.",
  },
};

// ── JSON-LD Schemas ───────────────────────────────────────────────────────────

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Barcode Reader",
  description:
    "Decode 1D and 2D barcodes from any image file or live camera feed, entirely in your browser. Supports EAN-13, UPC-A, CODE128, CODE39, ITF, QR Code and more. No upload, no server, no account required.",
  url: TOOL_URL,
  applicationCategory: "UtilitiesApplication",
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
    "Read barcodes from uploaded images (PNG, JPG, WebP, GIF, BMP)",
    "Scan barcodes live with your device camera",
    "Supports EAN-13, EAN-8, UPC-A, UPC-E, CODE128, CODE39, ITF, QR Code, Data Matrix and more",
    "Shows both the decoded value and the detected format",
    "One-click copy of decoded content",
    "100% client-side — no image is ever uploaded to a server",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which barcode formats can it read?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The tool supports all common 1D and 2D barcode formats: EAN-13, EAN-8, UPC-A, UPC-E, CODE128, CODE39, CODE93, ITF, Codabar, QR Code, Data Matrix, Aztec, and PDF-417. It uses the open-source ZXing library ('Zebra Crossing') which is the same engine used by many Android apps.",
      },
    },
    {
      "@type": "Question",
      name: "Does the image get uploaded to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Your image is decoded entirely in your browser using the open-source ZXing library. Nothing is ever sent to any server. The file never leaves your device.",
      },
    },
    {
      "@type": "Question",
      name: "Why is no barcode found in my image?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Common reasons: the barcode is blurry, too small, or at an angle. The image may have glare, or the barcode is partially obstructed. Try cropping the image tightly around the barcode and re-uploading. Make sure the image is sharp and well-lit.",
      },
    },
    {
      "@type": "Question",
      name: "Can it scan a barcode from a photo of a product?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Take a photo of the product barcode, upload it here, and the tool will decode the EAN-13 or UPC-A value. For best results, make sure the barcode fills most of the image frame and is in focus.",
      },
    },
    {
      "@type": "Question",
      name: "Can I scan barcodes with my phone camera?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Switch to the 'Scan with Camera' tab. The tool accesses your device camera (with your permission), scans the live video feed frame by frame, and stops automatically as soon as a barcode is detected. No video is recorded or uploaded.",
      },
    },
    {
      "@type": "Question",
      name: "What image formats are supported?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "PNG, JPG/JPEG, WebP, GIF, and BMP are supported. The maximum file size is 20 MB. HEIC files from iPhones may need to be converted to JPG first.",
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
    { "@type": "ListItem", position: 3, name: "Barcode Reader", item: TOOL_URL },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to read a barcode from an image online for free",
  description:
    "Decode a barcode from any image file in your browser — no upload, no app, no account.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Upload your image",
      text: "Drag and drop or click to upload a PNG, JPG, WebP, GIF or BMP file containing a barcode. Alternatively switch to the Camera tab to scan a physical barcode in real time.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Automatic decoding",
      text: "The tool draws your image onto an offscreen HTML Canvas element, extracts the pixel data, and passes it to the ZXing decoder entirely in your browser. Decoding takes less than a second and nothing is uploaded.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Copy the decoded value",
      text: "The barcode value and format (e.g. EAN-13, CODE128) appear instantly. Click Copy to copy the value to your clipboard.",
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function BarcodeReaderPage() {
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
          kind={toolKind("barcode-reader")}
          name="Barcode Reader"
          title="Free Barcode Reader."
          sub={"Scan and decode EAN, UPC, CODE128 and other barcodes from an image, right in your browser — no upload, no app."}
          chips={["100% Free", "No Upload", "No Signup", "EAN / UPC / CODE128", "QR Too"]}
        />
        <ToolStage kind={toolKind("barcode-reader")} text={stageText("barcode-reader")}>
          <BarcodeReaderClient />
        </ToolStage>
      </section>

      {/* ── Related tools ── */}
      <div>
        <RelatedTools toolId="barcode-reader" />
      </div>

      {/* ── SEO content ── */}
      <div className="bg-white border-t border-ink">
        <div className="max-w-[760px] px-[18px] md:px-14 py-12 space-y-10">

          {/* About */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Read barcodes without uploading anything
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-3">
              This tool uses the open-source{" "}
              <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">ZXing</code>{" "}
              ("Zebra Crossing") library — the same engine behind many Android barcode scanner apps — to locate and decode barcodes directly inside your browser. Your image is drawn onto an invisible HTML Canvas element, the pixel data is extracted with{" "}
              <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">getImageData()</code>,
              and passed to the ZXing decoder entirely without any network request.
            </p>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              You can also use the Camera tab to scan a physical barcode in real time. The camera feed is processed frame by frame in JavaScript — nothing is uploaded or recorded.
            </p>
          </section>

          {/* Supported formats */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Supported barcode formats
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { format: "EAN-13", desc: "Standard retail barcode for products sold outside North America" },
                { format: "UPC-A", desc: "Standard North American retail barcode (12 digits)" },
                { format: "EAN-8", desc: "Compact retail barcode for small packaging" },
                { format: "UPC-E", desc: "Compressed UPC for small packages" },
                { format: "CODE128", desc: "High-density alphanumeric barcode for shipping and logistics" },
                { format: "CODE39", desc: "Alphanumeric barcode widely used in automotive and defense" },
                { format: "ITF", desc: "Interleaved Two of Five — used on shipping cartons (ITF-14)" },
                { format: "QR Code", desc: "2D matrix code for URLs, Wi-Fi, text and contact data" },
              ].map(({ format, desc }) => (
                <div key={format} className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] flex items-start gap-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-lime/50 text-ink shrink-0 mt-0.5">{format}</span>
                  <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Use cases */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Common use cases
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "Look up a product barcode", desc: "Photograph a product and upload the image to instantly extract the EAN-13 or UPC-A number for database lookup or price checking." },
                { title: "Decode a barcode from a screenshot", desc: "Received an image with a barcode you cannot scan physically? Upload the screenshot and get the decoded value in seconds." },
                { title: "Verify a label barcode", desc: "After printing product labels, upload a photo of the printed barcode to verify it decodes to the correct value before shipping." },
                { title: "Scan shipping labels", desc: "Extract the CODE128 tracking number from a shipping label photo without needing a physical scanner device." },
              ].map(({ title, desc }) => (
                <div key={title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">{title}</p>
                  <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related tools */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Related tools
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { href: "/tools/barcode-generator", label: "Barcode Generator", desc: "Create EAN, UPC, CODE128 barcodes as PNG or SVG" },
                { href: "/tools/qr-code-reader", label: "QR Code Reader", desc: "Decode any QR code from an image or camera" },
                { href: "/tools/qr-code-generator", label: "QR Code Generator", desc: "Create QR codes for URL, Wi-Fi, text and email" },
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
              {faqSchema.mainEntity.map((q) => (
                <div key={q.name} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">{q.name}</p>
                  <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{q.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
