import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const POST_TITLE = "WhatsApp DP Size: The Right Profile Picture Size (2026)";
const POST_DATE = "2026-12-08";
const POST_DATE_FORMATTED = "December 8, 2026";

export const metadata: Metadata = {
  title: "WhatsApp DP Size: The Right Profile Picture Size (2026)",
  description:
    "The best WhatsApp DP (display picture) size is 640×640, a square. Here's why, how to avoid a blurry DP, and the fastest free way to crop and resize one.",
  alternates: { canonical: `${APP_URL}/blog/whatsapp-dp-size-guide` },
  keywords: [
    "whatsapp dp size",
    "whatsapp profile picture size",
    "whatsapp dp dimensions",
    "whatsapp pp size",
    "whatsapp dp resolution",
    "best size for whatsapp dp",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "WhatsApp DP size is 640×640 (square). Why it matters, how to avoid a blurry DP, and the fastest free way to make one.",
    url: `${APP_URL}/blog/whatsapp-dp-size-guide`,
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
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/whatsapp-dp-size-guide` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "WhatsApp DP Size Guide", item: `${APP_URL}/blog/whatsapp-dp-size-guide` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What is the best WhatsApp DP size?", acceptedAnswer: { "@type": "Answer", text: "640×640 pixels, a square. WhatsApp displays it as a circle, so keep your face centered." } },
    { "@type": "Question", name: "Why is my WhatsApp DP blurry?", acceptedAnswer: { "@type": "Answer", text: "Usually because the photo was small or not square, so WhatsApp stretched and re-compressed it. Upload a 640×640 square and it stays sharp." } },
    { "@type": "Question", name: "Does WhatsApp crop the DP?", acceptedAnswer: { "@type": "Answer", text: "It shows the picture as a circle. Upload a square with your face centered so nothing important is cut off." } },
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
        slug="whatsapp-dp-size-guide"
        description="A blurry WhatsApp DP is almost always a size problem. The right size is a 640×640 square — here's why, how to avoid the blur, and the fastest free way to crop and resize a perfect DP."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Workflow"]}
        readingTime={4}
        headings={[
          { id: "size", title: "The right WhatsApp DP size" },
          { id: "blurry", title: "Why your DP looks blurry" },
          { id: "fastest", title: "The fastest free way" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "The best WhatsApp DP size is 640×640 pixels, a square.",
          "WhatsApp shows it as a circle — keep your face centered.",
          "A blurry DP is almost always a too-small or non-square upload.",
          "The SammaPix WhatsApp DP Maker crops and resizes to 640×640 in one pass.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/cull-japan.webp" alt="A photo being prepared as a WhatsApp DP" className="w-full rounded-lg" loading="eager" />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">A 640×640 square, face centered — a crisp WhatsApp DP.</figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">Make a crisp WhatsApp DP, free</h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix WhatsApp DP Maker crops your photo to a square (drag to center your face) and resizes it to 640×640 — in your browser, nothing uploaded.
            </p>
            <Link href="/tools/whatsapp-dp" className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Make a WhatsApp DP, Free <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            The best WhatsApp DP size is <strong>640×640 pixels</strong>, a square. WhatsApp shows it as a circle, so keep your face
            centered. The quickest free way is the{" "}
            <Link href="/tools/whatsapp-dp" className="text-[#6366F1] hover:underline">SammaPix WhatsApp DP Maker</Link>, which crops and resizes in one pass — in your browser, nothing uploaded.
          </p>
        </div>

        <h2 id="size">The right WhatsApp DP size</h2>
        <p>
          WhatsApp stores your display picture as a square and shows it inside a circle. A <strong>640×640</strong> square is the
          sweet spot: large enough to stay sharp on modern screens, and the right shape so nothing important gets cut by the circle
          mask. Keep the main subject — usually your face — in the center.
        </p>

        <h2 id="blurry">Why your DP looks blurry</h2>
        <p>
          A fuzzy DP is almost always a <strong>size problem</strong>: you uploaded a small image, or a non-square one that WhatsApp
          stretched and re-compressed. Give it a clean 640×640 square and it stays crisp. Uploading a giant file doesn&apos;t help
          either — WhatsApp just re-compresses it.
        </p>

        <h2 id="fastest">The fastest free way</h2>
        <p>
          Run any photo through the <Link href="/tools/whatsapp-dp" className="text-[#6366F1] hover:underline">WhatsApp DP Maker</Link>:
          drag the square crop frame over your face, and it resizes to 640×640 in one pass — free, in your browser, nothing uploaded.
          It also works in batch if you&apos;re making DPs for a group or business.
        </p>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">What size is a WhatsApp DP?</p>
        <p>640×640 pixels, square, face centered.</p>
        <p className="font-semibold mt-4">Why is it blurry?</p>
        <p>The upload was too small or not square. Use a 640×640 square.</p>
      </BlogArticleLayout>
    </>
  );
}
