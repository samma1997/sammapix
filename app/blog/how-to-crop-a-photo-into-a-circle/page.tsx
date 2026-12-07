import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const POST_TITLE = "How to Crop a Photo Into a Circle (Free, 2026)";
const POST_DATE = "2026-12-07";
const POST_DATE_FORMATTED = "December 7, 2026";

export const metadata: Metadata = {
  title: "How to Crop a Photo Into a Circle (Free, 2026)",
  description:
    "Make a round profile picture in seconds: crop to a square, apply a circle mask, keep a transparent background. Free, batch, in your browser — nothing uploaded.",
  alternates: { canonical: `${APP_URL}/blog/how-to-crop-a-photo-into-a-circle` },
  keywords: [
    "crop photo into circle",
    "circle crop image",
    "round profile picture",
    "make image round online",
    "circle crop transparent background",
    "round avatar maker free",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "Crop any photo into a circle with a transparent background — a round profile picture in seconds. Free, batch, in your browser.",
    url: `${APP_URL}/blog/how-to-crop-a-photo-into-a-circle`,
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
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-crop-a-photo-into-a-circle` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Crop a Photo Into a Circle", item: `${APP_URL}/blog/how-to-crop-a-photo-into-a-circle` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I crop a photo into a circle?",
      acceptedAnswer: { "@type": "Answer", text: "Crop the photo to a square, then apply a circle mask. The corners outside the circle become transparent, giving you a round PNG you can drop onto any background or use as an avatar." },
    },
    {
      "@type": "Question",
      name: "Will the background be transparent?",
      acceptedAnswer: { "@type": "Answer", text: "Yes — the circle mask outputs a PNG with transparency, so the area outside the circle is clear rather than white." },
    },
    {
      "@type": "Question",
      name: "Can I do it for many photos at once?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. The SammaPix Round Profile Picture combo processes a whole batch in one pass and hands you a ZIP of round PNGs." },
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
        slug="how-to-crop-a-photo-into-a-circle"
        description="A round profile picture is two moves: crop to a square, then mask to a circle with a transparent background. Here's the fastest free way to do it — one photo or a whole batch — in your browser."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Creative"]}
        readingTime={5}
        headings={[
          { id: "two-moves", title: "A circle crop is two moves" },
          { id: "fastest", title: "The fastest free way" },
          { id: "steps", title: "Step by step" },
          { id: "transparent", title: "Keeping the transparent background" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "A circle crop = square crop + circle mask.",
          "The mask outputs a transparent PNG, so the corners are clear, not white.",
          "Drag the crop frame to center a face before masking.",
          "The Round Profile Picture combo does it in one pass, for a whole batch, in your browser.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/smartsort-animal-dog.webp" alt="A photo being cropped into a round profile picture" className="w-full rounded-lg" loading="eager" />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">Square crop, then a circle mask with a transparent background.</figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">Make a round profile picture, free</h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix Round Profile Picture combo crops to a square (drag to frame the face) and masks it to a circle — a transparent round PNG, in your browser.
            </p>
            <Link href="/tools/profile-picture" className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Circle Crop, Free <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            To crop a photo into a circle, crop it to a square and apply a circle mask so the corners become transparent. The
            quickest free way is{" "}
            <Link href="/tools/profile-picture" className="text-[#6366F1] hover:underline">SammaPix Round Profile Picture</Link>:
            drag the frame to center the face, and it outputs a round PNG with a transparent background — in batch, in your browser, nothing uploaded.
          </p>
        </div>

        <h2 id="two-moves">A circle crop is two moves</h2>
        <p>
          A round avatar is really two steps: <strong>crop to a square</strong> so the circle is centered correctly, then{" "}
          <strong>apply a circle mask</strong> that hides everything outside the circle. Do them in order and you get a clean
          round image every time.
        </p>

        <h2 id="fastest">The fastest free way</h2>
        <p>
          The{" "}
          <Link href="/tools/profile-picture" className="text-[#6366F1] hover:underline">Round Profile Picture</Link>{" "}
          combo chains Crop → Circle and runs them in one pass. You can <strong>drag the crop frame</strong> right on your
          photo to center a face before the mask is applied, and process a whole batch of avatars at once.
        </p>

        <h2 id="steps">Step by step</h2>
        <ol>
          <li>Open <Link href="/tools/profile-picture" className="text-[#6366F1] hover:underline">Round Profile Picture</Link>.</li>
          <li>Drop your photo (or many).</li>
          <li>Drag the crop frame to center the face, keep the 1:1 ratio.</li>
          <li>The circle mask is applied automatically — download the round PNG or the batch as a ZIP.</li>
        </ol>

        <h2 id="transparent">Keeping the transparent background</h2>
        <p>
          The circle mask outputs a <strong>PNG with transparency</strong>, so the four corners outside the circle are clear
          — you can place the avatar on any color or background without a white box around it. If you specifically want a
          solid color behind it, add a Background node in Node Studio.
        </p>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">Will the background be transparent?</p>
        <p>Yes — it outputs a transparent PNG.</p>
        <p className="font-semibold mt-4">Can I do many at once?</p>
        <p>Yes — drop a whole batch and get a ZIP of round PNGs.</p>
      </BlogArticleLayout>
    </>
  );
}
