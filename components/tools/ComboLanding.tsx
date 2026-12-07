import React from "react";
import Link from "next/link";
import ComboStudio from "@/components/tools/ComboStudio";
import ComboFlowDemo from "@/components/tools/ComboFlowDemo";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import { APP_URL } from "@/lib/constants";
import type { ComboDef } from "@/lib/combos";
import { ArrowLeft, Layers, CheckCircle2, ArrowRight } from "lucide-react";

const PUBLISHED = "2026-12-07";

/** Render a lede string, bolding **double-asterisk** segments. */
function renderLede(s: string): React.ReactNode {
  return s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="text-[#171717] dark:text-[#E5E5E5]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export default function ComboLanding({ def }: { def: ComboDef }) {
  const url = `${APP_URL}/tools/${def.slug}`;

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${def.name} · SammaPix`,
    description: def.schemaDescription,
    url,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web Browser",
    datePublished: PUBLISHED,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: def.howToSchemaName,
    step: def.howToSchemaSteps.map((s) => ({ "@type": "HowToStep", name: s.name, text: s.text })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: def.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Tools", item: `${APP_URL}/tools` },
      { "@type": "ListItem", position: 2, name: def.name, item: url },
    ],
  };

  return (
    <main>
      <MetaViewContent contentName={def.name} contentId={def.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-6">
        <Link href="/tools" className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] dark:text-[#737373] hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors mb-3">
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> All tools
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-5 lg:gap-8 items-center">
          {/* Left: copy */}
          <div>
            <div className="flex items-start gap-3 mb-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5" style={{ backgroundColor: "#6366F115", border: "1px solid #6366F130" }} aria-hidden="true">
                <Layers className="h-4 w-4" style={{ color: "#6366F1" }} strokeWidth={1.5} />
              </div>
              <h1 className="text-xl sm:text-[26px] font-semibold text-[#171717] dark:text-[#E5E5E5] tracking-tight leading-tight">
                {def.h1}
              </h1>
            </div>

            <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3 max-w-2xl">
              {renderLede(def.lede)}
            </p>

            {/* Step pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] mb-3">
              {def.pills.map((pill, i) => (
                <React.Fragment key={i}>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC]">{pill}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
                </React.Fragment>
              ))}
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#16A34A]/10 text-[#16A34A]">Download ZIP</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
              {def.checks.map((c, i) => (
                <span key={i} className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2} /> {c}
                </span>
              ))}
            </div>
          </div>

          {/* Right: node-flow visual */}
          <ComboFlowDemo nodes={def.demoNodes} demoSrc={def.demoSrc} />
        </div>
      </section>

      <ComboStudio toolName={def.name} steps={def.steps} />

      {/* Upgrade nudge → Node Studio (subscription path) */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-2">
        <div className="rounded-xl border border-[#6366F1]/30 bg-gradient-to-r from-[#6366F1]/6 to-transparent dark:from-[#6366F1]/12 p-4 flex items-center gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-0.5">Want your own combo?</p>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-snug">
              Build custom multi-step pipelines (crop, WebP, watermark, strip EXIF, AI rename…) on a visual canvas with Node Studio.
            </p>
          </div>
          <Link href="/dashboard/studio" className="ml-auto shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
            Open Node Studio <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <HowToUse
        toolName={def.name}
        steps={def.howTo}
        proTip={{ text: "Need different settings or extra steps? Build your own pipeline on the visual canvas.", linkLabel: "Open Node Studio", linkHref: "/dashboard/studio" }}
      />

      <section className="py-10 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <div className="max-w-2xl mx-auto">
          <h3 id="quick-answer" className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">Quick answer</h3>
          <div data-tts-skip className="bg-gray-50 dark:bg-[#252525] border border-gray-200 dark:border-[#2A2A2A] rounded-md p-5">
            <p className="text-sm text-[#525252] dark:text-[#E5E5E5] leading-relaxed">{def.quickAnswer}</p>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
        <h2 className="text-xl font-semibold text-[#171717] dark:text-[#E5E5E5] mb-5">Frequently asked questions</h2>
        <div className="space-y-4">
          {def.faqs.map((f) => (
            <div key={f.question}>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1">{f.question}</p>
              <p className="text-sm text-[#525252] dark:text-[#A3A3A3] leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools toolId={def.slug} />
    </main>
  );
}
