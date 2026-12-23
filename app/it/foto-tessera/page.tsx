import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, APP_NAME } from "@/lib/constants";

const EN_URL = `${APP_URL}/passport-photo`;
const IT_URL = `${APP_URL}/it/foto-tessera`;

export const metadata: Metadata = {
  title: "Foto Tessera Online Gratis",
  description:
    "Crea la tua foto tessera per carta d'identità, passaporto e patente direttamente nel browser. Formato 35x45 mm, sfondo bianco, senza caricare nulla su alcun server.",
  keywords: [
    "foto tessera online",
    "foto tessera online gratis",
    "foto tessera carta d'identità",
    "foto tessera passaporto",
    "foto formato tessera 35x45",
    "creare foto tessera online",
    "foto documento online",
  ],
  alternates: {
    canonical: IT_URL,
    languages: { en: EN_URL, it: IT_URL, "x-default": EN_URL },
  },
  openGraph: {
    title: "Foto Tessera Online Gratis | SammaPix",
    description:
      "Crea la foto tessera per carta d'identità, passaporto e patente nel browser. Formato 35x45 mm, senza upload.",
    type: "website",
    url: IT_URL,
    siteName: APP_NAME,
    locale: "it_IT",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Foto tessera online gratis" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Foto Tessera Online Gratis | SammaPix",
    description:
      "Crea la foto tessera per i documenti italiani nel browser. Formato 35x45 mm, senza upload.",
  },
};

const USI = [
  { title: "Carta d'identità e CIE", body: "Prepara la foto nel formato 35x45 mm con sfondo bianco per la carta d'identità cartacea o elettronica." },
  { title: "Passaporto", body: "Crea la foto tessera nelle proporzioni corrette per la domanda o il rinnovo del passaporto." },
  { title: "Patente di guida", body: "Ottieni una foto pronta per la pratica della patente, nel formato tessera standard." },
  { title: "Concorsi e moduli PA", body: "Genera la foto identificativa da allegare a bandi, concorsi pubblici e portali della Pubblica Amministrazione." },
];

const FAQS = [
  { question: "Che formato deve avere la foto tessera in Italia?", answer: "Il formato standard è 35x45 mm con sfondo chiaro e uniforme, di solito bianco. SammaPix imposta automaticamente queste proporzioni, così non devi ritagliare a mano." },
  { question: "Le mie foto vengono caricate su un server?", answer: "No. La foto viene elaborata direttamente nel tuo browser, sul tuo dispositivo. Nessuna immagine viene trasmessa a server esterni: la tua privacy è protetta." },
  { question: "È davvero gratis?", answer: "Sì, creare la foto tessera è gratuito e non serve registrarsi. Apri lo strumento e prepara la tua foto in pochi istanti." },
  { question: "Posso rimuovere lo sfondo?", answer: "Sì, lo strumento include la rimozione automatica dello sfondo con l'AI, così ottieni lo sfondo bianco richiesto per i documenti." },
];

export default function FotoTesseraPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SammaPix", item: `${APP_URL}/it` },
          { "@type": "ListItem", position: 2, name: "Foto tessera", item: IT_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 text-ink md:px-14 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        <Link href="/it" className="hover:text-ink">
          {APP_NAME}
        </Link>
        <span>/</span>
        <span className="text-ink">Foto tessera</span>
      </nav>

      <h1 className="mb-4 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
        Crea la tua foto tessera online, gratis
      </h1>
      <p className="mb-6 max-w-[720px] text-[16px] leading-[1.5] text-grey">
        Prepara la foto tessera per carta d'identità, passaporto, patente e documenti nel formato
        35x45 mm con sfondo bianco, direttamente nel tuo browser. Nessun upload, nessun server: la
        foto resta sul tuo dispositivo.
      </p>

      <Link
        href="/passport-photo/italy"
        className="mb-12 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-bold text-white transition-colors duration-200 hover:bg-lime hover:text-ink"
      >
        Crea la foto tessera <ArrowRight className="h-4 w-4" strokeWidth={2} />
      </Link>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {USI.map((u) => (
          <div key={u.title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
            <p className="mb-1 text-[16px] font-bold">{u.title}</p>
            <p className="text-[13px] leading-relaxed text-grey">{u.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <h2 className="mb-6 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Domande frequenti</h2>
        <div className="space-y-6">
          {FAQS.map((f) => (
            <div key={f.question}>
              <h3 className="text-[15px] font-bold">{f.question}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-grey">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 border-t-[1.5px] border-ink pt-8">
        <h2 className="mb-4 font-display text-[24px] font-bold tracking-[-0.04em] md:text-[30px]">Esplora altro</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { name: "Comprimi a dimensione", href: "/it/comprimi-a-dimensione" },
            { name: "Ridimensiona immagini", href: "/it/ridimensionare-immagini" },
            { name: "Comprimi immagini", href: "/it/tools/comprimere-immagini" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors hover:bg-lime"
            >
              {l.name} <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
