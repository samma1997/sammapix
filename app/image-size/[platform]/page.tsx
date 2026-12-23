import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllImageSizePlatforms,
  getImageSizePlatform,
  getImageSizePlatformCanonical,
} from "@/lib/image-size-platforms";
import { APP_URL } from "@/lib/constants";
import ResizePlatformToolEmbed from "@/components/tools/ResizePlatformToolEmbed";
import ToolStage from "@/components/tool-ui/ToolStage";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageText } from "@/lib/tool-kind";
import { Crumbs, SeoTitle, ScaleSizes, QuickAnswer, ChipCloud } from "@/components/seo/SeoParts";

// ─── Static params ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllImageSizePlatforms().map((p) => ({ platform: p.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ platform: string }>;
}): Promise<Metadata> {
  const { platform: slug } = await params;
  const platform = getImageSizePlatform(slug);
  if (!platform) return {};

  const title = `Image Size for ${platform.displayName} in 2026 — Complete Guide`;
  const canonical = getImageSizePlatformCanonical(slug);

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
          alt: `SammaPix — Image Size for ${platform.displayName}`,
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
  const platform = getImageSizePlatform(slug)!;
  const canonical = getImageSizePlatformCanonical(slug);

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
        name: "Tools",
        item: `${APP_URL}/tools`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Image Size for ${platform.displayName}`,
        item: canonical,
      },
    ],
  };

  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonical}#app`,
    name: `Image Resizer for ${platform.displayName}`,
    applicationCategory: "PhotographyApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: platform.metaDescription,
    url: canonical,
    creator: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${canonical}#howto`,
    name: `How to resize an image for ${platform.displayName}`,
    totalTime: "PT1M",
    step: [
      { "@type": "HowToStep", position: 1, name: "Open the tool", text: `Open the image resizer for ${platform.displayName} in your browser. Nothing is uploaded.` },
      { "@type": "HowToStep", position: 2, name: "Drop your image", text: "Drag and drop your image or click to select it. It is processed locally on your device." },
      { "@type": "HowToStep", position: 3, name: "Download", text: `Download your image at the correct size for ${platform.displayName}.` },
    ],
  };

  return [faqPage, breadcrumb, softwareApp, howTo];
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default async function ImageSizePlatformPage({
  params,
}: {
  params: Promise<{ platform: string }>;
}) {
  const { platform: slug } = await params;
  const platform = getImageSizePlatform(slug);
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
          <Crumbs items={[{ label: "Tools", href: "/tools" }, { label: "Image sizes", href: "/image-size" }, { label: platform.displayName }]} />
          <SeoTitle main={`${platform.displayName} Image Sizes`} mark="2026" />
          <p className="m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] text-grey">
            {sizes.length > 1
              ? `All ${sizes.length} ${platform.displayName} sizes, drawn to scale. Drop a photo to resize it to one of them.`
              : `The ${platform.displayName} size, drawn to scale. Drop a photo to resize it.`}
          </p>
          <p className="m-0 mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">Last updated: {platform.lastUpdated}</p>
        </div>
        <ScaleSizes sizes={sizes} />
      </section>

      <div className="px-4 md:px-14">
        <QuickAnswer>
          {platform.displayName} sizes in pixels:{" "}
          {platform.sizes.map((s, i) => (
            <span key={i}>
              {i > 0 && " · "}
              {s.type}: <b>{s.width}×{s.height}</b> ({s.ratio})
            </span>
          ))}
        </QuickAnswer>
      </div>

      <div className="px-[18px] pt-6 md:px-14 md:pt-8">
        <ToolStage kind={toolKind("resizepack")} text={stageText("resizepack")}>
          <ResizePlatformToolEmbed platformPresets={sizes} />
        </ToolStage>
      </div>

      <section className="px-4 pt-12 md:px-14 md:pt-16" aria-labelledby="cheat">
        <h2 id="cheat" className="m-0 font-display text-[28px] font-bold tracking-[-0.045em] md:text-[40px]">{platform.displayName} sizes, cheat sheet</h2>
        <div className="mt-6 overflow-x-auto rounded-xl shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="bg-ink font-mono text-[10px] uppercase tracking-[0.06em] text-white">
                <th className="px-4 py-3 font-bold">Type</th><th className="px-4 py-3 font-bold">Width × height</th><th className="px-4 py-3 font-bold">Ratio</th><th className="px-4 py-3 font-bold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {platform.sizes.map((s, i) => (
                <tr key={i} className="border-t border-hair">
                  <td className="px-4 py-3 font-bold">{s.type}</td>
                  <td className="px-4 py-3 font-mono font-bold">{s.width} × {s.height} px</td>
                  <td className="px-4 py-3">{s.ratio}</td>
                  <td className="px-4 py-3 text-grey">{s.note ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-12 bg-paper [&>section]:bg-paper md:mt-16">
        <ToolFaq title="Questions" items={platform.faqs} />
      </div>

      <ChipCloud
        title="Image sizes for other platforms"
        items={getAllImageSizePlatforms()
          .filter((p) => p.slug !== slug)
          .map((p) => ({ label: p.displayName, href: `/image-size/${p.slug}`, hot: related.has(p.slug) }))}
      />
      <ChipCloud
        title="You may also need"
        items={[
          { label: "Image sizes for social media 2026", href: "/blog/image-sizes-social-media-2026" },
          { label: "Compress to 100KB", href: "/compress-to/100kb" },
          { label: "Optimize for Shopify", href: "/optimize-for/shopify" },
        ]}
      />
    </main>
  );
}
