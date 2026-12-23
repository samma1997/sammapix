import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Zap, Sparkles, Lock, FileImage } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs ShortPixel - Free Image Compression Comparison 2026",
  description: "SammaPix vs ShortPixel comparison. SammaPix compresses in your browser for free, with no upload. ShortPixel requires an API key and server-side processing.",
  keywords: [
    "shortpixel alternative",
    "shortpixel vs",
    "free shortpixel alternative",
    "sammapix vs shortpixel",
    "image compression without upload",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/shortpixel`,
  },
  openGraph: {
    title: "SammaPix vs ShortPixel - Honest Comparison 2026",
    description: "ShortPixel is a solid paid tool. SammaPix is free, browser-based, and adds AI rename, no API key or server upload required.",
    type: "website",
    url: `${APP_URL}/vs/shortpixel`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix vs ShortPixel comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs ShortPixel - Free Image Compression Comparison 2026",
    description: "SammaPix vs ShortPixel comparison. SammaPix compresses in your browser for free, with no upload. ShortPixel requires an API key and server-side processing.",
  },
};

const tableRows = [
  { feature: "JPG / PNG compression", sammapix: true, shortpixel: true },
  { feature: "WebP conversion", sammapix: true, shortpixel: true },
  { feature: "AVIF support", sammapix: false, shortpixel: true },
  { feature: "AI-powered image renaming", sammapix: true, shortpixel: false },
  { feature: "AI alt text generation", sammapix: true, shortpixel: false },
  { feature: "Compresses inside the browser", sammapix: true, shortpixel: false },
  { feature: "No upload to compress", sammapix: true, shortpixel: false },
  { feature: "Free plan available", sammapix: true, shortpixel: "100 credits/mo" },
  { feature: "No account required (compress)", sammapix: true, shortpixel: false },
  { feature: "Batch download as ZIP", sammapix: "Pro", shortpixel: true },
  { feature: "Quality control slider", sammapix: true, shortpixel: true },
  { feature: "EXIF data removal", sammapix: true, shortpixel: false },
  { feature: "WordPress plugin", sammapix: false, shortpixel: true },
  { feature: "CDN delivery", sammapix: false, shortpixel: "Paid" },
  { feature: "API access", sammapix: "Pro", shortpixel: "Paid" },
  { feature: "Price for paid plan", sammapix: "$9/mo", shortpixel: "$4.99/mo (credits)" },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsShortPixelPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs ShortPixel</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs ShortPixel
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          ShortPixel is a well-known image compression service, but it sends your files to a server and runs on a credit system. SammaPix is completely free, processes everything in your browser, and adds AI-powered renaming.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want 100% free compression with no credit limits</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Care about privacy (files never leave your device)</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need AI-generated SEO filenames and alt text</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Don&apos;t want to create an account just to compress</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">ShortPixel<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Use WordPress and need a plugin that auto-optimizes</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need AVIF compression output</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want CDN-delivered, automatically compressed images</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">ShortPixel</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.shortpixel} /></td>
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
              Privacy: ShortPixel uploads your images to its servers
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              ShortPixel&apos;s compression engine runs on their servers, which means every image you process is transmitted over the internet. SammaPix compresses and converts entirely in your browser using WebAssembly and the Canvas API. Your files stay on your device at all times, critical if you handle client photos, legal documents, or private images.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <FileImage className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Credits vs. truly free, a real difference for casual users
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              ShortPixel&apos;s free tier gives you 100 credits per month, each compressed image uses one credit. If you exceed the limit you need to buy more. SammaPix&apos;s compression is free, with no monthly credits and no account required, 20 files at a time (50 with a free account), 50 images a day.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename, a feature ShortPixel doesn&apos;t offer
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              SammaPix uses Google Gemini to analyze each image and generate an SEO-friendly filename and alt text description. Upload <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">IMG_7732.jpg</code>, get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">fresh-basil-pasta-recipe-close-up.webp</code>. ShortPixel focuses purely on compression and delivery, it has no AI rename feature at any price point.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where ShortPixel wins: WordPress and automation
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              ShortPixel&apos;s WordPress plugin is its strongest selling point. It automatically compresses every image you upload to WordPress, with no manual steps. If your entire workflow lives inside WordPress, ShortPixel is a natural fit. SammaPix is a browser-based tool designed for manual batch workflows, it has no WordPress plugin.
            </p>
          </div>
        </div>
      </div>

      {/* Who should switch */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Who should switch from ShortPixel to SammaPix?</h2>
        <p className="m-0 mb-4 text-[15px] leading-[1.65] text-grey md:text-base">
          ShortPixel is a reliable paid service with a strong WordPress focus. Consider SammaPix if:
        </p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-[1.6] text-ink md:text-base">
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You&apos;re hitting ShortPixel&apos;s monthly credit limits.</strong> SammaPix compression has no monthly credits: 20 files at a time and 50 images a day for free.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You work with sensitive images.</strong> Legal, medical, or client photos should not be uploaded to third-party servers. SammaPix compresses them on your own computer.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You want SEO-optimized filenames automatically.</strong> ShortPixel compresses your images but keeps the original filenames. SammaPix can rename them with AI in the same workflow.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You don&apos;t use WordPress.</strong> For standalone websites, static sites, or manual workflows, a browser tool like SammaPix is faster and simpler.</span>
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
          <Link href="/tools/ai-rename" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">AI Rename</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Generate SEO filenames and alt text with Gemini</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Ready for a free ShortPixel alternative?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          No signup required for compression. No credit limits. Files never leave your browser.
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
            headline: "SammaPix vs ShortPixel - Which Image Compressor is Better in 2026?",
            description: "Detailed feature comparison between SammaPix and ShortPixel image compression tools.",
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
            name: "SammaPix vs ShortPixel",
            description: "Feature-by-feature comparison between SammaPix and ShortPixel",
            url: `${APP_URL}/vs/shortpixel`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Price", description: "SammaPix: Free (Pro $9/mo) | ShortPixel: 100 free credits/mo, then paid" },
                { "@type": "ListItem", position: 2, name: "No upload required", description: "SammaPix: Yes, browser-based | ShortPixel: No, uploads to server" },
                { "@type": "ListItem", position: 3, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | ShortPixel: No" },
                { "@type": "ListItem", position: 4, name: "WebP conversion", description: "SammaPix: Yes | ShortPixel: Yes" },
                { "@type": "ListItem", position: 5, name: "WordPress plugin", description: "SammaPix: No | ShortPixel: Yes" },
                { "@type": "ListItem", position: 6, name: "EXIF metadata removal", description: "SammaPix: Yes | ShortPixel: No" },
                { "@type": "ListItem", position: 7, name: "No account required", description: "SammaPix: Yes (for compression) | ShortPixel: No, account required" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs ShortPixel", item: `${APP_URL}/vs/shortpixel` },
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
                name: "Is SammaPix better than ShortPixel?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix and ShortPixel serve different audiences. ShortPixel is a WordPress plugin designed for automated server-side optimization. SammaPix is a browser-based tool for manual workflows with stronger privacy, no file uploads, AI renaming, and WebP conversion. For WordPress sites, ShortPixel is excellent. For non-WordPress workflows or privacy-sensitive work, SammaPix is better and entirely free.",
                },
              },
              {
                "@type": "Question",
                name: "Is ShortPixel free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "ShortPixel offers a free tier with 100 image credits per month. Once you exceed this limit, you must switch to a paid plan. SammaPix has no monthly credits: compression is free, 20 files at a time.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that ShortPixel can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers unique features that ShortPixel lacks: in-browser compression with no uploads, AI-powered image renaming and alt text generation, EXIF metadata removal, free compression with no credit system, and no account required for core tools.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
