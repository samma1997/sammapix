import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, APP_NAME } from "@/lib/constants";
import { getAllTargets } from "@/lib/compress-targets";

export const metadata: Metadata = {
  title: `Compress Image to Exact File Size — Free Online | ${APP_NAME}`,
  description:
    "Compress images to exact file sizes — 20KB, 50KB, 100KB, 200KB, 500KB, 1MB, 2MB and more. Free, browser-based, private. Your images never leave your device.",
  keywords: [
    "compress image to specific size",
    "reduce image size to kb",
    "image compressor to exact size",
  ],
  alternates: {
    canonical: `${APP_URL}/compress-to`,
    languages: {
      en: `${APP_URL}/compress-to`,
      it: `${APP_URL}/it/comprimi-a-dimensione`,
      "x-default": `${APP_URL}/compress-to`,
    },
  },
  openGraph: {
    title: `Compress Image to Exact File Size | ${APP_NAME}`,
    description:
      "Compress images to exact file sizes — 20KB, 50KB, 100KB, 200KB, 500KB, 1MB, 2MB and more. 100% browser-based — no upload, no signup, no cost.",
    type: "website",
    url: `${APP_URL}/compress-to`,
    siteName: APP_NAME,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Compress Image to Exact Size — ${APP_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Compress Image to Exact File Size — Free Online | ${APP_NAME}`,
    description:
      "Compress images to exact file sizes — 20KB, 50KB, 100KB, 200KB, 500KB, 1MB, 2MB and more. Free, browser-based, private. Your images never leave your device.",
  },
};

// Short blurbs per target. The list itself is derived from getAllTargets()
// (lib/compress-targets.ts) so every new size appears here automatically —
// no more orphan pages when targets are added.
const DESCRIPTIONS: Record<string, string> = {
  "1kb": "Compress to 1 KB for tracking pixels and sprite tiles.",
  "2kb": "Compress to 2 KB for tiny favicons and notification badges.",
  "3kb": "Compress to 3 KB for micro-thumbnails and favicons.",
  "5kb": "Compress to 5 KB for email icons and tiny web assets.",
  "8kb": "Compress to 8 KB for small thumbnails and badges.",
  "10kb": "Compress to 10 KB for web thumbnails and avatars.",
  "15kb": "Compress to 15 KB for small product thumbnails.",
  "20kb": "Compress to 20 KB for exam forms and signature uploads.",
  "25kb": "Compress to 25 KB for government document uploads.",
  "30kb": "Compress to 30 KB for exam signature requirements.",
  "35kb": "Compress to 35 KB for SSC, UPSC, and IBPS exam photos.",
  "40kb": "Compress to 40 KB for application form photos.",
  "45kb": "Compress to 45 KB for exam photos and signature uploads.",
  "50kb": "Compress to 50 KB for JEE, NEET, and exam applications.",
  "60kb": "Compress to 60 KB for profile photos and document scans.",
  "70kb": "Compress to 70 KB for sharp avatars and blog thumbnails.",
  "80kb": "Compress to 80 KB for web cards and OpenGraph previews.",
  "100kb": "Compress to 100 KB for passport and ID photo uploads.",
  "150kb": "Compress to 150 KB for crisp blog and social images.",
  "200kb": "Compress to 200 KB for visa and government form uploads.",
  "250kb": "Compress to 250 KB for blog heroes and editorial photos.",
  "300kb": "Compress to 300 KB for certificate and document scans.",
  "400kb": "Compress to 400 KB for portfolios and presentation slides.",
  "500kb": "Compress to 500 KB for high-quality web images.",
  "700kb": "Compress to 700 KB for full-screen heroes and galleries.",
  "1mb": "Compress to 1 MB for email attachments and sharing.",
  "2mb": "Compress to 2 MB for LMS uploads and presentations.",
  "3mb": "Compress to 3 MB for print proofs and upload limits.",
  "5mb": "Compress to 5 MB for archival photos and large prints.",
};

const SIZES = getAllTargets()
  .slice()
  .sort((a, b) => a.sizeBytes - b.sizeBytes)
  .map((t) => ({
    slug: t.slug,
    label: t.sizeLabel,
    description: DESCRIPTIONS[t.slug] ?? `Compress images to exactly ${t.sizeLabel}.`,
  }));

export default function CompressToIndexPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 text-ink md:px-14 md:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        <Link href="/" className="hover:text-[#525252] transition-colors">
          {APP_NAME}
        </Link>
        <span>/</span>
        <span className="text-[#525252]">Compress To</span>
      </nav>

      <h1 className="mb-4 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
        Compress Image to Exact File Size
      </h1>
      <p className="mb-10 max-w-[720px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
        Compress images to exact file sizes for free. All processing happens inside your browser — your images never leave your device.
      </p>

      {/* JSON-LD BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${APP_URL}`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Compress To",
                item: `${APP_URL}/compress-to`,
              },
            ],
          }),
        }}
      />

      {/* JSON-LD CollectionPage + ItemList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Compress Image to Exact File Size",
            description:
              "Compress images to exact file sizes — 20KB, 50KB, 100KB, 200KB, 500KB, 1MB, 2MB and more. Free, browser-based, private.",
            url: `${APP_URL}/compress-to`,
            publisher: {
              "@type": "Organization",
              name: APP_NAME,
              url: APP_URL,
            },
            mainEntity: {
              "@type": "ItemList",
              name: "Image Compression Sizes",
              numberOfItems: SIZES.length,
              itemListElement: SIZES.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `Compress to ${s.label}`,
                url: `${APP_URL}/compress-to/${s.slug}`,
                description: s.description,
              })),
            },
          }),
        }}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SIZES.map(({ slug, label, description }) => (
          <Link
            key={slug}
            href={`/compress-to/${slug}`}
            className="group rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[16px] font-bold">
                {label}
              </p>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#A3A3A3] group-hover:text-[#525252] dark:group-hover:text-[#A3A3A3] transition-colors"
                strokeWidth={1.5}
              />
            </div>
            <p className="text-[13px] leading-relaxed text-grey">{description}</p>
          </Link>
        ))}
      </div>

      {/* ── Explore more ── */}
      <div className="mt-12 pt-8 border-t-[1.5px] border-ink">
        <h2 className="mb-4 font-display text-[24px] font-bold tracking-[-0.04em] md:text-[30px]">Explore more</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { name: "Resize for platforms", href: "/resize" },
            { name: "Convert formats", href: "/convert" },
            { name: "Optimize for CMS", href: "/optimize-for" },
            { name: "Image size guides", href: "/image-size" },
            { name: "Passport photos", href: "/passport-photo" },
          ].map(l => (
            <Link key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper text-[#525252] hover:border-[#A3A3A3] hover:text-[#171717] dark:text-[#E5E5E5] bg-white dark:bg-[#1E1E1E] transition-colors">
              {l.name} <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
