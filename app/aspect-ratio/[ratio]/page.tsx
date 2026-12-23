import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllRatios,
  getRatio,
  getAspectCanonical,
  namedSizes,
  pixelRows,
  ratioDecimal,
} from "@/lib/aspect-ratios";
import { APP_URL } from "@/lib/constants";
import AspectRatioClient from "@/components/tools/AspectRatioClient";
import { ChipCloud, Crumbs, QuickAnswer, ScaleSizes, SeoTitle } from "@/components/seo/SeoParts";
import ToolFaq from "@/components/tool-ui/ToolFaq";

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

  const rl = r.ratioLabel;
  const title = `${rl} Aspect Ratio in Pixels: Sizes & Free Calculator`;
  const description = `What is the ${rl} aspect ratio in pixels? See the exact ${rl} sizes (${namedSizes(slug)[0]?.px ?? ""}), a full pixel dimensions table, and a free calculator to convert any ${rl} ratio to width × height. No signup.`;
  const canonical = getAspectCanonical(slug);

  return {
    title,
    description,
    keywords: [
      `${rl} in pixels`,
      `${rl} aspect ratio`,
      `${rl} size`,
      `${rl} in px`,
      `${rl} ratio`,
      `what size is ${rl}`,
      `${rl} dimensions`,
      `${rl} resolution`,
      `${rl} pixel size`,
    ],
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "SammaPix",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${rl} aspect ratio in pixels`,
        },
      ],
    },
  };
}

// ─── JSON-LD ────────────────────────────────────────────────────────────────

function buildFaqs(slug: string) {
  const r = getRatio(slug)!;
  const rl = r.ratioLabel;
  const named = namedSizes(slug);
  const primary = named[0]?.px ?? "";
  const dec = ratioDecimal(r.aspectW, r.aspectH);
  const flipped = `${r.aspectH}:${r.aspectW}`;

  return [
    {
      q: `What is the ${rl} aspect ratio in pixels?`,
      a: `${rl} is a ratio, not a single size — any width and height that divide to ${dec} is ${rl}.${primary ? ` The most common ${rl} pixel size is ${primary}.` : ""} To get exact pixels, pick a width and multiply by ${r.aspectH}/${r.aspectW} for the height (or use the calculator on this page).`,
    },
    {
      q: `What size is ${rl}?`,
      a: `${rl} means the width is ${r.aspectW} units for every ${r.aspectH} units of height (a decimal ratio of ${dec}:1).${named.length ? ` Popular ${rl} sizes are ${named.slice(0, 3).map((n) => n.px).join(", ")}.` : ""}`,
    },
    {
      q: `How do I convert ${rl} to width and height in pixels?`,
      a: `Enter any width in the calculator above and it returns the exact ${rl} height instantly (height = width × ${r.aspectH} ÷ ${r.aspectW}), or enter a height to get the width. It also works in reverse: paste any pixel size and it tells you the ratio.`,
    },
    // 1:1 flipped is still 1:1: the question makes no sense there.
    ...(r.aspectW === r.aspectH ? [] : [{
      q: `Is ${rl} the same as ${flipped}?`,
      a: `No. ${rl} and ${flipped} use the same numbers but swapped, so one is landscape and the other portrait. ${r.aspectW >= r.aspectH ? `${rl} is wider than it is tall; ${flipped} is the portrait version.` : `${rl} is taller than it is wide; ${flipped} is the landscape version.`}`,
    }]),
    {
      q: `How do I crop a photo to ${rl}?`,
      a: `Use the free SammaPix crop tool: open it, choose the ${rl} preset, drag the box over the area to keep, and download. It locks to ${rl} so the proportions are always exact, and it runs 100% in your browser.`,
    },
  ];
}

function buildJsonLd(slug: string) {
  const r = getRatio(slug)!;
  const rl = r.ratioLabel;
  const canonical = getAspectCanonical(slug);

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${canonical}#app`,
    name: `${rl} Aspect Ratio Calculator — SammaPix`,
    description: `Convert the ${rl} aspect ratio to exact pixel dimensions, and pixels back to a ratio.`,
    url: canonical,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    creator: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    mainEntity: buildFaqs(slug).map((faq) => ({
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
      { "@type": "ListItem", position: 2, name: "Aspect Ratio", item: `${APP_URL}/aspect-ratio` },
      { "@type": "ListItem", position: 3, name: `${rl} in Pixels`, item: canonical },
    ],
  };

  return [webPage, faqPage, breadcrumb];
}

const BTN =
  "inline-flex h-12 items-center whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97]";
const H2 = "m-0 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.045em] md:text-[40px]";
const TH = "py-3 pr-2 text-left font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey";

// ─── Page ───────────────────────────────────────────────────────────────────

export default async function AspectRatioPixelsPage({
  params,
}: {
  params: Promise<{ ratio: string }>;
}) {
  const { ratio: slug } = await params;
  const r = getRatio(slug);
  if (!r) notFound();

  const rl = r.ratioLabel;
  const dec = ratioDecimal(r.aspectW, r.aspectH);
  const named = namedSizes(slug);
  const rows = pixelRows(r.aspectW, r.aspectH);
  const faqs = buildFaqs(slug);
  const schemas = buildJsonLd(slug);
  const related = (r.related ?? [])
    .map((x) => getRatio(x))
    .filter(Boolean) as NonNullable<ReturnType<typeof getRatio>>[];

  const scale = named
    .map((n) => {
      const [width, height] = n.px.split(" × ").map(Number);
      return { label: n.use, width, height };
    })
    .filter((n) => n.width > 0 && n.height > 0);

  return (
    <main className="mx-auto max-w-[1440px] bg-white text-ink">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <section className="grid gap-8 px-4 pb-8 pt-7 md:px-14 md:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-14">
        <div>
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Aspect Ratio", href: "/aspect-ratio" }, { label: `${rl} in Pixels` }]} />
          <SeoTitle main={`${rl} Aspect Ratio`} mark="in Pixels" />
          <p className="m-0 mt-3 max-w-[600px] text-[16px] leading-[1.5] text-grey">
            {r.aspectW} units wide for every {r.aspectH} units tall, a decimal ratio of {dec}:1. Below are the exact{" "}
            {rl} pixel sizes, a full table and a free calculator.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#calculator" className={`${BTN} bg-ink text-white hover:bg-lime hover:text-ink`}>{rl} calculator</a>
            <Link href={`/crop/${slug}`} className={`${BTN} bg-white text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-lime`}>Crop an image to {rl}</Link>
          </div>
        </div>
        {scale.length > 0 && <ScaleSizes sizes={scale} box={scale.length > 3 ? 140 : 190} />}
      </section>

      <div className="px-4 md:px-14" data-tts-skip>
        <QuickAnswer>
          <b>{rl}</b> is a ratio, not a fixed pixel size: any width and height that divide to <b>{dec}</b> is {rl}.
          {named[0] ? <> The most common size is <b>{named[0].px}</b> px.</> : null} For exact pixels, multiply your
          width by {r.aspectH}/{r.aspectW} to get the height.
        </QuickAnswer>
      </div>

      <div className="grid gap-12 px-4 py-12 md:px-14 md:py-16 lg:grid-cols-2 lg:gap-14">
        {named.length > 0 && (
          <section aria-labelledby="common">
            <h2 id="common" className={H2}>Common {rl} sizes</h2>
            <table className="mt-6 w-full border-collapse">
              <thead><tr className="border-b-[1.5px] border-ink"><th className={TH}>Use</th><th className={`${TH} text-right`}>Pixels (W × H)</th></tr></thead>
              <tbody>
                {named.map((s, i) => (
                  <tr key={s.use + i} className="border-b border-hair">
                    <td className="py-3.5 pr-3 text-[15px] font-semibold">{s.use}</td>
                    <td className="whitespace-nowrap py-3.5 text-right font-display text-[18px] font-bold tracking-[-0.03em] md:text-[22px]">{s.px}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        {rows.length > 0 && (
          <section aria-labelledby="table">
            <h2 id="table" className={H2}>{rl} pixel dimensions table</h2>
            <table className="mt-6 w-full border-collapse">
              <thead><tr className="border-b-[1.5px] border-ink"><th className={TH}>Tier</th><th className={TH}>Width</th><th className={TH}>Height</th><th className={`${TH} text-right`}>Pixels</th></tr></thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={`${s.w}x${s.h}`} className="border-b border-hair font-mono text-[13px] md:text-[14px]">
                    <td className="py-3 pr-2 text-grey">{s.label}</td>
                    <td className="py-3 pr-2">{s.w}</td>
                    <td className="py-3 pr-2">{s.h}</td>
                    <td className="whitespace-nowrap py-3 text-right font-bold">{s.w} × {s.h}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="m-0 mt-3 text-[13px] leading-relaxed text-grey">Rounded to whole pixels where the ratio does not divide evenly.</p>
          </section>
        )}
      </div>

      <section id="calculator" className="scroll-mt-20 bg-paper px-4 py-12 md:px-14 md:py-16" aria-labelledby="calc">
        <h2 id="calc" className={H2}>{rl} aspect ratio calculator</h2>
        <p className="m-0 mt-3 text-[16px] leading-[1.5] text-grey">
          Convert a ratio to pixels, pixels to a ratio, or resize while keeping {rl} locked.
        </p>
        <div className="mt-7"><AspectRatioClient initialRatio={rl} wide /></div>
      </section>

      <section className="flex flex-col gap-5 bg-lime px-4 py-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
        <div>
          <h2 className={H2}>Need to crop an image to {rl}?</h2>
          <p className="m-0 mt-2 max-w-[620px] text-[16px] leading-[1.5]">
            Use the free{" "}
            <Link href={`/crop/${slug}`} className="font-bold underline underline-offset-4">{rl} crop tool</Link>. It locks the crop
            box to {rl}, so the proportions are always exact.
          </p>
        </div>
        <Link href={`/crop/${slug}`} className={`${BTN} shrink-0 self-start bg-ink text-white hover:bg-white hover:text-ink md:self-auto`}>Crop to {rl}</Link>
      </section>

      <ToolFaq title="Questions" items={faqs} />

      <div className="bg-paper [&>section]:bg-paper">
        <ChipCloud
          title="Other aspect ratios in pixels"
          items={getAllRatios()
            .filter((x) => x.slug !== slug)
            .map((x) => ({ label: `${x.ratioLabel} in pixels`, href: `/aspect-ratio/${x.slug}`, hot: related.some((y) => y.slug === x.slug) }))}
        />
      </div>
      <ChipCloud
        title="More tools"
        items={[
          { label: `Crop to ${rl}`, href: `/crop/${slug}`, hot: true },
          { label: "All crop ratios", href: "/crop" },
          ...(slug === "9-16" ? [] : [{ label: "Crop to 9:16", href: "/crop/9-16" }]),
          { label: "Aspect ratio calculator", href: "/tools/aspect-ratio" },
          { label: "Resize to exact pixels", href: "/tools/resizepack" },
          { label: "Resize for platforms", href: "/resize/instagram" },
        ]}
      />
    </main>
  );
}
