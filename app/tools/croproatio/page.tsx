import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Crop, Hand, FolderArchive, Shield, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import CropRatioClient from "@/components/tools/CropRatioClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Crop Image with Drag-to-Resize Handles. Free, No Upload",
  description:
    "Free online image crop tool with drag-to-resize handles like Photoshop or Figma. 1:1, 4:5, 9:16, 16:9 presets or custom drag. Hold Shift to keep ratio. Batch process, zero uploads.",
  keywords: [
    "crop image online drag",
    "free photoshop crop alternative",
    "figma style crop tool",
    "crop image aspect ratio free",
    "drag to resize crop",
    "crop image online no upload",
    "instagram story crop",
    "youtube thumbnail crop",
    "batch crop images online",
    "image cropper drag handles",
  ],
  alternates: { canonical: `${APP_URL}/tools/croproatio` },
  openGraph: {
    title: "Crop Image with Drag-to-Resize Handles. Free, No Upload",
    description:
      "Free crop tool with drag-to-resize handles like Photoshop or Figma. Hold Shift to keep ratio. Batch process, zero uploads, no signup.",
    url: `${APP_URL}/tools/croproatio`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Image Crop Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crop Image with Drag-to-Resize Handles. Free, No Upload",
    description:
      "Free crop tool with drag-to-resize handles like Photoshop or Figma. Hold Shift to keep ratio.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SammaPix Crop & Ratio",
  description:
    "Free online image crop tool. Crop photos to exact aspect ratios with interactive drag-and-drop positioning.",
  url: `${APP_URL}/tools/croproatio`,
  applicationCategory: "PhotographyApplication",
  operatingSystem: "Web Browser",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
    ratingCount: "85",
  },
  featureList: [
    "Drag-to-resize handles like Photoshop and Figma",
    "Hold Shift to keep aspect ratio while resizing",
    "1:1 square ratio",
    "16:9 widescreen",
    "4:5 Instagram portrait",
    "9:16 Stories and Reels",
    "Custom ratios with free drag",
    "Batch processing",
    "Browser-based, zero server upload",
  ],
};

const features = [
  {
    icon: <Crop className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Exact ratio",
    description:
      "Crop to 1:1 square, 16:9 widescreen, 4:5 Instagram portrait, 9:16 Stories and Reels, 2:3, 3:2- or type any custom ratio you need.",
  },
  {
    icon: <Hand className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Interactive drag",
    description:
      "After selecting your ratio, drag the crop frame directly over the image to choose exactly which area to keep. No guesswork.",
  },
  {
    icon: <FolderArchive className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Batch export",
    description:
      "Drop multiple photos at once, position the crop on each preview, and export all cropped images in one go as a ZIP file.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "No upload",
    description:
      "All cropping happens locally in your browser using the Canvas API. Your photos never leave your device- fully private.",
  },
];

const steps = [
  {
    n: "1",
    title: "Drop your images",
    desc: "Select one or multiple photos - JPG, PNG, WebP. Mix any format freely.",
  },
  {
    n: "2",
    title: "Pick a ratio",
    desc: "Choose from presets like 1:1, 16:9, 4:5, 9:16- or type your own custom ratio.",
  },
  {
    n: "3",
    title: "Drag to position",
    desc: "Move the crop frame over the preview to select exactly what gets kept.",
  },
  {
    n: "4",
    title: "Download",
    desc: "Export the cropped image directly, or batch-download all as a ZIP.",
  },
];

export default function CropRatioPage() {
  return (
    <main>
      <MetaViewContent contentName="Crop & Ratio" contentId="croproatio" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Crop Images to Exact Ratios",
            description: "Crop photos to exact aspect ratios using SammaPix Crop & Ratio. Supports Instagram, TikTok, YouTube and custom ratios. Interactive drag positioning, batch processing, and ZIP download.",
            totalTime: "PT2M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix Crop & Ratio",
              url: `${APP_URL}/tools/croproatio`
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your image",
                text: "Upload one or multiple JPG, PNG or WebP photos to SammaPix Crop & Ratio by dragging them onto the upload area or clicking to browse. You can process multiple images at once for batch cropping. All cropping happens locally in your browser.",
                url: `${APP_URL}/tools/croproatio`
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Select ratio",
                text: "Choose a preset aspect ratio like 1:1 (Instagram square), 16:9 (YouTube/widescreen), 4:5 (Instagram portrait), or 9:16 (Stories and Reels). You can also type any custom ratio you need. The crop frame automatically locks to your selected ratio.",
                url: `${APP_URL}/tools/croproatio`
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Resize with drag handles or download",
                text: "Drag the corners or edges of the crop frame to resize it to any custom dimensions, exactly like in Photoshop or Figma. Hold the Shift key while dragging to keep the current aspect ratio locked. Drag the center of the frame to reposition it. When happy, download the cropped image individually or batch-download all images as a single ZIP file.",
                url: `${APP_URL}/tools/croproatio`
              }
            ]
          }),
        }}
      />

      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("croproatio")}
          name="Crop & Ratio"
          title="Crop to Ratio."
          sub={"Crop images to any aspect ratio with drag-to-resize handles like Photoshop or Figma. Pick a preset (1:1, 4:5, 9:16, 16:9), or drag corners and edges to set custom dimensions. Hold Shift to keep the ratio. Batch process in your browser, no upload, no signup."}
          chips={["Drag handles", "4 social presets", "Batch ZIP", "No upload"]}
        />
        <ToolStage kind={toolKind("croproatio")} text={stageText("croproatio")}>
          <CropRatioClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="CropRatio"
        steps={[
          {
            title: "Drop your image",
            desc: "Upload one or multiple JPG, PNG or WebP photos. Drag and drop or click to browse.",
          },
          {
            title: "Pick a preset or freely drag",
            desc: "Choose a preset (1:1 Instagram, 16:9 YouTube, 4:5, 9:16 Stories/Reels), or drag the corners and edges of the crop frame to set any custom dimensions. Hold Shift to keep the aspect ratio locked while resizing.",
          },
          {
            title: "Reposition and download",
            desc: "Drag the center of the crop frame to reposition it on the image, then download individually or batch-download all cropped images as a ZIP.",
          },
        ]}
        proTip={{
          text: "After cropping, resize to exact pixel dimensions for social media platforms.",
          linkLabel: "Resize images",
          linkHref: "/tools/resizepack",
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
                name: "Crop & Ratio",
                item: `${APP_URL}/tools/croproatio`,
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
                name: "What aspect ratio is best for Instagram?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Instagram supports multiple aspect ratios: 1:1 for feed posts (square), 4:5 for portrait feed posts, and 9:16 for Stories and Reels. CropRatio includes all these as presets, plus 16:9 for widescreen content.",
                },
              },
              {
                "@type": "Question",
                name: "Can I crop to custom ratios?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. CropRatio comes with standard presets (1:1, 16:9, 4:5, 9:16, 2:3, 3:2), but you can type any custom ratio you need. The crop frame will lock to your specified ratio automatically.",
                },
              },
              {
                "@type": "Question",
                name: "Can I crop multiple photos at once?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Drop multiple photos, position the crop frame on the preview, and export all cropped images at once. Each file is cropped independently, so you can adjust the framing per image if needed.",
                },
              },
              {
                "@type": "Question",
                name: "Does CropRatio upload my photos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. All cropping happens locally in your browser using the Canvas API. Your images never leave your device- completely private, zero uploads.",
                },
              },
            ],
          }),
        }}
      />

      {/* How it works */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  <span className="text-[13px] md:text-sm font-semibold text-grey">
                    {s.n}
                  </span>
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {s.title}
                </h3>
                <p className="text-[13px] md:text-sm text-grey leading-[1.65]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why CropRatio?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

      {/* FAQ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Common questions
          </h2>
          <div className="space-y-5">
            {[
              {
                q: "What aspect ratios does CropRatio support?",
                a: "All standard ratios: 1:1 (square/Instagram), 16:9 (YouTube/widescreen), 4:5 (Instagram portrait), 9:16 (Stories/Reels), 2:3, 3:2, or any custom ratio you type.",
              },
              {
                q: "How do I position the crop?",
                a: "After selecting your ratio, drag the crop frame over your image to choose exactly what area to keep. The frame locks to your chosen ratio so the output dimensions are always correct.",
              },
              {
                q: "Can I crop multiple photos at once?",
                a: "Yes. Drop multiple photos, position the crop on a preview, and export all at once as a ZIP. Each file is cropped independently so you can adjust framing per image.",
              },
              {
                q: "Does SammaPix upload my photos?",
                a: "No. All cropping happens in your browser using the Canvas API. Your images never leave your device- no server, no upload. Your photos are never collected.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="pb-5 border-b border-hair last:border-0"
              >
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {faq.q}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Crop to a specific ratio or size — hub-and-spoke internal linking ── */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Crop to a specific ratio or size
          </h2>
          <p className="text-[13px] md:text-sm text-grey mb-4">
            Each page below locks your crop frame to the exact ratio and explains the ideal export dimensions for that use case.
          </p>

          {/* Top ratios — highest GSC demand first (a4 CTR 6.7%, 16:9, 4:3, 9:16 in testa) */}
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-2">Most popular</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { slug: "a4",   label: "Crop to A4"   },
              { slug: "16-9", label: "Crop to 16:9"  },
              { slug: "4-3",  label: "Crop to 4:3"   },
              { slug: "9-16", label: "Crop to 9:16"  },
              { slug: "3-4",  label: "Crop to 3:4"   },
              { slug: "2-3",  label: "Crop to 2:3"   },
              { slug: "1-1",  label: "Crop to 1:1"   },
            ].map(({ slug, label }) => (
              <Link
                key={slug}
                href={`/crop/${slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* All ratios */}
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-2">All ratios</p>
          <div className="flex flex-wrap gap-2">
            {[
              { slug: "4-5",  label: "4:5"   },
              { slug: "3-2",  label: "3:2"   },
              { slug: "5-4",  label: "5:4"   },
              { slug: "21-9", label: "21:9"  },
              { slug: "2-1",  label: "2:1"   },
            ].map(({ slug, label }) => (
              <Link
                key={slug}
                href={`/crop/${slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/crop"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Browse all <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <RelatedTools toolId="croproatio" />
    </main>
  );
}
