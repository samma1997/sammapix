// Chi siamo (versione italiana, rebrand 2026): stessa pagina di /about, tavola «About · C · Profilo a lato».
// La vecchia pagina diceva "le tue foto non lasciano mai il dispositivo": falso per gli strumenti AI
// e per le foto HEIC piccole, che passano dal server.
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { APP_URL, TOOL_COUNT } from "@/lib/constants";
import { getAllTrips } from "@/lib/destinations";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";

const EN_URL = `${APP_URL}/about`;
const IT_URL = `${APP_URL}/it/chi-siamo`;
const DESCRIPTION = `Sono Luca Sammarco, Digital Product Builder e fotografo di viaggio. Ho creato SammaPix: ${TOOL_COUNT} strumenti gratuiti, quasi tutti funzionano direttamente nel browser.`;

export const metadata: Metadata = {
  title: "Chi è Luca Sammarco — Fotografo di viaggio e creatore di SammaPix",
  description: DESCRIPTION,
  keywords: ["luca sammarco", "fotografo di viaggio", "creatore sammapix", "strumenti foto", "ottimizzazione immagini", "fotografia sri lanka"],
  alternates: { canonical: IT_URL, languages: { en: EN_URL, it: IT_URL, "x-default": EN_URL } },
  openGraph: {
    title: "Chi è Luca Sammarco — Fotografo di viaggio e creatore di SammaPix",
    description: DESCRIPTION,
    url: IT_URL,
    type: "website",
    locale: "it_IT",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix, creato da Luca Sammarco" }],
  },
};

export default function ChiSiamoPage() {
  const allTrips = getAllTrips();
  const coverThumb = (t: (typeof allTrips)[number]) =>
    t.photos.find((p) => p.src === t.coverSrc)?.srcThumb ?? t.photos[0]?.srcThumb ?? "";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Luca Sammarco",
    url: "https://lucasammarco.com",
    image: "https://www.sammapix.com/luca-sammarco.jpg",
    description: "Digital Product Builder e fotografo di viaggio. Fondatore di SammaPix.",
    jobTitle: "Digital Product Builder & Travel Photographer",
    sameAs: ["https://lucasammarco.com", "https://sammagym.com", "https://github.com/samma1997", "https://www.linkedin.com/in/luca-sammarco-a88b8a148/", "https://dev.to/samma1997"],
    worksFor: { "@type": "Organization", name: "SammaPix", url: "https://www.sammapix.com" },
  };

  const totalPhotos = allTrips.reduce((n, t) => n + t.photos.length, 0);
  const sriLanka = allTrips.find((t) => t.destination.toLowerCase().startsWith("sri lanka"));
  const stats = [
    { n: String(TOOL_COUNT), l: "strumenti gratuiti" },
    { n: "40+", l: "paesi" },
    { n: String(totalPhotos), l: "foto di viaggio" },
    { n: "97–99", l: "punteggio Lighthouse" },
  ];
  const cards: { icon: PixelKind; title: string; text: string }[] = [
    { icon: "phone", title: "Creo prodotti digitali", text: `Progetto e sviluppo strumenti SaaS, siti e piattaforme. SammaPix è il mio prodotto più recente: ${TOOL_COUNT} strumenti usati in oltre 40 paesi.` },
    { icon: "img", title: "Fotografia di viaggio", text: `Racconto i miei viaggi con la fotografia. ${sriLanka?.photos.length ?? 71} foto dallo Sri Lanka, scattate e ottimizzate con gli strumenti che ho creato.` },
    { icon: "compress", title: "Velocità del web", text: "Sono fissato con i Core Web Vitals, l’ottimizzazione delle immagini e un web più veloce. SammaPix fa 97–99 su Lighthouse." },
  ];
  const featured = [
    { name: "Product Hunt", url: "https://www.producthunt.com/" },
    { name: "Dang.ai", url: "https://dang.ai/" },
    { name: "G2", url: "https://www.g2.com/" },
    { name: "SaaSHub", url: "https://www.saashub.com/" },
    { name: "StackShare", url: "https://stackshare.io/" },
    { name: "Dev.to", url: "https://dev.to/samma1997" },
    { name: "Hashnode", url: "https://sammapix.hashnode.dev/" },
    { name: "SourceForge", url: "https://sourceforge.net/" },
    { name: "Futurepedia", url: "https://futurepedia.io/" },
    { name: "BetaList", url: "https://betalist.com/" },
  ];
  const pill =
    "inline-flex h-8 items-center rounded-full px-3 text-[12px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime";

  return (
    <div className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <div className="grid gap-8 px-4 pb-16 pt-7 md:grid-cols-[minmax(0,380px)_1fr] md:gap-14 md:px-14 md:pb-24 md:pt-14">
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="rounded-2xl p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6">
            <div className="flex items-center gap-4 md:block">
              <Image
                src="/luca-sammarco.jpg"
                alt="Luca Sammarco, Digital Product Builder e fotografo di viaggio"
                width={340}
                height={340}
                className="h-20 w-20 shrink-0 object-cover md:aspect-square md:h-auto md:w-full"
                priority
              />
              <div className="md:mt-5">
                <h1 className="m-0 font-display text-[26px] font-bold leading-none tracking-[-0.04em] md:text-[32px]">Luca Sammarco</h1>
                <p className="m-0 mt-2 text-[13px] leading-[1.4] text-grey md:mt-4">
                  Digital Product Builder · Fotografo di viaggio. Fondatore di SammaPix.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="https://lucasammarco.com" target="_blank" rel="noopener noreferrer" className={pill}>lucasammarco.com</a>
              <a href="https://github.com/samma1997" target="_blank" rel="noopener noreferrer" className={pill}>GitHub</a>
              <a href="https://www.instagram.com/lucasammarco.web/" target="_blank" rel="noopener noreferrer" className={pill}>Instagram</a>
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <h2 className="m-0 font-display text-[30px] font-bold leading-[1.02] tracking-[-0.045em] md:text-[40px]">
            Prima fotografo. Poi ho creato gli strumenti.
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-[15px] leading-[1.7] text-ink/85 md:mt-8 md:text-[17px]">
            <p className="m-0">
              Fotografo di viaggio e sviluppatore full-stack. Appassionato di fotografia dal 2015, ho fotografato Sri Lanka,
              Bali, Giappone, Thailandia e Cina, tornando sempre a casa con migliaia di foto da ottimizzare, rinominare e
              organizzare prima di poterle usare davvero.
            </p>
            <p className="m-0">
              Ho creato SammaPix perché ogni strumento che provavo era troppo lento, troppo costoso, oppure mi obbligava a
              caricare le foto sul server di qualcun altro. La prima versione era solo uno script personale per comprimere e
              rinominare le mie foto di viaggio nel browser. Poi ho aggiunto la conversione WebP, la rimozione dei dati EXIF, i
              filtri analogici, e senza accorgermene avevo un toolkit completo. L’ho reso pubblico perché se questi strumenti
              servivano a me, probabilmente servivano anche ad altri fotografi.
            </p>
            <p className="m-0">
              Oggi SammaPix ha {TOOL_COUNT} strumenti gratuiti, usati da fotografi, blogger e sviluppatori in oltre 40 paesi.
              Creo anche{" "}
              <a href="https://sammagym.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">
                SammaGym
              </a>
              , un diario di allenamento gratuito che funziona anche offline. Stessa filosofia, problema diverso.
            </p>
          </div>

          <dl className="m-0 mt-8 grid grid-cols-2 gap-y-6 border-t-2 border-ink pt-6 md:mt-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l}>
                <dt className="sr-only">{s.l}</dt>
                <dd className="m-0 font-display text-[40px] font-bold leading-none tracking-[-0.06em] md:text-[56px]">{s.n}</dd>
                <dd className="m-0 mt-2 text-[13px] text-grey">{s.l}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-14 md:mt-16" aria-labelledby="viaggi">
            <h2 id="viaggi" className="m-0 font-display text-[30px] font-bold leading-none tracking-[-0.045em] md:text-[44px]">Fotografia di viaggio</h2>
            <p className="m-0 mt-2 text-[15px] text-ink/80">
              {totalPhotos} foto da {allTrips.length} viaggi, tutte ottimizzate con SammaPix.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2.5 md:mt-8 md:grid-cols-3 md:gap-3.5">
              {allTrips.map((trip) => (
                <Link key={trip.slug} href={`/about/${trip.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-ink">
                  <Image
                    src={coverThumb(trip)}
                    alt={`Fotografia di viaggio ${trip.destination} ${new Date(trip.startDate).getFullYear()}`}
                    fill
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(.32,.72,0,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    unoptimized
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4">
                    <p className="m-0 font-display text-[16px] font-bold text-white md:text-[20px]">{trip.destination}</p>
                    <p className="m-0 font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-lime md:text-[10px]">
                      {new Date(trip.startDate).getFullYear()} · {trip.photos.length} foto
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-3.5" aria-label="Cosa faccio">
            {cards.map((c) => (
              <div key={c.title} className="rounded-2xl p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <span className="grid h-11 w-11 place-items-center bg-lime shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <PixelIcon kind={c.icon} size={22} />
                </span>
                <h3 className="m-0 mt-4 font-display text-[20px] font-bold tracking-[-0.03em]">{c.title}</h3>
                <p className="m-0 mt-2 text-[14px] leading-[1.6] text-grey">{c.text}</p>
              </div>
            ))}
          </section>

          <section className="mt-10" aria-labelledby="citato">
            <p id="citato" className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">Ne hanno parlato</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {featured.map((f) => (
                <a key={f.name} href={f.url} target="_blank" rel="noopener noreferrer" className={pill}>{f.name}</a>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
