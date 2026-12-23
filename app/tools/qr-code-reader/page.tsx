import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import QrCodeReaderClient from "@/components/tools/QrCodeReaderClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/qr-code-reader`;

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Free QR Code Reader: Scan From Image, No Upload",
  description:
    "Decode any QR code from an image or your camera — right in your browser. No upload, no app, no signup. Works with screenshots, photos and PDFs.",
  keywords: [
    "qr code reader",
    "qr code reader online",
    "scan qr from image",
    "decode qr code",
    "read qr code from picture",
    "qr scanner no app",
    "qr code decoder online",
    "scan qr code screenshot",
    "qr code reader no upload",
    "free qr code scanner browser",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Free QR Code Reader: Scan From Image, No Upload",
    description:
      "Upload an image or use your camera to decode any QR code instantly. URL, Wi-Fi, text, contact — all decoded in your browser, nothing uploaded.",
    url: TOOL_URL,
    type: "website",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix — free browser tools, no upload" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free QR Code Reader — Scan From Image, No Upload",
    description:
      "Decode QR codes from images or camera. No upload, no app. 100% in your browser.",
  },
};

// ── JSON-LD Schemas ───────────────────────────────────────────────────────────

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free QR Code Reader",
  description:
    "Decode QR codes from any image file or live camera feed, entirely in your browser. No upload, no server, no account required.",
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
    "Read QR codes from uploaded images (PNG, JPG, WebP, GIF, BMP)",
    "Scan QR codes live with your device camera",
    "Decode URLs, Wi-Fi credentials, plain text, contacts, events and more",
    "One-click copy of decoded content",
    "Open valid URLs directly from the result",
    "100% client-side — no image is ever uploaded to a server",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does the image get uploaded to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Your image is decoded entirely in your browser using the open-source jsQR library. Nothing is ever sent to any server. The file never leaves your device.",
      },
    },
    {
      "@type": "Question",
      name: "Can it read a QR code from a screenshot?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Screenshots are one of the most common use cases. Upload the screenshot as a PNG or JPG and the tool will locate and decode any QR code in it automatically.",
      },
    },
    {
      "@type": "Question",
      name: "What types of QR code content can it decode?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The tool can decode any standard QR code regardless of what it contains — URLs, plain text, Wi-Fi network credentials (WIFI: format), email addresses (mailto:), phone numbers (tel:), contact cards (vCard), calendar events (vEvent), SMS, and geographic coordinates.",
      },
    },
    {
      "@type": "Question",
      name: "Why is no QR code found in my image?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Common reasons: the QR code is blurry or too small relative to the image size, it is damaged or partially obscured, the image has strong glare, or the file is a screenshot of a screen with a very low-resolution QR code. Try cropping the image closer to the QR code and re-uploading.",
      },
    },
    {
      "@type": "Question",
      name: "Can I scan a QR code from my phone camera using this tool?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Switch to the 'Scan with Camera' tab. The tool accesses your device camera (with your permission), scans the live video feed frame by frame, and stops automatically as soon as a QR code is detected. No video is recorded or uploaded.",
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
    { "@type": "ListItem", position: 3, name: "QR Code Reader", item: TOOL_URL },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to read a QR code from an image online for free",
  description:
    "Decode a QR code from any image file in your browser — no upload, no app, no account.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Upload your image",
      text: "Drag and drop or click to upload a PNG, JPG, WebP, GIF or BMP file that contains a QR code. Alternatively switch to the Camera tab to scan live.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Wait for automatic decoding",
      text: "The tool draws your image on an invisible canvas, extracts the pixel data, and runs it through the jsQR decoder entirely in your browser. Decoding takes less than a second.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Copy or open the result",
      text: "The decoded text or URL appears instantly. Click Copy to copy it to your clipboard, or click Open URL if it is a web link.",
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function QrCodeReaderPage() {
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
          kind={toolKind("qr-code-reader")}
          name="QR Code Reader"
          title="Free QR Code Reader."
          sub={"Scan and decode any QR code from an image, right in your browser — no upload, no app to install."}
          chips={["100% Free", "No Upload", "No Signup", "Image or Camera", "All QR Types"]}
        />
        <ToolStage kind={toolKind("qr-code-reader")} text={stageText("qr-code-reader")}>
          <QrCodeReaderClient />
        </ToolStage>
      </section>

      {/* ── Related tools ── */}
      <div>
        <RelatedTools toolId="qr-code-reader" />
      </div>

      {/* ── SEO content ── */}
      <div className="bg-white border-t border-ink">
        <div className="max-w-[760px] px-[18px] md:px-14 py-12 space-y-10">

          {/* About */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Read QR codes without uploading anything
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-3">
              This tool uses the open-source{" "}
              <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">jsQR</code>{" "}
              library to locate and decode QR codes directly inside your browser. Your image is drawn onto an invisible HTML Canvas element, the pixel data is extracted with{" "}
              <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">getImageData()</code>,
              and passed to the jsQR decoder — all without any network request.
            </p>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              You can also use the Camera tab to scan a physical QR code in real time. The camera feed is processed frame by frame in JavaScript — again, nothing is uploaded or recorded.
            </p>
          </section>

          {/* Use cases */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Common use cases
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "Decode a QR from a screenshot", desc: "Received a screenshot with a QR code you cannot scan? Upload it here and get the decoded content instantly." },
                { title: "Recover a Wi-Fi password", desc: "Scan the Wi-Fi QR code on your router label or a saved screenshot to see the network credentials in plain text." },
                { title: "Check what a QR code links to", desc: "Before scanning an unknown QR code with your phone, verify the URL it encodes here without risk." },
                { title: "Decode a QR from a PDF or poster", desc: "Take a screenshot of the QR area, upload it, and get the link. Works with any image containing a clear QR code." },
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
                { href: "/tools/qr-code-generator", label: "QR Code Generator", desc: "Create QR codes for URL, Wi-Fi, text and email" },
                { href: "/tools/image-to-base64", label: "Image to Base64", desc: "Encode images as Data URIs for embedding" },
                { href: "/tools/exif", label: "EXIF Viewer", desc: "Read hidden metadata from any photo" },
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
