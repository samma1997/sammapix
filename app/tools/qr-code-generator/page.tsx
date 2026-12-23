import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import QrCodeGeneratorClient from "@/components/tools/QrCodeGeneratorClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/qr-code-generator`;

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Free QR Code Generator: No Signup, No Upload",
  description:
    "Create QR codes for URLs, text, Wi-Fi and email in seconds. Download PNG or SVG. 100% in your browser — nothing is uploaded, no account required.",
  keywords: [
    "qr code generator",
    "free qr code generator",
    "qr code no signup",
    "create qr code online",
    "qr code png svg",
    "wifi qr code",
    "qr code maker free",
    "online qr code generator no upload",
    "generate qr code browser",
    "qr code url text wifi email",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Free QR Code Generator — No Signup, No Upload",
    description:
      "Generate QR codes for URLs, text, Wi-Fi networks and email addresses. Download PNG or SVG. 100% in your browser — your data is never uploaded.",
    url: TOOL_URL,
    type: "website",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix — free browser tools, no upload" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free QR Code Generator — No Signup, No Upload",
    description:
      "QR codes for URL, text, Wi-Fi, email. PNG + SVG download. 100% browser-side — nothing uploaded.",
  },
};

// ── JSON-LD Schemas ───────────────────────────────────────────────────────────

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free QR Code Generator",
  description:
    "Generate QR codes for URLs, plain text, Wi-Fi networks and email addresses. Download PNG or SVG. Runs 100% in your browser — no upload, no account required.",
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
    "URL, plain text, Wi-Fi and email QR code presets",
    "Error correction levels: L / M / Q / H",
    "Custom foreground and background colors",
    "Adjustable size (128–512 px) and quiet-zone margin",
    "Download as PNG or SVG",
    "Copy SVG markup to clipboard",
    "100% client-side — no data ever leaves your device",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this QR code generator completely free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The tool is free with no hidden limits, no account and no file upload. QR codes are generated entirely in your browser.",
      },
    },
    {
      "@type": "Question",
      name: "Is the QR code free for commercial use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. QR codes generated here contain no watermark and have no usage restrictions. You can use them on products, flyers, websites and marketing materials.",
      },
    },
    {
      "@type": "Question",
      name: "Do you store the data I enter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Everything runs in your browser. The URL, text, Wi-Fi password or email you type is never sent to any server and is never stored anywhere.",
      },
    },
    {
      "@type": "Question",
      name: "What is error correction and which level should I choose?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Error correction lets a QR code be scanned even if part of it is damaged or covered. Level M (15%) is a good default. Use Q (25%) or H (30%) if you plan to print the QR code on a textured surface or if you want to overlay a logo on top of it.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between PNG and SVG download?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "PNG is a raster image — ideal for web embeds, emails and simple prints. SVG is a vector format that stays crisp at any size, making it perfect for large-format print (banners, posters, packaging) and further editing in design tools.",
      },
    },
    {
      "@type": "Question",
      name: "Can I create a Wi-Fi QR code so guests can join my network without typing a password?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Switch to the Wi-Fi preset, enter your network name (SSID), password and security type (WPA, WEP or no password). Most modern phones scan the code and connect automatically.",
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
    { "@type": "ListItem", position: 3, name: "QR Code Generator", item: TOOL_URL },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to create a QR code online for free",
  description:
    "Generate a QR code for a URL, text, Wi-Fi network or email address in your browser — no account, no upload.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Choose a content type",
      text: "Select URL, Text, Wi-Fi or Email from the preset tabs at the top of the tool.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Enter your content",
      text: "Type or paste the URL, your text, Wi-Fi credentials or email address. The QR code preview updates instantly.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download PNG or SVG",
      text: "Click Download PNG for a ready-to-use image, or Download SVG for a scalable vector file perfect for print.",
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function QrCodeGeneratorPage() {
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
          kind={toolKind("qr-code-generator")}
          name="QR Code Generator"
          title="Free QR Code Generator."
          sub={"Create QR codes for URLs, plain text, Wi-Fi networks and email addresses. Download PNG or SVG. No upload. No account. No watermark."}
          chips={["100% Free", "No Upload", "No Signup", "PNG + SVG", "Wi-Fi QR"]}
        />
        <ToolStage kind={toolKind("qr-code-generator")} text={stageText("qr-code-generator")}>
          <QrCodeGeneratorClient />
        </ToolStage>
      </section>

      {/* ── Related tools ── */}
      <div>
        <RelatedTools toolId="qr-code-generator" />
      </div>

      {/* ── SEO content ── */}
      <div className="bg-white border-t border-ink">
        <div className="max-w-[760px] px-[18px] md:px-14 py-12 space-y-10">

          {/* About */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Generate QR codes without uploading anything
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-3">
              This tool uses the open-source <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">qrcode</code> library to generate QR codes entirely inside your browser. No server receives your data — not the URL, not the Wi-Fi password, not anything you type. The QR code is rendered on an HTML Canvas and can be exported as PNG or as an SVG vector.
            </p>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              The generated codes are standard QR Code Model 2, compatible with all modern smartphone cameras and barcode apps. They contain no watermark and have no usage restrictions — commercial use is fine.
            </p>
          </section>

          {/* Presets */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Four content presets
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "URL", desc: "The most common use. Paste any web address — the phone camera opens the link directly." },
                { title: "Text", desc: "Encode plain text, a phone number, an address or any free-form content." },
                { title: "Wi-Fi", desc: "Guests scan the code and join your network automatically, no typing needed. Supports WPA, WEP and open networks." },
                { title: "Email", desc: "Encodes a mailto: link. Scanning opens the default email app with the address pre-filled." },
              ].map(({ title, desc }) => (
                <div key={title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <p className="text-[15px] md:text-base font-semibold text-ink mb-1.5">{title}</p>
                  <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* PNG vs SVG */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              PNG vs SVG — which format to download?
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-3">
              Download <strong className="text-ink">PNG</strong> when you need a ready-to-use image for a website, email, slide or document. Set the size slider to at least 256 px for clean rendering on screen; use 512 px if you plan to print it smaller than a business card.
            </p>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              Download <strong className="text-ink">SVG</strong> when you need the code to scale without pixelation — posters, banners, packaging, laser engraving, or whenever a designer will open it in Illustrator or Figma. SVG is also lighter in file size and perfectly crisp at any zoom level.
            </p>
          </section>

          {/* Related tools inline links */}
          <section>
            <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Related tools
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { href: "/tools/image-to-base64", label: "Image to Base64", desc: "Embed images as Data URIs" },
                { href: "/tools/add-text-to-image", label: "Add Text to Image", desc: "Annotate photos with captions" },
                { href: "/tools/stampit", label: "Watermark", desc: "Stamp a logo on batch photos" },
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
