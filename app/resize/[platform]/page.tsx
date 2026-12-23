import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllPlatforms,
  getPlatform,
  getPlatformCanonical,
} from "@/lib/resize-platforms";
import { APP_URL } from "@/lib/constants";
import ResizePlatformToolEmbed from "@/components/tools/ResizePlatformToolEmbed";
import ToolStage from "@/components/tool-ui/ToolStage";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageText } from "@/lib/tool-kind";
import { Crumbs, SeoTitle, ScaleSizes, QuickAnswer, StepsRow, ChipCloud, ratioLabel } from "@/components/seo/SeoParts";

// ─── Static params ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllPlatforms().map((p) => ({ platform: p.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ platform: string }>;
}): Promise<Metadata> {
  const { platform: slug } = await params;
  const platform = getPlatform(slug);
  if (!platform) return {};

  const title = platform.seoTitle ?? `Resize Images for ${platform.displayName} Free Online`;
  const canonical = getPlatformCanonical(slug);

  return {
    title,
    description: platform.metaDescription,
    keywords: platform.keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description: platform.ogDescription,
      url: canonical,
      siteName: "SammaPix",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `SammaPix - Resize Images for ${platform.displayName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: platform.metaDescription,
    },
  };
}

// ─── JSON-LD ────────────────────────────────────────────────────────────────

function buildJsonLd(slug: string) {
  const platform = getPlatform(slug)!;
  const canonical = getPlatformCanonical(slug);

  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonical}#app`,
    name: `SammaPix - Resize for ${platform.displayName}`,
    description: platform.metaDescription,
    url: canonical,
    applicationCategory: "PhotographyApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: {
      "@type": "Person",
      name: "Luca Sammarco",
      url: "https://lucasammarco.com",
    },
    creator: {
      "@type": "Organization",
      name: "SammaPix",
      url: APP_URL,
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    mainEntity: platform.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: APP_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resize",
        item: `${APP_URL}/resize`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: platform.displayName,
        item: canonical,
      },
    ],
  };

  return [softwareApp, faqPage, breadcrumb];
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default async function ResizePlatformPage({
  params,
}: {
  params: Promise<{ platform: string }>;
}) {
  const { platform: slug } = await params;
  const platform = getPlatform(slug);
  if (!platform) notFound();

  const related = new Set(platform.related);
  const sizes = platform.sizes.map((s) => ({ label: s.type, width: s.width, height: s.height }));
  const schemas = buildJsonLd(slug);

  return (
    <main className="min-h-screen bg-white text-ink">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="grid gap-8 px-4 pb-8 pt-7 md:px-14 md:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div>
          <Crumbs items={[{ label: "Tools", href: "/tools" }, { label: "Resize", href: "/tools/resizepack" }, { label: platform.displayName }]} />
          <SeoTitle main={`Resize Images for ${platform.displayName}`} mark="Free Online" />
          <p className="m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] text-grey">
            {sizes.length > 1
              ? `The ${sizes.length} ${platform.displayName} sizes, drawn to scale. Pick one and drop your photo.`
              : `The ${platform.displayName} size, drawn to scale. Drop your photo.`}
          </p>
        </div>
        <ScaleSizes sizes={sizes} />
      </section>

      <div className="px-4 md:px-14">
        <QuickAnswer>
          {platform.displayName} sizes in pixels:{" "}
          {sizes.map((s, i) => (
            <span key={i}>
              {i > 0 && " · "}
              {s.label}: <b>{s.width}×{s.height}</b> ({ratioLabel(s.width, s.height)})
            </span>
          ))}
        </QuickAnswer>
      </div>

      <div className="px-[18px] pt-6 md:px-14 md:pt-8">
        <ToolStage kind={toolKind("resizepack")} text={stageText("resizepack")}>
          <ResizePlatformToolEmbed platformPresets={sizes} />
        </ToolStage>
      </div>

      <StepsRow title={`How to resize for ${platform.displayName}`} steps={platform.steps} />

      <div className="bg-paper [&>section]:bg-paper">
        <ToolFaq title="Questions" items={platform.faqs} />
      </div>

      <ChipCloud
        title="Resize for other platforms"
        items={getAllPlatforms()
          .filter((p) => p.slug !== slug)
          .map((p) => ({ label: p.displayName, href: `/resize/${p.slug}`, hot: related.has(p.slug) }))}
      />
      <ChipCloud
        title="You may also need"
        items={[
          { label: "Image sizes for social media 2026", href: "/blog/image-sizes-social-media-2026" },
          { label: "Compress to 100KB", href: "/compress-to/100kb" },
          { label: "Optimize for Shopify", href: "/optimize-for/shopify" },
          { label: "Instagram ad sizes", href: "/image-size/instagram-ad" },
        ]}
      />
    </main>
  );
}
