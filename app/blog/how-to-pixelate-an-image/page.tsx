import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const POST_TITLE = "How to Pixelate (or Censor) an Image Online (2026)";
const POST_DATE = "2026-12-08";
const POST_DATE_FORMATTED = "December 8, 2026";

export const metadata: Metadata = {
  title: "How to Pixelate (or Censor) an Image Online (2026)",
  description:
    "Pixelate an image for free to censor faces, licence plates or sensitive info — or for a retro look. Adjustable blocks, batch, in your browser, nothing uploaded.",
  alternates: { canonical: `${APP_URL}/blog/how-to-pixelate-an-image` },
  keywords: [
    "how to pixelate an image",
    "pixelate image online",
    "censor image online",
    "pixelate photo",
    "blur out faces",
    "pixelate picture free",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "Pixelate an image free to censor faces/plates/sensitive info, or for a retro look. Adjustable blocks, in your browser.",
    url: `${APP_URL}/blog/how-to-pixelate-an-image`,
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
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-pixelate-an-image` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Pixelate an Image", item: `${APP_URL}/blog/how-to-pixelate-an-image` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How do I pixelate an image?", acceptedAnswer: { "@type": "Answer", text: "Drop it into a pixelate tool, set the block size, and download. Bigger blocks mean stronger censoring. SammaPix does it in your browser, so nothing is uploaded." } },
    { "@type": "Question", name: "Is pixelating safe for censoring?", acceptedAnswer: { "@type": "Answer", text: "For casual sharing, a strong pixelation (large blocks) obscures faces and text well. For truly sensitive data, combine it with stripping metadata and use large blocks so detail can't be recovered." } },
    { "@type": "Question", name: "Is it free and private?", acceptedAnswer: { "@type": "Answer", text: "Yes — SammaPix pixelates entirely in your browser, so the image never leaves your device, and it's free with no signup." } },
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
        slug="how-to-pixelate-an-image"
        description="Pixelating is the quickest way to censor a face, a licence plate or sensitive text before you share a photo — and it doubles as a retro effect. Here's how to do it free, in your browser, with nothing uploaded."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Privacy", "Creative"]}
        readingTime={5}
        headings={[
          { id: "what", title: "Pixelate vs blur: which to use" },
          { id: "fastest", title: "The fastest free way" },
          { id: "steps", title: "Step by step" },
          { id: "censor", title: "Censoring safely" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "Pixelating breaks the image into blocks — great for censoring faces, plates or text.",
          "Bigger blocks = stronger censoring; small blocks = a subtle retro look.",
          "Blur is softer; pixelate is blockier and usually reads as 'censored'.",
          "Do it in your browser so the sensitive image never leaves your device.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/smartsort-animal-dog.webp" alt="An image being pixelated into blocks" className="w-full rounded-lg" loading="eager" />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">Bigger blocks censor more; smaller blocks give a retro look.</figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">Pixelate an image now, free</h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix Pixelate Image tool blocks out any photo with an adjustable size — in batch, in your browser, nothing uploaded.
            </p>
            <Link href="/tools/pixelate-image" className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Pixelate an Image, Free <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            To pixelate an image, use the{" "}
            <Link href="/tools/pixelate-image" className="text-[#6366F1] hover:underline">SammaPix Pixelate Image</Link> tool:
            drop your photo, set the block size (bigger = stronger censoring), and download. It runs in your browser, so a sensitive image never leaves your device. Free, batch, no signup.
          </p>
        </div>

        <h2 id="what">Pixelate vs blur: which to use</h2>
        <p>
          <strong>Pixelate</strong> breaks the image into solid blocks — it reads clearly as &quot;censored&quot; and, with large
          blocks, makes detail impossible to recover. <strong>Blur</strong> is softer and more natural, good for de-emphasizing a
          background. For hiding a face, plate or private text, pixelation with large blocks is usually the safer choice. (Prefer a
          soft look? Use the <Link href="/tools/blur-image" className="text-[#6366F1] hover:underline">Blur Image</Link> tool.)
        </p>

        <h2 id="fastest">The fastest free way</h2>
        <p>
          The <Link href="/tools/pixelate-image" className="text-[#6366F1] hover:underline">Pixelate Image</Link> tool applies an
          adjustable block pixelation in one pass, on a whole batch at once, entirely in your browser — nothing is uploaded, which
          matters when the whole point is privacy.
        </p>

        <h2 id="steps">Step by step</h2>
        <ol>
          <li>Open <Link href="/tools/pixelate-image" className="text-[#6366F1] hover:underline">Pixelate Image</Link>.</li>
          <li>Drop your photo (or a whole batch).</li>
          <li>Set the block size — larger blocks for stronger censoring.</li>
          <li>Download each image or the batch as a ZIP.</li>
        </ol>

        <h2 id="censor">Censoring safely</h2>
        <p>
          For genuinely sensitive content, use <strong>large blocks</strong> (so detail can&apos;t be reconstructed) and also{" "}
          <Link href="/tools/strip-exif-compress" className="text-[#6366F1] hover:underline">strip the EXIF metadata</Link> — a photo
          can carry GPS and camera data even after you pixelate the visible part.
        </p>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">How do I pixelate an image?</p>
        <p>Drop it in, set the block size, download. Bigger blocks censor more.</p>
        <p className="font-semibold mt-4">Is it private?</p>
        <p>Yes — it runs in your browser; the image never leaves your device.</p>
      </BlogArticleLayout>
    </>
  );
}
