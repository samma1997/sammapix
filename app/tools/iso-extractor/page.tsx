import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import IsoExtractorClient from "@/components/tools/IsoExtractorClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

// ─── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Extract an ISO File Online Free: No Upload",
  description:
    "Browse and extract files from an ISO disc image in your browser — no upload, no need to mount or burn it. ISO9660 supported, 100% client-side.",
  keywords: [
    "extract iso",
    "open iso file",
    "extract iso online",
    "iso extractor",
    "browse iso contents",
    "iso to zip",
    "no upload iso",
    "iso file viewer",
    "open iso online free",
    "extract iso free",
    "iso image extractor",
    "view iso contents online",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/iso-extractor`,
  },
  openGraph: {
    type: "website",
    url: `${APP_URL}/tools/iso-extractor`,
    title: "Extract an ISO File Online Free: No Upload",
    description:
      "Browse and extract files from an ISO disc image in your browser — no upload, no need to mount or burn it.",
    images: [
      {
        url: `${APP_URL}/og-image.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Extract an ISO File Online Free: No Upload",
    description:
      "Browse and extract files from an ISO disc image in your browser — no upload, no need to mount or burn it.",
  },
};

// ─── Structured Data ──────────────────────────────────────────────────────────

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ISO Extractor",
    description:
      "Browse and extract files from an ISO disc image entirely in your browser. Supports ISO9660 disc images. View the file list, download individual files, or export everything as a ZIP archive. No upload required — your files never leave your device.",
    url: `${APP_URL}/tools/iso-extractor`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: {
      "@type": "Person",
      name: "Luca Sammarco",
      url: "https://lucasammarco.com",
    },
    creator: {
      "@type": "Organization",
      name: "SammaPix",
      url: APP_URL,
    },
    featureList: [
      "100% client-side processing — no upload ever",
      "Supports ISO9660 disc images",
      "Browse the full file and folder tree inside the ISO",
      "Download individual files with one click",
      "Export everything as a single .zip archive",
      "No need to mount, burn or install software",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do I need to mount the ISO to extract files?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. This tool reads the ISO disc image directly in your browser using libarchive (WebAssembly). You can browse and extract files without mounting the image, burning a disc, or installing any software.",
        },
      },
      {
        "@type": "Question",
        name: "Are my ISO files uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Everything is processed locally in your browser. The ISO file never leaves your device. This makes it both fast and completely private.",
        },
      },
      {
        "@type": "Question",
        name: "Is this tool free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, completely free. Drop your ISO and browse or download individual files at no cost. Downloading all files at once as a single ZIP archive requires a Day Pass ($2.99 for 24 hours) or a Pro plan.",
        },
      },
      {
        "@type": "Question",
        name: "What is an ISO file?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "An ISO file (also called an ISO image) is an exact digital copy of an optical disc — a CD, DVD or Blu-ray. It packages the entire disc contents, including the file system structure, into a single file. ISO files are widely used to distribute operating systems, software installers and data archives.",
        },
      },
      {
        "@type": "Question",
        name: "What disc formats does this tool support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "This tool uses libarchive which supports the ISO9660 filesystem used by the vast majority of ISO files (software CDs/DVDs, Linux distros, Windows installers, game discs). Some disc images that use only the UDF filesystem (common on Blu-ray and some DVDs) may not be readable. If your ISO does not open, it is likely UDF-only.",
        },
      },
      {
        "@type": "Question",
        name: "Can I convert an ISO to ZIP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. After the ISO is extracted, Pro users and Day Pass holders can download all the contents as a single ZIP archive with the folder structure preserved. Free users can download individual files one at a time.",
        },
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` },
      {
        "@type": "ListItem",
        position: 3,
        name: "ISO Extractor",
        item: `${APP_URL}/tools/iso-extractor`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Extract an ISO File Online",
    description: "Extract files from an ISO disc image in your browser in 3 steps — no upload, no software to install.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Drop your ISO file",
        text: "Drag and drop your .iso disc image onto the upload area, or click to select it from your computer. The file stays entirely on your device.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Browse the contents",
        text: "libarchive (WebAssembly) reads the ISO9660 filesystem and displays every file and folder inside the disc image. No mounting required.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Download what you need",
        text: "Click any file to download it individually for free, or use 'Download all as ZIP' (Day Pass or Pro) to export everything at once with folder structure preserved.",
      },
    ],
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function IsoExtractorPage() {
  return (
    <>
      {/* Structured data */}
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="min-h-screen bg-white">
        {/* ── Hero ── */}
        <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("iso-extractor")}
          name="ISO Extractor"
          title="ISO Extractor."
          sub={"Browse and extract files from an ISO disc image in your browser — no upload, no need to mount or burn it."}
          chips={["No upload", ".iso", "ISO9660", "Free", "No mount needed"]}
        />
        <ToolStage kind={toolKind("iso-extractor")} text={stageText("iso-extractor")}>
          <IsoExtractorClient />
        </ToolStage>
      </section>

        {/* ── Educational copy ── */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How does it work?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            This tool uses libarchive compiled to WebAssembly to read the ISO9660 filesystem
            directly in your browser. ISO9660 is the standard filesystem used on the vast majority
            of disc images — operating system installers (Windows, Linux, macOS), software CDs,
            and many game discs. The library parses the on-disc directory tree and extracts each
            file into memory so you can download exactly what you need without mounting the image
            or running any software.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mt-3">
            Note: some disc images (particularly Blu-ray and certain DVDs) use the UDF filesystem
            instead of or in addition to ISO9660. UDF-only discs may not be readable with this
            tool. If your ISO does not open, it is likely UDF-only — you will need dedicated
            desktop software such as 7-Zip or IsoBuster for those.
          </p>
        </section>

        {/* ── Internal links ── */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <p className="text-[13px] md:text-sm text-grey text-center mb-4">
            Other archive tools you might need
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link
              href="/tools/open-7z"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Open 7z Online
            </Link>
            <Link
              href="/tools/unrar"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Open RAR Online
            </Link>
            <Link
              href="/tools/7z-to-zip"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              7Z to ZIP
            </Link>
            <Link
              href="/tools/zip-creator"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Create ZIP
            </Link>
          </div>
        </section>

        {/* ============================================================ */}
        {/*  Quick answer — AI citation hook                             */}
        {/* ============================================================ */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <div className="[&>*:not(.grid)]:max-w-[760px]">
            <h3 id="quick-answer" className="text-[15px] md:text-base font-semibold text-ink mb-3">
              Quick answer
            </h3>
            <div data-tts-skip className="rounded-2xl bg-paper p-5">
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                SammaPix ISO Extractor lets you extract files from an ISO disc image online for free without mounting it, burning a disc, or installing any software. Drop your .iso and the tool reads the ISO9660 filesystem in your browser using libarchive compiled to WebAssembly — your file never leaves your device. You can browse the full file and folder tree and download individual files for free; exporting everything as a ZIP requires a Day Pass or Pro plan.
              </p>
            </div>
          </div>
        </section>

        {/* ── Related tools ── */}
        <section className="max-w-[760px] px-[18px] md:px-14 pb-16">
          <RelatedTools toolId="iso-extractor" />
        </section>
      </main>
    </>
  );
}
