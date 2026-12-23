import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Zap, Sparkles, Lock, FileImage } from "lucide-react";
import SiteGroundBanner from "@/components/ads/SiteGroundBanner";

export const metadata: Metadata = {
  title: "SammaPix vs Photopea - Image Optimization Comparison 2026",
  description: "SammaPix vs Photopea. Photopea is a powerful free Photoshop alternative. SammaPix is the faster choice for compression, WebP conversion, and AI rename without the learning curve.",
  keywords: [
    "photopea alternative",
    "free photoshop alternative",
    "photopea vs sammapix",
    "photopea vs",
    "image compressor vs photopea",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/photopea`,
  },
  openGraph: {
    title: "SammaPix vs Photopea - Image Optimization Comparison 2026",
    description: "Photopea is a full Photoshop clone. SammaPix is the dedicated tool for compression, WebP conversion, and AI rename, no learning curve, no upload.",
    type: "website",
    url: `${APP_URL}/vs/photopea`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix vs Photopea comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs Photopea - Image Optimization Comparison 2026",
    description: "SammaPix vs Photopea. Photopea is a powerful free Photoshop alternative. SammaPix is the faster choice for compression, WebP conversion, and AI rename without the learning curve.",
  },
};

const tableRows = [
  { feature: "JPG / PNG compression", sammapix: true, photopea: "Manual export" },
  { feature: "WebP conversion", sammapix: true, photopea: "Manual export" },
  { feature: "Batch / multiple files at once", sammapix: true, photopea: false },
  { feature: "Bulk ZIP download", sammapix: "Pro", photopea: false },
  { feature: "AI-powered image renaming", sammapix: true, photopea: false },
  { feature: "AI alt text generation", sammapix: true, photopea: false },
  { feature: "Quality control slider (compression)", sammapix: true, photopea: "On export" },
  { feature: "EXIF data removal", sammapix: true, photopea: false },
  { feature: "Processes in browser (no upload)", sammapix: true, photopea: true },
  { feature: "No account required", sammapix: true, photopea: true },
  { feature: "Layers / advanced photo editing", sammapix: false, photopea: true },
  { feature: "PSD file support", sammapix: false, photopea: true },
  { feature: "Brush / selection tools", sammapix: false, photopea: true },
  { feature: "Mobile-friendly UX", sammapix: true, photopea: false },
  { feature: "Free to use", sammapix: true, photopea: "Ad-supported" },
  { feature: "Price for ad-free", sammapix: "$9/mo", photopea: "$5/mo" },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsPhotopeaPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <span>vs Photopea</span>
      </div>

      {/* Hero */}
      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs Photopea
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          Photopea is an impressive free Photoshop alternative built into the browser. But if your goal is to compress a batch of images, convert them to WebP, and rename them with AI for SEO. SammaPix does that in seconds, without the learning curve.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need to compress or convert multiple images quickly</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want AI-generated filenames and alt text for SEO</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Don&apos;t need layers or advanced photo manipulation</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Work on mobile or need a minimal, fast interface</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">Photopea<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need to edit PSD, XCF, or Sketch files in the browser</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need layers, masks, brushes, or advanced selection tools</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want a full Photoshop-like experience without paying for Adobe</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Photopea</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.photopea} /></td>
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
              Compressing in Photopea requires many manual steps
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              To compress an image in Photopea, you open the file, go to File, then Export As, choose the format, adjust quality, and save. For a single image that is manageable. For 20 product photos, you repeat those steps 20 times. SammaPix lets you drop all 20 images at once, set quality once, and download a ZIP. The workflow difference is enormous in practice.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Both are browser-based, but only SammaPix removes EXIF
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Photopea runs entirely in the browser and does not upload your files, which is excellent for privacy. SammaPix shares this approach. The difference is that SammaPix includes a dedicated EXIF Remover that strips GPS coordinates, device model, timestamps, and other metadata from your output files before download. Photopea does not offer this feature.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Sparkles className="h-4 w-4 text-ink" strokeWidth={1.5} />
              AI rename, purpose-built for SEO workflows
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              After compressing an image in Photopea, you manually type a filename in the save dialog. SammaPix can analyze each image with Google Gemini and suggest a descriptive SEO filename automatically. For content creators, bloggers, and e-commerce teams who publish dozens of images per week, this saves significant time and improves search visibility.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where Photopea wins, full image editing power
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Photopea is technically remarkable, it supports PSD, XCF, and Sketch files in the browser, with full layer support, adjustment layers, blending modes, and advanced selection tools. No image optimizer, including SammaPix, comes close. If you need to edit, retouch, or composite images, Photopea is the right choice. SammaPix is for optimizing images that are already ready to publish.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Zap className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Mobile experience: SammaPix is built for it
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Photopea&apos;s complex interface, panels, menus, toolbars, is not practical on a phone screen. SammaPix&apos;s simple drop-and-download interface works well on mobile, so you can quickly compress and convert images you&apos;ve shot on your phone without switching to a desktop.
            </p>
          </div>
        </div>
      </div>

      {/* Who should switch */}
      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">When to use SammaPix instead of Photopea</h2>
        <p className="m-0 mb-4 text-[15px] leading-[1.65] text-grey md:text-base">
          These two tools solve different problems. Use SammaPix when:
        </p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-[1.6] text-ink md:text-base">
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">Your images are already edited and ready to publish.</strong> SammaPix is the last step in your workflow, compress, convert, rename, download.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You have more than one image to process.</strong> Batch workflows in Photopea are manual and slow. SammaPix handles 20 files simultaneously.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You care about Core Web Vitals or page speed.</strong> AI rename, WebP conversion, and compression are all designed with web performance in mind.</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
            <span><strong className="text-ink">You want EXIF data removed before sharing.</strong> SammaPix strips all metadata client-side. Photopea does not.</span>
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
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Compress up to 20 images at once, free, in-browser</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
          <Link href="/tools/exif" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">EXIF Remover</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Strip GPS, device, and timestamp metadata from photos</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Ready to optimize images in seconds?</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          No Photoshop skills required. Drop, compress, convert, rename, done.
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
            headline: "SammaPix vs Photopea - Which Free Tool Should You Use for Image Optimization in 2026?",
            description: "Detailed comparison between SammaPix and Photopea for image compression, WebP conversion, and batch optimization.",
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
            name: "SammaPix vs Photopea",
            description: "Feature-by-feature comparison between SammaPix and Photopea",
            url: `${APP_URL}/vs/photopea`,
            mainEntity: {
              "@type": "ItemList",
              name: "Feature Comparison",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Batch processing", description: "SammaPix: Yes, up to 20 files | Photopea: No, one file at a time" },
                { "@type": "ListItem", position: 2, name: "AI image renaming", description: "SammaPix: Yes (Google Gemini) | Photopea: No" },
                { "@type": "ListItem", position: 3, name: "Browser-based (no upload)", description: "SammaPix: Yes | Photopea: Yes" },
                { "@type": "ListItem", position: 4, name: "EXIF metadata removal", description: "SammaPix: Yes | Photopea: No" },
                { "@type": "ListItem", position: 5, name: "Layers and photo editing", description: "SammaPix: No | Photopea: Yes" },
                { "@type": "ListItem", position: 6, name: "PSD file support", description: "SammaPix: No | Photopea: Yes" },
                { "@type": "ListItem", position: 7, name: "Mobile-friendly", description: "SammaPix: Yes | Photopea: No" },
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs Photopea", item: `${APP_URL}/vs/photopea` },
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
                name: "Is SammaPix better than Photopea?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix and Photopea serve different purposes. Photopea is a full-featured image editor with layer support, PSD files, and advanced selection tools, perfect for editing and retouching. SammaPix is a specialized optimization tool designed for the final step: batch compression, WebP conversion, AI naming, and EXIF removal before publishing. Use both together: edit in Photopea, then optimize with SammaPix.",
                },
              },
              {
                "@type": "Question",
                name: "Is Photopea free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Photopea is completely free to use with no premium version. It is supported by advertising. For a more complete image editing experience, Photopea is an excellent free alternative to Photoshop.",
                },
              },
              {
                "@type": "Question",
                name: "What can SammaPix do that Photopea can't?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "SammaPix offers optimization and publishing features that Photopea does not provide: batch processing of up to 20 images simultaneously, AI-powered image renaming and alt text generation using Google Gemini, EXIF metadata removal for privacy protection, WebP conversion for modern formats, and mobile-friendly workflow design.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
