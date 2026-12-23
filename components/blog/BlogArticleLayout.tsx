"use client";

// Rebrand 2026 · tavola «Articolo blog · C Tool sempre accanto».
// Vale per tutti gli articoli: a destra (computer) resta fermo il tool dell'articolo,
// l'indice e la pubblicità per chi non ha fatto l'accesso. Il tool lo prende da solo
// dal primo link /tools/… già presente nel testo. Sul telefono: tool sotto l'audio
// e una barra nera fissa in basso.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TOCHeading } from "./TableOfContents";
import { PostTag, getRelatedPosts } from "@/lib/blog-posts";
import { ALL_TOOLS, GROUPS } from "@/lib/all-tools";
import { TOOL_COUNT } from "@/lib/constants";
import PixelIcon from "@/components/brand/PixelIcon";

import ReadingProgressBar from "./ReadingProgressBar";
import TableOfContents from "./TableOfContents";
import TextToSpeech from "./TextToSpeech";
import ArticleAd from "@/components/ads/ArticleAd";
import AdUnit from "@/components/ads/AdUnit";
import MultiplexAd from "@/components/ads/MultiplexAd";
import ItRelatedArticles from "./ItRelatedArticles";

interface BlogArticleLayoutProps {
  title: string;
  slug: string;
  description: string;
  date: string;
  dateFormatted: string;
  tags: PostTag[];
  readingTime: number;
  headings: TOCHeading[];
  summary?: string[];
  heroImage?: React.ReactNode;
  /** Kept for the 199 articles that pass it; the board replaces it with the tool card. */
  ctaBlock?: React.ReactNode;
  locale?: "en" | "it" | "de" | "fr" | "es";
  children: React.ReactNode;
}

type ArticleTool = { name: string; href: string; desc: string } | null;

function useArticleTool(ref: React.RefObject<HTMLDivElement | null>): ArticleTool {
  const [tool, setTool] = useState<ArticleTool>(null);
  useEffect(() => {
    const links = ref.current?.querySelectorAll<HTMLAnchorElement>('a[href*="/tools/"]') ?? [];
    for (const a of Array.from(links)) {
      const href = a.getAttribute("href") ?? "";
      const path = href.slice(href.indexOf("/tools/")).split(/[?#]/)[0];
      const t = ALL_TOOLS.find((x) => x.href === path);
      if (t) {
        setTool({ name: t.name, href, desc: GROUPS.find((g) => g.key === t.g)?.desc ?? "" });
        return;
      }
    }
  }, [ref]);
  return tool;
}

export default function BlogArticleLayout({
  title,
  slug,
  description,
  dateFormatted,
  tags,
  readingTime,
  headings,
  summary,
  heroImage,
  locale = "en",
  children,
}: BlogArticleLayoutProps) {
  const articleRef = useRef<HTMLDivElement>(null);
  const isIt = locale === "it";
  const blogBase = locale === "en" ? "/blog" : `/${locale}/blog`;
  const articleUrl = `https://www.sammapix.com${blogBase}/${slug}`;
  const tool = useArticleTool(articleRef);
  const [copied, setCopied] = useState(false);

  // de/fr/es have single articles but no list page of their own: "← Blog" goes to the main one.
  const blogIndex = locale === "en" || isIt ? blogBase : "/blog";

  const t = locale === "es"
    ? { blog: "Blog", updated: "Actualizado", min: "min de lectura", short: "En resumen", toc: "En este artículo", try: "Pruébalo aquí · gratis", fromArticle: "La herramienta de este artículo", open: "Abrir la herramienta", all: `Las ${TOOL_COUNT} herramientas`, allDesc: "Comprime, convierte, redimensiona y más, gratis.", share: "Compartir", copy: "Copiar enlace", copiedL: "Copiado", keep: "Sigue leyendo (en inglés)" }
    : locale === "fr"
    ? { blog: "Blog", updated: "Mis à jour le", min: "min de lecture", short: "En bref", toc: "Dans cet article", try: "Essayez ici · gratuit", fromArticle: "L'outil de cet article", open: "Ouvrir l'outil", all: `Les ${TOOL_COUNT} outils`, allDesc: "Compresser, convertir, redimensionner et plus, gratuitement.", share: "Partager", copy: "Copier le lien", copiedL: "Copié", keep: "À lire aussi (en anglais)" }
    : locale === "de"
    ? { blog: "Blog", updated: "Aktualisiert am", min: "Min. Lesezeit", short: "Kurz gesagt", toc: "In diesem Artikel", try: "Hier ausprobieren · gratis", fromArticle: "Das Tool aus diesem Artikel", open: "Tool öffnen", all: `Alle ${TOOL_COUNT} Tools`, allDesc: "Komprimieren, konvertieren, skalieren und mehr, gratis.", share: "Teilen", copy: "Link kopieren", copiedL: "Kopiert", keep: "Weiterlesen (auf Englisch)" }
    : isIt
    ? { blog: "Blog", updated: "Aggiornato", min: "min di lettura", short: "In breve", toc: "In questo articolo", try: "Provalo qui · gratis", fromArticle: "Il tool di questo articolo", open: "Apri il tool", all: `Tutti i ${TOOL_COUNT} tool`, allDesc: "Comprimi, converti, ridimensiona e altro, gratis.", share: "Condividi", copy: "Copia link", copiedL: "Copiato", keep: "Continua a leggere" }
    : { blog: "Blog", updated: "Updated", min: "min read", short: "In short", toc: "In this article", try: "Try it here · free", fromArticle: "The tool from this article", open: "Open the tool", all: `All ${TOOL_COUNT} tools`, allDesc: "Compress, convert, resize and more, free.", share: "Share", copy: "Copy link", copiedL: "Copied", keep: "Keep reading" };

  const card = tool ?? { name: t.all, href: "/tools", desc: t.allDesc };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  const ToolCard = (
    <div className="rounded-2xl bg-lime p-5 shadow-[inset_0_0_0_2px_#0A0A0A]">
      <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em]">{t.try}</p>
      <p className="m-0 mt-2 font-display text-[22px] font-bold leading-[1.1] tracking-[-0.03em]">{tool ? card.name : t.fromArticle}</p>
      <p className="m-0 mt-2 text-[14px] leading-[1.45]">{tool ? (locale === "en" ? card.desc : t.allDesc) : `${card.name}: ${card.desc}`}</p>
      <Link
        href={card.href}
        className="mt-4 flex h-12 items-center justify-center gap-2.5 rounded-[10px] bg-ink text-[15px] font-bold text-white transition-transform duration-150 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[0.98]"
      >
        <span className="grid h-5 w-5 place-items-center rounded-[3px] bg-white"><PixelIcon kind="img" size={14} /></span>
        {tool ? t.open : card.name}
      </Link>
    </div>
  );

  const related = isIt ? [] : getRelatedPosts(slug, tags, 3);

  return (
    <>
      <ReadingProgressBar />
      <div className="bg-white text-ink">
        <div className="mx-auto max-w-[1360px] px-4 pb-24 pt-6 md:px-14 md:pt-12 lg:grid lg:grid-cols-[minmax(0,800px)_360px] lg:justify-between lg:gap-12 lg:pb-16">
          <div className="min-w-0">
            <Link href={blogIndex} className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey hover:text-ink">
              ← {t.blog}
            </Link>

            <article>
              <header className="mt-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                  {tags.map((tag, i) => (
                    <span key={tag} className={`px-2 py-1 ${i === 0 ? "bg-lime" : "shadow-[inset_0_0_0_1.5px_#0A0A0A]"}`}>{tag}</span>
                  ))}
                  <span className="text-grey">
                    {t.updated} {dateFormatted} · {readingTime} {t.min}
                  </span>
                </div>
                <h1 className="font-display m-0 mt-4 font-display text-[32px] font-bold leading-[1.04] tracking-[-0.045em] md:text-[50px]">{title}</h1>
                <p className="m-0 mt-4 text-[16px] leading-[1.5] text-grey md:text-[19px]">{description}</p>
              </header>

              {heroImage && (
                <div className="mt-6 [&_figcaption]:mt-2 [&_figcaption]:text-left [&_figcaption]:text-[13px] [&_figcaption]:text-grey [&_img]:rounded-xl [&_img]:shadow-[0_0_0_1.5px_#0A0A0A]">
                  {heroImage}
                </div>
              )}

              <TextToSpeech slug={slug} articleRef={articleRef} locale={isIt ? "it" : "en"} />

              <div className="mt-5 lg:hidden">{ToolCard}</div>

              {summary && summary.length > 0 && (
                <div className="mt-5 rounded-xl bg-paper p-5 md:p-6">
                  <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">{t.short}</p>
                  <ul className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0">
                    {summary.map((s, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-[1.5]">
                        <span className="mt-[7px] h-2 w-2 shrink-0 bg-ink" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 lg:hidden">
                <TableOfContents headings={headings} title={t.toc} />
              </div>

              <div ref={articleRef} className="blog-art mt-8">
                {children}
              </div>
            </article>

            <div className="lg:hidden">
              <ArticleAd />
            </div>
            <MultiplexAd />

            <div className="mt-10 flex flex-wrap items-center gap-2 text-[13px] font-bold">
              <span className="mr-1 flex items-center gap-1.5"><PixelIcon kind="node" size={14} />{t.share}</span>
              <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-1.5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper">X</a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-1.5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper">LinkedIn</a>
              <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${articleUrl}`)}`} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-1.5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper">WhatsApp</a>
              <button type="button" onClick={copy} className="rounded-full px-3 py-1.5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper">{copied ? t.copiedL : t.copy}</button>
            </div>

            <Link href="/about" className="mt-6 flex items-center gap-4 rounded-2xl p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-paper md:p-5">
              <Image src="/luca-sammarco.jpg" alt="Luca Sammarco" width={56} height={56} className="h-14 w-14 shrink-0 rounded-[6px] object-cover" />
              <span>
                <span className="block text-[16px] font-bold">Luca Sammarco</span>
                <span className="block text-[13px] text-grey">Founder of SammaPix · Digital Product Builder</span>
              </span>
            </Link>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 flex flex-col gap-7">
              {ToolCard}
              <TableOfContents headings={headings} title={t.toc} />
              <AdUnit adSlot="2928846393" adFormat="vertical" className="overflow-hidden rounded-xl" />
            </div>
          </aside>
        </div>

        {(related.length > 0 || isIt) && (
          <section className="bg-paper px-4 py-12 md:px-14 md:py-16">
            <div className="mx-auto max-w-[1360px]">
              {isIt ? (
                <ItRelatedArticles currentSlug={slug} />
              ) : (
                <>
                  <h2 className="font-display m-0 font-display text-[28px] font-bold tracking-[-0.04em] md:text-[34px]">{t.keep}</h2>
                  <div className="mt-6 grid gap-3 md:grid-cols-3">
                    {related.map((p) => (
                      <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:-translate-y-0.5">
                        <span className="grid h-20 place-items-center"><PixelIcon kind="img" size={54} /></span>
                        <span className="mt-3 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">{p.tags[0]}</span>
                        <span className="mt-1 text-[15px] font-bold leading-[1.3]">{p.title}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 bg-ink px-4 py-2.5 text-white lg:hidden">
        <span className="min-w-0 truncate text-[14px] font-bold">{tool ? tool.name : t.all}</span>
        <Link href={card.href} className="shrink-0 rounded-[10px] bg-lime px-4 py-2.5 text-[14px] font-bold text-ink">
          {t.open}
        </Link>
      </div>
    </>
  );
}
