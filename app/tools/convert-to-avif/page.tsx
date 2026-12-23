import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, TrendingDown, Shield, FileImage, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import RelatedTools from "@/components/tools/RelatedTools";
import HowToUse from "@/components/tools/HowToUse";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const ConvertToAvifClient = dynamic(
  () => import("@/components/tools/ConvertToAvifClient")
);

const TOOL_URL = `${APP_URL}/tools/convert-to-avif`;

export const metadata: Metadata = {
  title: "Convert to AVIF — Free, Smaller Images, No Upload",
  description:
    "Convert JPG, PNG, and WebP images to AVIF in your browser. AVIF is 40-60% smaller than JPEG at the same quality — make images smaller for the web instantly. Free, private, no upload.",
  keywords: [
    "convert to avif",
    "jpg to avif",
    "png to avif",
    "avif converter",
    "webp to avif",
    "make images smaller avif",
    "avif image converter",
    "convert image avif",
    "avif format converter",
    "reduce image size avif",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Convert to AVIF — Free, Smaller Images, No Upload",
    description:
      "Convert JPG, PNG, WebP to AVIF instantly in your browser. AVIF is 40-60% smaller than JPEG. No upload, no signup, batch up to 20 files.",
    url: TOOL_URL,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Convert to AVIF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convert to AVIF — Free, Smaller Images, No Upload",
    description:
      "Convert JPG, PNG, WebP to AVIF in your browser. 40-60% smaller files, no upload.",
  },
};

const features = [
  {
    icon: <TrendingDown className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "40-60% smaller than JPEG",
    description:
      "AVIF uses the AV1 video codec to achieve far better compression than JPEG or WebP. The same visual quality at a fraction of the file size — exactly what your web pages need for faster loading.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "100% private — no upload",
    description:
      "AVIF encoding uses the browser's built-in Canvas API and the native image/avif MIME type. Your files never leave your device. No server, no cloud, no account required.",
  },
  {
    icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Transparency preserved",
    description:
      "AVIF supports an alpha channel, so transparent PNGs convert to AVIF without losing transparency — unlike converting to JPEG. Quality slider from 10 to 90%; lower values are still sharp.",
  },
];

export default function ConvertToAvifPage() {
  return (
    <main>
      <MetaViewContent
        contentName="Convert to AVIF"
        contentId="convert-to-avif"
      />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("convert-to-avif")}
          name="Convert to AVIF"
          title="Convert to AVIF."
          sub={"Convert JPG, PNG, or WebP images to AVIF directly in your browser. AVIF is 40-60% smaller than JPEG at the same quality — the dominant web image format in 2026. No software to install, no upload, no signup."}
          chips={["JPG, PNG, WebP input", "Transparency preserved", "Batch up to 20", "100% private"]}
        />
        <ToolStage kind={toolKind("convert-to-avif")} text={stageText("convert-to-avif")}>
          <ConvertToAvifClient />
        </ToolStage>
      </section>

      {/* How to use */}
      <HowToUse
        toolName="Convert to AVIF"
        steps={[
          {
            title: "Drop your images",
            desc: "Drag and drop JPG, PNG, or WebP files onto the upload area — or click to browse. Up to 20 files per batch.",
          },
          {
            title: "Set quality",
            desc: "Use the quality slider (10–90%). AVIF is so efficient that 50% already looks excellent. Lower quality = even smaller files.",
          },
          {
            title: "Convert and download",
            desc: "Click Convert. Files are encoded in your browser using the native AVIF codec. Download individually or all as a ZIP.",
          },
        ]}
        proTip={{
          text: "Try quality 50 first — AVIF at 50% often looks identical to JPEG at 85% but is 3-4x smaller. Perfect for web performance.",
          linkLabel: "Convert WebP instead",
          linkHref: "/tools/webp",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why convert images to AVIF?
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
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {f.title}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why is AVIF the best web image format in 2026?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            AVIF (AV1 Image File Format) is derived from the AV1 video codec
            developed by the Alliance for Open Media. Unlike JPEG (which dates
            from 1992), AVIF uses modern perceptual models to discard image
            data that the human eye does not notice, while preserving detail
            where it matters. The result is file sizes 40-60% smaller than
            JPEG at equivalent visual quality.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            As of 2026, all major browsers — Chrome, Firefox, Safari, and Edge
            — support AVIF natively. Google Lighthouse and Core Web Vitals
            scoring rewards smaller images through better LCP (Largest
            Contentful Paint) scores. Switching your web images from JPEG to
            AVIF can measurably improve page load times and search rankings.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            How does this AVIF converter work?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Modern browsers (Chrome 94+, Firefox 113+, Safari 16.4+) include a
            native AVIF encoder accessible via the Canvas API. SammaPix draws
            your image onto an HTML Canvas element and calls{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">
              canvas.toBlob(&quot;image/avif&quot;, quality)
            </code>{" "}
            to produce the AVIF output. The entire process is local — no file
            is ever sent to a server.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            What quality setting should I use?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            The default quality of 50% is deliberately conservative. Because
            AVIF is so much more efficient than JPEG, quality 50 in AVIF
            typically looks indistinguishable from JPEG at quality 85, while
            being 3-4 times smaller. For photos where you want maximum detail,
            try 70-80%. For hero images and thumbnails, 40-50% is usually
            perfect.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Does AVIF support transparency?
          </h3>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Yes. Unlike JPEG, AVIF fully supports an alpha channel (transparency).
            When you convert a transparent PNG or WebP to AVIF, the transparency
            is preserved exactly. This makes AVIF ideal for logos, product images
            with transparent backgrounds, and stickers — giving you both
            small file sizes and full alpha support. If you need to convert back
            from AVIF, use our{" "}
            <Link
              href="/tools/avif-to-jpg"
              className="underline underline-offset-2 font-semibold text-ink decoration-ink"
            >
              AVIF to JPG converter
            </Link>
            .
          </p>
        </div>
      </section>

      <RelatedTools toolId="convert-to-avif" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Convert Images to AVIF",
            description:
              "Convert JPG, PNG, or WebP images to AVIF format using SammaPix. Batch conversion up to 20 files, quality slider, transparency preserved, all in your browser.",
            totalTime: "PT1M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix Convert to AVIF",
              url: TOOL_URL,
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your images",
                text: "Drag and drop JPG, PNG, or WebP files onto the upload area. You can convert up to 20 files at once.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Set quality",
                text: "Use the quality slider (10–90%). The default of 50% produces excellent results — AVIF at 50% is comparable to JPEG at 85% but 3-4x smaller.",
                url: TOOL_URL,
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Convert and download",
                text: "Click Convert. All encoding happens locally in your browser using the native AVIF codec. Download converted files individually or all as a ZIP archive.",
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
                "@type": "SoftwareApplication",
                name: "SammaPix Convert to AVIF",
                description:
                  "Convert JPG, PNG, and WebP images to AVIF format directly in your browser. Batch processing up to 20 files, quality control, transparency preserved, no upload.",
                url: TOOL_URL,
                applicationCategory: "PhotographyApplication",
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
                  "JPG to AVIF conversion",
                  "PNG to AVIF conversion",
                  "WebP to AVIF conversion",
                  "Transparency (alpha channel) preserved",
                  "Batch processing up to 20 files",
                  "Quality slider 10-90%",
                  "ZIP download for batches",
                  "Client-side conversion — no upload",
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is this AVIF converter free?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, completely free. No signup required. Free tier supports up to 20 files per batch. Pro users can process up to 200 files per batch and download ZIP archives of any size.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are my images uploaded to a server?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. SammaPix converts images to AVIF entirely in your browser using the native Canvas API and the image/avif MIME type. Your files never leave your device — complete privacy guaranteed.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Why should I convert images to AVIF?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "AVIF is 40-60% smaller than JPEG at the same visual quality, and smaller than WebP too. Smaller images mean faster page loads, better Core Web Vitals scores, and improved SEO rankings. All major browsers support AVIF as of 2026.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Which browsers support AVIF encoding?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "AVIF encoding (canvas.toBlob) is supported in Chrome 94+, Firefox 113+, and Safari 16.4+. If your browser cannot encode AVIF, the tool shows a clear error message and suggests switching to Chrome or Firefox.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Can I convert multiple images to AVIF at once?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. Free users can convert up to 20 images per batch. Pro users can convert up to 200 per batch. Results can be downloaded individually or all at once as a ZIP archive.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Does AVIF support transparency?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. AVIF fully supports alpha channel transparency. When you convert a transparent PNG or WebP to AVIF, the transparency is preserved exactly. This makes AVIF ideal for logos and product images on transparent backgrounds.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What quality setting should I choose?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "The default of 50% is a great starting point. AVIF at 50% quality typically looks indistinguishable from JPEG at 85% while being 3-4x smaller. For maximum detail, try 70-80%. For thumbnails and web assets where size matters most, 30-50% works well.",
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
                    name: "Convert to AVIF",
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
