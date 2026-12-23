import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Keyboard, FileImage, Shield, Star, CheckCircle2 } from "lucide-react";
import CullClientWrapper from "@/components/tools/CullClientWrapper";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Photo Culling Tool Free - Keyboard Shortcuts",
  description:
    "Cull 100 photos in minutes. Keyboard shortcuts (K/X), zero mouse needed. 10x faster workflow. Free, zero uploads, HEIC support.",
  keywords: [
    "photo culling",
    "cull photos fast",
    "photo review tool",
    "select best photos",
    "batch photo rating",
    "photo organizer",
    "cull photos fast",
    "photo review tool",
    "select best photos",
  ],
  alternates: { canonical: `${APP_URL}/tools/cull` },
  openGraph: {
    title: "Photo Culling Tool Free - Keyboard Shortcuts",
    description:
      "Cull 100 photos in minutes. Keyboard shortcuts (K/X), zero mouse needed. 10x faster workflow. Free, zero uploads, HEIC support.",
    url: `${APP_URL}/tools/cull`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Photo Culling Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo Culling Tool Free - Keyboard Shortcuts",
    description:
      "Cull 100 photos in minutes. Keyboard shortcuts (K/X), zero mouse needed. 10x faster workflow. Free, zero uploads, HEIC support.",
  },
};

const steps = [
  {
    n: "1",
    title: "Drop your photos",
    desc: "Upload any batch of JPG or HEIC photos. Up to 20 files on the free plan.",
  },
  {
    n: "2",
    title: "K to keep, X to reject",
    desc: "Review each photo full-screen with keyboard shortcuts. Navigate with arrow keys. No clicking required.",
  },
  {
    n: "3",
    title: "Download your keepers",
    desc: "When you're done, download a ZIP containing only the photos you marked as keep.",
  },
];

const features = [
  {
    icon: <Keyboard className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Keyboard-first",
    description:
      "K/X review is 10x faster than clicking. Go through 100 photos in minutes without ever touching the mouse.",
  },
  {
    icon: <FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Works with HEIC",
    description:
      "iPhone photos in HEIC format are fully supported. Preview and cull directly, no conversion step needed.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "100% private",
    description:
      "Photos never leave your device. Everything happens in your browser, no upload, no server, no cloud.",
  },
];

export default function CullPage() {
  return (
    <main>
      <MetaViewContent contentName="Photo Cull" contentId="cull" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("cull")}
          name="Photo Cull"
          title="Photo Cull."
          sub={"Cull your shoot in minutes — press K to keep, X to reject. Lightroom-style workflow, zero mouse needed. Download only your best shots as ZIP."}
          chips={["Keyboard shortcuts", "HEIC support", "ZIP best shots", "100% private"]}
        />
        <ToolStage kind={toolKind("cull")} text={stageText("cull")}>
          <CullClientWrapper />
        </ToolStage>
      </section>

      <HowToUse
        toolName="Cull"
        steps={[
          {
            title: "Drop your shoot photos",
            desc: "Upload JPG or HEIC photos from your shoot, up to 20 files on the free plan. Photos load in full-screen review mode.",
          },
          {
            title: "Rate with keyboard shortcuts",
            desc: "Press K to keep, X to reject. Use arrow keys to navigate without touching the mouse. Review 100 photos in minutes.",
          },
          {
            title: "Export keepers",
            desc: "When done, click 'Download keepers as ZIP'. Only the photos you marked K are included in the archive.",
          },
        ]}
        proTip={{
          text: "After culling, use TwinHunt to find near-duplicate burst shots you may have missed.",
          linkLabel: "Find duplicates",
          linkHref: "/tools/twinhunt",
        }}
      />

      {/* What is Cull */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">What is Cull?</h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Cull is a free browser-based photo culling tool that lets you review photos up to 10x faster than traditional methods using keyboard shortcuts. Press K to keep a photo, X to reject it, and arrow keys to navigate. When finished, download a ZIP containing only the photos you marked as keep.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65]">
            It supports JPG and HEIC (iPhone format). All processing happens locally in your browser, no photos are uploaded. Go through 100 photos in minutes without touching the mouse.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {steps.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  <span className="text-[13px] md:text-sm font-semibold text-grey">
                    {s.n}
                  </span>
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {s.title}
                </h3>
                <p className="text-[13px] md:text-sm text-grey leading-[1.65]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why Cull?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  {f.icon}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                  {f.title}
                </h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guide */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <div className="rounded-2xl bg-paper p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-1">📖 Related guide</p>
            <a href="/blog/cull-photos-faster-workflow" className="text-[15px] md:text-base font-bold text-ink flex items-center gap-1">
              How to Cull Photos Fast: A Practical Workflow →
            </a>
          </div>
        </div>
      </section>

      <RelatedTools toolId="cull" />

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Cull Photos Fast",
            description: "Review and cull photos 10x faster using SammaPix Photo Cull with keyboard shortcuts. Press K to keep, X to reject. Perfect for photographers who need to quickly select the best shots from large batches.",
            totalTime: "PT5M",
            tool: {
              "@type": "SoftwareApplication",
              name: "SammaPix Photo Cull",
              url: `${APP_URL}/tools/cull`
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Drop your shoot photos",
                text: "Upload JPG or HEIC photos from your shoot to SammaPix Photo Cull by dragging them onto the upload area, or click to browse your computer. You can upload up to 20 files on the free plan. Photos load into full-screen review mode.",
                url: `${APP_URL}/tools/cull`
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Rate with keyboard shortcuts",
                text: "Press K on your keyboard to mark a photo as keep, or X to reject it. Use arrow keys (left/right) to navigate between photos without touching the mouse. This workflow is 10x faster than clicking buttons - you can review 100 photos in just a few minutes.",
                url: `${APP_URL}/tools/cull`
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Export keepers",
                text: "When finished culling, click 'Download keepers as ZIP'. Only the photos you marked with K will be included in the archive. Your rejected photos are discarded - SammaPix never stores anything on its servers.",
                url: `${APP_URL}/tools/cull`
              }
            ]
          }),
        }}
      />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${APP_URL}`,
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
                name: "Photo Cull",
                item: `${APP_URL}/tools/cull`,
              },
            ],
          }),
        }}
      />

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is photo culling?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Photo culling is the process of reviewing a batch of photos and selecting only the best ones to keep, discarding the rest. This is essential after a photo shoot when you might have 200+ shots but only want to edit the sharpest, best-composed ones.",
                },
              },
              {
                "@type": "Question",
                name: "How do I quickly select the best photos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Cull uses keyboard shortcuts: press K to keep a photo, X to reject it. Arrow keys let you navigate without touching the mouse. This workflow is 10x faster than clicking buttons, you can review 100 photos in just a few minutes.",
                },
              },
              {
                "@type": "Question",
                name: "Does Cull work with iPhone HEIC photos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Cull fully supports HEIC format (iPhone photos). Preview and cull directly, no conversion step needed. Just drop your HEIC files and they will be displayed and processed like any JPG.",
                },
              },
              {
                "@type": "Question",
                name: "Are my photos uploaded anywhere?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Everything happens in your browser. Your photos stay on your device, no upload, no server, completely private. Only the photos you marked as keep are packaged into the ZIP for download.",
                },
              },
            ],
          }),
        }}
      />

      {/* Software Application Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "SammaPix Photo Cull",
            description:
              "Fast photo culling tool with keyboard shortcuts. Press K to keep, X to reject photos at up to 10x speed. Batch download kept photos as ZIP.",
            url: `${APP_URL}/tools/cull`,
            applicationCategory: "PhotographyApplication",
            operatingSystem: "Web Browser",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            author: {
              "@type": "Person",
              name: "Luca Sammarco",
              url: "https://lucasammarco.com",
            },
            creator: {
              "@type": "Organization",
              name: "SammaPix",
              url: `${APP_URL}`,
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              ratingCount: "68",
            },
            featureList: [
              "Keyboard shortcuts",
              "Keep/reject workflow",
              "10x faster culling",
              "HEIC support",
            ],
          }),
        }}
      />
    </main>
  );
}
