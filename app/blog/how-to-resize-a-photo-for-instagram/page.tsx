import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

// ── Metadata ──────────────────────────────────────────────────────────────────

const POST_TITLE = "How to Resize a Photo for Instagram (Free, 2026)";
const POST_DATE = "2026-12-07";
const POST_DATE_FORMATTED = "December 7, 2026";

export const metadata: Metadata = {
  title: "How to Resize a Photo for Instagram (Free, 2026)",
  description:
    "Every Instagram size that matters in 2026 — square, portrait, stories — and the fastest free way to crop, resize to 1080px and compress a whole batch in one click, nothing uploaded.",
  alternates: { canonical: `${APP_URL}/blog/how-to-resize-a-photo-for-instagram` },
  keywords: [
    "how to resize a photo for instagram",
    "instagram photo size",
    "resize image for instagram",
    "instagram post size",
    "crop photo for instagram",
    "instagram image dimensions 2026",
    "instagram portrait size",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "Every Instagram size that matters — square, portrait, stories — and the fastest free way to crop, resize to 1080px and compress a batch in one click.",
    url: `${APP_URL}/blog/how-to-resize-a-photo-for-instagram`,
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
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-resize-a-photo-for-instagram` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Resize a Photo for Instagram", item: `${APP_URL}/blog/how-to-resize-a-photo-for-instagram` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What size should an Instagram photo be?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Instagram displays feed photos at 1080px wide. Use 1080×1080 for a square post, 1080×1350 (4:5) for a portrait post — which takes up the most space in the feed — and 1080×1920 (9:16) for stories and reels.",
      },
    },
    {
      "@type": "Question",
      name: "Why do my photos look blurry on Instagram?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually because Instagram re-compresses images it doesn't like. Upload at exactly 1080px on the short side, already compressed to about 80% quality, so Instagram has little reason to re-process it. Uploading a huge file often makes it worse, not better.",
      },
    },
    {
      "@type": "Question",
      name: "Should I post square or portrait on Instagram?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Portrait (4:5, 1080×1350) takes up more vertical space in the feed and tends to get more attention. Square (1:1) is still clean and predictable for grids. Pick per post — the crop takes a second either way.",
      },
    },
    {
      "@type": "Question",
      name: "Is it safe to resize Instagram photos online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "With SammaPix, yes — the resizing happens entirely in your browser, so your photos are never uploaded to a server. That matters for unpublished shots and client content.",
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
        slug="how-to-resize-a-photo-for-instagram"
        description="Instagram quietly re-compresses photos it doesn't like, which is why uploads often look soft. This guide lists every size that matters in 2026 and shows the fastest free way to crop, resize to 1080px and compress a whole batch at once."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Workflow"]}
        readingTime={7}
        headings={[
          { id: "sizes", title: "Instagram sizes that matter in 2026" },
          { id: "square-vs-portrait", title: "Square vs portrait: which to post" },
          { id: "fastest", title: "The fastest way: crop + resize + compress" },
          { id: "steps", title: "Step by step" },
          { id: "blurry", title: "Why your photos look blurry (and the fix)" },
          { id: "batch", title: "Doing a whole batch" },
          { id: "privacy", title: "A note on privacy" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "Instagram shows feed photos at 1080px wide: 1080×1080 (square), 1080×1350 (portrait 4:5), 1080×1920 (stories 9:16).",
          "Portrait 4:5 takes the most space in the feed and usually gets more attention.",
          "Blurry uploads are Instagram re-compressing a file it doesn't like — upload at 1080px, pre-compressed to ~80%.",
          "The fastest free way is a one-click combo: crop to the ratio, resize to 1080px, compress — in batch.",
          "SammaPix does it all in your browser, so your photos are never uploaded.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/demo/cull-france.webp"
              alt="A travel photo being prepared for an Instagram post"
              className="w-full rounded-lg"
              loading="eager"
            />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">
              Crop to the right ratio, size to 1080px, compress — then it looks sharp in the feed.
            </figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">
              Get your photos Instagram-ready, free
            </h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix Resize for Instagram combo crops to a square (or 4:5), resizes to 1080px and compresses —
              in one pass, in batch, in your browser. Drag the crop frame to pick exactly what to keep.
            </p>
            <Link
              href="/tools/instagram-ready"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              Resize for Instagram, Free
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        {/* ── Quick Answer ──────────────────────────────────────────────── */}
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            Instagram displays feed photos at <strong>1080px wide</strong>. Use <strong>1080×1080</strong> for a
            square post, <strong>1080×1350 (4:5)</strong> for a portrait post, and <strong>1080×1920 (9:16)</strong>{" "}
            for stories. The quickest free way is the{" "}
            <Link href="/tools/instagram-ready" className="text-[#6366F1] hover:underline">SammaPix Resize for Instagram</Link>{" "}
            combo: it crops to the ratio, resizes to 1080px and compresses in one pass — in your browser, nothing uploaded.
          </p>
        </div>

        <h2 id="sizes">Instagram sizes that matter in 2026</h2>
        <p>
          Instagram standardises everything to <strong>1080px on the short side</strong>. You don&apos;t need bigger —
          it just gets downscaled (and re-compressed). Here are the three sizes you&apos;ll actually use:
        </p>
        <div className="overflow-x-auto my-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#2A2A2A] text-left">
                <th className="py-2 pr-4 font-semibold">Placement</th>
                <th className="py-2 pr-4 font-semibold">Ratio</th>
                <th className="py-2 font-semibold">Pixels</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 dark:border-[#242424]">
                <td className="py-2 pr-4 font-medium">Square post</td>
                <td className="py-2 pr-4">1:1</td>
                <td className="py-2">1080 × 1080</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]">
                <td className="py-2 pr-4 font-medium">Portrait post</td>
                <td className="py-2 pr-4">4:5</td>
                <td className="py-2">1080 × 1350</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]">
                <td className="py-2 pr-4 font-medium">Stories / Reels</td>
                <td className="py-2 pr-4">9:16</td>
                <td className="py-2">1080 × 1920</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#242424]">
                <td className="py-2 pr-4 font-medium">Landscape post</td>
                <td className="py-2 pr-4">1.91:1</td>
                <td className="py-2">1080 × 566</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="square-vs-portrait">Square vs portrait: which to post</h2>
        <p>
          <strong>Portrait 4:5 (1080×1350)</strong> takes up the most vertical space in the feed, so a thumb has to
          scroll past more of your image — it generally earns more attention and is the default many creators use.{" "}
          <strong>Square 1:1</strong> is cleaner and more predictable for a tidy grid. There&apos;s no wrong answer;
          pick per post, since cropping either way takes a second.
        </p>

        <h2 id="fastest">The fastest way: crop + resize + compress</h2>
        <p>
          Getting a photo &quot;Instagram-ready&quot; is really three small jobs: <strong>crop</strong> to the right
          ratio, <strong>resize</strong> to 1080px, and <strong>compress</strong> so Instagram doesn&apos;t mangle it.
          Instead of doing those in three tools, run them as one combo. The{" "}
          <Link href="/tools/instagram-ready" className="text-[#6366F1] hover:underline">SammaPix Resize for Instagram</Link>{" "}
          pipeline chains Crop → Resize → Compress and runs them in a single pass. You can even{" "}
          <strong>drag the crop frame</strong> directly on your photo to choose exactly what stays in the square.
        </p>

        <h2 id="steps">Step by step</h2>
        <ol>
          <li>Open <Link href="/tools/instagram-ready" className="text-[#6366F1] hover:underline">Resize for Instagram</Link>.</li>
          <li>Drop your photos onto the Input node.</li>
          <li>On the Crop node, keep 1:1 for square or switch to 4:5 for portrait, then drag the frame to pick the composition.</li>
          <li>The pipeline resizes to 1080px and compresses automatically.</li>
          <li>Download each image, or the whole batch as a ZIP, ready to post.</li>
        </ol>

        <h2 id="blurry">Why your photos look blurry (and the fix)</h2>
        <p>
          The number-one reason Instagram photos look soft is that <strong>Instagram re-compresses files it
          doesn&apos;t like</strong> — typically huge uploads or odd dimensions. The fix is to hand it a file it&apos;s
          happy with: exactly <strong>1080px</strong> on the short side, already compressed to around{" "}
          <strong>80% quality</strong>. Then Instagram has little reason to re-process it, and what you see is what
          gets posted. Uploading a 20&nbsp;MB original does not help — it often makes the softness worse.
        </p>

        <h2 id="batch">Doing a whole batch</h2>
        <p>
          Planning a week of posts or a carousel? Drop them all at once. The combo processes the whole batch in a
          single pass and hands you a ZIP. If you want the same look across every shot first, run them through{" "}
          <Link href="/tools/color-match" className="text-[#6366F1] hover:underline">Color Match</Link> before resizing.
        </p>

        <h2 id="privacy">A note on privacy</h2>
        <p>
          Many &quot;resize for Instagram&quot; sites upload your photos to their servers. SammaPix resizes everything{" "}
          <strong>in your browser</strong> — your shots never leave your device, which matters for unpublished content
          and client work.
        </p>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">What size should an Instagram photo be?</p>
        <p>1080px wide: 1080×1080 square, 1080×1350 portrait (4:5), 1080×1920 for stories.</p>
        <p className="font-semibold mt-4">Why do my photos look blurry?</p>
        <p>Instagram re-compresses files it doesn&apos;t like. Upload at 1080px, pre-compressed to ~80%, and it leaves them alone.</p>
        <p className="font-semibold mt-4">Square or portrait?</p>
        <p>Portrait 4:5 takes more feed space and usually gets more attention; square is cleaner for grids.</p>
      </BlogArticleLayout>
    </>
  );
}
