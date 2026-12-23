import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Download, Zap, Shield } from "lucide-react";
import { getAllTargets, getTarget } from "@/lib/compress-targets";
import { APP_URL, MAX_FILES_FREE } from "@/lib/constants";
import CompressTargetToolEmbed from "@/components/tools/CompressTargetToolEmbed";
import ToolStage from "@/components/tool-ui/ToolStage";
import { toolKind, stageTextIt } from "@/lib/tool-kind";

export function generateStaticParams() {
  return getAllTargets().map((t) => ({ dimensione: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ dimensione: string }>;
}): Promise<Metadata> {
  const { dimensione: slug } = await params;
  const target = getTarget(slug);
  if (!target) return {};

  const size = target.sizeLabel;
  const enUrl = `${APP_URL}/compress-to/${slug}`;
  const itUrl = `${APP_URL}/it/comprimi-a/${slug}`;
  const title = `Comprimi Immagine a ${size} Online Gratis`;
  const description = `Comprimi le tue foto esattamente a ${size} direttamente nel browser, senza upload e senza registrazione. Gratis, veloce e privato su qualsiasi dispositivo.`;

  return {
    title,
    description,
    alternates: {
      canonical: itUrl,
      languages: { en: enUrl, it: itUrl, "x-default": enUrl },
    },
    openGraph: {
      title: `${title} | SammaPix`,
      description,
      url: itUrl,
      siteName: "SammaPix",
      locale: "it_IT",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `Comprimi immagine a ${size}` }],
    },
  };
}

export default async function ComprimiADimensioneLeafPage({
  params,
}: {
  params: Promise<{ dimensione: string }>;
}) {
  const { dimensione: slug } = await params;
  const target = getTarget(slug);
  if (!target) notFound();

  const size = target.sizeLabel;
  const itUrl = `${APP_URL}/it/comprimi-a/${slug}`;
  const related = (target.related ?? [])
    .map((r) => getTarget(r))
    .filter(Boolean) as NonNullable<ReturnType<typeof getTarget>>[];

  const faqs = [
    {
      q: `Come comprimo un'immagine a ${size}?`,
      a: `Trascina la foto nello strumento qui sopra e regola la qualità finché il file scende a ${size} o meno. Tutto avviene nel browser, senza caricare nulla su alcun server.`,
    },
    {
      q: "Le mie foto vengono caricate su un server?",
      a: "No. La compressione avviene interamente nel tuo browser, sul tuo dispositivo. Le immagini non lasciano mai il computer o lo smartphone.",
    },
    {
      q: "È gratis e senza registrazione?",
      a: "Sì, è completamente gratuito e non serve creare un account. Puoi comprimere quante immagini vuoi, senza filigrane.",
    },
    {
      q: "Quali formati posso comprimere?",
      a: "Puoi comprimere JPG, PNG, WebP e GIF. Il formato originale viene mantenuto nel file risultante.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SammaPix", item: `${APP_URL}/it` },
          { "@type": "ListItem", position: 2, name: "Comprimi a dimensione", item: `${APP_URL}/it/comprimi-a-dimensione` },
          { "@type": "ListItem", position: 3, name: `A ${size}`, item: itUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const steps = [
    `Apri lo strumento e trascina la tua immagine nell'area di caricamento. Sono supportati JPG, PNG, WebP e GIF.`,
    `Regola il cursore della qualità finché il peso del file arriva a ${size} o meno. Qualità più bassa, file più leggero.`,
    `Scarica subito l'immagine compressa. Tutto avviene nel browser: le tue foto non lasciano mai il dispositivo.`,
  ];

  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="px-4 pt-6 md:px-14">
        <div className="mx-auto max-w-[1000px]">
          <ol className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
            <li><Link href="/it" className="hover:text-ink">SammaPix</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/it/comprimi-a-dimensione" className="hover:text-ink">Comprimi a dimensione</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">A {size}</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-4 pb-12 pt-8 md:px-14">
        <div className="mx-auto max-w-[1000px]">
          <h1 className="mb-4 font-display text-[36px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
            Comprimi immagine a {size}, gratis e nel browser
          </h1>
          <p className="mb-6 max-w-[640px] text-[16px] leading-[1.5] text-grey md:text-lg">
            Riduci il peso delle tue foto esattamente a {size} senza caricarle su nessun server.
            Tutto avviene nel tuo browser: gratis, veloce e privato.
          </p>
          <a
            href="#tool"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-bold text-white transition-colors duration-200 hover:bg-lime hover:text-ink"
          >
            Comprimi a {size} ora <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </section>

      {/* Tool */}
      <section id="tool" className="border-t border-hair px-[18px] py-6 md:px-14 md:py-8">
        <ToolStage kind={toolKind("compress")} text={stageTextIt("compress")}>
          <CompressTargetToolEmbed targetKB={Math.round(target.sizeBytes / 1024)} />
        </ToolStage>
      </section>

      {/* Come funziona */}
      <section className="border-t border-ink px-4 py-10 md:px-14 md:py-14">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="mb-5 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] md:text-[36px]">
            Come comprimere a {size}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {steps.map((text, i) => (
              <div key={i} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <div className="mb-4 flex h-8 w-8 items-center justify-center bg-lime font-mono text-[13px] font-bold">
                  <span className="font-mono text-[11px] font-bold text-ink">{i + 1}</span>
                </div>
                <p className="text-[15px] leading-[1.55] text-grey">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink px-4 py-10 md:px-14 md:py-14">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="mb-5 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] md:text-[36px]">Domande frequenti</h2>
          <div className="space-y-0">
            {faqs.map((f, i) => (
              <div key={i} className="border-b border-hair py-5 last:border-0">
                <h3 className="mb-1.5 text-[16px] font-bold">{f.q}</h3>
                <p className="text-[15px] leading-[1.55] text-grey">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Correlate */}
      {related.length > 0 && (
        <section className="border-t border-ink px-4 py-10 md:px-14 md:py-14">
          <div className="mx-auto max-w-[1000px]">
            <h2 className="mb-5 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] md:text-[36px]">Comprimi ad altre dimensioni</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/it/comprimi-a/${r.slug}`}
                  className="group rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors hover:bg-paper"
                >
                  <p className="text-[16px] font-bold">Comprimi a {r.sizeLabel}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Perché SammaPix */}
      <section className="border-t border-ink px-4 py-10 md:px-14 md:py-14">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="mb-5 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] md:text-[36px]">Perché SammaPix</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Shield, title: "100% privato", desc: "La compressione avviene nel tuo browser. Le immagini non lasciano mai il dispositivo, niente viene caricato su alcun server." },
              { icon: Zap, title: "Risultato immediato", desc: "Nessuna attesa per l'elaborazione sul server. Comprimi le foto in un istante usando l'hardware del tuo dispositivo." },
              { icon: Download, title: "Gratis, senza account", desc: `${MAX_FILES_FREE} foto alla volta, nessuna filigrana, nessuna registrazione, nessun limite giornaliero.` },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <item.icon className="mb-3 h-5 w-5 text-ink" strokeWidth={1.5} />
                <p className="mb-1.5 text-[16px] font-bold">{item.title}</p>
                <p className="text-[15px] leading-[1.55] text-grey">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
