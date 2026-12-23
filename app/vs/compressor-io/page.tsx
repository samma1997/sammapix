import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Zap, Sparkles, Lock } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs Compressor.io - Free Image Compressor Comparison 2026",
  description:
    "SammaPix vs Compressor.io: compare batch processing, AI features, file limits, and privacy. Find out which free image compressor fits your workflow.",
  keywords: [
    "compressor.io alternative",
    "sammapix vs compressor.io",
    "better than compressor io",
    "free image compressor comparison",
    "compressor io replacement",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/compressor-io`,
  },
  openGraph: {
    title: "SammaPix vs Compressor.io - Honest Comparison 2026",
    description:
      "Compressor.io is limited to one file at a time and uploads to their servers. SammaPix does batch, stays private. See the full comparison.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs Compressor.io - Free Image Compressor Comparison 2026",
    description:
      "SammaPix vs Compressor.io: compare batch processing, AI features, file limits, and privacy. Find out which free image compressor fits your workflow.",
  },
};

const tableRows: { feature: string; sammapix: boolean | string; compressorio: boolean | string }[] = [
  { feature: "Processes in browser (no upload)", sammapix: true, compressorio: false },
  { feature: "Batch / multiple files at once", sammapix: true, compressorio: false },
  { feature: "Max file size", sammapix: "50 MB (Pro)", compressorio: "10 MB" },
  { feature: "WebP conversion", sammapix: true, compressorio: "Limited" },
  { feature: "AI-powered image renaming", sammapix: true, compressorio: false },
  { feature: "AI alt text generation", sammapix: true, compressorio: false },
  { feature: "EXIF metadata removal", sammapix: true, compressorio: false },
  { feature: "ZIP download", sammapix: true, compressorio: false },
  { feature: "JPG / PNG / WebP compression", sammapix: true, compressorio: true },
  { feature: "Free plan available", sammapix: true, compressorio: true },
  { feature: "No account required", sammapix: true, compressorio: true },
  { feature: "File privacy (client-side)", sammapix: true, compressorio: false },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsCompressorIoPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs Compressor.io</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs Compressor.io
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          Compressor.io is clean and fast, but limited to 10 MB files, one at a time, with files uploaded to their servers. Here&apos;s the full comparison.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need to compress more than one file at a time</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Privacy matters, files never leave your browser</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need files larger than 10 MB</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want AI-generated SEO filenames</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">Compressor.io<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need to compress a single image quickly</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want a very simple, minimal interface</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> File size is under 10 MB</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Compressor.io</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.compressorio} /></td>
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
              Files never leave your browser: Compressor.io uploads to their server
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Every image you compress with Compressor.io is uploaded to their servers for processing. SammaPix runs entirely client-side using WebAssembly and the Canvas API, your files are processed locally and never transmitted anywhere. This matters for client photos, confidential screenshots, or any image containing sensitive information.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Batch processing: Compressor.io only does one file
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Compressor.io processes a single image per session. If you have 15 product photos to optimize, you repeat the process 15 times. SammaPix processes up to 20 files at once on the free plan, with a single ZIP download at the end. This alone saves significant time for any real-world workflow.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename: Compressor.io has none
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              SammaPix uses Google Gemini to analyze each image and generate an SEO-optimized filename and alt text. Upload <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">photo_2024.jpg</code>, get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">blue-denim-jacket-product-photo.webp</code>, automatically. Compressor.io has no AI features whatsoever; it only compresses.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where Compressor.io wins, pure simplicity
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Compressor.io has an extremely minimal interface, drag one file, see the result. If you just need to quickly compress a single image and don&apos;t need batch, privacy, or AI features, its simplicity is a genuine advantage. It also offers lossy and lossless modes side by side for easy comparison.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Need batch compression with full privacy?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          SammaPix processes up to 20 files at once, entirely in your browser. No upload.
        </p>
        <Link href="/">
          <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-lime text-ink hover:bg-white">
            Open SammaPix
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </Link>
      </div>

      {/* Affiliate banner */}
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
            headline: "SammaPix vs Compressor.io - Free Image Compressor Comparison 2026",
            description:
              "SammaPix vs Compressor.io: compare batch processing, AI features, file limits, and privacy.",
            author: { "@type": "Person", name: "Luca Sammarco" },
            publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
            datePublished: "2026-03-06",
            dateModified: "2026-03-08",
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
            name: "SammaPix vs Compressor.io",
            description: "Feature-by-feature comparison between SammaPix and Compressor.io",
            url: `${APP_URL}/vs/compressor-io`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", "position": 1, name: "Price", description: "SammaPix: Free (Pro $9/mo) | Compressor.io: Free (Pro available)" },
                { "@type": "ListItem", "position": 2, name: "Batch processing", description: "SammaPix: Yes, up to 20 files free | Compressor.io: No, one file at a time" },
                { "@type": "ListItem", "position": 3, name: "No upload required", description: "SammaPix: Yes, browser-based | Compressor.io: No, uploads to server" },
                { "@type": "ListItem", "position": 4, name: "Max file size", description: "SammaPix: 20 MB free, 50 MB Pro | Compressor.io: 10 MB" },
                { "@type": "ListItem", "position": 5, name: "WebP conversion", description: "SammaPix: Yes | Compressor.io: Limited" },
                { "@type": "ListItem", "position": 6, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | Compressor.io: No" },
                { "@type": "ListItem", "position": 7, name: "EXIF metadata removal", description: "SammaPix: Yes | Compressor.io: No" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs Compressor.io", item: `${APP_URL}/vs/compressor-io` },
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
                name: "Is SammaPix better than Compressor.io?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix and Compressor.io are both free image compressors, but SammaPix offers more powerful features. SammaPix supports batch processing of up to 20 files, AI-powered image renaming, WebP conversion, and in-browser compression with no uploads. Compressor.io handles one file at a time and uploads images to their servers.",
                },
              },
              {
                "@type": "Question",
                name: "Is Compressor.io free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, Compressor.io offers a free tier with basic image compression features. Pro plans are available for users who need higher file size limits and priority processing.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that Compressor.io can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers several unique capabilities: batch processing of multiple files simultaneously with ZIP download, AI-powered image renaming and alt text generation, WebP conversion for modern formats, EXIF metadata removal for privacy protection, and processes everything in your browser without uploading to servers.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
