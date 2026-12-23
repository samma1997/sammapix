import React from "react";
import type { Metadata } from "next";
import { ArrowLeft, Shield, Layers, Archive, Film, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import FilmLabClient from "@/components/tools/FilmLabClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Film Photo Filters Free Online. Vintage, Cinematic, B&W",
  description:
    "Apply film grain, vignette, fade instantly. Kodak Gold, Fuji, Cinematic presets. Batch process, live preview, free online.",
  keywords: [
    "film photo filter",
    "vintage photo effects",
    "analog photo filter",
    "film grain effect",
    "photo filter online",
    "vintage effect tool",
    "vintage photo effects",
    "analog photo filter",
    "film grain effect",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/filmlab`,
  },
  openGraph: {
    title: "Film Photo Filters Free Online. Vintage, Cinematic, B&W",
    description:
      "Apply film grain, vignette, fade instantly. Kodak Gold, Fuji, Cinematic presets. Batch process, live preview, free online.",
    url: `${APP_URL}/tools/filmlab`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix Film Photo Filter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Film Photo Filters Free Online. Vintage, Cinematic, B&W",
    description:
      "Apply film grain, vignette, fade instantly. Kodak Gold, Fuji, Cinematic presets. Batch process, live preview, free online.",
  },
};

const features = [
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "100% browser-based, nothing uploaded",
    description:
      "All image processing runs on your device using the Canvas API. Your photos never leave your browser.",
  },
  {
    icon: <Layers className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "6 film stock presets + manual controls",
    description:
      "Start from Kodak Gold, Fuji Pro 400H, Ilford HP5 or Cinematic Teal, then fine-tune grain, vignette, fade, temperature, contrast, saturation and split toning.",
  },
  {
    icon: <Archive className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Batch processing with ZIP download",
    description:
      "Apply the same analog look to all your photos at once and download all processed images in a single ZIP archive.",
  },
];


export default function FilmLabPage() {
  return (
    <main>
      <MetaViewContent contentName="FilmLab" contentId="filmlab" />

      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("filmlab")}
          name="FilmLab"
          title="Film Filters."
          sub={"14 analog film presets ready to apply: Kodak Gold, Fuji Pro 400H, Ilford HP5, Cinematic Teal, Faded 70s and more. Fine-tune grain, vignette, fade, temperature, contrast, saturation and split toning. Batch process unlimited photos in your browser. No upload, no signup."}
          chips={["14 presets", "Live preview", "Batch ZIP", "No upload"]}
        />
        <ToolStage kind={toolKind("filmlab")} text={stageText("filmlab")}>
          <FilmLabClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="FilmLab"
        steps={[
          {
            title: "Drop your photos",
            desc: "Upload JPG, PNG, WebP or HEIC photos, drag and drop or click to browse. Mix any format.",
          },
          {
            title: "Choose a film preset",
            desc: "Pick from 14 presets: Kodak Gold, Fuji Pro 400H, Ilford HP5, Cinematic Teal, and more. Fine-tune grain, vignette, fade and color with sliders.",
          },
          {
            title: "Download with analog look",
            desc: "Click 'Apply to all' to process your full batch, then download individually or as a ZIP.",
          },
        ]}
        proTip={{
          text: "Use WebLift to compress, convert and rename all your photos at once.",
          linkLabel: "Try WebLift",
          linkHref: "/tools/weblift",
        }}
      />

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why use FilmLab for analog effects?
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

      {/* Long-form SEO content */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            What is FilmLab?
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            FilmLab is a free browser-based photo editing tool that applies analog film looks to your photos. It includes 14 presets: 6 classic film stocks (Kodak Gold, Fuji Pro 400H, Ilford HP5, Cinematic Teal, Faded 70s, Cross Process) and 8 exclusive Samma signature presets. Each preset adjusts grain, vignette, fade, temperature, contrast, saturation, and split toning.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-6">
            FilmLab processes images fully in the browser using the Canvas API, your photos never leave your device. Live preview updates within 100ms as you adjust sliders. Apply the same look to a full batch and download all results as a ZIP.
          </p>
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How FilmLab analog effects work
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            FilmLab applies a multi-step processing pipeline directly in your browser using the Canvas API.
            Each photo goes through temperature shift, contrast adjustment, saturation control, fade (black lift),
            random grain noise, radial vignette darkening and optional split toning for highlights and shadows, all in that order.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            The live preview updates as you move sliders, with a 100ms debounce to keep the UI responsive.
            When you are happy with the look, click &ldquo;Apply to all&rdquo; to process the full-resolution originals
            and download them individually or as a ZIP.
          </p>

          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Film stock presets explained
          </h3>
          <ul className="text-[15px] md:text-base text-grey leading-[1.65] space-y-2 list-none pl-0 mb-4">
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              <span><strong className="text-grey">Kodak Gold</strong>- warm tones, moderate grain and a subtle light fade. The classic holiday roll.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              <span><strong className="text-grey">Fuji Pro 400H</strong>- cooler, pastel palette with a slight green cast. Portrait photographers&apos; favourite.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              <span><strong className="text-grey">Ilford HP5</strong>- full desaturation, high contrast and visible grain. Classic black-and-white street photography.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              <span><strong className="text-grey">Cinematic Teal</strong>- teal shadows and warm orange highlights. The Hollywood blockbuster look.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              <span><strong className="text-grey">Faded 70s</strong>- heavily lifted blacks, warm cast and low contrast. Vintage magazine aesthetic.</span>
            </li>
          </ul>

          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Tips for better analog results
          </h3>
          <ul className="text-[15px] md:text-base text-grey leading-[1.65] space-y-2 list-none pl-0">
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              Start from a preset, then reduce grain if the photo is already noisy
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              Vignette works best on portraits, keep it under 40 for landscapes
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              Fade lifts the blacks like old print film, pair it with a slight contrast boost
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5"> - </span>
              Split toning adds the most cinematic feel, try orange highlights + teal shadows
            </li>
          </ul>
        </div>
      </section>

      <RelatedTools toolId="filmlab" />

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
                name: "Film Filters",
                item: `${APP_URL}/tools/filmlab`,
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
                name: "What film effects are available in FilmLab?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "FilmLab includes 14 presets: 6 classic film stocks (Kodak Gold, Fuji Pro 400H, Ilford HP5, Cinematic Teal, Faded 70s, Cross Process) plus 8 exclusive Samma signature presets. Each adjusts grain, vignette, fade, temperature, contrast, saturation, and split toning.",
                },
              },
              {
                "@type": "Question",
                name: "Does FilmLab reduce image quality?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. FilmLab applies visual filters (grain, color shifts, vignette) but does not compress or degrade the actual image resolution. All processing happens with the full image data in your browser using the Canvas API.",
                },
              },
              {
                "@type": "Question",
                name: "Can I batch apply the same effect to multiple photos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Choose a preset or adjust the sliders to get your desired look, then click 'Apply to all'. FilmLab will process your entire batch with the same settings and let you download all results as a ZIP.",
                },
              },
              {
                "@type": "Question",
                name: "Are my photos uploaded to a server?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. All image processing runs entirely in your browser using the Canvas API. Your photos never leave your device- 100% private, zero uploads.",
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
            name: "SammaPix Film Filters",
            description:
              "Apply analog film looks to photos with 14 presets including Kodak Gold, Fuji Pro 400H, Ilford HP5 and 8 Samma signature presets. Grain, vignette, fade and color grading.",
            url: `${APP_URL}/tools/filmlab`,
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
              ratingValue: "4.9",
              ratingCount: "92",
            },
            featureList: [
              "14 film presets",
              "Grain, vignette, fade controls",
              "Split toning",
              "HEIC support",
            ],
          }),
        }}
      />
    </main>
  );
}
