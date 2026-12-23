import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import MinecraftExtractorClient from "@/components/tools/MinecraftExtractorClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

// ─── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Open .mcpack / .mcworld Online Free: No Upload",
  description:
    "Extract Minecraft .mcpack, .mcworld and .mctemplate files in your browser. View contents, download individual files or get a ZIP. No upload, no Minecraft needed. Free.",
  keywords: [
    "extract mcpack",
    "open mcworld",
    "mcpack extractor",
    "open mcpack file",
    "extract minecraft pack",
    "mcworld to zip",
    "open minecraft world file",
    "mctemplate extractor",
    "minecraft pack extractor online",
    "open mcpack no upload",
    "mcpack viewer",
    "minecraft file extractor",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/minecraft-extractor`,
  },
  openGraph: {
    type: "website",
    url: `${APP_URL}/tools/minecraft-extractor`,
    title: "Open .mcpack / .mcworld Online Free: No Upload",
    description:
      "Extract Minecraft .mcpack, .mcworld and .mctemplate files in your browser. No upload, no Minecraft needed.",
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
    title: "Open .mcpack / .mcworld Online Free: No Upload",
    description:
      "Extract Minecraft .mcpack, .mcworld and .mctemplate files in your browser. No upload, no Minecraft needed.",
  },
};

// ─── Structured Data ──────────────────────────────────────────────────────────

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Minecraft File Extractor",
    description:
      "Open and extract Minecraft .mcpack, .mcworld and .mctemplate files entirely in your browser. View the internal file list, download individual files or export everything as a ZIP. No upload required, no Minecraft installation needed.",
    url: `${APP_URL}/tools/minecraft-extractor`,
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
      "Supports .mcpack, .mcworld, .mctemplate and .zip",
      "Shows full internal file and folder tree",
      "Download individual files with one click",
      "Export everything as a single .zip archive",
      "No Minecraft installation needed",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is a .mcpack file just a ZIP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Minecraft .mcpack, .mcworld and .mctemplate files are standard ZIP archives with a different file extension. You can open them with any ZIP tool — or use this extractor to inspect and download the contents directly in your browser without renaming the file.",
        },
      },
      {
        "@type": "Question",
        name: "Do my files get uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Everything is processed locally in your browser using the JSZip library. Your pack files never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "Is this tool free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, completely free. Drop your .mcpack, .mcworld or .mctemplate file and browse its contents. Downloading all files as a single ZIP requires a Day Pass or Pro plan.",
        },
      },
      {
        "@type": "Question",
        name: "What file types are inside a .mcpack?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A typical .mcpack contains a manifest.json (pack metadata), textures (PNG/TGA), models (JSON), sounds, and sometimes scripts. A .mcworld contains level.dat plus the region chunk data. This tool shows you the full list so you can download exactly the files you need.",
        },
      },
      {
        "@type": "Question",
        name: "Can I open a .mcworld file without Minecraft?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. A .mcworld is a ZIP archive. This tool opens it in your browser and shows you every file inside — no Minecraft app, no Bedrock Edition, nothing to install.",
        },
      },
      {
        "@type": "Question",
        name: "What if I want to repackage the files into a new archive?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use the 'Download all as ZIP' button to get all extracted files in a single .zip archive. You can then rename it back to .mcpack or .mcworld if needed.",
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
        name: "Minecraft File Extractor",
        item: `${APP_URL}/tools/minecraft-extractor`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Extract a Minecraft .mcpack or .mcworld File Online",
    description:
      "Open and extract Minecraft pack files in your browser in 3 steps.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Drop your Minecraft pack file",
        text: "Drag and drop your .mcpack, .mcworld or .mctemplate file onto the upload area, or click to select it. The file stays on your device.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Browse the file list",
        text: "JSZip opens the archive in your browser and displays every file and folder inside — textures, manifest.json, models, sounds and more.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Download what you need",
        text: "Click any file to download it individually, or use 'Download all as ZIP' to export everything at once.",
      },
    ],
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MinecraftExtractorPage() {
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
          kind={toolKind("minecraft-extractor")}
          name="Minecraft File Extractor"
          title="Minecraft File Extractor."
          sub={"Minecraft .mcpack and .mcworld files are ZIP archives. Open and extract them in your browser — no upload, no Minecraft needed."}
          chips={["No upload", ".mcpack", ".mcworld", ".mctemplate", "Free"]}
        />
        <ToolStage kind={toolKind("minecraft-extractor")} text={stageText("minecraft-extractor")}>
          <MinecraftExtractorClient />
        </ToolStage>
      </section>

        {/* ── Educational copy ── */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why does this work?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            Minecraft Bedrock Edition stores packs and worlds as standard ZIP archives
            with custom extensions (.mcpack, .mcworld, .mctemplate). This tool uses
            JSZip to open the archive directly in your browser and exposes every file
            inside — textures, manifest.json, models, sounds and scripts — so you can
            inspect or extract exactly what you need without renaming the file or
            installing anything.
          </p>
        </section>

        {/* ── Internal links ── */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <p className="text-[13px] md:text-sm text-grey text-center mb-4">
            Other archive tools you might need
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link
              href="/tools/unrar"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Open RAR Online
            </Link>
            <Link
              href="/tools/open-7z"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              Open 7z Online
            </Link>
            <Link
              href="/tools/rar-to-zip"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              RAR to ZIP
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
          <RelatedTools toolId="minecraft-extractor" />
        </section>
      </main>
    </>
  );
}
