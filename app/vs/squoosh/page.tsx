import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL, TOOL_COUNT } from "@/lib/constants";
import { Check, X, ArrowRight, Sparkles, Lock, Globe, Zap } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs Squoosh - Image Optimizer Comparison 2026",
  description: "SammaPix vs Squoosh by Google. Both free, but SammaPix adds batch processing, AI rename, WebP conversion, and privacy (no uploads).",
  keywords: [
    "squoosh alternative",
    "sammapix vs squoosh",
    "squoosh replacement",
    "image optimizer comparison",
    "google squoosh vs",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/squoosh`,
  },
  openGraph: {
    title: "SammaPix vs Squoosh - Image Optimizer Comparison 2026",
    description: "Squoosh is powerful but single-file only. SammaPix adds batch processing, AI rename, and no file upload to server.",
    type: "website",
    url: `${APP_URL}/vs/squoosh`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix vs Squoosh comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs Squoosh - Image Optimizer Comparison 2026",
    description: "SammaPix vs Squoosh by Google. Both free, but SammaPix adds batch processing, AI rename, WebP conversion, and privacy (no uploads).",
  },
};

const tableRows = [
  { feature: "Price", sammapix: "Free (Pro $9/mo)", squoosh: "Free (no Pro plan)" },
  { feature: "Tools available", sammapix: String(TOOL_COUNT), squoosh: "1 (compress/convert)" },
  { feature: "Browser-based (no upload)", sammapix: true, squoosh: true },
  { feature: "AI features (rename, alt text, sort)", sammapix: true, squoosh: false },
  { feature: "Batch processing", sammapix: "20 free / 500 Pro", squoosh: "1 file at a time" },
  { feature: "Format support", sammapix: "JPEG, PNG, WebP, HEIC, GIF, AVIF", squoosh: "JPEG, PNG, WebP, AVIF" },
  { feature: "Max file size", sammapix: "20 MB free / 50 MB Pro", squoosh: "No limit (browser RAM)" },
  { feature: "JPG / PNG / WebP compression", sammapix: true, squoosh: true },
  { feature: "AVIF support", sammapix: true, squoosh: true },
  { feature: "WebP conversion", sammapix: true, squoosh: true },
  { feature: "Bulk ZIP download", sammapix: "Pro", squoosh: false },
  { feature: "Quality slider", sammapix: true, squoosh: true },
  { feature: "Side-by-side preview", sammapix: false, squoosh: true },
  { feature: "Codec-level settings (MozJPEG, OxiPNG)", sammapix: false, squoosh: true },
  { feature: "EXIF data removal", sammapix: true, squoosh: false },
  { feature: "No account required", sammapix: true, squoosh: true },
  { feature: "Actively maintained", sammapix: true, squoosh: "Archived 2023" },
  { feature: "Mobile-friendly UX", sammapix: true, squoosh: false },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsSquooshPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs Squoosh</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs Squoosh
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          Squoosh by Google is technically impressive. But it&apos;s single-file only, was archived in 2023, and has zero AI features. Here&apos;s how they compare.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need to process multiple files at once</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want AI-generated SEO filenames and alt text</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want a tool that&apos;s actively maintained</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Work on mobile or need a simple UX</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">Squoosh<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need advanced codec settings (MozJPEG, OxiPNG, AVIF)</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want side-by-side before/after preview</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Only need to process one image at a time</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Squoosh</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.squoosh} /></td>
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
          We tested both tools with the same 5 MB JPEG photo (4000x3000px, landscape). Quality set to 80. Results:
        </p>
        <div className="overflow-x-auto border-t-2 border-ink">
          <table className="w-full border-collapse text-sm md:text-base">
            <thead>
              <tr className="border-b border-ink">
                <th className="py-3.5 pr-3 text-left text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Metric</th>
                <th className="bg-lime px-3 py-3.5 text-center text-ink font-mono text-[11px] font-bold uppercase tracking-[0.06em]">SammaPix</th>
                <th className="px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Squoosh</th>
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
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">780 KB (84% smaller)</td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">WebP output</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">624 KB (87% smaller)</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">610 KB (88% smaller)</td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">AVIF output</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">480 KB (90% smaller)</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">460 KB (91% smaller)</td>
              </tr>
              <tr className="border-b border-hair">
                <td className="py-3.5 pr-3 font-semibold text-ink">Batch 20 images?</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-ink md:text-sm">~24s total</td>
                <td className="px-3 py-3.5 text-center text-[13px] font-semibold text-grey md:text-sm">N/A (1 file at a time)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 max-w-[860px] text-[13px] leading-relaxed text-grey">
          Test performed March 2026. Both tools run in-browser. Squoosh uses MozJPEG codec. Results may vary depending on image content.
        </p>
      </div>

      {/* Verdict */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-4 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Verdict: SammaPix vs Squoosh</h2>
        <p className="m-0 mb-3 text-[15px] leading-[1.65] text-ink md:text-lg">
          <strong>SammaPix is better for</strong> batch workflows (process 20+ images at once), AI-powered renaming and alt text, EXIF removal, mobile use, and anyone who needs an actively maintained tool with {TOOL_COUNT} tools. Compression quality is comparable.
        </p>
        <p className="m-0 text-[15px] leading-[1.65] text-ink md:text-lg">
          <strong>Squoosh is better for</strong> developers who need fine-grained codec control (MozJPEG, OxiPNG, AVIF encoder settings) and a side-by-side before/after preview on a single image. However, Squoosh was archived by Google in 2023 and receives no updates.
        </p>
      </div>

      {/* Key differences */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">The key differences</h2>
        <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Globe className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Squoosh was archived by Google in 2023
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Google&apos;s Chrome team archived the Squoosh repository in late 2023. The tool still works, browser APIs haven&apos;t changed, but it receives no new features, no security updates, and no bug fixes. SammaPix is actively developed and deployed on a modern Next.js stack.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Batch processing: Squoosh only does one file at a time
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Squoosh is designed as a single-image editor with a detailed before/after view. SammaPix is designed for batch workflows, drop 20 images at once, compress and convert them all, download a ZIP. For content creators and developers, this is a significant practical difference.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI features: Squoosh has none
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              SammaPix uses Google Gemini to analyze images and generate SEO-optimized filenames and alt text. Upload <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">DSC_1042.jpg</code>, get back <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">sunset-amalfi-coast-italy.webp</code> with a full alt text description. Squoosh has no AI features and no plans to add them.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where Squoosh wins, codec control
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Squoosh exposes low-level codec settings: MozJPEG chroma subsampling, OxiPNG filter strategies, AVIF encoder settings. If you&apos;re a developer who needs to squeeze every byte and tune codec-level parameters, Squoosh&apos;s advanced controls are unmatched. SammaPix focuses on the 95% use case: good quality, small size, fast workflow.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              EXIF removal, a privacy feature Squoosh skips
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Squoosh preserves EXIF metadata in your output files. That metadata contains GPS coordinates, device model, lens info, and timestamps. For photographers who publish images to the web, this can be a significant privacy leak, especially if you photograph from home or work locations. SammaPix&apos;s EXIF Remover strips all metadata client-side before you download the file. No server needed, no data sent anywhere.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Price, both free, but SammaPix has a Pro tier for power users
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Squoosh is completely free with no plans or tiers, it&apos;s a Google open-source project. SammaPix is also free for core tools, with a Pro plan at $65/year that adds batches of 500 files, 200 AI actions a day, ZIP download, and no ads. For most users, both tools are free. The difference is that SammaPix is actively evolving its feature set, while Squoosh is archived and frozen.
            </p>
          </div>
        </div>
      </div>

      {/* Who should switch */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Who should switch from Squoosh to SammaPix?</h2>
        <p className="m-0 mb-4 text-[15px] leading-[1.65] text-grey md:text-base">
          Squoosh is not going away, it still works. But it is no longer maintained, and it has never supported batch workflows or AI features. You should consider switching if:
        </p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-[1.6] text-ink md:text-base">
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You process more than one image at a time.</strong> Squoosh&apos;s one-file-at-a-time design becomes painful fast when you have 20+ images to optimize for a blog post or product launch.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You publish to a website and care about SEO.</strong> AI rename generates descriptive filenames and alt text that Squoosh cannot produce.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You want EXIF data removed.</strong> Squoosh outputs files with full metadata intact.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You need a tool that will receive updates.</strong> Squoosh was archived by Google in 2023. SammaPix ships new features regularly.</span>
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
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Need batch processing + AI rename?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          SammaPix handles up to 20 files at once, free, no signup for compression.
        </p>
        <Link href="/">
          <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-lime text-ink hover:bg-white">
            Open SammaPix
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </Link>
      </div>

      {/* Related tools and pages */}
      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Try SammaPix tools</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <Link href="/tools/compress" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">Compress Images</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">JPG, PNG, WebP with quality slider</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
          <Link href="/tools/ai-rename" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">AI Rename</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Squoosh feature exclusive: AI filenames</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
          <Link href="/tools/resizepack" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">Batch Resize</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Resize multiple images at once</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
        </div>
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
            headline: "SammaPix vs Squoosh - Which Image Optimizer Should You Use in 2026?",
            description: "Detailed feature comparison between SammaPix and Squoosh image optimization tools.",
            author: { "@type": "Person", name: "Luca Sammarco" },
            publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
            datePublished: "2026-03-05",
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
            name: "SammaPix vs Squoosh",
            description: "Feature-by-feature comparison between SammaPix and Squoosh",
            url: `${APP_URL}/vs/squoosh`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", "position": 1, name: "Price", description: "SammaPix: Free (Pro $9/mo) | Squoosh: Free (no Pro plan)" },
                { "@type": "ListItem", "position": 2, name: "Tools available", description: `SammaPix: ${TOOL_COUNT} tools | Squoosh: 1 (compress/convert)` },
                { "@type": "ListItem", "position": 3, name: "Browser-based (no upload)", description: "SammaPix: Yes | Squoosh: Yes — both process in-browser" },
                { "@type": "ListItem", "position": 4, name: "AI features", description: "SammaPix: Yes (AI rename, alt text, smart sort via Google Gemini) | Squoosh: No AI features" },
                { "@type": "ListItem", "position": 5, name: "Batch processing", description: "SammaPix: 20 free / 500 Pro | Squoosh: 1 file at a time only" },
                { "@type": "ListItem", "position": 6, name: "Format support", description: "SammaPix: JPEG, PNG, WebP, HEIC, GIF, AVIF | Squoosh: JPEG, PNG, WebP, AVIF" },
                { "@type": "ListItem", "position": 7, name: "Max file size", description: "SammaPix: 20 MB free / 50 MB Pro | Squoosh: No limit (browser RAM)" },
                { "@type": "ListItem", "position": 8, name: "Compression benchmark", description: "5 MB JPEG test at quality 80: SammaPix 812 KB | Squoosh 780 KB (MozJPEG). WebP: SammaPix 624 KB | Squoosh 610 KB. Very similar results." },
                { "@type": "ListItem", "position": 9, name: "Actively maintained", description: "SammaPix: Yes, actively developed | Squoosh: Archived by Google in 2023, no updates" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs Squoosh", item: `${APP_URL}/vs/squoosh` },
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
                name: "Is SammaPix better than Squoosh?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix and Squoosh are both excellent free image optimizers that process images entirely in your browser. However, SammaPix offers more modern features including batch processing, AI-powered image renaming, and continuous updates. Squoosh was archived by Google in 2023, while SammaPix is actively maintained and regularly improved.",
                },
              },
              {
                "@type": "Question",
                name: "Is Squoosh free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, Squoosh by Google is completely free and has no premium plans. However, it is no longer maintained - Google archived the project in 2023.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that Squoosh can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: `SammaPix offers ${TOOL_COUNT} tools vs Squoosh's single compress/convert tool. Key features Squoosh lacks: batch processing of 20+ files at once with ZIP download, AI-powered image renaming and alt text generation via Google Gemini, EXIF metadata removal for privacy, HEIC and GIF support, mobile-friendly interface, and active maintenance (Squoosh was archived in 2023).`,
                },
              },
              {
                "@type": "Question",
                name: "Is Squoosh still maintained?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Google's Chrome team archived the Squoosh repository in late 2023. The tool still works in your browser, but it receives no new features, security patches, or bug fixes. SammaPix is actively developed and ships new features regularly.",
                },
              },
              {
                "@type": "Question",
                name: "Does Squoosh support batch processing?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Squoosh only processes one image at a time. If you need to compress or convert multiple images, SammaPix supports batch processing of up to 20 files on the free plan and 500 files on Pro, with bulk ZIP download.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
