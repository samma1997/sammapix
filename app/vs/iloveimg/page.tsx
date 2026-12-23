import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL, TOOL_COUNT } from "@/lib/constants";
import { Check, X, ArrowRight, Zap, Sparkles, Lock } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs iLoveIMG - Which Image Tool Suite is Better in 2026?",
  description:
    "SammaPix vs iLoveIMG: compare privacy, AI features, batch processing, and free plan limits. Find the best free image optimizer for your needs.",
  keywords: [
    "iloveimg alternative",
    "sammapix vs iloveimg",
    "iloveimg replacement",
    "free image optimizer comparison",
    "browser image optimizer",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/iloveimg`,
  },
  openGraph: {
    title: "SammaPix vs iLoveIMG - Honest Comparison 2026",
    description:
      "iLoveIMG uploads your files to remote servers and has no AI features. SammaPix keeps everything private. See the full comparison.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs iLoveIMG - Which Image Tool Suite is Better in 2026?",
    description:
      "SammaPix vs iLoveIMG: compare privacy, AI features, batch processing, and free plan limits. Find the best free image optimizer for your needs.",
  },
};

const tableRows: { feature: string; sammapix: boolean | string; iloveimg: boolean | string }[] = [
  { feature: "Price", sammapix: "Free (Pro $9/mo)", iloveimg: "Free (Premium $4/mo)" },
  { feature: "Tools available", sammapix: String(TOOL_COUNT), iloveimg: "30+ (image + PDF)" },
  { feature: "Browser-based (no upload)", sammapix: true, iloveimg: false },
  { feature: "AI features (rename, alt text, sort)", sammapix: true, iloveimg: false },
  { feature: "Batch processing", sammapix: "20 free / 500 Pro", iloveimg: "200 MB free / 4 GB Premium" },
  { feature: "Format support", sammapix: "JPEG, PNG, WebP, HEIC, GIF, AVIF", iloveimg: "JPEG, PNG, GIF, SVG, WebP" },
  { feature: "Max file size", sammapix: "20 MB free / 50 MB Pro", iloveimg: "200 MB total free / 4 GB Premium" },
  { feature: "File privacy (client-side)", sammapix: true, iloveimg: false },
  { feature: "EXIF metadata removal", sammapix: true, iloveimg: false },
  { feature: "WebP conversion", sammapix: true, iloveimg: true },
  { feature: "ZIP download", sammapix: true, iloveimg: true },
  { feature: "No account required", sammapix: true, iloveimg: true },
  { feature: "Resize tool", sammapix: true, iloveimg: true },
  { feature: "Crop tool", sammapix: false, iloveimg: true },
  { feature: "Watermark tool", sammapix: false, iloveimg: true },
  { feature: "Photo editor", sammapix: false, iloveimg: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsILoveImgPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs iLoveIMG</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs iLoveIMG
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          iLoveIMG is a popular multi-tool suite, but it uploads files to remote servers, has a 200 MB free limit, and no AI features. Here&apos;s the full comparison.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Privacy matters, you don&apos;t want files uploaded to a server</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need AI-generated SEO filenames and alt text</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want EXIF/GPS metadata removal</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want faster processing (client-side is instant)</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">iLoveIMG<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need a full suite of image tools (resize, crop, watermark)</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want to edit images as well as compress them</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Work with very large files over 20 MB</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">iLoveIMG</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.iloveimg} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Real-world compression benchmark */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">Real-world compression test</h2>
        <p className="m-0 mb-4 text-[15px] leading-[1.65] text-grey md:text-base">
          We tested both tools with the same 5 MB JPEG photo (4000x3000px, landscape). Results:
        </p>
        <div className="overflow-x-auto border-t-2 border-ink">
          <table className="w-full border-collapse text-sm md:text-base">
            <thead>
              <tr className="border-b border-ink">
                <th className="py-3.5 pr-3 text-left text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Metric</th>
                <th className="bg-lime px-3 py-3.5 text-center text-ink font-mono text-[11px] font-bold uppercase tracking-[0.06em]">SammaPix</th>
                <th className="px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">iLoveIMG</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">Original file</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">5.0 MB JPEG</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">5.0 MB JPEG</td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">Compressed JPEG output</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">812 KB (84% smaller)</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">920 KB (82% smaller)</td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">WebP output</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">624 KB (87% smaller)</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">710 KB (86% smaller)</td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">Processing time</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">~1.2s (in-browser)</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">~4.8s (upload + server)</td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">File uploaded to server?</td>
                <td className="px-3 py-3.5 text-center"><Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} /><span className="text-[13px] font-semibold text-ink md:text-sm">No</span></td>
                <td className="px-3 py-3.5 text-center"><X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} /><span className="text-[13px] font-semibold text-grey md:text-sm">Yes</span></td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">EXIF metadata stripped?</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">Yes (automatic)</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-grey md:text-sm">No</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 max-w-[860px] text-[13px] leading-relaxed text-grey">
          Test performed March 2026. SammaPix quality set to 80. iLoveIMG uses automatic quality. Results may vary depending on image content.
        </p>
      </div>

      {/* Verdict */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-4 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Verdict: SammaPix vs iLoveIMG</h2>
        <p className="m-0 mb-3 text-[15px] leading-[1.65] text-ink md:text-lg">
          <strong>SammaPix is better for</strong> users who care about privacy (files never leave the browser), need AI-powered renaming and alt text for SEO, want EXIF metadata removal, and prefer faster client-side processing. SammaPix compresses slightly more (84% vs 82% on JPEG) and is 4x faster because nothing is uploaded.
        </p>
        <p className="m-0 text-[15px] leading-[1.65] text-ink md:text-lg">
          <strong>iLoveIMG is better for</strong> users who need a full editing suite (crop, watermark, rotate, meme generator) and don&apos;t mind uploading files to a server. iLoveIMG offers 30+ tools including PDF conversion, which SammaPix does not.
        </p>
      </div>

      {/* Key differences */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">The key differences</h2>
        <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              File privacy, iLoveIMG uploads your files to their servers
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              iLoveIMG transmits every image you process to their remote servers. While they state files are deleted after a few hours, your data still travels across the internet. SammaPix compresses and converts everything locally using WebAssembly and the Canvas API- your files never leave your device, making it the only truly private option.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI features, iLoveIMG has zero AI capabilities
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              SammaPix uses Google Gemini to analyze each image and generate an SEO-optimized filename and alt text. Upload <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">DSC_0387.jpg</code>, get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">fresh-avocado-toast-sourdough-breakfast.webp</code>, automatically. iLoveIMG has no AI features at all; it is purely a manual tool.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              EXIF removal, iLoveIMG doesn&apos;t offer it
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Photos taken with smartphones embed GPS coordinates, device model, date, and other metadata directly in the file. SammaPix strips all EXIF data before download, protecting your privacy and reducing file size. iLoveIMG has no EXIF removal feature, so any metadata in your original file stays in the exported image.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where iLoveIMG wins, full editing suite
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              iLoveIMG is a comprehensive image toolbox offering resize, crop, rotate, watermark, add text, meme generator, and more. If you need to edit images in addition to compressing them, and you&apos;re not concerned about server-side processing, iLoveIMG provides a much broader range of tools than SammaPix currently offers.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Need private, AI-powered image optimization?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          SammaPix keeps your files in the browser and renames them with AI. Free, no signup for compression.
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
            headline: "SammaPix vs iLoveIMG - Which Image Tool Suite is Better in 2026?",
            description:
              "SammaPix vs iLoveIMG: compare privacy, AI features, batch processing, and free plan limits.",
            author: { "@type": "Person", name: "Luca Sammarco" },
            publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
            datePublished: "2026-03-06",
            dateModified: "2026-03-28",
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
            name: "SammaPix vs iLoveIMG",
            description: "Feature-by-feature comparison between SammaPix and iLoveIMG",
            url: `${APP_URL}/vs/iloveimg`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", "position": 1, name: "Price", description: "SammaPix: Free (Pro $9/mo) | iLoveIMG: Free (Premium $4/mo)" },
                { "@type": "ListItem", "position": 2, name: "Tools available", description: `SammaPix: ${TOOL_COUNT} image, PDF, video and archive tools | iLoveIMG: 30+ image and PDF tools` },
                { "@type": "ListItem", "position": 3, name: "Browser-based (no upload)", description: "SammaPix: Yes, browser-based, files never leave device | iLoveIMG: No, uploads to server" },
                { "@type": "ListItem", "position": 4, name: "AI features", description: "SammaPix: Yes (AI rename, alt text, smart sort via Google Gemini) | iLoveIMG: No AI features" },
                { "@type": "ListItem", "position": 5, name: "Batch processing", description: "SammaPix: 20 free / 500 Pro | iLoveIMG: 200 MB free / 4 GB Premium" },
                { "@type": "ListItem", "position": 6, name: "Format support", description: "SammaPix: JPEG, PNG, WebP, HEIC, GIF, AVIF | iLoveIMG: JPEG, PNG, GIF, SVG, WebP" },
                { "@type": "ListItem", "position": 7, name: "Max file size", description: "SammaPix: 20 MB free / 50 MB Pro | iLoveIMG: 200 MB total free / 4 GB Premium" },
                { "@type": "ListItem", "position": 8, name: "Compression benchmark", description: "5 MB JPEG test: SammaPix 812 KB (84% reduction) | iLoveIMG 920 KB (82% reduction). SammaPix is faster (1.2s vs 4.8s) because it processes locally." },
                { "@type": "ListItem", "position": 9, name: "File privacy", description: "SammaPix: Files never leave your browser | iLoveIMG: Files uploaded to remote servers" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs iLoveIMG", item: `${APP_URL}/vs/iloveimg` },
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
                name: "Is SammaPix better than iLoveIMG?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Both are powerful image tool suites, but SammaPix excels in privacy and AI features. SammaPix processes all images in your browser with no server uploads, includes AI-powered image renaming, and removes EXIF metadata for privacy. iLoveIMG uploads images to their servers and lacks AI features, but offers more image editing tools.",
                },
              },
              {
                "@type": "Question",
                name: "Is iLoveIMG free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, iLoveIMG has a free tier with basic image tools including compression, conversion, and editing. Pro plans are available for users who need more features and higher processing speeds.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that iLoveIMG can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers unique privacy and AI features: in-browser compression with no uploads, AI-powered image renaming and alt text generation via Google Gemini, EXIF/GPS metadata removal, HEIC and AVIF format support, and quality control sliders. In compression tests, SammaPix produces smaller files (812 KB vs 920 KB on a 5 MB JPEG) and processes 4x faster because nothing is uploaded.",
                },
              },
              {
                "@type": "Question",
                name: "Is iLoveIMG safe to use?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "iLoveIMG uploads your images to their servers for processing. They state files are deleted after a few hours, but your data still travels across the internet. If you work with private, confidential, or client images, SammaPix is a safer alternative because it processes everything locally in your browser — your files never leave your device.",
                },
              },
              {
                "@type": "Question",
                name: "Does iLoveIMG have AI features?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. iLoveIMG has no AI features. SammaPix uses Google Gemini AI to automatically rename images with SEO-optimized filenames, generate descriptive alt text, and intelligently sort photos — features iLoveIMG does not offer.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
