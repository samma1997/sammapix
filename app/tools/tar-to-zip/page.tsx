import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import TarToZipClient from "@/components/tools/TarToZipClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

// ─── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Convert TAR to ZIP Online Free: No Upload",
  description:
    "Convert TAR to ZIP instantly in your browser. Works with .tar, .tar.gz, .tgz, .tar.bz2, .tar.xz — no upload, no install. Free, private, any OS.",
  keywords: [
    "tar to zip",
    "convert tar to zip",
    "tar.gz to zip",
    "tgz to zip",
    "tar bz2 to zip",
    "tar xz to zip",
    "extract tar online",
    "tar to zip no upload",
    "tar to zip converter free",
    "open tar.gz online",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/tar-to-zip`,
  },
  openGraph: {
    type: "website",
    url: `${APP_URL}/tools/tar-to-zip`,
    title: "Convert TAR to ZIP Online Free: No Upload",
    description:
      "Convert TAR archives to ZIP in your browser. Supports .tar, .tar.gz, .tgz, .tar.bz2, .tar.xz. No upload. Free.",
    images: [{ url: `${APP_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convert TAR to ZIP Online Free: No Upload",
    description:
      "Convert TAR archives to ZIP in your browser. Supports .tar, .tar.gz, .tgz, .tar.bz2, .tar.xz. No upload. Free.",
  },
};

// ─── Structured Data ──────────────────────────────────────────────────────────

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TAR to ZIP Converter",
    description:
      "Convert TAR archives (.tar, .tar.gz, .tgz, .tar.bz2, .tar.xz) to ZIP format entirely in your browser. No upload required, no installation needed. Free and private.",
    url: `${APP_URL}/tools/tar-to-zip`,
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
      "100% client-side processing — no upload",
      "Supports .tar, .tar.gz, .tgz, .tar.bz2, .tbz2, .tar.xz, .txz",
      "Preserves full folder structure inside ZIP",
      "Shows file list before conversion for large archives",
      "Download as a single ZIP file",
      "Free up to 200 MB",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is TAR to ZIP conversion free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, completely free. Drop your TAR file, convert and download as ZIP — no account or signup needed. Archives up to 200 MB are free.",
        },
      },
      {
        "@type": "Question",
        name: "Are my files uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Everything happens locally in your browser using WebAssembly (libarchive). Your files never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "What is a .tar.gz file?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A .tar.gz (also called a tarball or tgz) is a TAR archive compressed with gzip. TAR bundles files together while gzip compresses the bundle. It is the most common archive format on Linux and macOS for distributing software and backups.",
        },
      },
      {
        "@type": "Question",
        name: "Does it work with .tar.gz and .tar.bz2 files?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The tool supports all common TAR variants: .tar (uncompressed), .tar.gz / .tgz (gzip), .tar.bz2 / .tbz2 (bzip2), and .tar.xz / .txz (xz/LZMA). libarchive detects the compression automatically.",
        },
      },
      {
        "@type": "Question",
        name: "Why convert TAR to ZIP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "TAR archives (especially .tar.gz) require special software or a Linux/macOS environment to open. ZIP is universal — it opens natively on Windows, macOS, Linux, Android and iOS without any extra app, making it easier to share files with anyone.",
        },
      },
      {
        "@type": "Question",
        name: "Does it preserve the folder structure?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. All internal folders and file paths from the TAR archive are preserved exactly in the output ZIP.",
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
        name: "TAR to ZIP",
        item: `${APP_URL}/tools/tar-to-zip`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Convert TAR to ZIP Online",
    description: "Convert a TAR archive to ZIP format in your browser in 3 steps.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Drop your TAR file",
        text: "Drag and drop your .tar, .tar.gz, .tgz, .tar.bz2, or .tar.xz file onto the upload area, or click to select it from your computer.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Automatic extraction and repackaging",
        text: "libarchive (WebAssembly) extracts the TAR contents in your browser — decompressing gzip, bzip2, or xz automatically — then JSZip repackages them into a ZIP preserving the full folder structure. No upload happens.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Download your ZIP",
        text: "Click Download ZIP to save the converted archive. The ZIP file opens natively on any operating system without extra software.",
      },
    ],
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TarToZipPage() {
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
          kind={toolKind("tar-to-zip")}
          name="TAR to ZIP Converter"
          title="TAR to ZIP Converter."
          sub={"Convert a TAR archive (.tar, .tar.gz, .tar.bz2, .tar.xz) to a ZIP file in your browser — no upload."}
          chips={["No upload", ".tar.gz / .tgz", ".tar.bz2 / .tbz2", ".tar.xz / .txz", "Folder structure preserved"]}
        />
        <ToolStage kind={toolKind("tar-to-zip")} text={stageText("tar-to-zip")}>
          <TarToZipClient />
        </ToolStage>
      </section>

        {/* ── Internal links ── */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <p className="text-[13px] md:text-sm text-grey text-center mb-4">
            Other archive tools you might need
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link
              href="/tools/rar-to-zip"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              RAR to ZIP
            </Link>
            <Link
              href="/tools/7z-to-zip"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              7Z to ZIP
            </Link>
            <Link
              href="/tools/open-7z"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Open 7Z Online
            </Link>
            <Link
              href="/tools/tar-gz"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Open tar.gz Online
            </Link>
            <Link
              href="/tools/zip-creator"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Create ZIP
            </Link>
          </div>
        </section>

        {/* ── Related tools ── */}
        <section className="max-w-[760px] px-[18px] md:px-14 pb-16">
          <RelatedTools toolId="tar-to-zip" />
        </section>
      </main>
    </>
  );
}
