import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import { IT_POSTS } from "@/lib/it-blog-posts";

export const metadata: Metadata = {
  title: "Blog — Guide per foto leggere e nitide | SammaPix",
  description:
    "Guide pratiche in italiano per comprimere, ridimensionare e convertire le foto. Tutto nel browser, gratis e senza upload.",
  alternates: {
    canonical: `${APP_URL}/it/blog`,
    languages: { it: `${APP_URL}/it/blog`, en: `${APP_URL}/blog`, "x-default": `${APP_URL}/blog` },
  },
  openGraph: {
    images: ["/og-image.png"],
    title: "Blog SammaPix in italiano",
    description:
      "Guide pratiche per comprimere, ridimensionare e convertire le foto. Gratis, nel browser, senza upload.",
    url: `${APP_URL}/it/blog`,
    type: "website",
    locale: "it_IT",
  },
};

const articles = IT_POSTS;

export default function ItBlogIndexPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <div className="mx-auto max-w-[1100px] px-4 pb-16 pt-10 md:px-14 md:pt-14">
        <header className="mb-10">
          <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Blog</p>
          <h1 className="font-display m-0 mt-3 font-display text-[44px] font-bold leading-none tracking-[-0.05em] md:text-[72px]">
            Guide.
          </h1>
          <p className="m-0 mt-4 max-w-[640px] text-[16px] leading-[1.5] text-grey md:text-lg">
            Consigli pratici per comprimere, ridimensionare e convertire le foto, con gli strumenti gratuiti di SammaPix.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/it/blog/${a.slug}`}
              className="group flex flex-col rounded-2xl bg-white p-5 shadow-[0_0_0_1.5px_#0A0A0A] transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2">
                <span className="bg-lime px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em]">{a.tag}</span>
                <time className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">{a.date}</time>
              </div>
              <h2 className="font-display m-0 mt-4 font-display text-[20px] font-bold leading-snug tracking-[-0.02em]">{a.title}</h2>
              <p className="m-0 mt-2 flex-1 text-[14px] leading-relaxed text-grey">{a.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold">
                Leggi la guida
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
