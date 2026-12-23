import { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import { TOOLS } from "@/lib/tools-metadata";
import ToolHero from "@/components/tool-ui/ToolHero";
import { ToolGuide, ToolRelated } from "@/components/tool-ui/ToolLower";
import Link from "next/link";
import dynamic from "next/dynamic";

const TarGzClient = dynamic(() => import("@/components/tools/TarGzClient"));
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));
const ToolFaq = dynamic(() => import("@/components/tool-ui/ToolFaq"));

export const metadata: Metadata = {
  title: "Open tar.gz Online Free — Extract & View tar.gz Files",
  description:
    "Open and extract .tar.gz, .tgz, .tar and .gz files directly in your browser. View the contents, download individual files, or export as ZIP. Files never leave your device.",
  keywords: [
    "open tar.gz online",
    "extract tar.gz",
    "tar.gz to zip",
    "open tar.gz windows",
    "tgz extractor online",
    "view tar.gz files",
    "untar online",
    "open gz file online",
    "extract tar.gz online free",
    "how to open tar.gz",
  ],
  alternates: { canonical: `${APP_URL}/tools/tar-gz` },
  openGraph: {
    images: ["/og-image.png"],
    type: "website",
    url: `${APP_URL}/tools/tar-gz`,
    title: "Open tar.gz Online Free — Extract & View tar.gz Files",
    description:
      "Open .tar.gz, .tgz, .tar and .gz files in your browser. View contents, download individual files, or export as ZIP. Files never leave your device.",
    siteName: "SammaPix",
  },
  twitter: {
    card: "summary_large_image",
    title: "Open tar.gz Online Free — Extract & View tar.gz Files",
    description: "Open and extract tar.gz files in your browser. No upload, no install.",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "tar.gz Extractor Online · SammaPix",
  description:
    "Free browser-based tar.gz extractor. Open .tar.gz, .tgz, .tar and .gz archives, view contents, download files, and convert to ZIP. 100% in-browser, files never uploaded.",
  url: `${APP_URL}/tools/tar-gz`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web Browser",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Person", name: "Luca Sammarco" },
  creator: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  featureList: [
    "Open tar.gz, tgz, tar, gz and tar.bz2 archives without installing software",
    "View the file list with names and sizes",
    "Download individual files from the archive",
    "Convert the whole archive to ZIP in-browser",
    "Works on Windows, Chromebook and any browser",
    "100% client-side, files never uploaded",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Are my files uploaded to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Everything happens 100% in your browser using WebAssembly (libarchive). Your archive never leaves your device and is never uploaded to any server.",
      },
    },
    {
      "@type": "Question",
      name: "What is a tar.gz file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A .tar.gz (also seen as .tgz) is two formats combined: tar bundles many files into one, and gzip compresses that bundle. It is the standard archive format in the Linux and developer world, used for source code, software releases, server backups and datasets.",
      },
    },
    {
      "@type": "Question",
      name: "Why is tar.gz hard to open on Windows?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Older Windows versions had no built-in support for tar.gz, so double-clicking did nothing. Windows 11 added command-line tar support, but there is still no simple right-click extract and no easy way to peek inside without fully extracting. This browser tool opens and previews tar.gz instantly with no install.",
      },
    },
    {
      "@type": "Question",
      name: "Can macOS open tar.gz natively?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, macOS Archive Utility extracts tar.gz when you double-click it. This tool is still useful on a Mac when you want to view the contents and download just one file without unpacking the whole archive, or when you are on a borrowed or restricted machine.",
      },
    },
    {
      "@type": "Question",
      name: "Which formats does it support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It opens .tar.gz, .tgz, .tar, .gz, .tar.bz2 and .tar.xz archives. For .rar files use our Open RAR tool, and for .7z files use our Open 7z tool.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a file size limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The free plan supports archives up to 200 MB. For larger archives, a one-time 24-hour Day Pass ($2.99) removes the limit instantly.",
      },
    },
    {
      "@type": "Question",
      name: "Is it free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Opening and extracting tar.gz archives up to 200 MB is completely free, with no signup.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "Open tar.gz Online", item: `${APP_URL}/tools/tar-gz` },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to open a tar.gz file online",
  description: "Open and extract tar.gz files in your browser without installing software.",
  totalTime: "PT1M",
  step: [
    { "@type": "HowToStep", position: 1, name: "Drop your tar.gz file", text: "Drag a .tar.gz, .tgz, .tar or .gz file onto the page or click to select it." },
    { "@type": "HowToStep", position: 2, name: "View and download files", text: "The file list appears. Click any file to download it individually." },
    { "@type": "HowToStep", position: 3, name: "Download as ZIP (optional)", text: "Click Download all as ZIP to convert the whole archive to a ZIP file." },
  ],
};

export default function TarGzPage() {
  const tool = TOOLS["tar-gz"];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <main className="min-h-screen bg-white text-ink">
        <section className="flex flex-col gap-3 px-4 pb-7 pt-5 md:gap-5 md:px-14 md:pb-16 md:pt-10">
          <ToolHero
            kind="arch"
            name="Open tar.gz"
            title="Open tar.gz files online."
            sub="See what’s inside .tar.gz, .tgz and .tar files and download them, right in your browser. Free, no app, nothing uploaded."
            chips={[".tar.gz · .tgz · .tar", "ZIP download free", "Up to 200 MB free", "Windows · Mac · Chromebook"]}
          />
          <ToolStage
            kind="arch"
            text={{
              steps: ["Choose your file", "See what’s inside", "Download"],
              noun: ".tar.gz file",
              button: "Choose a tar.gz file",
              note: "Stays on your device · free up to 200 MB",
              ghost: "Your files will show up here",
              ghostText: "Then download one file, or all of them as one ZIP.",
            }}
          >
            <TarGzClient />
          </ToolStage>
        </section>

        <ToolGuide
          blocks={[
            {
              h: "What is a tar.gz file?",
              body: (
                <p>A .tar.gz combines two steps: tar bundles many files and folders into a single archive, and gzip compresses that bundle. It is the default packaging format across Linux, open-source projects and server tooling, which is why you meet it when downloading source code, software releases or backups.</p>
              ),
            },
            {
              h: "Why nothing gets uploaded",
              body: (
                <>
                  <p>The libarchive engine runs in your browser through WebAssembly. The archive is read on your device: no server, no upload. That makes it safe for source code, backups and private datasets.</p>
                  <p>Got a different archive? Use <Link href="/tools/unrar">Open RAR</Link> or <Link href="/tools/open-7z">Open 7z</Link>. Full walkthrough: <Link href="/blog/how-to-open-tar-gz-files-online-no-upload">How to open tar.gz files</Link>.</p>
                </>
              ),
            },
          ]}
        />

        <ToolFaq
          title="Questions about tar.gz"
          items={faqSchema.mainEntity.map((q) => ({ q: q.name, a: q.acceptedAnswer.text }))}
        />

        {tool && <ToolRelated toolId="tar-gz" />}
      </main>
    </>
  );
}
