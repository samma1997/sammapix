import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Zap, Sparkles, Globe } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs ImageOptim - Which Image Optimizer is Better in 2026?",
  description:
    "SammaPix vs ImageOptim: compare features, web vs desktop, AI capabilities, and batch processing. Find the best free image optimizer for your workflow.",
  keywords: [
    "imageoptim alternative",
    "sammapix vs imageoptim",
    "imageoptim web alternative",
    "image optimizer mac",
    "online image optimizer vs desktop",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/imageoptim`,
  },
  openGraph: {
    title: "SammaPix vs ImageOptim - Honest Comparison 2026",
    description:
      "ImageOptim is Mac-only. SammaPix works everywhere with WebP conversion and AI features. See the full comparison.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs ImageOptim - Which Image Optimizer is Better in 2026?",
    description:
      "SammaPix vs ImageOptim: compare features, web vs desktop, AI capabilities, and batch processing. Find the best free image optimizer for your workflow.",
  },
};

const tableRows = [
  { feature: "Works in browser (no install)", sammapix: true, imageoptim: false },
  { feature: "Works on Windows / Linux", sammapix: true, imageoptim: false },
  { feature: "WebP conversion", sammapix: true, imageoptim: false },
  { feature: "AI-powered image renaming", sammapix: true, imageoptim: false },
  { feature: "AI alt text generation", sammapix: true, imageoptim: false },
  { feature: "Batch processing", sammapix: true, imageoptim: true },
  { feature: "ZIP download", sammapix: true, imageoptim: false },
  { feature: "EXIF metadata removal", sammapix: true, imageoptim: true },
  { feature: "JPG / PNG compression", sammapix: true, imageoptim: true },
  { feature: "Lossless compression", sammapix: true, imageoptim: true },
  { feature: "Free to use", sammapix: true, imageoptim: true },
  { feature: "No upload to compress", sammapix: true, imageoptim: true },
  { feature: "Mobile-friendly", sammapix: true, imageoptim: false },
  { feature: "Actively maintained", sammapix: true, imageoptim: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsImageOptimPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs ImageOptim</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs ImageOptim
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          ImageOptim is the gold standard Mac desktop app. But it&apos;s desktop-only, has no AI features, and can&apos;t convert to WebP. Here&apos;s how they compare.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Use Windows, Linux, or any non-Mac device</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need WebP conversion built-in</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want AI-generated SEO filenames</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Work in the browser with no installs</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">ImageOptim<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Are on Mac and prefer a native desktop app</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need deep lossless optimization (MozJPEG, Zopfli, SVGO)</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want to integrate with your local file system workflow</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">ImageOptim</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.imageoptim} /></td>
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
              <Globe className="h-4 w-4 text-grey" strokeWidth={1.5} />
              ImageOptim is Mac-only: SammaPix works everywhere
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              ImageOptim is a native macOS application. If you&apos;re on Windows, Linux, ChromeOS, or a mobile device, it&apos;s simply not an option. SammaPix runs entirely in your browser, open the URL and it works instantly, on any operating system, with no download or installation required.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              WebP conversion: ImageOptim doesn&apos;t support it
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              ImageOptim compresses JPG, PNG, and GIF files but cannot convert them to WebP. WebP is 25-34% smaller than JPEG at equivalent quality and is now supported by all modern browsers. SammaPix converts any image to WebP in one click, entirely in-browser, no server upload required.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename: ImageOptim has none
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              SammaPix uses Google Gemini to analyze each image and generate an SEO-optimized filename and alt text. Upload <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">IMG_0042.jpg</code>, get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">red-ceramic-coffee-mug-wooden-table.webp</code>, automatically. ImageOptim has no equivalent feature; it only compresses, never renames.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where ImageOptim wins, lossless depth
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              ImageOptim chains multiple compression engines together (MozJPEG, Zopfli, SVGO, AdvPNG, Pngcrush), achieving some of the highest lossless compression ratios available. If you need the absolute maximum lossless optimization for a native Mac workflow and don&apos;t need WebP or AI, ImageOptim is hard to beat.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Need a web-based ImageOptim alternative?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          SammaPix works on any device, converts to WebP, and renames your files with AI, free.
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
            headline: "SammaPix vs ImageOptim - Which Image Optimizer is Better in 2026?",
            description:
              "SammaPix vs ImageOptim: compare features, web vs desktop, AI capabilities, and batch processing.",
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
            name: "SammaPix vs ImageOptim",
            description: "Feature-by-feature comparison between SammaPix and ImageOptim",
            url: `${APP_URL}/vs/imageoptim`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", "position": 1, name: "Price", description: "SammaPix: Free (Pro $9/mo) | ImageOptim: Free" },
                { "@type": "ListItem", "position": 2, name: "Batch processing", description: "SammaPix: Yes, up to 20 files free | ImageOptim: Yes" },
                { "@type": "ListItem", "position": 3, name: "No upload required", description: "SammaPix: Yes, browser-based | ImageOptim: Yes, desktop app" },
                { "@type": "ListItem", "position": 4, name: "Platform availability", description: "SammaPix: Any OS, browser-based | ImageOptim: macOS only" },
                { "@type": "ListItem", "position": 5, name: "WebP conversion", description: "SammaPix: Yes | ImageOptim: No" },
                { "@type": "ListItem", "position": 6, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | ImageOptim: No" },
                { "@type": "ListItem", "position": 7, name: "Mobile-friendly", description: "SammaPix: Yes | ImageOptim: No" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs ImageOptim", item: `${APP_URL}/vs/imageoptim` },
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
                name: "Is SammaPix better than ImageOptim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Both SammaPix and ImageOptim are excellent image optimizers, but they serve different purposes. ImageOptim is a macOS desktop application with powerful lossless compression engines (MozJPEG, Zopfli). SammaPix is web-based, works on any device, and adds modern features like WebP conversion, batch processing, and AI-powered image renaming.",
                },
              },
              {
                "@type": "Question",
                name: "Is ImageOptim free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, ImageOptim is completely free. It is a native macOS application available on the Mac App Store with no premium versions or subscription plans.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that ImageOptim can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers several unique features: WebP conversion for modern image formats, AI-powered image renaming and alt text generation, batch processing with ZIP download, works on any device and operating system (web-based), and includes a quality control slider for customized compression.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
