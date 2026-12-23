import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllVideoTargets,
  getVideoTarget,
  getVideoTargetCanonical,
} from "@/lib/video-targets";
import { APP_URL } from "@/lib/constants";
import CompressVideoClient from "@/components/tools/CompressVideoClient";
import ToolStage from "@/components/tool-ui/ToolStage";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageText } from "@/lib/tool-kind";
import { Crumbs, SeoTitle, QuickAnswer, StepsRow, ChipCloud } from "@/components/seo/SeoParts";

// ─── Static params ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllVideoTargets().map((t) => ({ target: t.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ target: string }>;
}): Promise<Metadata> {
  const { target: slug } = await params;
  const t = getVideoTarget(slug);
  if (!t) return {};

  const title = `${t.titleKeyword}: Free, No Upload, in Your Browser`;
  const canonical = getVideoTargetCanonical(slug);

  return {
    title,
    description: t.metaDescription,
    keywords: t.keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description: t.ogDescription,
      url: canonical,
      siteName: "SammaPix",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `SammaPix - ${t.titleKeyword}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.ogDescription,
    },
  };
}

// ─── JSON-LD ────────────────────────────────────────────────────────────────

function buildJsonLd(slug: string) {
  const t = getVideoTarget(slug)!;
  const canonical = getVideoTargetCanonical(slug);

  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonical}#app`,
    name: `SammaPix - ${t.titleKeyword}`,
    description: t.metaDescription,
    url: canonical,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" },
    creator: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    mainEntity: t.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
      { "@type": "ListItem", position: 2, name: "Compress Video", item: `${APP_URL}/tools/compress-video` },
      { "@type": "ListItem", position: 3, name: `For ${t.platform}`, item: canonical },
    ],
  };

  return [softwareApp, faqPage, breadcrumb];
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default async function CompressVideoForPage({
  params,
}: {
  params: Promise<{ target: string }>;
}) {
  const { target: slug } = await params;
  const t = getVideoTarget(slug);
  if (!t) notFound();

  const related = new Set(t.related);
  const schemas = buildJsonLd(slug);

  return (
    <main className="min-h-screen bg-white text-ink">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="grid gap-8 px-4 pb-8 pt-7 md:px-14 md:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div>
          <Crumbs items={[{ label: "Tools", href: "/tools" }, { label: "Compress video", href: "/tools/compress-video" }, { label: `For ${t.platform}` }]} />
          <SeoTitle main={t.titleKeyword} mark="Free, No Upload" />
          <p className="m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] text-grey">{t.useCase}</p>
        </div>
        {t.targetMB && (
          <div className="w-fit rounded-xl px-6 py-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
            <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">Target</p>
            <p className="m-0 font-display text-[56px] font-bold leading-none tracking-[-0.05em] md:text-[72px]">{t.limitLabel}</p>
            <p className="m-0 mt-1 font-mono text-[11px] font-bold text-grey">already set in the tool</p>
          </div>
        )}
      </section>

      <div className="px-4 md:px-14">
        <QuickAnswer>
          {t.targetMB
            ? <>Drop your video below. The target is already set to <b>{t.limitLabel}</b>: compress, check the result and download the MP4. It runs in your browser.</>
            : <>Drop your video below, pick a quality, compress and download the MP4. It runs in your browser.</>}
        </QuickAnswer>
      </div>

      {/* Tool, pre-set to this target size when there is a hard limit */}
      <div id="tool" className="px-[18px] pt-6 md:px-14 md:pt-8">
        <ToolStage kind={toolKind("compress-video")} text={stageText("compress-video")}>
          <CompressVideoClient initialTargetMB={t.targetMB ?? undefined} />
        </ToolStage>
      </div>

      <StepsRow
        title={`How to compress a video for ${t.platform}`}
        steps={[
          "Drop your MP4, MOV, WebM or MKV in the tool above. It stays on your device.",
          t.targetMB
            ? `The target size is already set to ${t.limitLabel}. Keep the 1080p downscale on for 4K clips.`
            : "Pick a quality preset and keep the 1080p downscale on for 4K clips.",
          "Compress, compare before and after, then download your MP4.",
        ]}
      />

      <div className="bg-paper [&>section]:bg-paper">
        <ToolFaq title="Questions" items={t.faqs} />
      </div>

      <ChipCloud
        title="Compress video for other apps"
        items={[
          ...getAllVideoTargets()
            .filter((x) => x.slug !== slug)
            .map((x) => ({ label: x.titleKeyword.replace("Compress Video for ", ""), href: `/compress-video/${x.slug}`, hot: related.has(x.slug) })),
          { label: "Any size", href: "/tools/compress-video" },
        ]}
      />
    </main>
  );
}
