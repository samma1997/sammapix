import React from "react";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  CheckCircle2,
  Camera,
  Globe,
  Zap,
} from "lucide-react";
import Link from "next/link";
import PassportPhotoClient from "@/components/tools/PassportPhotoClient";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import { PASSPORT_PRESETS } from "@/lib/passport-presets";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

/* ------------------------------------------------------------------ */
/*  Metadata                                                           */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: "Passport Photo Maker Online Free",
  description:
    "Create passport photos for 140+ countries in seconds. Auto background removal & smart crop included. 100% browser-based — your photos stay private.",
  keywords: [
    "passport photo maker",
    "passport photo online",
    "ai passport photo",
    "passport photo generator free",
    "visa photo maker",
    "passport size photo online",
    "2x2 passport photo",
    "passport photo creator",
    "id photo maker free",
    "biometric photo online",
  ],
  alternates: {
    canonical: `${APP_URL}/tools/passport-photo`,
  },
  openGraph: {
    title: "Passport Photo Maker Online Free",
    description:
      "Create passport photos for 140+ countries in seconds. Auto background removal & smart crop included. 100% browser-based — your photos stay private.",
    url: `${APP_URL}/tools/passport-photo`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix — AI Passport Photo Maker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Passport Photo Maker Online Free",
    description:
      "Create passport photos for 140+ countries in seconds. Auto background removal & smart crop included. 100% browser-based — your photos stay private.",
  },
};

/* ------------------------------------------------------------------ */
/*  FAQ data                                                           */
/* ------------------------------------------------------------------ */

const faqs = [
  {
    question: "What size is a US passport photo?",
    answer:
      "A US passport photo must be exactly 2\u00d72 inches (51\u00d751 mm), which translates to 600\u00d7600 pixels at 300 DPI. SammaPix automatically generates the correct dimensions when you select the US preset.",
  },
  {
    question: "Can I make a passport photo with my phone?",
    answer:
      "Yes! Take a photo with good lighting against any background. SammaPix\u2019s AI will remove the background, replace it with white, and crop to the exact passport dimensions. Modern phone cameras have more than enough resolution.",
  },
  {
    question: "Does this tool comply with official requirements?",
    answer:
      "SammaPix generates photos with the correct pixel dimensions and white background for each country. However, official requirements also include lighting, expression, and print quality standards. We recommend reviewing your country\u2019s specific guidelines before submitting.",
  },
  {
    question: "Is my photo uploaded anywhere?",
    answer:
      "No. Everything \u2014 background removal, cropping, and resizing \u2014 happens entirely inside your browser using JavaScript. Your photo never leaves your device and is never sent to any server.",
  },
  {
    question: "Which countries are supported?",
    answer:
      "SammaPix supports passport photo standards for 140+ countries and visa types, including the United States, all EU/Schengen countries, United Kingdom, India, China, Japan, Australia, Brazil, and many more. Each preset has the exact official dimensions. Select your country from the dropdown to get started.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PassportPhotoPage() {
  return (
    <main>
      <MetaViewContent contentName="PassportPhoto" contentId="passport-photo" />

      {/* Hero — Split layout */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("passport-photo")}
          name="PassportPhoto"
          title="AI Passport Photo."
          sub={"Upload any photo. AI removes background, crops to the right size and gives you a print-ready passport photo in seconds. 140+ country presets (US, UK, IT, JP, ID cards, visas). No upload, no signup."}
          chips={["140+ presets", "AI BG removal", "Print-ready 300 DPI", "Free forever"]}
        />
        <ToolStage kind={toolKind("passport-photo")} text={stageText("passport-photo")}>
          <PassportPhotoClient />
        </ToolStage>
      </section>

      {/* ============================================================ */}
      {/*  COUNTRY PRESET GRID                                         */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Supported passport formats
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PASSPORT_PRESETS.map((preset) => (
              <Link
                key={preset.country}
                href={`/passport-photo/${preset.country}`}
                className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime text-center"
              >
                <span className="text-2xl block mb-2">{preset.flag}</span>
                <p className="text-[15px] md:text-base font-bold text-ink">
                  {preset.label}
                </p>
                <p className="text-[13px] md:text-sm text-grey mt-1">
                  {preset.widthPx} &times; {preset.heightPx} px
                </p>
                <p className="text-[13px] md:text-sm text-grey mt-0.5">
                  {preset.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHY SAMMAPIX                                                */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Why SammaPix?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Globe
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                Standard-compliant
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Exact pixel dimensions for 140+ countries and visa types.
                White background, correct aspect ratio, print-ready.
              </p>
            </div>
            {/* Card 2 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Shield
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                100% Private
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                Your photos never leave your browser. Background removal,
                cropping, and resizing all happen locally with JavaScript.
              </p>
            </div>
            {/* Card 3 */}
            <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                <Zap
                  className="h-5 w-5 text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
                Instant & Free
              </h3>
              <p className="text-[15px] md:text-base text-grey leading-[1.65]">
                No sign-up, no watermark, no limits. Upload a photo, pick your
                country, and download in seconds. Completely free.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedTools toolId="passport-photo" />

      {/* ── Passport photo by country (hub link) ── */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Passport photo by country
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              {name:"🇺🇸 US",slug:"us"},{name:"🇬🇧 UK",slug:"uk"},{name:"🇪🇺 EU/Schengen",slug:"eu"},
              {name:"🇨🇦 Canada",slug:"canada"},{name:"🇮🇳 India",slug:"india"},{name:"🇦🇺 Australia",slug:"australia"},
              {name:"🇯🇵 Japan",slug:"japan"},{name:"🇨🇳 China",slug:"china"},{name:"🇧🇷 Brazil",slug:"brazil"},
            ].map(c => (
              <Link key={c.slug} href={`/passport-photo/${c.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime">
                {c.name}
              </Link>
            ))}
            <Link href="/passport-photo" className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime">
              All 140+ countries <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FAQ                                                         */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-hair">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-[15px] md:text-base font-bold text-ink transition-colors [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex-shrink-0 text-grey group-open:rotate-45 transition-transform text-lg leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] md:text-base text-grey leading-[1.65] pr-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SEO long-form content                                       */}
      {/* ============================================================ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
            How to make a passport photo online
          </h2>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            Taking a passport photo used to mean a trip to the pharmacy or photo
            booth. With SammaPix, you can create a compliant passport photo from
            any photo on your phone or computer in under 30 seconds.
          </p>
          <p className="text-[15px] md:text-base text-grey leading-[1.65] mb-4">
            The AI automatically detects the subject, removes the background,
            replaces it with pure white, and crops the image to the exact
            dimensions required by your country. The result is a high-quality
            JPEG ready to print at 300 DPI or upload to an online passport
            application.
          </p>
          <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">
            Tips for the best result
          </h3>
          <ul className="text-[15px] md:text-base text-grey leading-[1.65] space-y-2 list-none pl-0">
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Use natural lighting and face the camera directly
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Keep a neutral expression with both eyes open
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Wear clothes that contrast with the white background
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ink mt-0.5">-</span>
              Remove glasses, hats, and headphones (unless required for religious
              reasons)
            </li>
          </ul>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STRUCTURED DATA — SoftwareApplication + FAQ + HowTo         */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                name: "SammaPix AI Passport Photo Maker",
                url: `${APP_URL}/tools/passport-photo`,
                description:
                  "Free browser-based AI passport photo maker. Auto background removal, smart crop, and exact dimensions for US, EU, UK, India, China, Canada. 100% private — no upload.",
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
                  ratingCount: "85",
                },
                featureList: [
                  "AI background removal to white",
                  "Auto face detection and smart crop",
                  "US passport 2x2 inch (600x600px)",
                  "EU/Schengen 35x45mm (413x531px)",
                  "UK passport 35x45mm (420x540px)",
                  "India passport 35x45mm (413x531px)",
                  "China visa 33x48mm (390x567px)",
                  "Canada passport 50x70mm (591x827px)",
                  "100% browser-based — no upload",
                  "JPEG output at 95% quality",
                ],
              },
              {
                "@type": "HowTo",
                name: "How to Create a Passport Photo Online for Free",
                description:
                  "Step-by-step guide to create a compliant passport photo using SammaPix AI. Works for US, EU, UK, India, China, and Canada.",
                totalTime: "PT1M",
                tool: {
                  "@type": "SoftwareApplication",
                  name: "SammaPix AI Passport Photo Maker",
                  url: `${APP_URL}/tools/passport-photo`,
                },
                step: [
                  {
                    "@type": "HowToStep",
                    position: 1,
                    name: "Upload your photo",
                    text: "Drag and drop a photo or click to browse. Use a front-facing photo with good lighting. Your photo is processed locally and never uploaded to any server.",
                    url: `${APP_URL}/tools/passport-photo`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 2,
                    name: "Select your country",
                    text: "Choose from US (2x2 inch), EU/Schengen (35x45mm), UK (35x45mm), India (35x45mm), China (33x48mm), or Canada (50x70mm). The tool automatically sets the correct pixel dimensions.",
                    url: `${APP_URL}/tools/passport-photo`,
                  },
                  {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Download your passport photo",
                    text: "The AI removes the background, replaces it with white, crops and resizes to the exact standard. Download the result as a high-quality JPEG ready for printing or online submission.",
                    url: `${APP_URL}/tools/passport-photo`,
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              },
              {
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
                    name: "AI Passport Photo Maker",
                    item: `${APP_URL}/tools/passport-photo`,
                  },
                ],
              },
            ],
          }),
        }}
      />
    </main>
  );
}
