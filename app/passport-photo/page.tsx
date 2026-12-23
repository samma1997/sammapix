import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, APP_NAME } from "@/lib/constants";
import { PASSPORT_PRESETS } from "@/lib/passport-presets";

export const metadata: Metadata = {
  title: `Free Passport Photo Maker — 140+ Countries | ${APP_NAME}`,
  description:
    "Create passport and visa photos for 140+ countries. AI background removal, exact size compliance, 100% browser-based. Free, no signup.",
  keywords: [
    "passport photo maker free",
    "passport photo online",
    "visa photo generator",
  ],
  alternates: {
    canonical: `${APP_URL}/passport-photo`,
    languages: {
      en: `${APP_URL}/passport-photo`,
      it: `${APP_URL}/it/foto-tessera`,
      "x-default": `${APP_URL}/passport-photo`,
    },
  },
  openGraph: {
    title: `Free Passport Photo Maker — 140+ Countries | ${APP_NAME}`,
    description:
      "Create passport and visa photos for 140+ countries. AI background removal, exact size compliance, 100% browser-based. Free, no signup.",
    type: "website",
    url: `${APP_URL}/passport-photo`,
    siteName: APP_NAME,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Passport Photo Maker — ${APP_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Free Passport Photo Maker — 140+ Countries | ${APP_NAME}`,
    description:
      "Create passport and visa photos for 140+ countries. AI background removal, exact size compliance, 100% browser-based. Free, no signup.",
  },
};

export default function PassportPhotoIndexPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 text-ink md:px-14 md:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        <Link href="/" className="hover:text-[#525252] transition-colors">
          {APP_NAME}
        </Link>
        <span>/</span>
        <span className="text-[#525252]">Passport Photo</span>
      </nav>

      <h1 className="mb-4 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
        Free Passport Photo Maker — {PASSPORT_PRESETS.length}+ Countries
      </h1>
      <p className="mb-10 max-w-[720px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
        Create passport and visa photos for {PASSPORT_PRESETS.length}+ countries. AI background removal, exact size compliance — all inside your browser.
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
                name: "Passport Photo",
                item: `${APP_URL}/passport-photo`,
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
            name: `Free Passport Photo Maker — ${PASSPORT_PRESETS.length}+ Countries`,
            description:
              "Create passport and visa photos for 140+ countries. AI background removal, exact size compliance, 100% browser-based.",
            url: `${APP_URL}/passport-photo`,
            publisher: {
              "@type": "Organization",
              name: APP_NAME,
              url: APP_URL,
            },
            mainEntity: {
              "@type": "ItemList",
              name: "Passport Photo Countries",
              numberOfItems: PASSPORT_PRESETS.length,
              itemListElement: PASSPORT_PRESETS.map((preset, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: preset.label,
                url: `${APP_URL}/passport-photo/${preset.country}`,
                description: preset.description,
              })),
            },
          }),
        }}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PASSPORT_PRESETS.map((preset) => (
          <Link
            key={preset.country}
            href={`/passport-photo/${preset.country}`}
            className="group rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[16px] font-bold">
                {preset.flag} {preset.label}
              </p>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#A3A3A3] group-hover:text-[#525252] dark:group-hover:text-[#A3A3A3] transition-colors"
                strokeWidth={1.5}
              />
            </div>
            <p className="text-[13px] leading-relaxed text-grey">{preset.description}</p>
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
            { name: "Optimize for CMS", href: "/optimize-for" },
            { name: "Image size guides", href: "/image-size" },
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
