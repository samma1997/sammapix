import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllTargets,
  getTarget,
  getTargetCanonical,
} from "@/lib/compress-targets";
import { APP_URL } from "@/lib/constants";
import CompressTargetToolEmbed from "@/components/tools/CompressTargetToolEmbed";
import ToolStage from "@/components/tool-ui/ToolStage";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageText } from "@/lib/tool-kind";
import { Crumbs, SeoTitle, QuickAnswer, StepsRow, ChipCloud } from "@/components/seo/SeoParts";

// ─── Static params ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return getAllTargets().map((t) => ({ size: t.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ size: string }>;
}): Promise<Metadata> {
  const { size: slug } = await params;
  const target = getTarget(slug);
  if (!target) return {};

  const title = `${target.titleKeyword} Online: Free, No Upload, Exact Size`;
  const canonical = getTargetCanonical(slug);

  return {
    title,
    description: target.metaDescription,
    keywords: target.keywords,
    alternates: {
      canonical,
      languages: {
        en: `${APP_URL}/compress-to/${slug}`,
        it: `${APP_URL}/it/comprimi-a/${slug}`,
        "x-default": `${APP_URL}/compress-to/${slug}`,
      },
    },
    openGraph: {
      title,
      description: target.ogDescription,
      url: canonical,
      siteName: "SammaPix",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `SammaPix - ${target.titleKeyword}`,
        },
      ],
    },
  };
}

// ─── JSON-LD ────────────────────────────────────────────────────────────────

function buildJsonLd(slug: string) {
  const target = getTarget(slug)!;
  const canonical = getTargetCanonical(slug);

  const softwareApp = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonical}#app`,
    name: `SammaPix - ${target.titleKeyword}`,
    description: target.metaDescription,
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
    mainEntity: target.faqs.map((faq) => ({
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
        name: "Compress",
        item: `${APP_URL}/tools/compress`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `To ${target.sizeLabel}`,
        item: canonical,
      },
    ],
  };

  return [softwareApp, faqPage, breadcrumb];
}

// ─── Helper: human-readable file size ──────────────────────────────────────


// ─── Page ───────────────────────────────────────────────────────────────────

export default async function CompressToSizePage({
  params,
}: {
  params: Promise<{ size: string }>;
}) {
  const { size: slug } = await params;
  const target = getTarget(slug);
  if (!target) notFound();

  const related = new Set(target.related);
  const schemas = buildJsonLd(slug);
  const bytes = target.sizeBytes.toLocaleString("en-US");

  return (
    <main className="min-h-screen bg-white text-ink">
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="grid gap-8 px-4 pb-8 pt-7 md:px-14 md:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div>
          <Crumbs items={[{ label: "Tools", href: "/tools" }, { label: "Compress", href: "/tools/compress" }, { label: target.sizeLabel }]} />
          <SeoTitle main={target.titleKeyword} mark="Free Online" />
          <p className="m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] text-grey">{target.useCase}</p>
        </div>
        <div className="w-fit rounded-xl px-6 py-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">Target</p>
          <p className="m-0 font-display text-[56px] font-bold leading-none tracking-[-0.05em] md:text-[72px]">{target.sizeLabel}</p>
          <p className="m-0 mt-1 font-mono text-[11px] font-bold text-grey">{bytes} bytes or less</p>
        </div>
      </section>

      <div className="px-4 md:px-14">
        <QuickAnswer>
          To compress an image to <b>{target.sizeLabel}</b> ({bytes} bytes) for free, drop it in the tool below: it comes out at {target.sizeLabel} or less on its own, then you download it. It runs in your browser: no upload, no signup, no watermark.
        </QuickAnswer>
      </div>

      <div id="tool" className="px-[18px] pt-6 md:px-14 md:pt-8">
        <ToolStage kind={toolKind("compress")} text={stageText("compress")}>
          <CompressTargetToolEmbed targetKB={Math.round(target.sizeBytes / 1024)} />
        </ToolStage>
      </div>

      <StepsRow
        title={`How to compress to ${target.sizeLabel}`}
        steps={[
          "Drop your image in the tool above. JPEG, PNG, WebP and GIF work.",
          `The tool finds the best quality that fits in ${target.sizeLabel}. A photo already under the limit is left as it is.`,
          "Download the compressed image. Compression runs in your browser.",
        ]}
      />

      {target.tips.length > 0 && (
        <section className="px-4 pb-12 md:px-14 md:pb-16" aria-labelledby="tips">
          <h2 id="tips" className="m-0 font-display text-[28px] font-bold tracking-[-0.045em] md:text-[40px]">Tips for compressing to {target.sizeLabel}</h2>
          <ul className="m-0 mt-5 grid list-none gap-x-8 p-0 md:grid-cols-2">
            {target.tips.map((t, i) => (
              <li key={i} className="flex gap-3 border-t border-hair py-3 text-[15px] leading-[1.55]">
                <span className="mt-[8px] h-2 w-2 shrink-0 bg-ink" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="bg-paper [&>section]:bg-paper">
        <ToolFaq title="Questions" items={target.faqs} />
      </div>

      <ChipCloud
        title="Compress to other sizes"
        items={getAllTargets()
          .filter((x) => x.slug !== slug)
          .map((x) => ({ label: x.sizeLabel, href: `/compress-to/${x.slug}`, hot: related.has(x.slug) }))}
      />
      <ChipCloud
        title="Guides"
        items={[
          { label: "Resize a photo to an exact KB", href: "/blog/resize-photo-to-20kb" },
          { label: "Compress images without losing quality", href: "/blog/compress-images-without-losing-quality" },
          { label: "Compress for WhatsApp without losing quality", href: "/blog/compress-images-whatsapp-quality" },
          { label: "Photo and signature for Indian exams", href: "/blog/resize-photo-signature-indian-exams" },
          { label: "Image compression benchmark 2026", href: "/blog/image-compression-benchmark-2026" },
        ]}
      />
    </main>
  );
}
