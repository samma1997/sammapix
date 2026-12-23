// Portfolio page body, shared by /portfolio and /it/portfolio (tavola «Portfolio · A · Griglia»).
import Image from "next/image";
import Link from "next/link";
import { getAllTrips } from "@/lib/destinations";
import PortfolioGrid from "./PortfolioGrid";

// The trips are written in English; these are their Italian lines.
const EXCERPT_IT: Record<string, string> = {
  "japan-2025": "Fotografia di strada a Tokyo, maggio 2025: Senso-ji e Asakusa, Ueno, i vicoli del mercato e i gesti quieti di ogni giorno in Giappone.",
  "bali-2026": "Un mese e mezzo di fotografia di strada a Bali, dal 13 maggio al 24 giugno 2026: il ritmo quotidiano di venditori, motorini e angoli al tramonto, lontano dalle cartoline.",
  "sri-lanka": "Un viaggio di 16 giorni tra templi antichi, altopiani verdi e città sulla costa.",
  bali: "Sei giorni a Bali: il tempio sul mare di Tanah Lot, i giardini d'acqua reali di Mengwi, la foresta delle scimmie di Ubud e le scogliere di Uluwatu.",
  thailand: "Un mese in Thailandia, dai templi di Bangkok alle tribù delle colline di Chiang Rai, fino alle isole del mare delle Andamane.",
  shenzhen: "Una settimana a Shenzhen, tra mercati notturni al neon, librerie surreali, sculture giganti e momenti quieti lungo i canali.",
};
const NAME_IT: Record<string, string> = { "japan-2025": "Giappone 2025", thailand: "Thailandia" };

const COPY = {
  en: {
    intro: (n: number, p: number) => `Travel photography from ${n} trips across Asia. ${p} photos, free to download for personal use.`,
    photos: "photos",
    open: "Open the trip →",
    stats: ["Trips", "Photos", "Countries", "Years"],
    freeH: "Free to download",
    freeA: "Open any photo and tap ",
    freeB: "Free download",
    freeC: " for the high-resolution file. The first time, you accept a short personal-use license.",
    uses: [["Print it", "Frame it, hang it."], ["Wallpaper", "Phone or desktop."], ["Not for business", "No commercial use. © Luca Sammarco."]],
    bio: "Travel photographer. Built SammaPix.",
    about: "About Luca →",
    aboutHref: "/about",
    locale: "en-GB",
  },
  it: {
    intro: (n: number, p: number) => `Fotografia di viaggio da ${n} viaggi in Asia. ${p} foto, gratis da scaricare per uso personale.`,
    photos: "foto",
    open: "Apri il viaggio →",
    stats: ["Viaggi", "Foto", "Paesi", "Anni"],
    freeH: "Gratis da scaricare",
    freeA: "Apri una foto e tocca ",
    freeB: "Free download",
    freeC: " per il file in alta risoluzione. La prima volta accetti una breve licenza per uso personale.",
    uses: [["Stampala", "In cornice, sul muro."], ["Sfondo", "Per telefono o computer."], ["Non per lavoro", "Nessun uso commerciale. © Luca Sammarco."]],
    bio: "Fotografia di viaggio. Ha creato SammaPix.",
    about: "Chi è Luca →",
    aboutHref: "/it/chi-siamo",
    locale: "it-IT",
  },
} as const;

export default function PortfolioPage({ lang = "en" }: { lang?: "en" | "it" }) {
  const c = COPY[lang];
  const trips = getAllTrips();
  const photos = trips.reduce((n, t) => n + t.photoCount, 0);
  const years = trips.map((t) => new Date(t.startDate).getUTCFullYear());
  const first = Math.min(...years), last = Math.max(...years);
  const fmt = (d: string) => new Date(d).toLocaleDateString(c.locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const stats = [trips.length, photos, new Set(trips.map((t) => t.country)).size, first === last ? `${first}` : `${first}–${String(last).slice(2)}`];

  return (
    <main className="mx-auto max-w-[1440px] bg-white text-ink">
      <section className="flex flex-col gap-6 px-[18px] py-7 md:gap-8 md:p-14">
        <header>
          <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] md:text-xs">
            Portfolio <span className="text-grey">· Luca Sammarco</span>
          </p>
          <h1 className="m-0 mt-3 font-display text-[46px] font-bold leading-[.95] tracking-[-0.055em] md:mt-[18px] md:text-[88px]">Portfolio</h1>
          <p className="m-0 mt-3 max-w-[620px] text-base leading-normal text-grey md:mt-[18px] md:text-[19px]">{c.intro(trips.length, photos)}</p>
        </header>
        <div>
          <PortfolioGrid
            photosWord={c.photos}
            openLabel={c.open}
            trips={trips.map((t) => ({
              slug: t.slug,
              name: (lang === "it" && NAME_IT[t.slug]) || t.destination,
              year: new Date(t.startDate).getUTCFullYear(),
              cover: t.coverSrc,
              photos: t.photoCount,
              dates: `${fmt(t.startDate)} – ${fmt(t.endDate)}`,
              excerpt: (lang === "it" && EXCERPT_IT[t.slug]) || t.excerpt,
            }))}
          />
        </div>
      </section>

      <section className="px-[18px] py-6 md:px-14">
        <dl className="m-0 grid grid-cols-2 gap-y-6 border-t-2 border-ink pt-5 md:grid-cols-4">
          {stats.map((v, i) => (
            <div key={c.stats[i]} className="flex flex-col-reverse justify-end gap-2">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey md:text-[11px]">{c.stats[i]}</dt>
              <dd className="m-0 font-display text-[36px] font-bold leading-none tracking-[-0.05em] md:text-[48px]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-[18px] py-9 md:px-14 md:py-14">
        <h2 className="m-0 font-display text-[28px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">{c.freeH}</h2>
        <p className="m-0 mt-4 max-w-[680px] text-base leading-[1.6] text-grey md:text-[18px]">
          {c.freeA}<b className="text-ink">{c.freeB}</b>{c.freeC}
        </p>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {c.uses.map(([h, t]) => (
            <div key={h} className="border-t-2 border-ink pt-4">
              <h3 className="m-0 font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">{h}</h3>
              <p className="m-0 mt-1.5 text-[15px] text-grey">{t}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[18px] pb-10 md:px-14 md:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-paper p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-7">
          <div className="flex items-center gap-4">
            <Image src="/luca-sammarco.jpg" alt="Luca Sammarco" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
            <div>
              <p className="m-0 font-display text-xl font-bold tracking-[-0.02em]">Luca Sammarco</p>
              <p className="m-0 text-sm text-grey">{c.bio}</p>
            </div>
          </div>
          <Link
            href={c.aboutHref}
            className="inline-flex h-12 items-center rounded-[10px] bg-white px-5 text-[15px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime"
          >
            {c.about}
          </Link>
        </div>
      </section>
    </main>
  );
}
