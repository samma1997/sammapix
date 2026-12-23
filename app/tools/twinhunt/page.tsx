import { Metadata } from "next";
import { ArrowLeft, Copy, Search, Zap, HardDrive, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import TwinHuntClient from "@/components/tools/TwinHuntClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Duplicate Photo Finder Online — Find & Remove Duplicates Free",
  description:
    "Free duplicate photo finder: detect and remove duplicate and near-duplicate photos and images online. 100% in your browser, no upload, your photos stay private.",
  keywords: [
    "duplicate photo finder",
    "duplicate image finder",
    "find duplicate photos",
    "remove duplicate photos",
    "duplicate photo finder online",
    "similar image finder",
    "photo deduplicator",
    "find similar images",
  ],
  alternates: { canonical: `${APP_URL}/tools/twinhunt` },
  openGraph: {
    title: "Duplicate Photo Finder Online — Find & Remove Duplicates Free",
    description:
      "Find and remove duplicate and near-duplicate photos online, free. Reclaim disk space. 100% in your browser, zero uploads, your photos stay private.",
    url: `${APP_URL}/tools/twinhunt`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Duplicate Photo Finder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Duplicate Photo Finder Online — Find & Remove Duplicates Free",
    description:
      "Free duplicate photo finder: detect and remove duplicate and near-duplicate photos and images online. 100% in your browser, no upload, your photos stay private.",
  },
};

const features = [
  {
    icon: <Search className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Perceptual hashing",
    description:
      "Uses pHash (Discrete Cosine Transform) to compare images by visual content, not file bytes. Finds duplicates even after resizing, re-saving, or minor edits.",
  },
  {
    icon: <Copy className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Near-duplicate detection",
    description:
      "Adjustable sensitivity finds exact copies (Hamming distance 0–5), very similar images (6–10), and looser matches (11–20). Tune it to your library.",
  },
  {
    icon: <Zap className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "100% client-side",
    description:
      "Every pixel is processed in your browser using Canvas API and DCT. No photo ever leaves your device. Works offline once the page is loaded.",
  },
  {
    icon: <HardDrive className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Reclaim disk space",
    description:
      "TwinHunt shows you which photos to delete and how much space you would free. Actual deletion is done in your file manager- we never touch your files.",
  },
];

const steps = [
  {
    n: "1",
    title: "Drop your photos",
    desc: "Select or drag up to 50 images (free) or 500 (Pro). JPG, PNG, WebP, and HEIC are all supported.",
  },
  {
    n: "2",
    title: "Analysis runs in browser",
    desc: "A perceptual hash is computed for each photo using DCT. Then every pair is compared. Processing is fast- around 50ms per image.",
  },
  {
    n: "3",
    title: "Review duplicate groups",
    desc: "Duplicates are shown side-by-side with file names, sizes, and similarity badges. Check which ones to delete and export a report.",
  },
];

const faqs = [
  {
    q: "What is perceptual hashing (pHash)?",
    a: "pHash is an algorithm that generates a 64-bit fingerprint for an image based on its visual content, not its raw bytes. Two images with the same visual content- even if saved differently, resized, or lightly edited- will have fingerprints that are close together (low Hamming distance). TwinHunt uses a DCT-based pHash: the image is reduced to 32×32 grayscale, the Discrete Cosine Transform extracts frequency components, and the top-left 8×8 block encodes the visual signature.",
  },
  {
    q: "Will it find photos that are slightly cropped or colour-adjusted?",
    a: "It depends on the degree of change. Minor colour adjustments, small crops, and re-compression artefacts are usually within the 'Very similar' threshold (Hamming ≤ 10). Heavy crops, filters, or significant edits will produce a higher Hamming distance and may not be matched at the Normal sensitivity setting. Use the Loose setting to cast a wider net.",
  },
  {
    q: "Are my photos uploaded to a server?",
    a: "No. TwinHunt processes everything in your browser using the Canvas API and JavaScript. No image data is transmitted to any server. The tool works completely offline once the page has loaded.",
  },
  {
    q: "Does it work with HEIC files from iPhone?",
    a: "Yes. For preview thumbnails, TwinHunt uses the embedded JPEG thumbnail inside the HEIC file (extracted via exifr)- this is fast and requires no conversion library. The pHash is computed from the full image data via a standard canvas draw, which browsers support for HEIC on macOS and iOS.",
  },
  {
    q: "Can TwinHunt delete my files?",
    a: "No. Browsers cannot delete files from your filesystem. TwinHunt only identifies duplicates and lets you download a plain-text report listing the files you selected for removal. Actual deletion must be done in your file manager or Finder.",
  },
];

export default function TwinHuntPage() {
  return (
    <main>
      <MetaViewContent contentName="TwinHunt" contentId="twinhunt" />

      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("twinhunt")}
          name="TwinHunt"
          title="Find Duplicate Photos."
          sub={"Spot duplicates and near-duplicates in your photo library using pHash (Discrete Cosine Transform). Catches copies even after resize, re-save or minor edits. Adjustable sensitivity. Reclaim gigabytes of disk space. 100% browser-based, no upload."}
          chips={["Perceptual hash", "Near-duplicates", "HEIC support", "Works offline"]}
        />
        <ToolStage kind={toolKind("twinhunt")} text={stageText("twinhunt")}>
          <TwinHuntClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="TwinHunt"
        steps={[
          {
            title: "Drop your photos",
            desc: "Upload JPG, PNG, WebP or HEIC files. Up to 50 on the free plan- or 500 with Pro.",
          },
          {
            title: "Algorithm finds duplicates",
            desc: "A perceptual hash is computed for every photo using DCT. All pairs are compared at ~50ms per image- entirely in your browser.",
          },
          {
            title: "Review and delete copies",
            desc: "Duplicates appear side-by-side with file names, sizes and similarity badges. Download a deletion report for your file manager.",
          },
        ]}
        proTip={{
          text: "After removing duplicates, use Cull to quickly pick the best photo from each set.",
          linkLabel: "Cull photos",
          linkHref: "/tools/cull",
        }}
      />

      {/* What is TwinHunt */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">What is TwinHunt?</h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            TwinHunt is a free browser-based duplicate photo finder that uses perceptual hashing (pHash) technology to detect visually similar and identical images. Unlike byte-level comparison, pHash finds duplicates even when photos have been resized, re-saved, or lightly edited. Processing runs at approximately 50ms per image- entirely in your browser.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Sensitivity is adjustable: strict mode catches exact duplicates (Hamming distance 0–5), normal mode catches very similar images (6–10), and loose mode catches broader matches (11–20). No photo data is ever uploaded to any server. TwinHunt works offline once the page is loaded.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  <span className="text-[13px] md:text-sm font-semibold text-grey">{s.n}</span>
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{s.title}</h3>
                <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">What TwinHunt does</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  {f.icon}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{f.title}</h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  Quick answer — AI citation hook                             */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h3 id="quick-answer" className="text-[15px] md:text-base font-semibold text-ink mb-3">
            Quick answer
          </h3>
          <div data-tts-skip className="rounded-2xl bg-paper p-5">
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              SammaPix TwinHunt finds duplicate and near-duplicate photos in your library for free using pHash (perceptual hashing with Discrete Cosine Transform). Unlike byte-level comparison, it detects copies even after resizing, re-saving, or minor edits. Everything runs 100% in your browser using the Canvas API — no photos are uploaded to any server, and the tool works offline once the page is loaded. The free tier supports up to 50 photos per session; Pro supports up to 500.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Common questions</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="pb-5 border-b border-hair last:border-0">
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{faq.q}</h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guide */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <div className="rounded-2xl bg-paper p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-1">Related guide</p>
            <a href="/blog/find-delete-duplicate-photos" className="text-[15px] md:text-base font-bold text-ink flex items-center gap-1">
              Find and Remove Duplicate Photos Free →
            </a>
          </div>
        </div>
      </section>

      <RelatedTools toolId="twinhunt" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Find Duplicate Photos",
            description: "Find duplicate and near-duplicate photos using SammaPix TwinHunt. Uses perceptual hashing (pHash) technology to detect visually similar images even after resizing, re-saving, or minor edits. Reclaim disk space by identifying photos to delete.",
            totalTime: "PT3M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix Find Duplicates",
              url: `${APP_URL}/tools/twinhunt`
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your photos",
                text: "Upload JPG, PNG, WebP or HEIC files to SammaPix TwinHunt by dragging and dropping them onto the upload area, or click to browse your computer. You can process up to 50 images on the free plan. The tool works entirely in your browser.",
                url: `${APP_URL}/tools/twinhunt`
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Algorithm finds duplicates",
                text: "SammaPix computes a perceptual hash (pHash) for every photo based on visual content, not file bytes. All pairs are compared at approximately 50ms per image - entirely in your browser. This method finds duplicates even if photos were resized, re-saved, or slightly edited.",
                url: `${APP_URL}/tools/twinhunt`
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Review and delete copies",
                text: "Duplicate photos appear side-by-side with file names, sizes and similarity badges. Review each group, mark which copies to delete, and download a plain-text deletion report. Then manually delete the marked files in your file manager - you stay in complete control.",
                url: `${APP_URL}/tools/twinhunt`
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
                name: "Find Duplicates",
                item: `${APP_URL}/tools/twinhunt`,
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
                name: "How does duplicate detection work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "TwinHunt uses perceptual hashing (pHash)- a technique that generates a visual fingerprint for each image based on its content, not file bytes. Two images with similar visual content will have similar fingerprints (low Hamming distance), even if they were resized or re-saved.",
                },
              },
              {
                "@type": "Question",
                name: "Can it find near-duplicates like cropped photos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. TwinHunt has adjustable sensitivity: Strict mode catches exact duplicates (Hamming distance 0–5), Normal mode catches very similar images (6–10), and Loose mode catches broader matches (11–20). Small crops and re-saves are usually caught in Normal mode.",
                },
              },
              {
                "@type": "Question",
                name: "Does TwinHunt upload my photos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. TwinHunt processes everything entirely in your browser using the Canvas API and JavaScript. Every pixel is analyzed locally- no image data is ever transmitted to any server.",
                },
              },
              {
                "@type": "Question",
                name: "Can TwinHunt delete my duplicate files?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Browsers cannot delete files from your filesystem. TwinHunt only identifies duplicates and shows you which ones to delete. Actual deletion is done in your file manager or Finder- you stay in complete control.",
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
            name: "SammaPix Find Duplicates",
            description:
              "Find visually similar and duplicate photos using perceptual hashing technology. Works entirely in-browser with no file uploads.",
            url: `${APP_URL}/tools/twinhunt`,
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
              ratingCount: "70",
            },
            featureList: [
              "Perceptual hash comparison",
              "Adjustable sensitivity",
              "Zero uploads",
              "Visual similarity detection",
            ],
          }),
        }}
      />
    </main>
  );
}
