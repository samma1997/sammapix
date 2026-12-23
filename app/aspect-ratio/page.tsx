import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { getAllRatios, namedSizes, ratioDecimal } from "@/lib/aspect-ratios";
import { APP_URL } from "@/lib/constants";
import AspectRatioClient from "@/components/tools/AspectRatioClient";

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

export default function AspectRatioIndexPage() {
  const ratios = getAllRatios();

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema(ratios)) }}
      />

      {/* Hero */}
      <section className="px-4 sm:px-6 pt-12 pb-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-2xl font-bold text-ink mb-4">
            Aspect Ratio in Pixels
          </h1>
          <p className="text-sm text-grey leading-relaxed mb-6 max-w-xl">
            Every common aspect ratio, with its exact pixel sizes and a free calculator.
            Pick a ratio to see its full dimensions table, or convert any ratio to pixels below.
          </p>
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 bg-ink text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-ink/85 transition-colors"
          >
            <Calculator className="h-3.5 w-3.5" strokeWidth={1.5} />
            Ratio to pixels calculator
          </a>
        </div>
      </section>

      {/* Ratio grid */}
      <section className="px-4 sm:px-6 py-8 border-t border-hair">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ratios.map((r) => {
              const primary = namedSizes(r.slug)[0]?.px;
              return (
                <Link
                  key={r.slug}
                  href={`/aspect-ratio/${r.slug}`}
                  className="group flex items-center justify-between p-4 border border-hair rounded-md bg-white hover:border-ink transition-colors"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {r.ratioLabel}{" "}
                      <span className="text-grey/70 font-normal">({ratioDecimal(r.aspectW, r.aspectH)}:1)</span>
                    </p>
                    <p className="text-xs text-grey/70 mt-0.5 font-mono">
                      {primary ? `${primary} px` : "in pixels"}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-grey/70 group-hover:text-grey transition-colors" strokeWidth={1.5} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="px-4 sm:px-6 py-10 border-t border-hair">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-lg font-semibold text-ink mt-0 mb-1">
            Aspect ratio calculator
          </h2>
          <p className="text-sm text-grey leading-relaxed mb-6">
            Convert any ratio to pixel dimensions, pixels back to a ratio, or resize while keeping
            the ratio locked.
          </p>
        </div>
        <AspectRatioClient />
      </section>

      {/* More tools */}
      <section className="px-4 sm:px-6 py-10 border-t border-hair">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-sm font-semibold text-ink mb-4">More tools</h2>
          <div className="flex flex-wrap gap-2">
            <Link href="/crop" className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-ink rounded-md text-ink hover:bg-lime/50 bg-white transition-colors">
              Crop to any ratio
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <Link href="/resize/instagram" className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-hair rounded-md text-grey hover:border-ink hover:text-ink bg-white transition-colors">
              Resize for platforms
            </Link>
            <Link href="/compress-to" className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-hair rounded-md text-grey hover:border-ink hover:text-ink bg-white transition-colors">
              Compress to exact size
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
