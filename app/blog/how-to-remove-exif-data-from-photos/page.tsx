import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const POST_TITLE = "How to Remove EXIF Data (and GPS) From Photos (2026)";
const POST_DATE = "2026-12-07";
const POST_DATE_FORMATTED = "December 7, 2026";

export const metadata: Metadata = {
  title: "How to Remove EXIF Data (and GPS) From Photos (2026)",
  description:
    "Your photos carry hidden data — GPS location, camera, date. Here's how to strip all of it for free, in your browser, so nothing is uploaded. Plus how to compress at the same time.",
  alternates: { canonical: `${APP_URL}/blog/how-to-remove-exif-data-from-photos` },
  keywords: [
    "remove exif data",
    "remove gps from photo",
    "strip metadata from image",
    "delete exif data online",
    "remove location from photo",
    "clean photo metadata free",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "Strip hidden GPS, camera and date data from your photos for free, in your browser — nothing uploaded. Compress at the same time.",
    url: `${APP_URL}/blog/how-to-remove-exif-data-from-photos`,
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
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-remove-exif-data-from-photos` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Remove EXIF Data From Photos", item: `${APP_URL}/blog/how-to-remove-exif-data-from-photos` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is EXIF data and why remove it?",
      acceptedAnswer: { "@type": "Answer", text: "EXIF is hidden metadata embedded in a photo: GPS coordinates, camera make and model, serial number, and the date and time it was taken. Removing it protects your location and privacy before you share a photo publicly." },
    },
    {
      "@type": "Question",
      name: "Does removing EXIF change the image?",
      acceptedAnswer: { "@type": "Answer", text: "No — the visible pixels are untouched. Only the hidden metadata block is cleared, so the photo looks exactly the same." },
    },
    {
      "@type": "Question",
      name: "Is it safe to strip metadata online?",
      acceptedAnswer: { "@type": "Answer", text: "Only if the tool doesn't upload your photo. SammaPix strips EXIF entirely in your browser, so the file — and its location data — never leaves your device. That's exactly what you want when the whole point is privacy." },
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
        slug="how-to-remove-exif-data-from-photos"
        description="Every photo from a phone or camera carries hidden metadata — including where it was taken. This guide shows how to strip all of it for free, privately, in your browser, before you share."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Privacy"]}
        readingTime={6}
        headings={[
          { id: "what", title: "What EXIF data is (and what it reveals)" },
          { id: "why-browser", title: "Why it must be done in your browser" },
          { id: "fastest", title: "The fastest free way" },
          { id: "steps", title: "Step by step" },
          { id: "compress", title: "Strip and compress at once" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "EXIF is hidden metadata in a photo: GPS location, camera, serial number, date/time.",
          "Sharing a photo with GPS intact can reveal your home or a subject's location.",
          "Stripping it leaves the visible image untouched — only the hidden block is cleared.",
          "Do it in your browser so the file (and its location) never leaves your device.",
          "The Strip EXIF and Compress combo removes metadata and shrinks the file in one pass.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/geosort-japan.webp" alt="A travel photo that may carry GPS location metadata" className="w-full rounded-lg" loading="eager" />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">A holiday photo can quietly carry the exact coordinates where it was taken.</figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">Strip metadata now, privately</h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              The SammaPix Strip EXIF and Compress combo removes all GPS/camera/date data and shrinks the file — in batch, in your browser, nothing uploaded.
            </p>
            <Link href="/tools/strip-exif-compress" className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Remove Metadata, Free <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            To remove EXIF data from a photo, run it through a tool that strips the metadata block — ideally{" "}
            <strong>in your browser</strong> so the file is never uploaded. The quickest free way is{" "}
            <Link href="/tools/strip-exif-compress" className="text-[#6366F1] hover:underline">SammaPix Strip EXIF and Compress</Link>,
            which clears all GPS/camera/date data (and compresses the file) in one pass, in batch, with nothing uploaded.
          </p>
        </div>

        <h2 id="what">What EXIF data is (and what it reveals)</h2>
        <p>
          Every photo from a phone or camera carries a hidden block of <strong>EXIF metadata</strong>: the{" "}
          <strong>GPS coordinates</strong> where it was taken, the camera make, model and serial number, the lens and
          exposure settings, and the exact date and time. Post that photo and anyone can read it — which can quietly reveal
          your home address, a subject&apos;s location, or your daily patterns.
        </p>

        <h2 id="why-browser">Why it must be done in your browser</h2>
        <p>
          The irony of most &quot;remove EXIF online&quot; sites is that they <strong>upload your photo to a server</strong>{" "}
          to strip it — handing over the very location data you&apos;re trying to protect. The only genuinely private way is a
          tool that works <strong>locally in your browser</strong>, so the file never leaves your device. That&apos;s how
          SammaPix does it.
        </p>

        <h2 id="fastest">The fastest free way</h2>
        <p>
          The{" "}
          <Link href="/tools/strip-exif-compress" className="text-[#6366F1] hover:underline">Strip EXIF and Compress</Link>{" "}
          combo clears all metadata and compresses the file in a single pass, on a whole batch at once, entirely in your
          browser.
        </p>

        <h2 id="steps">Step by step</h2>
        <ol>
          <li>Open <Link href="/tools/strip-exif-compress" className="text-[#6366F1] hover:underline">Strip EXIF and Compress</Link>.</li>
          <li>Drop your photos (one or many).</li>
          <li>All EXIF — GPS, camera, date — is stripped, then each image is compressed.</li>
          <li>Download the clean images, or the whole batch as a ZIP.</li>
        </ol>

        <h2 id="compress">Strip and compress at once</h2>
        <p>
          Removing metadata and compressing in the same pass means your shared photos are both <strong>private</strong> and{" "}
          <strong>lightweight</strong>. If you only want to strip metadata without compressing, drop the compress node in{" "}
          <Link href="/tools/strip-exif-compress" className="text-[#6366F1] hover:underline">the combo</Link> or build your own in Node Studio.
        </p>

        <h2 id="faq">FAQ</h2>
        <p className="font-semibold mt-4">Does removing EXIF change the image?</p>
        <p>No — only the hidden metadata is cleared; the visible photo is identical.</p>
        <p className="font-semibold mt-4">Is it safe to do online?</p>
        <p>Only with a tool that works in your browser. SammaPix never uploads the file.</p>
      </BlogArticleLayout>
    </>
  );
}
