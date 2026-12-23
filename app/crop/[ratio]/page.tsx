import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllRatios, getRatio, getRatioCanonical } from "@/lib/crop-ratios";
import { APP_URL } from "@/lib/constants";
import CropRatioToolEmbed from "@/components/tools/CropRatioToolEmbed";
import ToolStage from "@/components/tool-ui/ToolStage";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageText } from "@/lib/tool-kind";
import { Crumbs, SeoTitle, ScaleSizes, QuickAnswer, StepsRow, ChipCloud } from "@/components/seo/SeoParts";

// ─── Static params ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllRatios().map((r) => ({ ratio: r.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ratio: string }>;
}): Promise<Metadata> {
  const { ratio: slug } = await params;
  const r = getRatio(slug);
  if (!r) return {};

  const title = `${r.titleKeyword} — Free Online, No Upload`;
  const canonical = getRatioCanonical(slug);

  return {
    title,
    description: r.metaDescription,
    keywords: r.keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description: r.ogDescription,
      url: canonical,
      siteName: "SammaPix",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `SammaPix - ${r.titleKeyword}`,
        },
      ],
    },
  };
}

// ─── JSON-LD ────────────────────────────────────────────────────────────────

function buildJsonLd(slug: string) {
  const r = getRatio(slug)!;
  const canonical = getRatioCanonical(slug);

  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonical}#app`,
    name: `SammaPix - ${r.titleKeyword}`,
    description: r.metaDescription,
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
    mainEntity: r.faqs.map((faq) => ({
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
      { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Crop",
        item: `${APP_URL}/crop`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `To ${r.ratioLabel}`,
        item: canonical,
      },
    ],
  };

  return [softwareApp, faqPage, breadcrumb];
}

// ─── Common output sizes for a given ratio ──────────────────────────────────

function commonSizes(r: { slug: string }): { use: string; px: string }[] {
  const map: Record<string, { use: string; px: string }[]> = {
    "16-9": [
      { use: "YouTube thumbnail", px: "1280 × 720" },
      { use: "Full HD video / slide", px: "1920 × 1080" },
      { use: "4K frame", px: "3840 × 2160" },
    ],
    "9-16": [
      { use: "Story / Reel / TikTok", px: "1080 × 1920" },
      { use: "Snapchat", px: "1080 × 1920" },
      { use: "Half-res preview", px: "540 × 960" },
    ],
    "1-1": [
      { use: "Instagram square", px: "1080 × 1080" },
      { use: "Profile picture", px: "320 × 320" },
      { use: "Album cover", px: "3000 × 3000" },
    ],
    "4-5": [
      { use: "Instagram portrait", px: "1080 × 1350" },
      { use: "Pinterest standard", px: "1000 × 1250" },
    ],
    "3-2": [
      { use: "4×6 print (300 DPI)", px: "1800 × 1200" },
      { use: "DSLR full frame", px: "6000 × 4000" },
    ],
    "2-3": [
      { use: "Pinterest pin", px: "1000 × 1500" },
      { use: "8×12 print (300 DPI)", px: "2400 × 3600" },
    ],
    "4-3": [
      { use: "iPad wallpaper", px: "2048 × 1536" },
      { use: "SD / classic display", px: "1024 × 768" },
    ],
    "3-4": [
      { use: "Product photo", px: "1200 × 1600" },
      { use: "Mobile portrait", px: "1080 × 1440" },
    ],
    "5-4": [
      { use: "8×10 print (300 DPI)", px: "3000 × 2400" },
      { use: "16×20 print", px: "6000 × 4800" },
    ],
    "21-9": [
      { use: "Ultrawide wallpaper", px: "3440 × 1440" },
      { use: "Cinematic banner", px: "2560 × 1080" },
    ],
    "2-1": [
      { use: "X (Twitter) card", px: "1200 × 600" },
      { use: "Web banner", px: "1600 × 800" },
    ],
    a4: [
      { use: "A4 print (300 DPI)", px: "2480 × 3508" },
      { use: "A4 draft (150 DPI)", px: "1240 × 1754" },
    ],
  };
  return map[r.slug] ?? [];
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default async function CropToRatioPage({
  params,
}: {
  params: Promise<{ ratio: string }>;
}) {
  const { ratio: slug } = await params;
  const r = getRatio(slug);
  if (!r) notFound();

  const related = new Set(r.related);
  const schemas = buildJsonLd(slug);
  const sizes = commonSizes(r);
  const drawn = sizes.length
    ? sizes.map((x) => {
        const [w, h] = x.px.split("×").map((n) => parseInt(n.replace(/\D/g, ""), 10));
        return { label: x.use, width: w, height: h };
      })
    : [{ label: r.ratioLabel, width: r.aspectW * 100, height: r.aspectH * 100 }];

  return (
    <main className="min-h-screen bg-white text-ink">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="grid gap-8 px-4 pb-8 pt-7 md:px-14 md:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div>
          <Crumbs items={[{ label: "Tools", href: "/tools" }, { label: "Crop", href: "/tools/croproatio" }, { label: r.ratioLabel }]} />
          <SeoTitle main={r.titleKeyword} mark="Free Online" />
          <p className="m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] text-grey">{r.useCase}</p>
        </div>
        <ScaleSizes sizes={drawn} />
      </section>

      <div className="px-4 md:px-14">
        <QuickAnswer>
          To crop an image to <b>{r.ratioLabel}</b> for free, drop it in the crop tool below, keep the {r.ratioLabel} preset, drag the box over the part you want and download. It runs in your browser: no upload, no signup, no watermark. Cropping only removes the pixels outside the box, so there is no quality loss.
          {sizes.length > 0 && <> Common sizes: {sizes.map((x, i) => <span key={i}>{i > 0 && " · "}{x.use} <b>{x.px.replace(/ /g, "")}</b></span>)}.</>}
        </QuickAnswer>
      </div>

      <div id="tool" className="px-[18px] pt-6 md:px-14 md:pt-8">
        <ToolStage kind={toolKind("croproatio")} text={stageText("croproatio")}>
          <CropRatioToolEmbed initialRatio={r.ratioLabel} />
        </ToolStage>
      </div>

      <StepsRow
        title={`How to crop to ${r.ratioLabel}`}
        steps={[
          "Drop your image in the tool above. JPEG, PNG and WebP work.",
          `Keep the ${r.ratioLabel} preset: the crop box stays ${r.ratioLabel}. Drag and resize it over the area you want to keep.`,
          `Download your ${r.ratioLabel} image. Everything happens in your browser.`,
        ]}
      />

      {r.tips.length > 0 && (
        <section className="px-4 pb-12 md:px-14 md:pb-16" aria-labelledby="tips">
          <h2 id="tips" className="m-0 font-display text-[28px] font-bold tracking-[-0.045em] md:text-[40px]">Tips for cropping to {r.ratioLabel}</h2>
          <ul className="m-0 mt-5 grid list-none gap-x-8 p-0 md:grid-cols-2">
            {r.tips.map((t, i) => (
              <li key={i} className="flex gap-3 border-t border-hair py-3 text-[15px] leading-[1.55]">
                <span className="mt-[8px] h-2 w-2 shrink-0 bg-ink" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="bg-paper [&>section]:bg-paper">
        <ToolFaq title="Questions" items={r.faqs} />
      </div>

      <ChipCloud
        title="Crop to other ratios"
        items={getAllRatios()
          .filter((x) => x.slug !== slug)
          .map((x) => ({ label: x.ratioLabel, href: `/crop/${x.slug}`, hot: related.has(x.slug) }))}
      />
      <ChipCloud title="Sizes in pixels" items={[{ label: `${r.ratioLabel} in pixels, full table`, href: `/aspect-ratio/${r.slug}` }, { label: "Aspect ratio calculator", href: "/tools/aspect-ratio" }]} />
    </main>
  );
}
