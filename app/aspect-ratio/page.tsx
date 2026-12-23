import type { Metadata } from "next";
import Link from "next/link";
import { getAllRatios, namedSizes, ratioDecimal } from "@/lib/aspect-ratios";
import { APP_URL } from "@/lib/constants";
import AspectRatioClient from "@/components/tools/AspectRatioClient";
import { ChipCloud, Crumbs, SeoTitle } from "@/components/seo/SeoParts";

export const metadata: Metadata = {
  title: "Aspect Ratio in Pixels: Sizes for 16:9, 9:16, 4:3, 1:1 & Calculator",
  description:
    "Look up any aspect ratio in pixels — 16:9, 9:16, 4:3, 1:1, 4:5, 3:2, 21:9, A4 and more. Exact sizes, full pixel tables, and a free ratio-to-pixels calculator. No signup.",
  alternates: { canonical: `${APP_URL}/aspect-ratio` },
  keywords: [
    "aspect ratio in pixels",
    "aspect ratio calculator",
    "16:9 in pixels",
    "9:16 in pixels",
    "4:3 in pixels",
    "1:1 in pixels",
    "aspect ratio sizes",
    "ratio to pixels",
  ],
  openGraph: {
    images: ["/og-image.png"],
    title: "Aspect Ratio in Pixels — Sizes & Free Calculator",
    description:
      "Exact pixel sizes for every common aspect ratio, plus a free ratio-to-pixels calculator.",
    url: `${APP_URL}/aspect-ratio`,
    siteName: "SammaPix",
    type: "website",
  },
};

const itemListSchema = (ratios: ReturnType<typeof getAllRatios>) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Aspect ratios in pixels",
  numberOfItems: ratios.length,
  itemListElement: ratios.map((r, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${r.ratioLabel} in pixels`,
    url: `${APP_URL}/aspect-ratio/${r.slug}`,
  })),
});

const BTN =
  "inline-flex h-12 items-center whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97]";
const H2 = "m-0 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.045em] md:text-[40px]";

export default function AspectRatioIndexPage() {
  const ratios = getAllRatios();

  return (
    <main className="mx-auto max-w-[1440px] bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema(ratios)) }}
      />

      <section className="px-4 pb-8 pt-7 md:px-14 md:pb-10 md:pt-14">
        <Crumbs items={[{ label: "Home", href: "/" }, { label: "Aspect Ratio" }]} />
        <SeoTitle main="Aspect Ratio" mark="in Pixels" />
        <p className="m-0 mt-3 max-w-[620px] text-[16px] leading-[1.5] text-grey">
          Every common aspect ratio, with its exact pixel sizes and a free calculator. Pick a ratio to see its full
          dimensions table, or convert any ratio to pixels below.
        </p>
        <a href="#calculator" className={`${BTN} mt-6 bg-ink text-white hover:bg-lime hover:text-ink`}>Ratio to pixels calculator</a>
      </section>

      <ul className="m-0 grid list-none grid-cols-2 gap-3 px-4 pb-14 md:grid-cols-3 md:gap-4 md:px-14 md:pb-20 lg:grid-cols-4" aria-label="Aspect ratios">
        {ratios.map((r) => {
          const primary = namedSizes(r.slug)[0]?.px;
          const max = Math.max(r.aspectW, r.aspectH);
          return (
            <li key={r.slug}>
              <Link href={`/aspect-ratio/${r.slug}`} className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime md:p-5">
                <span className="flex h-[84px] items-end md:h-[108px]" aria-hidden="true">
                  <span className="block bg-white shadow-[inset_0_0_0_1.5px_#0A0A0A]" style={{ height: `${(r.aspectH / max) * 100}%`, aspectRatio: `${r.aspectW}/${r.aspectH}` }} />
                </span>
                <span className="mt-4 font-display text-[28px] font-bold leading-none tracking-[-0.04em] md:text-[34px]">{r.ratioLabel}</span>
                <span className="mt-2 font-mono text-[11px] font-bold md:text-[12px]">{primary ? `${primary} px` : "in pixels"}</span>
                <span className="mt-0.5 font-mono text-[11px]">{ratioDecimal(r.aspectW, r.aspectH)}:1</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section id="calculator" className="scroll-mt-20 bg-paper px-4 py-12 md:px-14 md:py-16" aria-labelledby="calc">
        <h2 id="calc" className={H2}>Aspect ratio calculator</h2>
        <p className="m-0 mt-3 max-w-[620px] text-[16px] leading-[1.5] text-grey">
          Convert any ratio to pixel dimensions, pixels back to a ratio, or resize while keeping the ratio locked.
        </p>
        <div className="mt-7"><AspectRatioClient wide /></div>
      </section>

      <ChipCloud
        title="More tools"
        items={[
          { label: "Crop to any ratio", href: "/crop", hot: true },
          { label: "Resize for platforms", href: "/resize/instagram" },
          { label: "Compress to exact size", href: "/compress-to" },
        ]}
      />
    </main>
  );
}
