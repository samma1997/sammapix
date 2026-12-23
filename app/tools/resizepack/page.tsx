import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield, Layout, Archive, Maximize2, ArrowRight, CheckCircle2 } from "lucide-react";
import ResizePackClient from "@/components/tools/ResizePackClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Batch Resize Images Online Free",
  description:
    "Resize 50+ images at once for Instagram, Facebook, Twitter & LinkedIn. 10+ social media presets built in. Browser-based, free, no signup needed.",
  keywords: [
    "resize images",
    "batch resize",
    "resize for instagram",
    "social media image resizer",
    "resize images online",
    "image resizer free",
    "batch resize",
    "social media image resizer",
    "image resizer free",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/resizepack`,
  },
  openGraph: {
    title: "Batch Resize Images Online Free",
    description:
      "Resize 50+ images at once for Instagram, Facebook, Twitter & LinkedIn. 10+ social media presets built in. Browser-based, free, no signup needed.",
    url: `${APP_URL}/tools/resizepack`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Batch Image Resizer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Batch Resize Images Online Free",
    description:
      "Resize 50+ images at once for Instagram, Facebook, Twitter & LinkedIn. 10+ social media presets built in. Browser-based, free, no signup needed.",
  },
};

const features = [
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Browser-based- 100% private",
    description:
      "All resizing happens in your browser using the Canvas API. Your images are never uploaded to any server.",
  },
  {
    icon: <Layout className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Social media presets",
    description:
      "One-click presets for Instagram Post, Story, Twitter/X, LinkedIn, YouTube Thumbnail and A4 print at 300 dpi.",
  },
  {
    icon: <Archive className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Batch ZIP download",
    description:
      "Resize hundreds of images at once and download all results in a single ZIP archive. Files are renamed with their new dimensions.",
  },
];


export default function ResizePackPage() {
  return (
    <main>
      <MetaViewContent contentName="ResizePack" contentId="resizepack" />

      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("resizepack")}
          name="ResizePack"
          title="Batch Resize."
          sub={"Resize 50+ images at once with one-click presets for Instagram Post and Story, Twitter/X, LinkedIn, YouTube Thumbnail, and A4 print at 300 dpi. Or set custom pixel dimensions or percentage. Everything runs in your browser, no upload, no signup."}
          chips={["10+ social presets", "Custom px / %", "Batch ZIP", "No upload"]}
        />
        <ToolStage kind={toolKind("resizepack")} text={stageText("resizepack")}>
          <ResizePackClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="ResizePack"
        steps={[
          {
            title: "Drop your photos",
            desc: "Upload JPG, PNG or WebP images, drag and drop or click to browse. Batch upload is supported.",
          },
          {
            title: "Select a platform preset",
            desc: "Choose a social media preset (Instagram, Twitter/X, LinkedIn, YouTube) or enter custom pixel dimensions or a percentage.",
          },
          {
            title: "Download resized batch",
            desc: "Download all resized images individually or as a single ZIP archive. Files are renamed with their new dimensions.",
          },
        ]}
        proTip={{
          text: "Use WebLift to compress, convert and rename for SEO all in one step.",
          linkLabel: "Try WebLift",
          linkHref: "/tools/weblift",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why use SammaPix to resize images?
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

      {/* Long-form SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What is ResizePack?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            ResizePack is a free browser-based batch image resizer. Resize multiple JPG, PNG, and WebP images at once, by exact pixel dimensions, percentage, or using built-in social media presets for Instagram, Twitter/X, LinkedIn, and YouTube. Download all resized images in a single ZIP archive.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-6">
            ResizePack includes 6 social media presets and supports cover and contain fit modes for precise cropping. All resizing runs in the browser using the Canvas API, no files are uploaded to any server.
          </p>
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How batch image resizing works
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            SammaPix resizes images using the browser&apos;s native Canvas API, no
            server involved. Drop your images, choose pixel dimensions or a
            percentage scale, optionally lock the aspect ratio, and hit resize.
            All images are processed concurrently in your browser.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            When you lock the aspect ratio, each file is resized independently
            based on its own original dimensions, so portrait and landscape shots
            both come out proportional.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            When should you resize images?
          </h3>
          <ul className="text-[15px] md:text-base text-grey leading-[1.65] space-y-2 list-none pl-0">
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              Before uploading to Instagram, Twitter/X or LinkedIn to meet platform requirements
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              Before adding to a website or CMS to improve page load speed
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              To generate thumbnails from high-resolution source images
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              To prepare photos for print at exact DPI targets (e.g. A4 at 300 dpi)
            </li>
          </ul>
        </div>
      </section>

      <RelatedTools toolId="resizepack" />

      {/* ── Resize for a specific platform — hub-and-spoke internal linking ── */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Resize for a specific platform
          </h2>
          <p className="text-[13px] md:text-sm text-grey mb-4">
            Each page below sets the exact pixel dimensions required by that platform — no guesswork.
          </p>

          {/* Top platforms — highest GSC demand first */}
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-2">Most popular</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { slug: "discord",          name: "Resize for Discord"    },
              { slug: "tiktok",           name: "Resize for TikTok"     },
              { slug: "whatsapp",         name: "Resize for WhatsApp"   },
              { slug: "slack",            name: "Resize for Slack"      },
              { slug: "telegram",         name: "Resize for Telegram"   },
              { slug: "instagram",        name: "Resize for Instagram"  },
              { slug: "youtube-thumbnail",name: "Resize for YouTube"    },
              { slug: "twitter",          name: "Resize for Twitter/X"  },
            ].map(({ slug, name }) => (
              <Link
                key={slug}
                href={`/resize/${slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
              >
                {name}
              </Link>
            ))}
          </div>

          {/* All platforms */}
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-2">All platforms</p>
          <div className="flex flex-wrap gap-2">
            {[
              { slug: "facebook",       name: "Facebook"         },
              { slug: "linkedin",       name: "LinkedIn"         },
              { slug: "pinterest",      name: "Pinterest"        },
              { slug: "snapchat",       name: "Snapchat"         },
              { slug: "threads",        name: "Threads"          },
              { slug: "mastodon",       name: "Mastodon"         },
              { slug: "twitch",         name: "Twitch"           },
              { slug: "email-header",   name: "Email Header"     },
              { slug: "passport",       name: "Passport Photo"   },
              { slug: "visa",           name: "Visa Photo"       },
              { slug: "shopify-product",name: "Shopify Product"  },
              { slug: "etsy-listing",   name: "Etsy Listing"     },
              { slug: "amazon",         name: "Amazon"           },
              { slug: "ebay",           name: "eBay"             },
              { slug: "blog-header",    name: "Blog Header"      },
            ].map(({ slug, name }) => (
              <Link
                key={slug}
                href={`/resize/${slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
              >
                {name}
              </Link>
            ))}
            <Link
              href="/resize"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Browse all <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Batch Resize Images",
            description: "Resize multiple images at once using SammaPix Batch Resize. Choose pixel dimensions, percentage scaling, or use built-in presets for Instagram, Twitter, LinkedIn and YouTube. Download all resized images as a ZIP file.",
            totalTime: "PT3M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix Batch Resize",
              url: `${APP_URL}/tools/resizepack`
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your photos",
                text: "Upload JPG, PNG or WebP images to SammaPix Batch Resize by dragging and dropping them, or click to browse your computer. You can select multiple files at once for batch processing. All resizing happens locally in your browser.",
                url: `${APP_URL}/tools/resizepack`
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Select a platform preset",
                text: "Choose one of the built-in social media presets (Instagram 1080x1080, Instagram Story 1080x1920, Twitter/X 1024x512, LinkedIn 1200x627, YouTube Thumbnail 1280x720) or enter custom pixel dimensions or a percentage value. Optionally lock the aspect ratio to maintain proportions.",
                url: `${APP_URL}/tools/resizepack`
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Download resized batch",
                text: "All images are resized using the browser's Canvas API. Download each resized image individually or click 'Download all as ZIP' to get all resized images in one archive. Files are automatically renamed with their new dimensions for easy identification.",
                url: `${APP_URL}/tools/resizepack`
              }
            ]
          }),
        }}
      />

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
                name: "Batch Resize",
                item: `${APP_URL}/tools/resizepack`,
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
            mainEntity: [
              {
                "@type": "Question",
                name: "Can I resize multiple images at once?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. ResizePack is built for batch processing. Drop multiple images at once, set your dimensions or choose a preset, and all images will be resized simultaneously. Download them individually or as a single ZIP archive.",
                },
              },
              {
                "@type": "Question",
                name: "Does resizing reduce image quality?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Resizing itself does not reduce quality, it only changes dimensions. However, resizing to much smaller sizes may cause some quality loss due to interpolation. If you're downsizing by more than 50%, consider using ResizePack's moderate compression settings to maintain quality.",
                },
              },
              {
                "@type": "Question",
                name: "What social media presets are available?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "ResizePack includes optimized presets for Instagram Post (1080×1080), Instagram Story (1080×1920), Twitter/X (1024×512), LinkedIn (1200×627), YouTube Thumbnail (1280×720), and A4 print at 300 dpi.",
                },
              },
              {
                "@type": "Question",
                name: "Are my images uploaded to a server?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. All resizing happens entirely in your browser using the Canvas API. Your images never leave your device, nothing is uploaded to any server.",
                },
              },
            ],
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
            name: "SammaPix Batch Resize",
            description:
              "Resize multiple images at once to exact pixels, percentage or social media presets (Instagram, Twitter, LinkedIn). Download all as ZIP.",
            url: `${APP_URL}/tools/resizepack`,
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
              url: `${APP_URL}`,
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.7",
              ratingCount: "78",
            },
            featureList: [
              "Social media presets",
              "Pixel or percentage resize",
              "Batch ZIP download",
              "Cover/contain fit modes",
            ],
          }),
        }}
      />
    </main>
  );
}
