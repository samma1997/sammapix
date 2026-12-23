import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Zap, Sparkles, Lock, FileImage } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs Optimizilla - Free Image Compressor Comparison 2026",
  description: "SammaPix vs Optimizilla comparison. SammaPix is browser-based with no upload, adds WebP conversion and AI rename, and takes up to 500 files at once on Pro.",
  keywords: [
    "optimizilla alternative",
    "optimizilla vs tinypng",
    "free image compressor",
    "sammapix vs optimizilla",
    "optimizilla vs",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/optimizilla`,
  },
  openGraph: {
    title: "SammaPix vs Optimizilla - Free Image Compressor Comparison 2026",
    description: "Optimizilla uploads your files and limits you to 20 per session. SammaPix compresses in the browser and adds WebP + AI rename, for free.",
    type: "website",
    url: `${APP_URL}/vs/optimizilla`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix vs Optimizilla comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs Optimizilla - Free Image Compressor Comparison 2026",
    description: "SammaPix vs Optimizilla comparison. SammaPix is browser-based with no upload, adds WebP conversion and AI rename, and takes up to 500 files at once on Pro.",
  },
};

const tableRows = [
  { feature: "JPG / PNG compression", sammapix: true, optimizilla: true },
  { feature: "WebP conversion", sammapix: true, optimizilla: false },
  { feature: "AI-powered image renaming", sammapix: true, optimizilla: false },
  { feature: "AI alt text generation", sammapix: true, optimizilla: false },
  { feature: "Compresses inside the browser", sammapix: true, optimizilla: false },
  { feature: "No upload to compress", sammapix: true, optimizilla: false },
  { feature: "Files per session limit", sammapix: "20 free / 500 Pro", optimizilla: "20 files" },
  { feature: "Max file size (free)", sammapix: "20 MB", optimizilla: "~25 MB" },
  { feature: "Quality control slider", sammapix: true, optimizilla: true },
  { feature: "EXIF data removal", sammapix: true, optimizilla: false },
  { feature: "Batch download as ZIP", sammapix: "Pro", optimizilla: true },
  { feature: "No account required", sammapix: true, optimizilla: true },
  { feature: "Mobile-friendly UX", sammapix: true, optimizilla: false },
  { feature: "Actively maintained", sammapix: true, optimizilla: "Minimal updates" },
  { feature: "Free to use", sammapix: true, optimizilla: true },
  { feature: "Price for Pro", sammapix: "$9/mo", optimizilla: "N/A" },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsOptimizillaPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs Optimizilla</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs Optimizilla
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          Optimizilla has been a reliable free image compressor for years. But it uploads your files to a server, caps you at 20 images per session, and offers no WebP conversion or AI features. SammaPix is the modern alternative, built entirely in-browser.
        </p>
        <div className="mt-6">
          <Link href="/">
            <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-ink text-white hover:bg-lime hover:text-ink">
              Try SammaPix free
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </Link>
        </div>
      </div>

      {/* Quick verdict */}
      <div className="mb-14 grid shadow-[0_0_0_2px_#0A0A0A] md:mb-20 md:grid-cols-2">
        <div className="bg-lime p-6 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">SammaPix<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Care about privacy (files processed 100% in-browser)</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want WebP conversion alongside compression</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need AI-generated filenames and alt text for SEO</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want EXIF metadata stripped from output files</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">Optimizilla<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Prefer a familiar, established tool you&apos;ve used for years</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Only need basic JPEG and PNG compression with a slider</li>
          </ul>
        </div>
      </div>

      {/* Comparison table */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">Feature comparison</h2>
        <div className="overflow-x-auto border-t-2 border-ink">
          <table className="w-full border-collapse text-sm md:text-base">
            <thead>
              <tr className="border-b border-ink">
                <th className="w-1/2 py-3.5 pr-3 text-left text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Feature</th>
                <th className="w-1/4 bg-lime px-3 py-3.5 text-center text-ink font-mono text-[11px] font-bold uppercase tracking-[0.06em]">SammaPix</th>
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Optimizilla</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.optimizilla} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key differences */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">The key differences</h2>
        <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Privacy: Optimizilla uploads every image to its servers
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Optimizilla&apos;s compression algorithm runs server-side, which means every image you compress is transmitted to and temporarily stored on their servers. For personal photos, client work, or any sensitive image content, this is a meaningful privacy risk. SammaPix compresses everything using WebAssembly and the Canvas API directly inside your browser. Nothing leaves your device.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <FileImage className="h-4 w-4 text-grey" strokeWidth={1.5} />
              WebP conversion, a format Optimizilla doesn&apos;t support
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Optimizilla compresses JPEG and PNG, it does not convert to WebP. WebP is now supported by all modern browsers and produces files 25-34% smaller than JPEG at equivalent quality. SammaPix converts any image to WebP in-browser in a single click, making it the better choice for anyone focused on web performance or improving Core Web Vitals.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename, the feature Optimizilla will never have
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              After compressing in Optimizilla, your files retain their original names, <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">DSC_0042-min.jpg</code> tells Google nothing about the image content. SammaPix&apos;s AI rename uses Google Gemini to analyze the image and suggest a descriptive, SEO-friendly filename like <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">mountain-lake-sunrise-reflection.webp</code>. This directly improves image search ranking and accessibility.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              20-image session limit: Optimizilla stops, SammaPix continues
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Optimizilla limits each session to 20 images. If you have 60 product photos to optimize, you need to reload the page and repeat the process three times. SammaPix&apos;s free plan also processes 20 files at once, but the Pro plan handles up to 500 files per batch. For high-volume workflows, SammaPix scales, Optimizilla does not.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              EXIF removal, protect location data Optimizilla leaves intact
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Optimizilla compresses images but does not strip EXIF metadata from the output. That metadata can include GPS coordinates precise to a few meters. SammaPix&apos;s EXIF Remover strips all sensitive metadata client-side before you download. GPS, device model, timestamps, and more. This is a feature Optimizilla has never offered.
            </p>
          </div>
        </div>
      </div>

      {/* Who should switch */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Who should switch from Optimizilla to SammaPix?</h2>
        <p className="m-0 mb-4 text-[15px] leading-[1.65] text-grey md:text-base">
          Optimizilla is a fine tool for occasional basic compression. SammaPix is the better choice if:
        </p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-[1.6] text-ink md:text-base">
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You regularly compress more than 20 images.</strong> SammaPix Pro handles 500 files per batch, and a free account raises the batch from 20 to 50.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You work with sensitive or private images.</strong> Optimizilla uploads every file. SammaPix never sends anything outside your browser.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You publish images to a website.</strong> WebP conversion, AI rename, and EXIF removal are all part of a complete web image workflow, and SammaPix offers all three.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You care about Core Web Vitals.</strong> Smaller WebP files with descriptive filenames and stripped metadata improve both performance scores and image SEO simultaneously.</span>
          </li>
        </ul>
      </div>

      {/* Internal links */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Explore SammaPix tools</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <Link href="/tools/compress" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">Image Compressor</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Compress JPG, PNG, WebP- 100% free, no upload</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
          <Link href="/tools/webp" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">Convert to WebP</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Convert any image to WebP, faster pages, smaller files</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Looking for a better free image compressor?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          SammaPix is faster, private, and does far more than Optimizilla, completely free.
        </p>
        <Link href="/">
          <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-lime text-ink hover:bg-white">
            Open SammaPix
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </Link>
      </div>

      {/* Affiliate banners */}
      <div className="mt-8 space-y-3">
        <SiteGroundBanner variant="web-hosting" />
      </div>

      {/* Schema.org - Article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "SammaPix vs Optimizilla - Which Free Image Compressor is Better in 2026?",
            description: "Detailed feature comparison between SammaPix and Optimizilla free image compression tools.",
            author: { "@type": "Person", name: "Luca Sammarco" },
            publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
            datePublished: "2026-03-12",
            dateModified: "2026-03-12",
          }),
        }}
      />

      {/* Schema.org - WebPage + ItemList comparison */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "SammaPix vs Optimizilla",
            description: "Feature-by-feature comparison between SammaPix and Optimizilla",
            url: `${APP_URL}/vs/optimizilla`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Price", description: "SammaPix: Free (Pro $9/mo) | Optimizilla: Free" },
                { "@type": "ListItem", position: 2, name: "No upload required", description: "SammaPix: Yes, browser-based | Optimizilla: No, uploads to server" },
                { "@type": "ListItem", position: 3, name: "WebP conversion", description: "SammaPix: Yes | Optimizilla: No" },
                { "@type": "ListItem", position: 4, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | Optimizilla: No" },
                { "@type": "ListItem", position: 5, name: "Session file limit", description: "SammaPix: 20 free / 500 Pro | Optimizilla: 20 per session" },
                { "@type": "ListItem", position: 6, name: "EXIF metadata removal", description: "SammaPix: Yes | Optimizilla: No" },
                { "@type": "ListItem", position: 7, name: "Quality slider", description: "SammaPix: Yes | Optimizilla: Yes" },
              ],
            },
          }),
        }}
      />

      {/* Schema.org - BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${APP_URL}` },
              { "@type": "ListItem", position: 2, name: "Comparisons", item: `${APP_URL}/vs` },
              { "@type": "ListItem", position: 3, name: "SammaPix vs Optimizilla", item: `${APP_URL}/vs/optimizilla` },
            ],
          }),
        }}
      />

      {/* Schema.org - FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is SammaPix better than Optimizilla?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, SammaPix is superior in almost every way. Both are free image compressors, but SammaPix offers privacy (no server uploads), WebP conversion, AI-powered image renaming, EXIF metadata removal, and batch processing without upload limits. Optimizilla uploads every image to their servers and lacks all of these modern features.",
                },
              },
              {
                "@type": "Question",
                name: "Is Optimizilla free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, Optimizilla is completely free with no premium version or account required.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that Optimizilla can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers multiple capabilities that Optimizilla lacks: in-browser compression with no uploads, WebP conversion for modern image formats, AI-powered image renaming and alt text generation, EXIF metadata removal for privacy protection, and batches of up to 500 files on Pro.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
