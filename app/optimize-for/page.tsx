import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Optimize Images for Every Platform — Free Online | ${APP_NAME}`,
  description:
    "Optimize images for Shopify, WordPress, Wix, Etsy, and more. Reduce file size, convert to WebP, resize to exact platform requirements.",
  keywords: [
    "optimize images for shopify",
    "image optimization wordpress",
    "optimize photos for etsy",
  ],
  alternates: {
    canonical: `${APP_URL}/optimize-for`,
  },
  openGraph: {
    title: `Optimize Images for Every Platform | ${APP_NAME}`,
    description:
      "Optimize images for Shopify, WordPress, Wix, Etsy, and more. 100% browser-based — no upload, no signup, no cost.",
    type: "website",
    url: `${APP_URL}/optimize-for`,
    siteName: APP_NAME,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Optimize Images for Every Platform — ${APP_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Optimize Images for Every Platform — Free Online | ${APP_NAME}`,
    description:
      "Optimize images for Shopify, WordPress, Wix, Etsy, and more. Reduce file size, convert to WebP, resize to exact platform requirements.",
  },
};

const PLATFORMS = [
  { slug: "shopify", label: "Shopify", description: "Optimize product images for Shopify stores." },
  { slug: "wordpress", label: "WordPress", description: "Optimize images for faster WordPress page load." },
  { slug: "wix", label: "Wix", description: "Optimize images for Wix websites and portfolios." },
  { slug: "etsy", label: "Etsy", description: "Optimize listing photos for Etsy marketplace." },
  { slug: "webflow", label: "Webflow", description: "Optimize images for Webflow projects." },
  { slug: "squarespace", label: "Squarespace", description: "Optimize images for Squarespace websites." },
  { slug: "ghost", label: "Ghost", description: "Optimize images for Ghost blog posts." },
  { slug: "magento", label: "Magento", description: "Optimize product images for Magento e-commerce." },
  { slug: "hubspot", label: "HubSpot", description: "Optimize images for HubSpot landing pages." },
  { slug: "notion", label: "Notion", description: "Optimize images for Notion pages and databases." },
];

export default function OptimizeForIndexPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 text-ink md:px-14 md:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        <Link href="/" className="hover:text-[#525252] transition-colors">
          {APP_NAME}
        </Link>
        <span>/</span>
        <span className="text-[#525252]">Optimize For</span>
      </nav>

      <h1 className="mb-4 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
        Optimize Images for Every Platform
      </h1>
      <p className="mb-10 max-w-[720px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
        Optimize images for your favourite platform. Reduce file size, convert to WebP, resize to exact requirements — all inside your browser.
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
                name: "Optimize For",
                item: `${APP_URL}/optimize-for`,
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
            name: "Optimize Images for Every Platform",
            description:
              "Optimize images for Shopify, WordPress, Wix, Etsy, and more. Reduce file size, convert to WebP, resize to exact platform requirements.",
            url: `${APP_URL}/optimize-for`,
            publisher: {
              "@type": "Organization",
              name: APP_NAME,
              url: APP_URL,
            },
            mainEntity: {
              "@type": "ItemList",
              name: "Image Optimization Platforms",
              numberOfItems: PLATFORMS.length,
              itemListElement: PLATFORMS.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `Optimize for ${p.label}`,
                url: `${APP_URL}/optimize-for/${p.slug}`,
                description: p.description,
              })),
            },
          }),
        }}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PLATFORMS.map(({ slug, label, description }) => (
          <Link
            key={slug}
            href={`/optimize-for/${slug}`}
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
            { name: "Compress to size", href: "/compress-to" },
            { name: "Resize for platforms", href: "/resize" },
            { name: "Convert formats", href: "/convert" },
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
