import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { Crumbs } from "@/components/seo/SeoParts";
import { APP_URL, TOOL_COUNT, MAX_FILES_FREE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "SammaPix vs Competitors: Honest Free Image Tool Comparisons",
  description:
    "See how SammaPix compares to TinyPNG, Squoosh, Canva, iLoveIMG, and 10 other image tools. Unbiased feature-by-feature comparisons with privacy, speed, and quality analysis.",
  alternates: { canonical: `${APP_URL}/vs` },
  keywords: [
    "tinypng alternative",
    "squoosh alternative",
    "free image compressor comparison",
    "best image optimizer",
    "sammapix vs",
  ],
  openGraph: {
    title: "SammaPix vs Competitors: Honest Comparisons",
    description:
      "Feature-by-feature comparisons of SammaPix against 14 popular image tools.",
    url: `${APP_URL}/vs`,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs Competitors: Honest Free Image Tool Comparisons",
    description:
      "See how SammaPix compares to TinyPNG, Squoosh, Canva, iLoveIMG, and 10 other image tools. Unbiased feature-by-feature comparisons with privacy, speed, and quality analysis.",
  },
};

const competitors = [
  {
    slug: "cloudinary",
    name: "Cloudinary",
    tagline: "Media CDN with a monthly plan",
    highlight:
      "SammaPix is pay-as-you-go and MCP-native for AI agents. Cloudinary needs a plan",
    category: "API / CDN",
  },
  {
    slug: "imgix",
    name: "imgix",
    tagline: "Real-time image CDN",
    highlight:
      "SammaPix processes on demand with no bandwidth billing. imgix bills delivery",
    category: "API / CDN",
  },
  {
    slug: "tinypng",
    name: "TinyPNG",
    tagline: "The most popular image compressor",
    highlight:
      "SammaPix processes locally. TinyPNG uploads to their servers",
    category: "Compression",
  },
  {
    slug: "squoosh",
    name: "Squoosh",
    tagline: "Google's image optimizer",
    highlight:
      "SammaPix handles batch processing. Squoosh is single-file only",
    category: "Compression",
  },
  {
    slug: "canva",
    name: "Canva",
    tagline: "Design platform with compression",
    highlight:
      "SammaPix is purpose-built for optimization, no account needed",
    category: "Design",
  },
  {
    slug: "shortpixel",
    name: "ShortPixel",
    tagline: "WordPress image optimizer",
    highlight:
      "SammaPix is free with no monthly limits. ShortPixel charges per image",
    category: "Compression",
  },
  {
    slug: "photopea",
    name: "Photopea",
    tagline: "Free Photoshop alternative",
    highlight:
      "SammaPix focuses on batch optimization. Photopea is a full editor",
    category: "Editor",
  },
  {
    slug: "optimizilla",
    name: "Optimizilla",
    tagline: "Online image compressor",
    highlight:
      `SammaPix supports ${TOOL_COUNT} tools. Optimizilla only compresses`,
    category: "Compression",
  },
  {
    slug: "birme",
    name: "BIRME",
    tagline: "Bulk image resizer",
    highlight:
      "SammaPix adds AI rename, EXIF strip, and more. BIRME only resizes",
    category: "Resize",
  },
  {
    slug: "compressor-io",
    name: "Compressor.io",
    tagline: "Lossy and lossless compression",
    highlight:
      "SammaPix compresses in your browser. Compressor.io requires server upload",
    category: "Compression",
  },
  {
    slug: "iloveimg",
    name: "iLoveIMG",
    tagline: "All-in-one image tool suite",
    highlight:
      "SammaPix compresses in your browser. iLoveIMG uploads to servers",
    category: "Suite",
  },
  {
    slug: "imageoptim",
    name: "ImageOptim",
    tagline: "Mac-only image optimizer",
    highlight:
      "SammaPix works on any device. ImageOptim is Mac-only",
    category: "Desktop",
  },
  {
    slug: "filterpixel",
    name: "FilterPixel",
    tagline: "AI photo culling tool",
    highlight:
      "SammaPix culling is free and private. FilterPixel requires upload and payment",
    category: "AI / Culling",
  },
  {
    slug: "vsco",
    name: "VSCO",
    tagline: "Photo editing and filters",
    highlight:
      "SammaPix Film Filters is free. VSCO requires subscription for premium filters",
    category: "Filters",
  },
];

// Summary table data- rows are features, columns are tools
type FeatureValue = boolean | string;

interface SummaryRow {
  feature: string;
  sammapix: FeatureValue;
  tinypng: FeatureValue;
  squoosh: FeatureValue;
  iloveimg: FeatureValue;
  canva: FeatureValue;
}

const summaryRows: SummaryRow[] = [
  {
    feature: "Client-side processing",
    sammapix: "Most tools",
    tinypng: false,
    squoosh: true,
    iloveimg: false,
    canva: false,
  },
  {
    feature: "Batch support",
    sammapix: true,
    tinypng: true,
    squoosh: false,
    iloveimg: true,
    canva: "Limited",
  },
  {
    feature: "Free tier limits",
    sammapix: `${MAX_FILES_FREE} files at a time`,
    tinypng: "20/month",
    squoosh: "Unlimited",
    iloveimg: "20 files",
    canva: "Limited",
  },
  {
    feature: "Privacy (no upload)",
    sammapix: "Most tools",
    tinypng: false,
    squoosh: true,
    iloveimg: false,
    canva: false,
  },
  {
    feature: "Number of tools",
    sammapix: String(TOOL_COUNT),
    tinypng: "1",
    squoosh: "1",
    iloveimg: "10+",
    canva: "20+",
  },
];

function CheckCell({ value }: { value: FeatureValue }) {
  if (value === true)
    return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false)
    return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return (
    <span className="text-[14px] font-semibold text-ink">
      {value}
    </span>
  );
}

const BTN =
  "inline-flex h-12 items-center whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97]";

export default function VsHubPage() {
  const cols = [
    { key: "sammapix", name: "SammaPix", href: null },
    { key: "tinypng", name: "TinyPNG", href: "/vs/tinypng" },
    { key: "squoosh", name: "Squoosh", href: "/vs/squoosh" },
    { key: "iloveimg", name: "iLoveIMG", href: "/vs/iloveimg" },
    { key: "canva", name: "Canva", href: "/vs/canva" },
  ] as const;

  return (
    <div className="mx-auto max-w-[1440px] text-ink">
      <header className="px-[18px] pb-9 pt-6 md:px-14 md:pb-12 md:pt-12">
        <Crumbs items={[{ label: "SammaPix", href: "/" }, { label: "Comparisons" }]} />
        <h1 className="m-0 mt-4 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] md:text-[72px]">
          SammaPix vs Competitors
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          How SammaPix compares with {competitors.length} popular image tools, including where they do it better. No
          sponsored ranking.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/tools" className={`${BTN} bg-ink text-white hover:bg-lime hover:text-ink`}>Try SammaPix free</Link>
          <Link href="/blog" className={`${BTN} bg-white text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-lime`}>Read our blog</Link>
        </div>
      </header>

      <section aria-labelledby="comparisons-heading">
        <h2 id="comparisons-heading" className="sr-only">All {competitors.length} comparisons</h2>
        <ul className="m-0 grid list-none border-t-2 border-ink p-0">
          {competitors.map((c) => (
            <li key={c.slug} className="border-b border-ink">
              <Link
                href={`/vs/${c.slug}`}
                className="group grid gap-x-8 gap-y-2 px-[18px] py-5 transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:items-center md:px-14 md:py-6"
              >
                <span>
                  <h3 className="m-0 font-display text-2xl font-bold leading-none tracking-[-0.04em] md:text-[34px]">vs {c.name}</h3>
                  <span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey group-hover:text-ink">{c.tagline}</span>
                </span>
                <span className="text-[15px] leading-normal md:text-[17px]">{c.highlight}</span>
                <ArrowRight className="hidden h-6 w-6 md:block" strokeWidth={2} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="summary-table-heading" className="px-[18px] py-14 md:px-14 md:py-20">
        <h2 id="summary-table-heading" className="m-0 font-display text-[28px] font-bold leading-none tracking-[-0.04em] md:text-[44px]">Quick feature overview</h2>
        <p className="m-0 mt-3 text-base text-grey md:text-lg">The four most compared tools next to SammaPix.</p>
        <div className="mt-7 overflow-x-auto border-t-2 border-ink">
          <table className="w-full min-w-[680px] border-collapse text-[15px]">
            <thead>
              <tr className="border-b border-ink font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                <th className="w-[30%] py-3.5 pr-3 text-left text-grey">Feature</th>
                {cols.map((c) => (
                  <th key={c.key} className={`px-3 py-3.5 text-center ${c.href ? "text-grey" : "bg-lime text-ink"}`}>
                    {c.href ? <Link href={c.href} className="hover:text-ink hover:underline">{c.name}</Link> : c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {summaryRows.map((row) => (
                <tr key={row.feature} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold">{row.feature}</td>
                  {cols.map((c) => <td key={c.key} className="px-3 py-3.5 text-center"><CheckCell value={row[c.key]} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 text-[13px] leading-relaxed text-grey">
          Competitor data as of March 2026.{" "}
          <Link href="/blog" className="font-semibold text-ink underline underline-offset-4">See our blog for in-depth guides.</Link>
        </p>
      </section>

      <section className="flex flex-col items-start bg-ink px-[18px] py-12 text-white md:px-14 md:py-16">
        <h2 className="m-0 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] md:text-[44px]">Ready to try the alternative?</h2>
        <p className="m-0 mt-3 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          {TOOL_COUNT} free tools. No signup for core features. Most of them run right in your browser.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/tools" className={`${BTN} bg-lime text-ink hover:bg-white`}>Explore all {TOOL_COUNT} tools</Link>
          <Link href="/blog" className={`${BTN} text-white shadow-[inset_0_0_0_1.5px_#FFF] hover:bg-white hover:text-ink`}>Read optimization guides</Link>
        </div>
      </section>

      {/* JSON-LD - BreadcrumbList */}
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
                name: "Comparisons",
                item: `${APP_URL}/vs`,
              },
            ],
          }),
        }}
      />

      {/* JSON-LD - WebPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "SammaPix vs Competitors - Honest Image Tool Comparisons",
            description:
              "Feature-by-feature comparisons of SammaPix against 14 popular image tools including TinyPNG, Squoosh, Canva, iLoveIMG, ShortPixel, and more.",
            url: `${APP_URL}/vs`,
            publisher: {
              "@type": "Organization",
              name: "SammaPix",
              url: APP_URL,
            },
            mainEntity: {
              "@type": "ItemList",
              name: "SammaPix Competitor Comparisons",
              numberOfItems: competitors.length,
              itemListElement: competitors.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `SammaPix vs ${c.name}`,
                url: `${APP_URL}/vs/${c.slug}`,
                description: c.highlight,
              })),
            },
          }),
        }}
      />
    </div>
  );
}
