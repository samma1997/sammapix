import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Sparkles, Lock, Globe, DollarSign, Camera } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs VSCO: Best Photo Editor for Travel Photographers (2026)",
  description:
    "SammaPix vs VSCO: honest comparison for travel photographers. Free browser-based tool vs paid mobile app. Batch processing, EXIF removal, AI rename, WebP export, all compared.",
  keywords: [
    "vsco alternative free",
    "sammapix vs vsco",
    "vsco competitor",
    "free photo editor for travel",
    "vsco without subscription",
    "browser photo editor",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/vsco`,
  },
  openGraph: {
    title: "SammaPix vs VSCO - Best Photo Editor for Travel Photographers (2026)",
    description:
      "VSCO costs $19.99/year and is mobile-only. SammaPix is free, browser-based, and built for batch workflows. See the full comparison.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs VSCO: Best Photo Editor for Travel Photographers (2026)",
    description:
      "SammaPix vs VSCO: honest comparison for travel photographers. Free browser-based tool vs paid mobile app. Batch processing, EXIF removal, AI rename, WebP export, all compared.",
  },
};

const tableRows = [
  { feature: "Price",                       sammapix: "Free + $65/yr Pro",  vsco: "$19.99/year" },
  { feature: "Browser-based (no install)",   sammapix: true,                 vsco: false },
  { feature: "Mobile app",                   sammapix: false,                vsco: true },
  { feature: "Batch processing",             sammapix: true,                 vsco: false },
  { feature: "EXIF / metadata strip",        sammapix: true,                 vsco: false },
  { feature: "AI image renaming",            sammapix: true,                 vsco: false },
  { feature: "WebP export",                  sammapix: true,                 vsco: false },
  { feature: "Film presets / filters",       sammapix: true,                 vsco: true },
  { feature: "No upload for film filters",     sammapix: true,                 vsco: false },
  { feature: "Free plan available",          sammapix: true,                 vsco: "Limited trial" },
  { feature: "Bulk ZIP download",            sammapix: "Pro",                 vsco: false },
  { feature: "SEO alt text generation",      sammapix: true,                 vsco: false },
  { feature: "Desktop-friendly UX",          sammapix: true,                 vsco: false },
  { feature: "Image compression",            sammapix: true,                 vsco: false },
  { feature: "No account required (core)",   sammapix: true,                 vsco: false },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsVscoPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs VSCO</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs VSCO
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          VSCO is a beautiful mobile photo editor. SammaPix is a free, browser-based workflow tool. For travel photographers who need to export, compress, rename, and publish photos fast, they solve very different problems.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/">
            <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-ink text-white hover:bg-lime hover:text-ink">
              Try SammaPix free
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </Link>
          <Link href="/pricing">
            <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-white text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-lime">
              See pricing
            </button>
          </Link>
        </div>
      </div>

      {/* Quick verdict */}
      <div className="mb-14 grid shadow-[0_0_0_2px_#0A0A0A] md:mb-20 md:grid-cols-2">
        <div className="bg-lime p-6 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">SammaPix<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need to process dozens of photos after a trip</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want WebP export for fast-loading travel blogs</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need AI-generated SEO filenames and alt text</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want to strip GPS/EXIF data before publishing</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Work on a laptop and prefer a browser tool</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">VSCO<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Edit photos on your phone and share to Instagram</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Love VSCO&apos;s curated film presets for aesthetic editing</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want a community feed and social discovery</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">VSCO</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.vsco} /></td>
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
              VSCO is a mobile app: SammaPix is a browser tool
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              VSCO lives on your phone. It&apos;s great for on-the-go editing and sharing directly to Instagram or the VSCO community feed. SammaPix runs in any desktop or mobile browser, no download, no install. When you get home from a trip with 80 RAW exports and need to optimize them for your travel blog, a browser-based batch tool is the right choice. These two tools genuinely serve different moments in a photographer&apos;s workflow.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Camera className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Batch processing: VSCO doesn&apos;t have it
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              VSCO is designed for one photo at a time. You can copy and paste settings between photos, but there&apos;s no true batch processing or bulk export. SammaPix lets you drop up to 20 images at once (free plan) or 500 on Pro, compress them all, convert to WebP, rename with AI, and download a ZIP, in one session. For travel photographers publishing to WordPress or a static site, this difference alone saves hours per week.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              EXIF removal, strip GPS before you publish
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Every photo from your camera or phone embeds GPS coordinates, device model, and timestamp in the EXIF metadata. When you publish those photos to your travel blog, that data is public. VSCO does not offer EXIF stripping. SammaPix removes all metadata client-side, your files never leave your browser, and you get clean, private images ready to publish. This is especially valuable for travel photographers who photograph sensitive locations or want to protect their home coordinates.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename, from IMG_4829.jpg to lisbon-sunset-alfama-rooftop.webp
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Search engines cannot see images, they read filenames and alt text. A file named <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">IMG_4829.jpg</code> contributes nothing to your SEO. SammaPix uses Google Gemini to analyze each image and generate a descriptive, keyword-rich filename and alt text automatically. Upload your Lisbon trip photos, get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">lisbon-sunset-alfama-rooftop-golden-hour.webp</code> with a full alt description. VSCO has no SEO features whatsoever, it&apos;s not built for web publishing.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <DollarSign className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Price: SammaPix free plan vs VSCO subscription
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              VSCO requires a paid subscription ($19.99/year) to access its full preset library and features. There is a very limited free tier, but most of what makes VSCO appealing, the X-Series and A-Series film presets, requires payment. SammaPix&apos;s core tools (compress, convert to WebP, EXIF remover, resize) are completely free with no account required. AI rename and batch above 20 files require either a free account or Pro ($65/year). For travel bloggers on a budget, SammaPix is the obvious choice for the optimization workflow.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where VSCO genuinely wins, mobile editing and film aesthetics
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              VSCO&apos;s film presets are exceptional. The A4, A6, HB1, and HB2 presets replicate analog film grain, color shifts, and fading in ways that are difficult to match elsewhere. If you want to give your travel photos a warm, film-inspired look and share them on Instagram, VSCO is one of the best tools available. The two tools actually complement each other: edit and style in VSCO on mobile, then bring your exports into SammaPix on desktop to optimize, rename, and publish.
            </p>
          </div>
        </div>
      </div>

      {/* Use case section */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">The travel photographer&apos;s workflow</h2>
        <p className="m-0 mb-4 text-[15px] leading-[1.65] text-grey md:text-base">
          Most travel photographers who use VSCO also need a separate tool for web publishing. Here&apos;s a workflow that combines the best of both:
        </p>
        <ol className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.6] text-ink md:text-base">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-lime font-mono text-xs font-bold text-ink">1</span>
            <span>Shoot on your camera or phone. Import to VSCO for color grading and film preset styling.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-lime font-mono text-xs font-bold text-ink">2</span>
            <span>Export full-resolution JPGs from VSCO to your desktop.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-lime font-mono text-xs font-bold text-ink">3</span>
            <span>Drop all photos into SammaPix. Enable EXIF strip, convert to WebP, run AI rename.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-lime font-mono text-xs font-bold text-ink">4</span>
            <span>Download ZIP and upload directly to WordPress, Webflow, or your static site generator.</span>
          </li>
        </ol>
        <p className="m-0 mt-4 text-[15px] leading-[1.65] text-grey md:text-base">
          This workflow takes about 3 minutes for a full batch. No manual renaming, no Photoshop export settings, no server uploads.
        </p>
      </div>

      {/* Internal links */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Explore SammaPix tools</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <Link href="/tools" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">All tools</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Compress, convert, rename, resize, EXIF strip</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
          <Link href="/pricing" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">Pricing</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Free to use. Pro at $65/year for power users</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Optimize your travel photos in minutes</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          Batch compress, convert to WebP, strip EXIF, and rename with AI, all in the browser, all free.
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
            headline: "SammaPix vs VSCO: Best Photo Editor for Travel Photographers (2026)",
            description:
              "Detailed feature comparison between SammaPix and VSCO for travel photographers. Covers batch processing, EXIF removal, AI rename, WebP export, and pricing.",
            author: { "@type": "Person", name: "Luca Sammarco" },
            publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
            datePublished: "2026-03-08",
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
            name: "SammaPix vs VSCO",
            description: "Feature-by-feature comparison between SammaPix and VSCO photo editing tools",
            url: `${APP_URL}/vs/vsco`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Price", description: "SammaPix: Free + Pro $65/yr | VSCO: $19.99/year" },
                { "@type": "ListItem", position: 2, name: "Browser-based", description: "SammaPix: Yes, no install required | VSCO: No, mobile app only" },
                { "@type": "ListItem", position: 3, name: "Batch processing", description: "SammaPix: Yes, up to 20 files free | VSCO: No" },
                { "@type": "ListItem", position: 4, name: "EXIF metadata strip", description: "SammaPix: Yes, client-side | VSCO: No" },
                { "@type": "ListItem", position: 5, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | VSCO: No" },
                { "@type": "ListItem", position: 6, name: "WebP export", description: "SammaPix: Yes | VSCO: No" },
                { "@type": "ListItem", position: 7, name: "Film presets", description: "SammaPix: Yes | VSCO: Yes, core strength" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs VSCO", item: `${APP_URL}/vs/vsco` },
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
                name: "Is SammaPix better than VSCO?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix and VSCO serve different purposes. VSCO is a mobile photo editing app with beautiful film presets for creative editing, while SammaPix is a web-based optimization tool for batch compression, WebP conversion, and SEO-optimized renaming. For travel photographers, using both tools together creates an ideal workflow: edit in VSCO for creative aesthetics, then optimize and publish with SammaPix.",
                },
              },
              {
                "@type": "Question",
                name: "Is VSCO free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "VSCO offers a limited free tier with basic editing features. The full VSCO experience including the X-Series and A-Series film presets requires a paid subscription at $19.99 per year.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that VSCO can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers optimization and publishing features that VSCO cannot provide: batch processing of multiple files simultaneously, AI-powered image renaming and alt text generation, WebP conversion for modern formats, EXIF metadata removal for privacy, and in-browser film filters with no uploads.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
