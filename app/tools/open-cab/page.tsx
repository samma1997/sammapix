import { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import { TOOLS } from "@/lib/tools-metadata";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import dynamic from "next/dynamic";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const OpenCabClient = dynamic(() => import("@/components/tools/OpenCabClient"));

// Metadata

export const metadata: Metadata = {
  title: "CAB File Opener. Open CAB Online Free, No Upload",
  description:
    "Open and extract Windows Cabinet .cab files directly in your browser. View contents, download files individually, or save all as ZIP. Works for driver packages, Windows updates, and legacy installers. Files never leave your device.",
  keywords: [
    "open cab file",
    "extract cab online",
    "open cab windows",
    "cab extractor online",
    "open cab mac",
    "extract cab without software",
    "cab file viewer",
    "open cab file online free",
    "windows cabinet extractor",
    "cab file opener browser",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/open-cab`,
  },
  openGraph: {
    images: ["/og-image.png"],
    type: "website",
    url: `${APP_URL}/tools/open-cab`,
    title: "CAB File Opener. Open CAB Online Free, No Upload",
    description:
      "Open and extract Windows Cabinet .cab files in your browser. View contents, download files, or save all as ZIP. Files never leave your device.",
    siteName: "SammaPix",
  },
  twitter: {
    card: "summary_large_image",
    title: "CAB File Opener. Open CAB Online Free, No Upload",
    description:
      "Open and extract Windows Cabinet .cab files in your browser. View contents, download files, or save all as ZIP. Files never leave your device.",
  },
};

// JSON-LD schemas

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "CAB File Opener · SammaPix",
  description:
    "Free browser-based Windows Cabinet extractor. Open .cab files, view contents, download files individually, and convert to ZIP. Supports driver packages, Windows Update packages, and legacy InstallShield installers. 100% in-browser, files never uploaded.",
  url: `${APP_URL}/tools/open-cab`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web Browser",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: { "@type": "Person", name: "Luca Sammarco" },
  creator: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  featureList: [
    "Open Windows Cabinet archives without installing software",
    "View file list with names and sizes",
    "Download individual files from the CAB archive",
    "Convert entire CAB archive to ZIP in-browser",
    "Works on Mac, Linux, and Windows",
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
        text: "No. Everything happens 100% in your browser using WebAssembly. Your .cab files never leave your device and are never uploaded to any server.",
      },
    },
    {
      "@type": "Question",
      name: "Is it free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Extracting .cab files up to 200 MB is completely free. No signup required. For archives larger than 200 MB, a one-time 24-hour Day Pass ($2.99) removes this limit instantly.",
      },
    },
    {
      "@type": "Question",
      name: "What is a .cab file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A .cab file (Windows Cabinet) is a compressed archive format developed by Microsoft. It is used to package Windows driver files (.inf, .sys, .dll), Windows Update packages, and legacy software installers (InstallShield, Setup Factory). The format supports multiple compression algorithms and file spanning across multiple cabinet files.",
      },
    },
    {
      "@type": "Question",
      name: "Can I open a CAB file on Mac or Linux?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. This browser tool works on any operating system — Mac, Linux, Windows, or ChromeOS. There is no software to install. Just drop your .cab file onto the page and the contents are extracted instantly.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a file size limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The free plan supports .cab files up to 200 MB. For larger archives, a one-time 24-hour Day Pass ($2.99) removes this limit instantly.",
      },
    },
    {
      "@type": "Question",
      name: "Can I extract a single driver file from a CAB without installing the full package?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Drop the .cab file, wait for the file list to appear, then click the individual file (e.g. a .inf or .sys driver file) to download just that one file. You do not need to extract everything.",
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
    { "@type": "ListItem", position: 3, name: "CAB File Opener", item: `${APP_URL}/tools/open-cab` },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to open a .cab file online",
  description: "Open and extract Windows Cabinet .cab files in your browser without installing any software.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Drop your CAB file",
      text: "Drag and drop a .cab file onto the page, or click to select it from your computer.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "View and download files",
      text: "The file list appears instantly. Click any file to download it individually for free.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download as ZIP (optional)",
      text: "Click Download all as ZIP to bundle everything into a universally compatible archive.",
    },
  ],
};

// Page

export default function OpenCabPage() {
  const tool = TOOLS["open-cab"];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("open-cab")}
          name="CAB File Opener"
          title="CAB File Opener."
          sub={"Extract and view Windows Cabinet .cab files directly in your browser. Download individual files or export as ZIP. Files never leave your device."}
          chips={[]}
        />
        <ToolStage kind={toolKind("open-cab")} text={stageText("open-cab")}>
          <OpenCabClient />
        </ToolStage>
      </section>

        {/* Description + internal links */}
        <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How it works
          </h2>
          <p className="text-[15px] md:text-base text-grey mb-4 leading-[1.65]">
            This tool uses{" "}
            <strong className="text-grey">libarchive compiled to WebAssembly</strong>{" "}
            to decompress Windows Cabinet archives entirely in your browser. The same engine that powers
            the{" "}
            <Link href="/tools/open-7z" className="text-ink hover:underline">
              Open 7z Online
            </Link>{" "}
            tool handles .cab natively. No server, no upload, no software to install.
          </p>
          <p className="text-[15px] md:text-base text-grey mb-6 leading-[1.65]">
            For RAR archives, use{" "}
            <Link href="/tools/unrar" className="text-ink hover:underline">
              Open RAR Online
            </Link>
            . For tar.gz archives from Linux servers, see{" "}
            <Link href="/tools/tar-gz" className="text-ink hover:underline">
              Open tar.gz Online
            </Link>
            . Read the full guide at{" "}
            <Link href="/blog/how-to-open-cab-files-online" className="text-ink hover:underline">
              How to Open CAB Files Online
            </Link>
            .
          </p>

          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Common uses for CAB files
          </h2>
          <p className="text-[15px] md:text-base text-grey mb-3 leading-[1.65]">
            Windows Cabinet archives appear in several common scenarios where you may need to extract
            specific files without running an installer:
          </p>
          <ul className="mb-6 space-y-2 text-[15px] md:text-base text-grey">
            <li className="ml-5 list-disc leading-[1.65]">
              <strong className="text-grey">Driver packages:</strong> Hardware
              manufacturers distribute drivers as .cab files. You can extract the .inf, .sys, or .dll
              files to manually install or inspect a specific driver version.
            </li>
            <li className="ml-5 list-disc leading-[1.65]">
              <strong className="text-grey">Windows Update (.msu) contents:</strong> Windows
              Update packages (.msu) contain .cab files internally. Extracting gives you individual
              hotfix files, useful for offline deployment.
            </li>
            <li className="ml-5 list-disc leading-[1.65]">
              <strong className="text-grey">Legacy InstallShield installers:</strong> Many
              older Windows applications use .cab files as part of their setup. You can extract and
              inspect the payload without running the installer.
            </li>
            <li className="ml-5 list-disc leading-[1.65]">
              <strong className="text-grey">Font packages and Office updates:</strong> Microsoft
              distributes some fonts and Office language packs as .cab archives that you can open and
              inspect here.
            </li>
          </ul>

          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Opening CAB files on Mac and Linux
          </h2>
          <p className="text-[15px] md:text-base text-grey mb-6 leading-[1.65]">
            macOS and Linux have no native .cab support. On Linux the{" "}
            <code className="bg-paper px-1.5 py-0.5 font-mono text-[13px] text-ink">cabextract</code>{" "}
            command-line utility handles .cab files, but it requires installation. On Mac, there is no
            built-in option at all. This browser tool is the fastest cross-platform solution: drop the
            file, get the contents, no install required on any OS.
          </p>

          {/* FAQ */}
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqSchema.mainEntity.map((q) => (
              <div key={q.name} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <p className="text-[15px] md:text-base font-bold text-ink mb-1">{q.name}</p>
                <p className="text-[15px] md:text-base text-grey">{q.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        {tool && <RelatedTools toolId="open-cab" />}
      </main>
    </>
  );
}
