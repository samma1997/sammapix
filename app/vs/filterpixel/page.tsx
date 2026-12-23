import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Sparkles, Lock, Globe, DollarSign, Shield } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs FilterPixel: Which Photo Optimizer is Better? (2026)",
  description:
    "SammaPix vs FilterPixel: free browser-based tool vs paid server-based optimizer. Compare EXIF handling, format support, AI features, and pricing. Find the right tool for your workflow.",
  keywords: [
    "filterpixel alternative",
    "sammapix vs filterpixel",
    "filterpixel competitor",
    "free photo optimizer browser",
    "image optimizer no upload",
    "filterpixel free alternative",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/filterpixel`,
  },
  openGraph: {
    title: "SammaPix vs FilterPixel - Which Photo Optimizer is Better? (2026)",
    description:
      "FilterPixel is paid and server-based. SammaPix is free, runs in-browser, strips EXIF, renames with AI, and exports WebP. Full comparison inside.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs FilterPixel: Which Photo Optimizer is Better? (2026)",
    description:
      "SammaPix vs FilterPixel: free browser-based tool vs paid server-based optimizer. Compare EXIF handling, format support, AI features, and pricing. Find the right tool for your workflow.",
  },
};

const tableRows = [
  { feature: "Price",                        sammapix: "Free + $65/yr Pro",  filterpixel: "Paid (from $15/mo)" },
  { feature: "Browser-based (no install)",    sammapix: true,                 filterpixel: false },
  { feature: "Server-based processing",       sammapix: false,                filterpixel: true },
  { feature: "Files stay on your device",     sammapix: true,                 filterpixel: false },
  { feature: "Batch processing",              sammapix: true,                 filterpixel: true },
  { feature: "EXIF / metadata strip",         sammapix: true,                 filterpixel: false },
  { feature: "AI image renaming",             sammapix: true,                 filterpixel: false },
  { feature: "WebP export",                   sammapix: true,                 filterpixel: false },
  { feature: "JPG / PNG compression",         sammapix: true,                 filterpixel: true },
  { feature: "AI alt text generation",        sammapix: true,                 filterpixel: false },
  { feature: "Free plan available",           sammapix: true,                 filterpixel: false },
  { feature: "No account required (core)",    sammapix: true,                 filterpixel: false },
  { feature: "Bulk ZIP download",             sammapix: "Pro",                 filterpixel: "Limited" },
  { feature: "Quality control slider",        sammapix: true,                 filterpixel: false },
  { feature: "Actively maintained",           sammapix: true,                 filterpixel: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsFilterPixelPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs FilterPixel</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs FilterPixel
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          FilterPixel uploads your images to their servers and charges a monthly fee. SammaPix processes everything in your browser for free, with EXIF strip, AI rename, and WebP export built in.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want a completely free tier with no credit card</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need to strip EXIF / GPS metadata before publishing</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want AI-generated filenames and alt text for SEO</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Care about privacy, your files never leave the browser</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need WebP export alongside JPG and PNG</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">FilterPixel<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need cloud-based processing integrated with a CMS</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Prefer a server-side API for automated pipelines</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">FilterPixel</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.filterpixel} /></td>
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
              <Shield className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Server-based vs browser-based, a fundamental difference
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              FilterPixel processes images on their servers. This means your files are uploaded, stored temporarily (or permanently, depending on their policy), and processed by infrastructure you don&apos;t control. For photographers, agencies, or anyone working with confidential or proprietary images, this matters. SammaPix runs entirely in your browser using WebAssembly and the Canvas API. Your images never leave your device, not even for a second. This is not a minor technical detail; it is a structural privacy guarantee.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <DollarSign className="h-4 w-4 text-grey" strokeWidth={1.5} />
              FilterPixel requires payment: SammaPix is free to start
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              FilterPixel has no meaningful free tier. You need a paid plan to access batch optimization and full format support. SammaPix&apos;s core tools, compression, WebP conversion, EXIF removal, and resize, are completely free with no account required and no usage caps on the per-file tools. AI rename requires a free account (10 credits/day) or Pro ($65/year for 200/day). For freelancers, small agencies, and individual creators, SammaPix eliminates a recurring cost entirely.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              EXIF strip: FilterPixel doesn&apos;t offer it
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              EXIF metadata contains GPS coordinates, device information, timestamps, and sometimes even lens serial numbers. When you optimize an image with FilterPixel, that metadata is preserved in the output. SammaPix&apos;s EXIF Remover strips all metadata from JPGs and PNGs before download, entirely client-side, with zero server involvement. This is critical for photographers who publish location photos and do not want to expose where the shot was taken, or for agencies handling client images that contain sensitive device information.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Globe className="h-4 w-4 text-grey" strokeWidth={1.5} />
              WebP export: FilterPixel has limited format support
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              FilterPixel focuses on optimizing existing formats, primarily JPG and PNG, but does not offer format conversion to WebP. WebP is now supported in all major browsers and delivers 25–34% smaller file sizes than JPEG at equivalent visual quality. For anyone building websites with Core Web Vitals in mind, WebP is the default output format of choice. SammaPix converts any image to WebP in one click, in the browser, for free, no additional tools needed.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename, a feature FilterPixel has never offered
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              FilterPixel is a pure optimization tool. It shrinks file sizes, but it does not help with SEO. SammaPix uses Google Gemini to analyze each image and generate a descriptive, SEO-optimized filename and alt text. Upload <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">photo_001.jpg</code>, get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">wooden-cabin-snowy-mountain-colorado-winter.webp</code> with a full alt text description. For bloggers and content teams, this eliminates one of the most tedious parts of the publishing workflow, manually writing meaningful filenames for every image.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where FilterPixel has an edge, server-side automation
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              FilterPixel&apos;s server-based architecture can be an advantage for certain enterprise workflows, specifically, when you need to integrate image optimization into a CI/CD pipeline, a CMS upload hook, or an automated media processing system. Because it runs on their servers, it can process images without any user interaction. SammaPix requires a browser session, which makes it better suited for manual workflows. If you need to optimize thousands of images automatically via an API, FilterPixel&apos;s model fits that use case, though at a cost.
            </p>
          </div>
        </div>
      </div>

      {/* Who should switch section */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Who is switching from FilterPixel to SammaPix?</h2>
        <p className="m-0 mb-4 text-[15px] leading-[1.65] text-grey md:text-base">
          The typical FilterPixel user who moves to SammaPix is looking for one or more of the following:
        </p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-[1.6] text-ink md:text-base">
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">Cost reduction:</strong> Eliminating a $15–$30/month subscription that feels excessive for a task the browser can handle natively.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">Privacy requirements:</strong> Client contracts or internal policies that prohibit uploading images to third-party servers.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">SEO workflow:</strong> Needing to rename images with descriptive filenames and add alt text, neither of which FilterPixel provides.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">WebP adoption:</strong> Needing to serve WebP images and wanting format conversion bundled with compression in a single step.</span>
          </li>
        </ul>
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
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">A better photo optimizer, and it&apos;s free</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          No server uploads, no subscription, no account required for core tools. Start optimizing in 10 seconds.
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
            headline: "SammaPix vs FilterPixel: Which Photo Optimizer is Better? (2026)",
            description:
              "Detailed feature comparison between SammaPix and FilterPixel. Covers privacy, pricing, EXIF removal, WebP export, AI rename, and format support.",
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
            name: "SammaPix vs FilterPixel",
            description: "Feature-by-feature comparison between SammaPix and FilterPixel photo optimization tools",
            url: `${APP_URL}/vs/filterpixel`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Price", description: "SammaPix: Free + Pro $65/yr | FilterPixel: Paid from $15/mo" },
                { "@type": "ListItem", position: 2, name: "Browser-based", description: "SammaPix: Yes, files never leave device | FilterPixel: No, server-based" },
                { "@type": "ListItem", position: 3, name: "EXIF metadata strip", description: "SammaPix: Yes, client-side | FilterPixel: No" },
                { "@type": "ListItem", position: 4, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | FilterPixel: No" },
                { "@type": "ListItem", position: 5, name: "WebP export", description: "SammaPix: Yes | FilterPixel: No" },
                { "@type": "ListItem", position: 6, name: "Free plan", description: "SammaPix: Yes, core tools free forever | FilterPixel: No" },
                { "@type": "ListItem", position: 7, name: "Batch processing", description: "SammaPix: Yes, up to 20 free | FilterPixel: Yes, paid" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs FilterPixel", item: `${APP_URL}/vs/filterpixel` },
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
                name: "Is SammaPix better than FilterPixel?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix is the better choice for most users. It offers a free plan with core tools forever, processes images in your browser with no server uploads, includes AI-powered image renaming, and adds WebP conversion and EXIF removal. FilterPixel is better suited for enterprise CI/CD automation, but for manual workflows and privacy-conscious teams, SammaPix is superior and significantly cheaper.",
                },
              },
              {
                "@type": "Question",
                name: "Is FilterPixel free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "FilterPixel does not offer a free plan. Pricing starts from $15 per month for image optimization and processing services.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that FilterPixel can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers unique capabilities that FilterPixel lacks: a permanent free tier for core tools, in-browser culling with no uploads, AI-powered image renaming and alt text generation, WebP conversion, and EXIF metadata removal for privacy protection.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
