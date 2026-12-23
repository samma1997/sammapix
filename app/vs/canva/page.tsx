import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Zap, Sparkles, Lock, FileImage } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs Canva - Image Tools Comparison 2026 | Free",
  description: "SammaPix vs Canva for image compression and photo tools. SammaPix is faster, fully browser-based, and built specifically for image optimization, not graphic design.",
  keywords: [
    "canva image compress",
    "canva alternative for photo tools",
    "canva vs sammapix",
    "sammapix vs canva",
    "canva image optimizer",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/canva`,
  },
  openGraph: {
    title: "SammaPix vs Canva - Image Tools Comparison 2026 | Free",
    description: "Canva is great for design. For image compression, WebP conversion, and AI rename, SammaPix is the dedicated tool that does it faster and for free.",
    type: "website",
    url: `${APP_URL}/vs/canva`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix vs Canva comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs Canva - Image Tools Comparison 2026 | Free",
    description: "SammaPix vs Canva for image compression and photo tools. SammaPix is faster, fully browser-based, and built specifically for image optimization, not graphic design.",
  },
};

const tableRows = [
  { feature: "JPG / PNG compression", sammapix: true, canva: "Limited" },
  { feature: "WebP conversion", sammapix: true, canva: false },
  { feature: "Batch file compression", sammapix: true, canva: false },
  { feature: "AI-powered image renaming", sammapix: true, canva: false },
  { feature: "AI alt text generation", sammapix: true, canva: false },
  { feature: "Compresses inside the browser", sammapix: true, canva: false },
  { feature: "No upload to compress", sammapix: true, canva: false },
  { feature: "EXIF data removal", sammapix: true, canva: false },
  { feature: "Quality control slider", sammapix: true, canva: false },
  { feature: "Bulk ZIP download", sammapix: "Pro", canva: "Pro only" },
  { feature: "No account required (compress)", sammapix: true, canva: false },
  { feature: "Graphic design / templates", sammapix: false, canva: true },
  { feature: "Brand kits / team collaboration", sammapix: false, canva: true },
  { feature: "Video editing", sammapix: false, canva: true },
  { feature: "Free plan available", sammapix: true, canva: true },
  { feature: "Price for paid plan", sammapix: "$9/mo", canva: "$15/mo" },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsCanvaPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs Canva</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs Canva
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          Canva is an excellent design platform. But if you need to compress images, convert to WebP, or rename files with AI for SEO, SammaPix is the dedicated tool built specifically for that, faster, free, and with no upload required.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need to compress or convert images for the web</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want batch WebP conversion with one click</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need AI-generated filenames and alt text for SEO</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want files processed privately in-browser (no upload)</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">Canva<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Create social media graphics, presentations, or branded content</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Collaborate with a team on design assets</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need a built-in template library and stock photos</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Canva</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.canva} /></td>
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
              <FileImage className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Different tools for different jobs
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Canva is a graphic design platform built around templates, layouts, and visual creation. SammaPix is an image optimization tool built around compression, format conversion, and SEO metadata. Using Canva to compress images is like using Photoshop to send an email, technically possible, but awkward and slow. SammaPix does this one thing exceptionally well.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Privacy: Canva stores your uploads in the cloud
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              When you upload images to Canva, they are stored on Canva&apos;s servers as part of your media library. SammaPix compresses and converts entirely inside your browser, nothing is uploaded, nothing is stored remotely. For confidential photos, client work, or personally identifiable images, this is an important distinction.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename, zero clicks from upload to SEO-ready filename
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              SammaPix uses Google Gemini to look at each image and generate a descriptive, SEO-optimized filename and alt text. Drop in a folder of product photos with names like <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">photo_001.jpg</code>, and get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">red-leather-handbag-womens-fashion.webp</code> with matching alt text. Canva has no equivalent feature, it preserves the original filename you uploaded.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              WebP conversion: Canva doesn&apos;t export WebP on the free plan
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              WebP is 25-34% smaller than JPEG at comparable quality and is now supported by all modern browsers. Canva&apos;s free plan does not export WebP directly. SammaPix converts any image to WebP in-browser for free, with no account required. For anyone optimizing web performance or Core Web Vitals, this is a significant advantage.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Price: SammaPix is free where it matters most
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Canva Pro is $15/month and unlocks premium templates, brand kits, and expanded export options. SammaPix Pro is $9/month and unlocks batches of 500 files, 200 AI actions a day, ZIP download, and no ads. The core compression and WebP tools on SammaPix are free forever with no account required. Canva requires an account for most workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Internal links */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Explore SammaPix tools</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <Link href="/tools/webp" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">Convert to WebP</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Convert any image to WebP, free, in-browser, no upload</p>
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
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Need image optimization, not graphic design?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          SammaPix compresses, converts, and renames images, free, private, no account required.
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
            headline: "SammaPix vs Canva - Which Tool Should You Use for Image Optimization in 2026?",
            description: "Detailed comparison between SammaPix and Canva for image compression, WebP conversion, and photo optimization.",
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
            name: "SammaPix vs Canva",
            description: "Feature-by-feature comparison between SammaPix and Canva for image optimization",
            url: `${APP_URL}/vs/canva`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Primary purpose", description: "SammaPix: Image optimization | Canva: Graphic design" },
                { "@type": "ListItem", position: 2, name: "WebP conversion", description: "SammaPix: Yes, free | Canva: Not on free plan" },
                { "@type": "ListItem", position: 3, name: "No upload required", description: "SammaPix: Yes, browser-based | Canva: No, cloud storage" },
                { "@type": "ListItem", position: 4, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | Canva: No" },
                { "@type": "ListItem", position: 5, name: "Batch compression", description: "SammaPix: Yes, free up to 20 files | Canva: No dedicated compression" },
                { "@type": "ListItem", position: 6, name: "Price", description: "SammaPix: Free (Pro $9/mo) | Canva: Free (Pro $15/mo)" },
                { "@type": "ListItem", position: 7, name: "No account required", description: "SammaPix: Yes (for compression) | Canva: No" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs Canva", item: `${APP_URL}/vs/canva` },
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
                name: "Is SammaPix better than Canva?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix and Canva serve different purposes. Canva is a graphic design platform for creating social media graphics, presentations, and marketing materials. SammaPix is a specialized image optimization tool for compression, WebP conversion, and SEO-optimized renaming. If you need to design graphics, use Canva. If you need to optimize images for web publishing, use SammaPix.",
                },
              },
              {
                "@type": "Question",
                name: "Is Canva free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Canva offers a free tier with millions of templates and design elements. Canva Pro is $15 per month and unlocks premium templates, brand kits, expanded storage, and advanced export options including WebP.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that Canva can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers image optimization features that Canva does not provide: WebP conversion for free, batch processing of up to 20 images simultaneously, AI-powered image renaming and alt text generation, EXIF metadata removal for privacy, and in-browser compression with no uploads.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
