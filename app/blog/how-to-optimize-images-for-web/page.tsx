import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

// ── Metadata ──────────────────────────────────────────────────────────────────

const POST_TITLE = "How to Optimize Images for the Web (Free, 2026)";
const POST_DATE = "2026-12-07";
const POST_DATE_FORMATTED = "December 7, 2026";

export const metadata: Metadata = {
  title: "How to Optimize Images for the Web (Free, 2026)",
  description:
    "The three levers that actually shrink web images — resize, compress, WebP — and the fastest free way to apply all three in one click, in your browser, nothing uploaded.",
  alternates: { canonical: `${APP_URL}/blog/how-to-optimize-images-for-web` },
  keywords: [
    "how to optimize images for web",
    "optimize images for website",
    "reduce image size for web",
    "compress images for website",
    "web image optimization",
    "optimize images for page speed",
    "convert images to webp",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "Resize, compress and convert to WebP — the three levers that shrink web images — and the fastest free way to do all three in one click.",
    url: `${APP_URL}/blog/how-to-optimize-images-for-web`,
    type: "article",
    authors: ["https://lucasammarco.com"],
  },
};

// ── Schemas ────────────────────────────────────────────────────────────────────

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: POST_TITLE,
  description: metadata.description,
  datePublished: POST_DATE,
  dateModified: POST_DATE,
  author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" },
  publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-optimize-images-for-web` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Optimize Images for the Web", item: `${APP_URL}/blog/how-to-optimize-images-for-web` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best size for web images?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most websites, cap the longest side at 1920px for full-width images and 800-1200px for in-content images. Shipping a 4000px photo and letting the browser shrink it wastes bandwidth and hurts page speed — resize it first.",
      },
    },
    {
      "@type": "Question",
      name: "How do I reduce image file size without losing quality?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Do three things: resize to the real display size, compress to around 80% quality (the sweet spot where the eye can't tell), and convert to WebP. Together they typically cut 70-90% of the file weight while looking identical.",
      },
    },
    {
      "@type": "Question",
      name: "Should I use WebP for web images?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. WebP is 25-35% smaller than JPEG at the same quality and is supported by every modern browser. It's the single easiest format win for page speed and Core Web Vitals.",
      },
    },
    {
      "@type": "Question",
      name: "Is it safe to optimize images online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the tool. Many optimizers upload your images to a server. SammaPix runs entirely in your browser — the files never leave your device — which matters for client work and unpublished photos.",
      },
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
        slug="how-to-optimize-images-for-web"
        description="Big images are the number-one cause of slow pages. This guide explains the three levers that actually shrink a web image — resize, compress, WebP — and shows the fastest free way to apply all three at once, right in your browser."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Workflow", "SEO"]}
        readingTime={8}
        headings={[
          { id: "why", title: "Why image optimization matters" },
          { id: "levers", title: "The 3 levers that actually shrink an image" },
          { id: "resize", title: "1. Resize to the real display size" },
          { id: "compress", title: "2. Compress to ~80% quality" },
          { id: "webp", title: "3. Convert to WebP" },
          { id: "fastest", title: "The fastest way: all three in one click" },
          { id: "steps", title: "Step by step" },
          { id: "mistakes", title: "Common mistakes to avoid" },
          { id: "privacy", title: "A note on privacy" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "Oversized images are the most common cause of slow pages and poor Core Web Vitals.",
          "Three levers shrink a web image: resize to the real display size, compress to ~80% quality, and convert to WebP.",
          "Applied together they typically cut 70-90% of the file weight with no visible quality loss.",
          "The fastest free way is a one-click combo that runs all three in a single pass, in batch.",
          "Prefer a tool that optimizes in your browser (nothing uploaded) for client work and unpublished photos.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/demo/cull-thailand.webp"
              alt="A vivid travel photo — the kind of large image that needs optimizing before it goes on a website"
              className="w-full rounded-lg"
              loading="eager"
            />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">
              A straight-from-camera photo can be 5-10&nbsp;MB. On the web it should be a fraction of that.
            </figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">
              Optimize your images right now, free
            </h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix Optimize Images combo resizes, compresses and converts to WebP in one pass — in batch,
              in your browser, nothing uploaded. Drop your photos, download the web-ready versions.
            </p>
            <Link
              href="/tools/optimize-images"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              Optimize Images Online, Free
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        {/* ── Quick Answer ──────────────────────────────────────────────── */}
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            To optimize images for the web, apply three things in order: <strong>resize</strong> to the real
            display size (cap the longest side at ~1920px), <strong>compress</strong> to about 80% quality, and{" "}
            <strong>convert to WebP</strong>. The quickest free way is the{" "}
            <Link href="/tools/optimize-images" className="text-[#6366F1] hover:underline">SammaPix Optimize Images</Link>{" "}
            combo, which runs all three in one pass, in batch, in your browser — nothing uploaded.
          </p>
        </div>

        <h2 id="why">Why image optimization matters</h2>
        <p>
          Images are almost always the heaviest thing on a web page. A single photo straight from a phone or
          camera can weigh <strong>5-10&nbsp;MB</strong>; a page with a dozen of those is a slow, janky
          experience — especially on mobile data. Google measures this directly through{" "}
          <strong>Core Web Vitals</strong> (Largest Contentful Paint in particular), and slow pages rank worse and
          convert worse. Optimizing images is the highest-leverage speed fix most sites never do.
        </p>
        <p>
          The goal is simple: ship the <em>smallest file that still looks great</em> at the size it&apos;s actually
          displayed. Three levers get you there.
        </p>

        <h2 id="levers">The 3 levers that actually shrink an image</h2>
        <p>
          Every real optimization is some combination of these three. Skipping any one leaves easy weight on the table:
        </p>
        <div className="overflow-x-auto my-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#2A2A2A] text-left">
                <th className="py-2 pr-4 font-semibold">Lever</th>
                <th className="py-2 pr-4 font-semibold">What it does</th>
                <th className="py-2 font-semibold">Typical saving</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 dark:border-[#242424]">
                <td className="py-2 pr-4 font-medium">Resize</td>
                <td className="py-2 pr-4">Cuts the pixel dimensions to the real display size</td>
                <td className="py-2">Huge (often 50-80%)</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]">
                <td className="py-2 pr-4 font-medium">Compress</td>
                <td className="py-2 pr-4">Lowers quality to the point the eye can&apos;t tell</td>
                <td className="py-2">30-60%</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]">
                <td className="py-2 pr-4 font-medium">WebP</td>
                <td className="py-2 pr-4">Switches to a more efficient format</td>
                <td className="py-2">A further 25-35%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="resize">1. Resize to the real display size</h2>
        <p>
          This is the biggest win and the most overlooked. If an image is shown at 800px wide on your site but you
          uploaded a 4000px original, the browser downloads all 4000px and throws most of them away. Resizing the
          longest side down to what&apos;s actually displayed — <strong>1920px</strong> for a full-width hero,{" "}
          <strong>800-1200px</strong> for in-content images — removes megabytes before you do anything else.
        </p>

        <h2 id="compress">2. Compress to ~80% quality</h2>
        <p>
          Photographs are stored with a quality setting. At 100% you keep detail nobody can see; dropping to around{" "}
          <strong>80%</strong> is the classic sweet spot where the file gets much smaller and the image still looks
          identical at normal viewing size. Go too low (below ~60%) and you start to see blocky artifacts, so 80%
          is a safe default for the web.
        </p>

        <h2 id="webp">3. Convert to WebP</h2>
        <p>
          JPEG and PNG are decades old. <strong>WebP</strong> is a modern format that stores the same image in
          25-35% less space, and every current browser supports it. Converting your optimized JPEGs to WebP is a
          free extra win on top of resizing and compression — it&apos;s the format most fast sites now serve.
        </p>
        <p>
          (There&apos;s a newer format, AVIF, that&apos;s even smaller, but encoding is slower and support is still
          catching up. WebP is the pragmatic choice in 2026.)
        </p>

        <h2 id="fastest">The fastest way: all three in one click</h2>
        <p>
          You could do resize, compress and convert as three separate steps in three different tools. Or you can run
          them as a single <strong>combo pipeline</strong>. The{" "}
          <Link href="/tools/optimize-images" className="text-[#6366F1] hover:underline">SammaPix Optimize Images</Link>{" "}
          tool chains all three — Resize → Compress → WebP — and runs them in one pass, on a whole batch of images at
          once. It&apos;s free, needs no signup, and runs <strong>entirely in your browser</strong>, so your photos are
          never uploaded anywhere.
        </p>
        <p>
          Want a different recipe? You can also grab just two of the levers:{" "}
          <Link href="/tools/resize-compress" className="text-[#6366F1] hover:underline">Resize and Compress</Link>,{" "}
          <Link href="/tools/resize-webp" className="text-[#6366F1] hover:underline">Resize and WebP</Link>, or{" "}
          <Link href="/tools/compress-webp" className="text-[#6366F1] hover:underline">Compress and WebP</Link>.
        </p>

        <h2 id="steps">Step by step</h2>
        <ol>
          <li>Open <Link href="/tools/optimize-images" className="text-[#6366F1] hover:underline">Optimize Images</Link>.</li>
          <li>Drop your photos onto the Input node (one or a whole folder).</li>
          <li>The pipeline runs automatically: each image is resized to 1920px, compressed to 80%, then converted to WebP.</li>
          <li>Download each result, or the whole batch as a single ZIP.</li>
        </ol>
        <p>
          Every setting is a node on the canvas, so you can nudge the size or quality if you want — or add steps
          (crop, watermark, strip metadata) for a custom pipeline.
        </p>

        <h2 id="mistakes">Common mistakes to avoid</h2>
        <ul>
          <li><strong>Uploading originals and resizing with CSS.</strong> The browser still downloads the full file. Resize the actual pixels.</li>
          <li><strong>Compressing twice.</strong> Re-compressing an already-compressed image just adds artifacts without saving much. Start from the original.</li>
          <li><strong>Using PNG for photos.</strong> PNG is for graphics and transparency. For photographs, JPEG or WebP is far smaller.</li>
          <li><strong>Forgetting WebP.</strong> It&apos;s a free 25-35% on top — don&apos;t leave it on the table.</li>
        </ul>

        <h2 id="privacy">A note on privacy</h2>
        <p>
          Many online optimizers upload your images to their servers to process them. For published marketing photos
          that may be fine, but for <strong>client work, product shots before launch, or personal photos</strong>, it
          isn&apos;t. SammaPix does all the work in your browser using the same engine that powers its visual Node
          Studio — the files never leave your device.
        </p>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">What is the best size for web images?</p>
        <p>
          Cap the longest side at 1920px for full-width images and 800-1200px for in-content ones. Match the real
          display size; don&apos;t ship pixels the page never shows.
        </p>
        <p className="font-semibold mt-4">How do I reduce file size without losing quality?</p>
        <p>
          Resize to the display size, compress to ~80%, and convert to WebP. Together that&apos;s usually a 70-90%
          reduction with no visible difference.
        </p>
        <p className="font-semibold mt-4">Should I use WebP?</p>
        <p>Yes — it&apos;s smaller than JPEG at the same quality and universally supported.</p>
      </BlogArticleLayout>
    </>
  );
}
