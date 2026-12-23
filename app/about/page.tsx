import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { APP_URL, TOOL_COUNT } from "@/lib/constants";
import { getAllTrips } from "@/lib/destinations";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";

export const metadata: Metadata = {
  title: "About Luca Sammarco — Digital Product Builder & Travel Photographer",
  description:
    `I'm Luca Sammarco, Digital Product Builder and travel photographer. I built SammaPix — ${TOOL_COUNT} free browser-based image tools used in 40+ countries. No uploads, no servers, everything runs in your browser.`,
  keywords: [
    "luca sammarco",
    "digital product builder",
    "travel photographer",
    "sammapix founder",
    "sri lanka photography",
    "image optimization",
    "photography tools",
    "browser-based image processing",
  ],
  alternates: {
    canonical: `${APP_URL}/about`,
    languages: {
      en: `${APP_URL}/about`,
      it: `${APP_URL}/it/chi-siamo`,
      "x-default": `${APP_URL}/about`,
    },
  },
  openGraph: {
    title: "About Luca Sammarco — Digital Product Builder & Travel Photographer",
    description:
      `I'm Luca Sammarco, Digital Product Builder and travel photographer. I built SammaPix — ${TOOL_COUNT} free browser-based image tools used in 40+ countries. No uploads, no servers, everything runs in your browser.`,
    url: `${APP_URL}/about`,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix - Built by Luca Sammarco",
      },
    ],
  },
};

export default function AboutPage() {
  const allTrips = getAllTrips();
  // Real destination cards, newest trip first (getAllTrips is already sorted by
  // start date desc), using each trip's chosen cover (a people shot). Dynamic so
  // new trips (like Bali 2026) appear automatically in the right order.
  const realTrips = allTrips;
  const coverThumb = (t: (typeof allTrips)[number]) =>
    t.photos.find((p) => p.src === t.coverSrc)?.srcThumb ?? t.photos[0]?.srcThumb ?? "";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Luca Sammarco",
    givenName: "Luca",
    familyName: "Sammarco",
    url: "https://lucasammarco.com",
    image: "https://www.sammapix.com/luca-sammarco.jpg",
    description:
      "Digital Product Builder and travel photographer. Founder of SammaPix.",
    jobTitle: "Digital Product Builder & Travel Photographer",
    sameAs: [
      "https://lucasammarco.com",
      "https://sammagym.com",
      "https://github.com/samma1997",
      "https://www.linkedin.com/in/luca-sammarco-a88b8a148/",
      "https://dev.to/samma1997",
    ],
    worksFor: {
      "@type": "Organization",
      name: "SammaPix",
      url: "https://www.sammapix.com",
    },
    knowsAbout: [
      "Digital Product Development",
      "SaaS",
      "Web Development",
      "Image Optimization",
      "React",
      "Next.js",
      "TypeScript",
      "Travel Photography",
      "SEO",
      "AI Tools",
    ],
  };

  const totalPhotos = allTrips.reduce((n, t) => n + t.photos.length, 0);
  const sriLanka = allTrips.find((t) => t.destination.toLowerCase().startsWith("sri lanka"));
  const stats = [
    { n: String(TOOL_COUNT), l: "free tools" },
    { n: "40+", l: "countries" },
    { n: String(totalPhotos), l: "travel photos" },
    { n: "97–99", l: "Lighthouse score" },
  ];
  const cards: { icon: PixelKind; title: string; text: string }[] = [
    { icon: "phone", title: "Build Digital Products", text: `I design and develop SaaS tools, websites, and platforms. SammaPix is my latest product — ${TOOL_COUNT} browser-based image tools used in 40+ countries.` },
    { icon: "img", title: "Travel Photography", text: `I document my travels through photography. ${sriLanka?.photos.length ?? 71} photos from Sri Lanka, shot and optimized using the tools I built.` },
    { icon: "compress", title: "Web Performance", text: "I obsess over Core Web Vitals, image optimization, and making the web faster. SammaPix scores 97–99 on Lighthouse." },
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

      {/* Rebrand 2026 · tavola «About · C · Profilo a lato» */}
      <div className="grid gap-8 px-4 pb-16 pt-7 md:grid-cols-[minmax(0,380px)_1fr] md:gap-14 md:px-14 md:pb-24 md:pt-14">
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="rounded-2xl p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6">
            <div className="flex items-center gap-4 md:block">
              <Image
                src="/luca-sammarco.jpg"
                alt="Luca Sammarco — Digital Product Builder & Travel Photographer"
                width={340}
                height={340}
                className="h-20 w-20 shrink-0 object-cover md:aspect-square md:h-auto md:w-full"
                priority
              />
              <div className="md:mt-5">
                <h1 className="m-0 font-display text-[26px] font-bold leading-none tracking-[-0.04em] md:text-[32px]">Luca Sammarco</h1>
                <p className="m-0 mt-2 text-[13px] leading-[1.4] text-grey md:mt-4">
                  Digital Product Builder · Travel Photographer. Founder of SammaPix.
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
            Photographer first. Then I built the tools.
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-[15px] leading-[1.7] text-ink/85 md:mt-8 md:text-[17px]">
            <p className="m-0">
              Travel photographer and full-stack developer. Passionate about photography since 2015, I&apos;ve shot my way
              through Sri Lanka, Bali, Japan, Thailand, and China — always coming home with thousands of photos that needed
              optimizing, renaming, and organizing before they could go anywhere useful.
            </p>
            <p className="m-0">
              I built SammaPix because every tool I tried was either too slow, too expensive, or required uploading my photos
              to someone else&apos;s server. The first version was just a personal script to compress and rename my travel
              photos in the browser. Then I added WebP conversion, EXIF stripping, film effects — and before I knew it, I had
              a full toolkit. I made it public because if I needed these tools, other photographers probably did too.
            </p>
            <p className="m-0">
              Today, SammaPix has {TOOL_COUNT} free tools used by photographers, bloggers, and developers in 40+ countries.
              I also build{" "}
              <a href="https://sammagym.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">
                SammaGym
              </a>
              , a free, offline-first workout tracker. Same philosophy, different problem.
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

          <section className="mt-14 md:mt-16" aria-labelledby="trips">
            <h2 id="trips" className="m-0 font-display text-[30px] font-bold leading-none tracking-[-0.045em] md:text-[44px]">Travel Photography</h2>
            <p className="m-0 mt-2 text-[15px] text-ink/80">
              {totalPhotos} photos from {allTrips.length} trips, all optimized with SammaPix.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2.5 md:mt-8 md:grid-cols-3 md:gap-3.5">
              {realTrips.map((trip) => (
                <Link key={trip.slug} href={`/about/${trip.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-ink">
                  <Image
                    src={coverThumb(trip)}
                    alt={`${trip.destination} travel photography ${new Date(trip.startDate).getFullYear()}`}
                    fill
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(.32,.72,0,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    unoptimized
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4">
                    <p className="m-0 font-display text-[16px] font-bold text-white md:text-[20px]">{trip.destination}</p>
                    <p className="m-0 font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-lime md:text-[10px]">
                      {new Date(trip.startDate).getFullYear()} · {trip.photos.length} photos
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-3.5" aria-label="What I do">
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

          <section className="mt-10" aria-labelledby="featured">
            <p id="featured" className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">Featured on</p>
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
