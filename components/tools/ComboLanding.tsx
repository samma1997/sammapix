import React from "react";
import Link from "next/link";
import ComboStudio from "@/components/tools/ComboStudio";
import ToolHero from "@/components/tool-ui/ToolHero";
import ToolStage from "@/components/tool-ui/ToolStage";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageText } from "@/lib/tool-kind";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import { APP_URL } from "@/lib/constants";
import type { ComboDef } from "@/lib/combos";

const PUBLISHED = "2026-12-07";

/** Render a lede string, bolding **double-asterisk** segments. */
function renderLede(s: string): React.ReactNode {
  return s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-ink">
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

      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind(def.slug)}
          name={def.name}
          title={def.h1.split(/\s+[—–|·]\s+|(?<=[A-Za-z0-9])\.\s+/)[0].replace(/\.$/, "") + "."}
          sub={renderLede(def.lede)}
          chips={def.checks.slice(0, 5)}
        />
        <ToolStage kind={toolKind(def.slug)} text={stageText(def.slug)}>
          <ComboStudio toolName={def.name} steps={def.steps} />
        </ToolStage>
      </section>

      {/* Upgrade nudge → Node Studio (subscription path) */}
      <section className="bg-white px-[18px] pb-2 text-ink md:px-14">
        <div className="flex flex-col gap-3 p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] sm:flex-row sm:items-center sm:gap-6 md:p-6">
          <div className="min-w-0">
            <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] md:text-xl">Want your own combo?</p>
            <p className="m-0 mt-1 text-[15px] leading-[1.6] text-grey">
              Build custom multi-step pipelines (crop, WebP, watermark, strip EXIF, AI rename…) on a visual canvas with Node Studio.
            </p>
          </div>
          <Link href="/dashboard/studio" className="inline-flex h-12 shrink-0 items-center justify-center bg-ink px-5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-lime hover:text-ink sm:ml-auto">
            Open Node Studio
          </Link>
        </div>
      </section>

      <HowToUse
        toolName={def.name}
        steps={def.howTo}
        proTip={{ text: "Need different settings or extra steps? Build your own pipeline on the visual canvas.", linkLabel: "Open Node Studio", linkHref: "/dashboard/studio" }}
      />

      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <h2 id="quick-answer" className="m-0 font-display text-[26px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">Quick answer</h2>
        <p data-tts-skip className="m-0 mt-4 max-w-[760px] text-[15px] leading-[1.65] text-[#3A3A3A] md:mt-6 md:text-[17px]">{def.quickAnswer}</p>
      </section>

      <ToolFaq title="Frequently asked questions" items={def.faqs.map((f) => ({ q: f.question, a: f.answer }))} />

      <RelatedTools toolId={def.slug} />
    </main>
  );
}
