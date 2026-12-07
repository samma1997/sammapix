import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const POST_TITLE = "How to Compress an Image Without Losing Quality (2026)";
const POST_DATE = "2026-12-07";
const POST_DATE_FORMATTED = "December 7, 2026";

export const metadata: Metadata = {
  title: "How to Compress an Image Without Losing Quality (2026)",
  description:
    "The real way to shrink a JPG or PNG without visible quality loss: resize to the right size, compress at ~80%, and let a guard keep the original if it can't do better. Free, in your browser.",
  alternates: { canonical: `${APP_URL}/blog/how-to-compress-an-image-without-losing-quality` },
  keywords: [
    "compress image without losing quality",
    "reduce image file size without losing quality",
    "compress jpeg without quality loss",
    "compress png without losing quality",
    "shrink image file size",
    "lossless image compression online",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "Shrink a JPG or PNG without visible quality loss: resize, compress at ~80%, keep the original if it can't do better. Free, in your browser.",
    url: `${APP_URL}/blog/how-to-compress-an-image-without-losing-quality`,
    type: "article",
    authors: ["https://lucasammarco.com"],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: POST_TITLE,
  description: metadata.description,
  datePublished: POST_DATE,
  dateModified: POST_DATE,
  author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" },
  publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-compress-an-image-without-losing-quality` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Compress an Image Without Losing Quality", item: `${APP_URL}/blog/how-to-compress-an-image-without-losing-quality` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can you compress an image without losing quality?",
      acceptedAnswer: { "@type": "Answer", text: "Practically, yes. At about 80% quality the file gets much smaller and the eye can't tell the difference at normal viewing size. Combined with resizing to the real display size, you typically cut 60-90% of the weight with no visible loss." },
    },
    {
      "@type": "Question",
      name: "What quality setting should I use?",
      acceptedAnswer: { "@type": "Answer", text: "Around 80% is the sweet spot for photos. Above that you keep detail nobody can see; below ~60% you start to see artifacts. 80% is a safe default." },
    },
    {
      "@type": "Question",
      name: "Why didn't my image get smaller?",
      acceptedAnswer: { "@type": "Answer", text: "It was probably already optimized. A good compressor never makes a file bigger — if it can't beat the original, it keeps the original and reports no change. Try a larger, straight-from-camera file to see the real saving." },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <BlogArticleLayout
        title={POST_TITLE}
        slug="how-to-compress-an-image-without-losing-quality"
        description="'Without losing quality' doesn't mean zero compression — it means compression you can't see. Here's how to get a dramatically smaller file that still looks identical, free and in your browser."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Workflow"]}
        readingTime={6}
        headings={[
          { id: "truth", title: "The truth about 'without losing quality'" },
          { id: "how", title: "The two moves that do it" },
          { id: "fastest", title: "The fastest free way" },
          { id: "steps", title: "Step by step" },
          { id: "already", title: "If it didn't get smaller" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "'Without losing quality' really means compression the eye can't detect — not zero compression.",
          "Resize to the real display size, then compress at ~80%: together that's a 60-90% saving with no visible loss.",
          "A good tool never inflates a file — if it can't beat the original it keeps it.",
          "The fastest free way is the Resize and Compress combo, in batch, in your browser.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/compress-photo.jpg" alt="A detailed photo being compressed" className="w-full rounded-lg" loading="eager" />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">The same photo can be a fraction of the size and look identical.</figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">Compress without losing quality, free</h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix Resize and Compress combo shrinks your images up to 80% with no visible loss — in batch, in your browser, nothing uploaded.
            </p>
            <Link href="/tools/resize-compress" className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Compress Images, Free <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            To compress an image without visible quality loss, <strong>resize</strong> it to the size it&apos;s actually shown at, then <strong>compress to about 80%</strong> quality. That&apos;s the point where the file shrinks a lot but the eye can&apos;t tell. The quickest free way is{" "}
            <Link href="/tools/resize-compress" className="text-[#6366F1] hover:underline">SammaPix Resize and Compress</Link> — in batch, in your browser, nothing uploaded.
          </p>
        </div>

        <h2 id="truth">The truth about &apos;without losing quality&apos;</h2>
        <p>
          Photographs are stored lossily: there is always <em>some</em> compression. &quot;Without losing quality&quot; really
          means <strong>compression you can&apos;t see</strong>. The good news is there&apos;s a huge amount of invisible
          data to throw away before anything perceptible changes — which is why an 8&nbsp;MB photo can become 800&nbsp;KB
          and look identical on screen.
        </p>

        <h2 id="how">The two moves that do it</h2>
        <p>
          <strong>1. Resize.</strong> If the image displays at 1200px but is 4000px wide, you&apos;re storing (and sending)
          pixels nobody sees. Resizing to the real display size is the biggest, cleanest saving — it removes data without
          touching the quality of what&apos;s shown.
        </p>
        <p>
          <strong>2. Compress at ~80%.</strong> Dropping the quality to around 80% removes fine data the eye can&apos;t
          resolve. Below ~60% you start to see blocky artifacts, so 80% is the safe sweet spot for photos.
        </p>

        <h2 id="fastest">The fastest free way</h2>
        <p>
          Do both in one pass with the{" "}
          <Link href="/tools/resize-compress" className="text-[#6366F1] hover:underline">Resize and Compress</Link> combo.
          It resizes to a web-friendly size then compresses, on a whole batch at once, entirely in your browser — nothing is
          uploaded. Need WebP too? Use{" "}
          <Link href="/tools/optimize-images" className="text-[#6366F1] hover:underline">Optimize Images for Web</Link>.
        </p>

        <h2 id="steps">Step by step</h2>
        <ol>
          <li>Open <Link href="/tools/resize-compress" className="text-[#6366F1] hover:underline">Resize and Compress</Link>.</li>
          <li>Drop your images.</li>
          <li>It resizes then compresses automatically; check the before → after saving on the Output node.</li>
          <li>Download each file or the whole batch as a ZIP.</li>
        </ol>

        <h2 id="already">If it didn&apos;t get smaller</h2>
        <p>
          A good compressor <strong>never inflates a file</strong>. If your image was already optimized, it keeps the
          original and reports &quot;already optimized&quot; — that&apos;s correct behavior, not a bug. Try a larger,
          straight-from-camera file and you&apos;ll see the real saving.
        </p>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">Can you compress without losing quality?</p>
        <p>Practically yes — at ~80% plus resizing, you cut 60-90% with no visible difference.</p>
        <p className="font-semibold mt-4">What quality should I use?</p>
        <p>~80% for photos. It&apos;s the sweet spot between size and visible artifacts.</p>
      </BlogArticleLayout>
    </>
  );
}
