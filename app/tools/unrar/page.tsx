import { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import { TOOLS } from "@/lib/tools-metadata";
import ToolHero from "@/components/tool-ui/ToolHero";
import { ToolGuide, ToolRelated } from "@/components/tool-ui/ToolLower";
import Link from "next/link";

import dynamic from "next/dynamic";

const UnrarClient = dynamic(() => import("@/components/tools/UnrarClient"));
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));
const ToolFaq = dynamic(() => import("@/components/tool-ui/ToolFaq"));

// Freshness signal (bump when the page/tool is meaningfully updated)
const PUBLISHED = "2025-05-01";
const LAST_UPDATED = "2026-08-31";

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Unrar Online Free — Open & Extract RAR Files",
  description:
    "Unrar RAR files online, free. Open and extract RAR archives right in your browser — a WinRAR online alternative: preview the file list, download files individually, or convert to ZIP. No install, files never leave your device.",
  keywords: [
    "open rar online",
    "unrar online",
    "extract rar",
    "rar to zip",
    "open rar mac",
    "rar extractor online",
    "view rar files",
    "rar opener free",
    "rar file extractor browser",
    "rar without winrar",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/unrar`,
  },
  openGraph: {
    images: ["/og-image.png"],
    type: "website",
    url: `${APP_URL}/tools/unrar`,
    title: "Unrar Online Free — Open & Extract RAR Files",
    description:
      "Unrar RAR files online, free. Open and extract RAR archives right in your browser — a WinRAR online alternative: preview the file list, download files individually, or convert to ZIP. No install, files never leave your device.",
    siteName: "SammaPix",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unrar Online Free — Open & Extract RAR Files",
    description:
      "Unrar RAR files online, free. Open and extract RAR archives right in your browser — a WinRAR online alternative: preview the file list, download files individually, or convert to ZIP. No install, files never leave your device.",
  },
};

// ── Schema JSON-LD ────────────────────────────────────────────────────────────

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Unrar Online · SammaPix",
  description:
    "Free browser-based RAR extractor. Open RAR files, view contents, download files individually, and convert to ZIP. 100% in-browser, files never uploaded.",
  url: `${APP_URL}/tools/unrar`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web Browser",
  datePublished: PUBLISHED,
  dateModified: LAST_UPDATED,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Luca Sammarco",
  },
  creator: {
    "@type": "Organization",
    name: "SammaPix",
    url: APP_URL,
  },
  featureList: [
    "Open RAR archives without installing software",
    "View file list with names and sizes",
    "Download individual files from the RAR",
    "Convert entire RAR to ZIP in-browser",
    "Password-protected RAR support",
    "100% client-side, files never uploaded",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I extract a RAR file online for free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Drop your .rar file onto this page and it extracts instantly in your browser. There is no WinRAR to install, no signup, and nothing is uploaded. It works as a free online RAR extractor on Windows, Mac, Chromebook or phone: open the archive, preview the files, and download them one by one or all at once as a ZIP with the Day Pass.",
      },
    },
    {
      "@type": "Question",
      name: "How do I open a RAR file on a Mac?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "macOS can't open RAR files on its own (the built-in Archive Utility only handles ZIP). Drop your .rar onto this page and it extracts instantly in your browser on any Mac, with no WinRAR or extra app to install and nothing uploaded. It works the same on MacBook, iMac and Mac mini: open the archive, preview the files, and download them one by one or all at once as a ZIP with the Day Pass.",
      },
    },
    {
      "@type": "Question",
      name: "Are my files uploaded to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Everything happens 100% in your browser using WebAssembly. Your RAR files never leave your device and are never uploaded to any server.",
      },
    },
    {
      "@type": "Question",
      name: "Can it open RAR5 (RAR version 5) archives?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The tool supports both RAR4 and RAR5 archives, which are the two most common formats created by WinRAR and other archivers.",
      },
    },
    {
      "@type": "Question",
      name: "Can it open password-protected RAR files?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. If the RAR is password-protected, a password field will appear automatically. Enter the password and the archive will be extracted.",
      },
    },
    {
      "@type": "Question",
      name: "Can SammaPix create RAR files?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. RAR is a proprietary format and creation requires a license. However, with the Day Pass you can download all the files as one ZIP, a format every computer opens.",
      },
    },
    {
      "@type": "Question",
      name: "Does it support multi-volume RAR archives (.part1.rar, .part2.rar)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Multi-volume (split) RAR archives are not supported by the in-browser extractor. You will need to use a desktop application like 7-Zip or WinRAR for those.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a file size limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Free plan supports RAR files up to 200 MB. Pro plan removes this limit. Extraction happens in your browser so very large archives may take longer depending on your device.",
      },
    },
    {
      "@type": "Question",
      name: "Is it free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Extracting RAR files up to 200 MB is completely free. No signup required.",
      },
    },
    {
      "@type": "Question",
      name: "Is this a free WinRAR alternative?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. SammaPix works as a free online WinRAR alternative: it opens and extracts RAR files directly in your browser, so there is no WinRAR to install and no license to buy. Drop your .rar file, preview the contents, and download the files, all free with nothing uploaded to a server.",
      },
    },
    {
      "@type": "Question",
      name: "How do I unzip a RAR file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Although 'unzip' technically refers to ZIP archives, people use it for any archive. To unzip a RAR file, drop it onto this page: it opens instantly in your browser and you can download the files one by one or all at once as a ZIP with the Day Pass. No WinRAR or extra software needed, and nothing is uploaded.",
      },
    },
    {
      "@type": "Question",
      name: "How do I decompress a RAR file online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Decompressing (or uncompressing) a RAR file is the same as extracting it. Drop your .rar onto this page and it decompresses instantly in your browser: the full file list appears and you can download the files individually for free, or all at once as a ZIP with the Day Pass. There is no WinRAR to install, nothing to pay for, and your files are never uploaded to a server.",
      },
    },
    {
      "@type": "Question",
      name: "Can I open a RAR file without installing any software?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. This is a fully online RAR file opener with nothing to install. It runs in your browser on Windows, Mac, Linux, Chromebook and phones: just drop the .rar file and it extracts instantly, with your files never leaving your device.",
      },
    },
    {
      "@type": "Question",
      name: "Is this a WinRAR online version?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, you can think of it as WinRAR online: it opens and extracts .rar archives straight in your browser, so there is no WinRAR download, no 40-day trial nag and no license to buy. Drop the file, preview the contents and download what you need, all free and with nothing uploaded to a server.",
      },
    },
    {
      "@type": "Question",
      name: "Can I preview what's inside a RAR file before extracting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. This works as a RAR viewer too: the moment you drop the archive, the full file list appears with names and sizes so you can inspect the contents before downloading anything. You can then pull out just the files you want, one by one, instead of extracting the whole archive.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to download anything to extract a RAR file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No download needed. Unlike a 'RAR extractor free download', this tool runs entirely in the browser, so there is no installer, no app and no extension. It opens the archive online instantly and your files stay on your device.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: APP_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tools",
      item: `${APP_URL}/tools`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Open RAR Online",
      item: `${APP_URL}/tools/unrar`,
    },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to open a RAR file online",
  description:
    "Open and extract RAR files in your browser without installing any software.",
  datePublished: PUBLISHED,
  dateModified: LAST_UPDATED,
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Drop your RAR file",
      text: "Drag and drop a .rar file onto the page or click to select it from your computer.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "View and download files",
      text: "The file list appears instantly. Click any file to download it, or enter a password if prompted.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download as ZIP (optional)",
      text: 'Download single files for free, or click "Download all as ZIP" (Day Pass) to convert the entire RAR archive to a ZIP file.',
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function UnrarPage() {
  const tool = TOOLS["unrar"];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <main className="min-h-screen bg-white text-ink">
        <section className="flex flex-col gap-3 px-4 pb-7 pt-5 md:gap-5 md:px-14 md:pb-16 md:pt-10">
          <ToolHero
            kind="arch"
            name="Open RAR"
            title="Open RAR files online."
            sub="See what’s inside and download the files, right in your browser. Free, no app, nothing uploaded."
            chips={["RAR4 + RAR5", "Password-protected", "Up to 200 MB free", "Windows · Mac · Phone"]}
          />
          <ToolStage
            kind="arch"
            text={{
              steps: ["Choose your file", "See what’s inside", "Download"],
              noun: ".rar file",
              button: "Choose a RAR file",
              note: "Stays on your device · free up to 200 MB",
              ghost: "Your files will show up here",
              ghostText: "Then download one file for free, or all of them as ZIP with the Day Pass.",
            }}
          >
            <UnrarClient />
          </ToolStage>
        </section>

        <ToolGuide
          blocks={[
            {
              h: "Why RAR files are hard to open on Mac",
              body: (
                <>
                  <p>macOS opens ZIP and gzip on its own, but not RAR: the format belongs to RARLAB. Most people end up installing The Unarchiver or WinRAR just to look inside one archive. Here it opens in the browser.</p>
                  <p>For every other method (Terminal, Keka, multi-volume .part1.rar archives), read the <Link href="/blog/how-to-open-rar-files-on-mac">guide to opening RAR files on Mac</Link>.</p>
                </>
              ),
            },
            {
              h: "Why nothing gets uploaded",
              body: (
                <p>The UnRAR library runs in your browser through WebAssembly. The archive is read on your device: no server, no upload. That’s why it works for private documents and photos.</p>
              ),
            },
            {
              h: "A WinRAR alternative, no download",
              body: (
                <p>WinRAR means an installer, a 40-day trial and a licence. For the one thing most people need, opening a RAR file, there is nothing to install here. The full file list appears first, so you can pick only the files you want.</p>
              ),
            },
            {
              h: "RAR or ZIP?",
              body: (
                <p>RAR supports multi-volume archives and recovery records. ZIP is an open standard every system opens without extra software, so for sharing files ZIP is almost always the better choice. Need it the other way? Use <Link href="/tools/rar-to-zip">RAR to ZIP</Link>.</p>
              ),
            },
          ]}
        />


        <ToolFaq
          title="Questions about RAR"
          items={faqSchema.mainEntity.map((q) => ({ q: q.name, a: q.acceptedAnswer.text }))}
        />

        {tool && <ToolRelated toolId="unrar" />}
      </main>
    </>
  );
}
