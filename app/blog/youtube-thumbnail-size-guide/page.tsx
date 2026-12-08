import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const POST_TITLE = "YouTube Thumbnail Size: The Complete Guide (2026)";
const POST_DATE = "2026-12-08";
const POST_DATE_FORMATTED = "December 8, 2026";

export const metadata: Metadata = {
  title: "YouTube Thumbnail Size: The Complete Guide (2026)",
  description:
    "The correct YouTube thumbnail size is 1280×720 (16:9), under 2MB. Here's everything that matters — dimensions, ratio, file size, formats — and the fastest free way to make one.",
  alternates: { canonical: `${APP_URL}/blog/youtube-thumbnail-size-guide` },
  keywords: [
    "youtube thumbnail size",
    "youtube thumbnail dimensions",
    "youtube thumbnail size 2026",
    "1280x720 thumbnail",
    "youtube thumbnail ratio",
    "how big should a youtube thumbnail be",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "YouTube thumbnail size is 1280×720 (16:9), under 2MB. Dimensions, ratio, file size, and the fastest free way to make one.",
    url: `${APP_URL}/blog/youtube-thumbnail-size-guide`,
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
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/youtube-thumbnail-size-guide` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "YouTube Thumbnail Size Guide", item: `${APP_URL}/blog/youtube-thumbnail-size-guide` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What is the correct YouTube thumbnail size?", acceptedAnswer: { "@type": "Answer", text: "1280×720 pixels, a 16:9 aspect ratio, kept under 2MB. This is YouTube's recommended size and looks sharp on every device." } },
    { "@type": "Question", name: "What aspect ratio is a YouTube thumbnail?", acceptedAnswer: { "@type": "Answer", text: "16:9 — the same ratio as the video player. 1280×720 is the ideal resolution; the minimum width is 640px." } },
    { "@type": "Question", name: "Why won't my thumbnail upload?", acceptedAnswer: { "@type": "Answer", text: "Usually the file is over 2MB or the wrong format. Keep it under 2MB and use JPG, PNG or WebP. Compressing it fixes most upload errors." } },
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
        slug="youtube-thumbnail-size-guide"
        description="Get the YouTube thumbnail size right the first time: 1280×720, 16:9, under 2MB. This guide covers every spec that matters and the fastest free way to make a perfect thumbnail from any image."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Workflow"]}
        readingTime={5}
        headings={[
          { id: "specs", title: "YouTube thumbnail specs at a glance" },
          { id: "why", title: "Why the size matters" },
          { id: "fastest", title: "The fastest way to make one" },
          { id: "steps", title: "Step by step" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "YouTube thumbnail size: 1280×720 pixels, 16:9 ratio, under 2MB.",
          "Minimum width is 640px; use JPG, PNG or WebP.",
          "A too-large file is the #1 reason thumbnails fail to upload — compress it.",
          "The SammaPix YouTube Thumbnail Maker crops, resizes and compresses in one pass.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/crop-16-9.jpg" alt="A 16:9 image being prepared as a YouTube thumbnail" className="w-full rounded-lg" loading="eager" />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">1280×720, 16:9, under 2MB — the thumbnail YouTube wants.</figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">Make a perfect thumbnail, free</h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix YouTube Thumbnail Maker crops any image to 16:9, resizes it to 1280×720 and compresses it under 2MB — in your browser, nothing uploaded.
            </p>
            <Link href="/tools/youtube-thumbnail" className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Make a Thumbnail, Free <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            A YouTube thumbnail should be <strong>1280×720 pixels</strong> (16:9 ratio), kept <strong>under 2MB</strong>. The quickest free way is the{" "}
            <Link href="/tools/youtube-thumbnail" className="text-[#6366F1] hover:underline">SammaPix YouTube Thumbnail Maker</Link>, which crops, resizes and compresses in one pass — in your browser, nothing uploaded.
          </p>
        </div>

        <h2 id="specs">YouTube thumbnail specs at a glance</h2>
        <div className="overflow-x-auto my-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#2A2A2A] text-left">
                <th className="py-2 pr-4 font-semibold">Spec</th>
                <th className="py-2 font-semibold">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 dark:border-[#242424]"><td className="py-2 pr-4 font-medium">Resolution</td><td className="py-2">1280 × 720 px</td></tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]"><td className="py-2 pr-4 font-medium">Aspect ratio</td><td className="py-2">16:9</td></tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]"><td className="py-2 pr-4 font-medium">Minimum width</td><td className="py-2">640 px</td></tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]"><td className="py-2 pr-4 font-medium">Max file size</td><td className="py-2">2 MB</td></tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]"><td className="py-2 pr-4 font-medium">Formats</td><td className="py-2">JPG, PNG, WebP (GIF)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="why">Why the size matters</h2>
        <p>
          YouTube displays thumbnails at many sizes — tiny in search, large on the watch page, and on TVs. Uploading at the
          recommended <strong>1280×720</strong> means it stays crisp everywhere and isn&apos;t re-compressed into mush. Go smaller
          and it looks soft; go way bigger and you hit the 2MB limit or a failed upload.
        </p>

        <h2 id="fastest">The fastest way to make one</h2>
        <p>
          Instead of fighting an editor, run your image through the{" "}
          <Link href="/tools/youtube-thumbnail" className="text-[#6366F1] hover:underline">YouTube Thumbnail Maker</Link>: it crops
          to 16:9 (drag the frame to pick the shot), resizes to 1280×720, and compresses under 2MB — all in one pass, free, in your browser.
        </p>

        <h2 id="steps">Step by step</h2>
        <ol>
          <li>Open the <Link href="/tools/youtube-thumbnail" className="text-[#6366F1] hover:underline">Thumbnail Maker</Link>.</li>
          <li>Drop your image and drag the crop frame over the key part.</li>
          <li>It&apos;s sized to 1280×720 and compressed automatically.</li>
          <li>Download — ready to upload to YouTube.</li>
        </ol>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">What size is a YouTube thumbnail?</p>
        <p>1280×720 pixels, 16:9, under 2MB.</p>
        <p className="font-semibold mt-4">Why won&apos;t it upload?</p>
        <p>It&apos;s usually over 2MB — compress it and try again.</p>
      </BlogArticleLayout>
    </>
  );
}
