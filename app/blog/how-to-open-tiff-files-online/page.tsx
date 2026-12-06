import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

const POST_TITLE = "How to Open TIFF Files Online (Free, No Software) [2026]";
const POST_DATE = "2026-12-06";
const POST_DATE_FORMATTED = "December 6, 2026";

export const metadata: Metadata = {
  title: "How to Open TIFF Files Online (Free, No Software) [2026]",
  description:
    "Browsers can't display .tif / .tiff files. Here's how to open and view a TIFF for free — SammaPix online (no install), plus Preview, IrfanView and GIMP — and convert it to PNG or JPG.",
  alternates: { canonical: `${APP_URL}/blog/how-to-open-tiff-files-online` },
  keywords: [
    "how to open tiff files",
    "open tiff online",
    "tiff viewer",
    "view tiff file",
    "tiff to jpg",
    "open tif file",
    "multipage tiff viewer",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "Browsers can't display TIFF. How to open and view a .tif / .tiff for free — SammaPix online, Preview, IrfanView, GIMP — and convert to PNG/JPG.",
    url: `${APP_URL}/blog/how-to-open-tiff-files-online`,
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
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-open-tiff-files-online` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Open TIFF Files Online", item: `${APP_URL}/blog/how-to-open-tiff-files-online` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why can't my browser open a TIFF file?",
      acceptedAnswer: { "@type": "Answer", text: "Chrome, Firefox and Edge don't support the TIFF format for display — they download .tif / .tiff files instead of showing them. You need a tool that decodes TIFF, like SammaPix Open TIFF, which renders it in the browser and exports PNG or JPG." },
    },
    {
      "@type": "Question",
      name: "How do I convert a TIFF to JPG or PNG for free?",
      acceptedAnswer: { "@type": "Answer", text: "Open the TIFF with SammaPix Open TIFF and click PNG (lossless) or JPG (smaller). It runs entirely in your browser, so the file is never uploaded." },
    },
    {
      "@type": "Question",
      name: "Can I open a multi-page TIFF?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. Scanned documents are often multi-page TIFFs. SammaPix reads them and shows the page count; it renders the first page for export. Desktop apps like IrfanView and GIMP can step through all pages." },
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
        slug="how-to-open-tiff-files-online"
        description="Your browser downloads .tif files instead of showing them, and Windows can be fussy about TIFF too. This guide covers the free ways to open and view a TIFF — SammaPix in-browser (no install), Preview, IrfanView, GIMP — and how to convert it to PNG or JPG."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Workflow"]}
        readingTime={8}
        headings={[
          { id: "what-is-tiff", title: "What a TIFF is (and why it won't open)" },
          { id: "methods", title: "Ways to open a TIFF, compared" },
          { id: "method-sammapix", title: "Method 1: SammaPix online (no install, private)" },
          { id: "method-preview", title: "Method 2: Preview (Mac) / Photos (Windows)" },
          { id: "method-irfanview", title: "Method 3: IrfanView (Windows, multi-page)" },
          { id: "method-gimp", title: "Method 4: GIMP (edit TIFF free)" },
          { id: "convert", title: "Converting TIFF to JPG or PNG" },
          { id: "multipage", title: "Multi-page TIFFs (scanned documents)" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "TIFF is a high-quality image format used for scans, print and photography — but web browsers can't display it, they just download the file.",
          "To view a TIFF with zero install: SammaPix Open TIFF renders it in your browser and exports PNG or JPG, with nothing uploaded.",
          "On a Mac, Preview opens TIFF natively. On Windows, Photos handles some TIFFs but struggles with multi-page or high-bit-depth files.",
          "For multi-page scanned TIFFs, IrfanView (Windows) or GIMP let you step through every page.",
          "To share a TIFF with anyone, convert it to JPG (photos) or PNG (graphics/transparency) first.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=800&q=80"
              alt="Scanner and documents on a desk"
              className="w-full rounded-lg"
              loading="eager"
            />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">
              TIFF is everywhere in scanning, print and photography — but your browser won&apos;t show it.
            </figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">
              Open your TIFF right now, no install needed
            </h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              SammaPix Open TIFF runs entirely in your browser. Drop your .tif / .tiff file, see it full
              size, and download it as PNG or JPG. Your file never leaves your device.
            </p>
            <Link
              href="/tools/open-tiff"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              Open TIFF Online, Free
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            Web browsers can&apos;t display TIFF files, so dropping a .tif into Chrome just downloads it.
            To actually see one, use a tool that decodes TIFF: <Link href="/tools/open-tiff" className="text-[#6366F1] hover:underline">SammaPix Open TIFF</Link>{" "}
            renders it in your browser with no install and nothing uploaded, then exports PNG or JPG. On a
            Mac, Preview also opens TIFF natively.
          </p>
        </div>

        <h2 id="what-is-tiff">What a TIFF is (and why it won&apos;t open)</h2>
        <p>
          <strong>TIFF</strong> (Tagged Image File Format, .tif or .tiff) is a high-quality, often
          uncompressed image format. It&apos;s the standard for <strong>scanning, printing and
          professional photography</strong> because it preserves maximum detail and supports features
          like multiple pages, layers, high bit depth and CMYK color. That quality comes at a cost:
          files are large, and ordinary apps often can&apos;t display them. Web browsers in particular
          simply <strong>download</strong> a .tif instead of showing it, which is why you ended up here.
        </p>

        <h2 id="methods">Ways to open a TIFF, compared</h2>
        <div className="overflow-x-auto my-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#2A2A2A] text-left">
                <th className="py-2 pr-4 font-semibold">Method</th>
                <th className="py-2 pr-4 font-semibold">Best for</th>
                <th className="py-2 pr-4 font-semibold">Install?</th>
                <th className="py-2 font-semibold">Uploads?</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 dark:text-[#A3A3A3]">
              <tr className="border-b border-gray-100 dark:border-[#1E1E1E]">
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">SammaPix Open TIFF</strong></td>
                <td className="py-2 pr-4">Viewing &amp; converting anywhere</td>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">No (in-browser)</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#1E1E1E]">
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">Preview (Mac)</strong></td>
                <td className="py-2 pr-4">Quick view on macOS</td>
                <td className="py-2 pr-4">Built-in</td>
                <td className="py-2">No</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#1E1E1E]">
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">IrfanView</strong></td>
                <td className="py-2 pr-4">Windows, multi-page TIFF</td>
                <td className="py-2 pr-4">Yes</td>
                <td className="py-2">No (local app)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">GIMP</strong></td>
                <td className="py-2 pr-4">Editing a TIFF free</td>
                <td className="py-2 pr-4">Yes</td>
                <td className="py-2">No (local app)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="method-sammapix">Method 1: SammaPix online (no install, private)</h2>
        <p>
          The fastest way to just see a TIFF — on any device, including a phone —
          is <Link href="/tools/open-tiff" className="text-[#6366F1] hover:underline">SammaPix Open TIFF</Link>.
          Drop the .tif / .tiff, it decodes and renders the image, shows the page count for multi-page
          scans, and gives you <strong>PNG</strong> or <strong>JPG</strong> download buttons. No install,
          and the file is processed <em>entirely in your browser</em> — nothing is uploaded, which
          matters for scanned contracts, medical images and other sensitive documents.
        </p>

        <h2 id="method-preview">Method 2: Preview (Mac) / Photos (Windows)</h2>
        <p>
          On <strong>macOS</strong>, Preview opens TIFF natively — double-click and it just works, and
          you can export to JPG/PNG via File → Export. On <strong>Windows</strong>, the Photos app opens
          many single-page TIFFs, but it often struggles with multi-page scans, high-bit-depth or CMYK
          files, showing an error or only the first page. If Windows Photos fails, use a browser tool or
          IrfanView instead.
        </p>

        <h2 id="method-irfanview">Method 3: IrfanView (Windows, multi-page)</h2>
        <p>
          <a href="https://www.irfanview.com" target="_blank" rel="noopener noreferrer" className="text-[#6366F1] hover:underline">IrfanView</a>{" "}
          is a free, lightweight Windows image viewer that handles TIFF well, including stepping through
          every page of a multi-page scanned document and batch-converting to JPG/PNG. It&apos;s a small
          install and a good permanent tool if you deal with scans regularly on Windows.
        </p>

        <h2 id="method-gimp">Method 4: GIMP (edit TIFF free)</h2>
        <p>
          If you need to actually <strong>edit</strong> the TIFF — crop, retouch, adjust levels —{" "}
          <a href="https://www.gimp.org" target="_blank" rel="noopener noreferrer" className="text-[#6366F1] hover:underline">GIMP</a>{" "}
          is a free, open-source desktop editor (Windows/Mac/Linux) that imports TIFF with full quality.
          It&apos;s overkill for a quick look, but it&apos;s the free choice for real editing.
        </p>

        <h2 id="convert">Converting TIFF to JPG or PNG</h2>
        <p>
          TIFFs are big and few apps display them, so to <strong>share</strong> one you&apos;ll usually
          convert it: <strong>JPG</strong> for photos and scans (much smaller), or <strong>PNG</strong>{" "}
          if you need lossless quality or transparency. SammaPix Open TIFF does this in one step — open,
          then click PNG or JPG. As with PSDs, avoid generic converter sites that upload your file; a
          browser tool keeps it local.
        </p>

        <h2 id="multipage">Multi-page TIFFs (scanned documents)</h2>
        <p>
          Scanners often save several pages into one .tif. To read every page, IrfanView and GIMP let you
          navigate page by page. SammaPix shows the page count and renders the first page for a quick
          preview and export; if you need all pages as separate images, a desktop viewer is the better
          fit for now.
        </p>

        <h2 id="faq">FAQ</h2>
        <div className="space-y-5 mt-4">
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#E5E5E5]">What&apos;s the difference between .tif and .tiff?</p>
            <p>Nothing — they&apos;re the same format, just two spellings of the extension. Any TIFF tool opens both.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#E5E5E5]">Will converting TIFF to JPG lose quality?</p>
            <p>JPG is lossy, so there&apos;s some compression loss, but for most scans and photos it&apos;s invisible at high quality and the file shrinks dramatically. Use PNG if you need lossless output.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#E5E5E5]">Can I open a TIFF on my phone?</p>
            <p>Yes — SammaPix Open TIFF runs in the mobile browser, so you can view and convert a TIFF on a phone or tablet without any app.</p>
          </div>
        </div>

        <p className="mt-8">
          <strong>Bottom line:</strong> browsers can&apos;t show TIFF, but you don&apos;t need special
          software. To view or convert one in seconds, <Link href="/tools/open-tiff" className="text-[#6366F1] hover:underline">open it in your browser with SammaPix</Link>.
          On a Mac, Preview works too; on Windows, IrfanView is the reliable free pick for multi-page scans.
        </p>
      </BlogArticleLayout>
    </>
  );
}
