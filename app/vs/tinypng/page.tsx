import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { APP_URL, TOOL_COUNT } from "@/lib/constants";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { Logo } from "@/components/brand/Brand";

export const metadata: Metadata = {
  title: "SammaPix vs TinyPNG - Comparison 2026 | Free Image Compressor",
  description: "SammaPix vs TinyPNG, tested on the same photo: TinyPNG makes a smaller file, SammaPix is 10× faster and never uploads your photo. Prices, limits and every feature side by side.",
  keywords: [
    "tinypng alternative",
    "sammapix vs tinypng",
    "best free image compressor",
    "tinypng competitor",
    "image compression tool comparison",
  ],
  alternates: {
    canonical: `${APP_URL}/vs/tinypng`,
  },
  openGraph: {
    title: "SammaPix vs TinyPNG - Honest Comparison 2026",
    description: "Same photo through both: file size, speed, fidelity and where your photo goes. Including where TinyPNG wins.",
    type: "website",
    url: `${APP_URL}/vs/tinypng`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix vs TinyPNG comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs TinyPNG - Comparison 2026 | Free Image Compressor",
    description: "SammaPix vs TinyPNG, tested on the same photo: TinyPNG makes a smaller file, SammaPix is 10× faster and never uploads your photo. Prices, limits and every feature side by side.",
  },
};

// Rebrand 2026 · tavola «Confronti vs · TinyPNG · B Duello (dati veri)».
// Test vero del 22/12/2026 sulla foto di Bali (1706×2560, 983 KB, JPEG), sui siti live con
// impostazioni di default. Prezzi e limiti TinyPNG da tinypng.com/pricing/web, /developers, /terms.
const TEST = {
  size: { s: 392, t: 216, orig: 983 },
  time: { s: 0.5, t: 4.9 },
  psnr: { s: 43.8, t: 41.3 },
};

const REQUESTS: [string, string, string][] = [
  ["SammaPix", "POST f.clarity.ms/collect", "14,836 bytes · usage analytics"],
  ["SammaPix", "POST sammapix.com/api/usage/images", "11 bytes · image counter"],
  ["SammaPix", "—", "your photo: not sent"],
  ["TinyPNG", "POST tinypng.com/backend/opt/store", "1,006,200 bytes · your whole photo"],
  ["TinyPNG", "POST tinypng.com/backend/opt/process", "93 bytes · start compression"],
  ["TinyPNG", "—", "their terms: stored, optimized, deleted within 48 h"],
];

const FEATURES: [string, string, string][] = [
  ["Pro price", "$9 / month or $65 / year", "$39 / year (shown as $3.25 / month)"],
  ["Where your photo goes", "Stays in your browser", "Uploaded to tinypng.com, deleted within 48 h"],
  ["Max file size (free)", "20 MB", "5 MB"],
  ["Files at once (free)", "20 (50 with a free account)", "20 per session"],
  ["Format conversion (free)", "Yes, to WebP", "3 per session"],
  ["Formats", "JPEG, PNG, WebP, GIF", "AVIF, JPEG XL, WebP, PNG, JPEG, HEIC, SVG"],
  ["AI features (free)", "Rename + alt text, 10/day (free account)", "Remove background, 150/month"],
  ["Other tools", `${TOOL_COUNT} tools (PDF, video, resize…)`, "Compress, convert, remove background"],
  ["Quality slider", "Yes, 60–95", "No (free web version)"],
  ["WordPress plugin", "No", "Yes, official"],
  ["API", "25 free a day (500 on Pro) + 50 credits once", "500 free / month, then $0.009 each"],
];

const FAQ = [
  { q: "Is SammaPix better than TinyPNG?", a: "It depends on what you need. In our test on the same photo, TinyPNG made a smaller file (216 KB vs 392 KB). SammaPix was about 10× faster (0.5 s vs 4.9 s), kept the photo closer to the original (43.8 dB vs 41.3 dB PSNR) and never uploaded it." },
  { q: "Is TinyPNG free?", a: "Yes. The free web version takes files up to 5 MB, 20 per session. TinyPNG Pro costs $39 a year." },
  { q: "Does TinyPNG upload my photos?", a: "Yes. Your whole photo is sent to tinypng.com; their terms say it is deleted within 48 hours. SammaPix compresses in your browser and does not send the photo." },
  { q: "How much does SammaPix cost compared to TinyPNG?", a: "Both are free to use. SammaPix Pro is $9 a month or $65 a year; TinyPNG Pro is $39 a year, so TinyPNG is cheaper." },
];

const pct = (v: number) => `−${Math.round((1 - v / TEST.size.orig) * 100)}%`;

function Bar({ label, value, max, win, text }: { label: string; value: number; max: number; win: boolean; text: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[72px_1fr] items-center gap-3 md:grid-cols-[110px_1fr_190px]">
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em]">{label}</span>
      <span className="h-7 bg-paper">
        <span className={`block h-full shadow-[inset_0_0_0_1.5px_#0A0A0A] ${win ? "bg-lime" : "bg-[#D4D4D0]"}`} style={{ width: `${(value / max) * 100}%` }} />
      </span>
      <span className="col-start-2 text-[13px] md:col-start-auto">{text}</span>
    </div>
  );
}

function Metric({ title, winner, children }: { title: string; winner: "SammaPix" | "TinyPNG"; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 border-b border-hair py-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[15px] font-bold">{title}</span>
        <span className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.06em] ${winner === "TinyPNG" ? "bg-ink text-white" : "bg-lime text-ink"}`}>
          Winner · {winner}
        </span>
      </div>
      {children}
    </div>
  );
}

export default function VsTinyPngPage() {
  const crops = [
    { src: "/vs/tinypng/crop-orig.png", name: "Original", kb: TEST.size.orig },
    { src: "/vs/tinypng/crop-sammapix.png", name: "SammaPix", kb: TEST.size.s },
    { src: "/vs/tinypng/crop-tinypng.png", name: "TinyPNG", kb: TEST.size.t },
  ];
  return (
    <main className="bg-white text-ink">
      <section className="px-4 pb-8 pt-7 md:px-14 md:pb-10 md:pt-14">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
          <Link href="/vs" className="hover:text-ink">Compare</Link> / <span className="text-ink">SammaPix vs TinyPNG</span>
        </p>
        <h1 className="m-0 mt-3 font-display text-[40px] font-bold leading-[0.98] tracking-[-0.05em] md:text-[72px]">SammaPix vs TinyPNG</h1>
        <p className="m-0 mt-3 max-w-[760px] text-[16px] leading-[1.45] text-grey md:text-[19px]">
          We ran the same photo through both, on the live sites, with default settings. Here is what came out — including where TinyPNG wins.
        </p>
      </section>

      <section className="grid border-y-[1.5px] border-ink md:grid-cols-2">
        <div className="bg-lime px-4 py-8 md:px-14 md:py-12">
          <Logo size={44} />
          <p className="m-0 mt-4 font-display text-[34px] font-bold tracking-[-0.045em] md:text-[52px]">SammaPix</p>
          <p className="m-0 font-display text-[72px] font-bold leading-none tracking-[-0.06em] md:text-[108px]">{TEST.time.s} s</p>
          <p className="m-0 mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Your photo is not uploaded</p>
          <ul className="m-0 mt-4 flex list-none flex-col gap-1 p-0 text-[15px]">
            <li>Stays in your browser</li><li>20 MB free</li><li>{TOOL_COUNT} tools</li>
          </ul>
        </div>
        <div className="border-t-[1.5px] border-ink px-4 py-8 md:border-l-[1.5px] md:border-t-0 md:px-14 md:py-12">
          <span className="block h-10 w-10 shadow-[inset_0_0_0_1.5px_#0A0A0A]" aria-hidden="true" />
          <p className="m-0 mt-4 font-display text-[34px] font-bold tracking-[-0.045em] text-[#4A4A4A] md:text-[52px]">TinyPNG</p>
          <p className="m-0 font-display text-[72px] font-bold leading-none tracking-[-0.06em] text-[#4A4A4A] md:text-[108px]">{TEST.time.t} s</p>
          <p className="m-0 mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Uploaded to their server</p>
          <ul className="m-0 mt-4 flex list-none flex-col gap-1 p-0 text-[15px] text-grey">
            <li>Smaller file ({TEST.size.t} KB)</li><li>5 MB free</li><li>Cheaper Pro ($39/year)</li>
          </ul>
        </div>
      </section>

      <section className="px-4 py-12 md:px-14 md:py-16" aria-labelledby="same">
        <h2 id="same" className="m-0 font-display text-[30px] font-bold tracking-[-0.045em] md:text-[44px]">Same photo, both tools</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-[300px_1fr] md:gap-10">
          <figure className="m-0">
            <Image src="/vs/tinypng/photo.jpg" alt="Test photo: a smiling man in a helmet at a market in Bali" width={640} height={960} className="h-auto w-full max-w-[300px] shadow-[0_0_0_1.5px_#0A0A0A]" />
            <figcaption className="mt-2 font-mono text-[10px] font-bold uppercase leading-[1.5] tracking-[0.04em] text-grey">
              Test photo · Bali 2026 · 1706×2560 · 983 KB JPEG · default settings on both
            </figcaption>
          </figure>
          <div>
            <Metric title="File size" winner="TinyPNG">
              <Bar label="SammaPix" value={TEST.size.s} max={TEST.size.s} win text={<><b>{TEST.size.s} KB</b> {pct(TEST.size.s)}</>} />
              <Bar label="TinyPNG" value={TEST.size.t} max={TEST.size.s} win={false} text={<><b>{TEST.size.t} KB</b> {pct(TEST.size.t)}</>} />
            </Metric>
            <Metric title="Time" winner="SammaPix">
              <Bar label="SammaPix" value={TEST.time.s} max={TEST.time.t} win text={<><b>{TEST.time.s} s</b> in your browser</>} />
              <Bar label="TinyPNG" value={TEST.time.t} max={TEST.time.t} win={false} text={<><b>{TEST.time.t} s</b> upload + server</>} />
            </Metric>
            <Metric title="Fidelity (PSNR, higher = closer)" winner="SammaPix">
              <Bar label="SammaPix" value={TEST.psnr.s} max={TEST.psnr.s} win text={<b>{TEST.psnr.s} dB</b>} />
              <Bar label="TinyPNG" value={TEST.psnr.t} max={TEST.psnr.s} win={false} text={<b>{TEST.psnr.t} dB</b>} />
            </Metric>
          </div>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {crops.map((c) => (
            <figure key={c.name} className="m-0">
              <Image src={c.src} alt={`${c.name}: 1:1 pixel crop of the helmet`} width={540} height={540} className="h-auto w-full shadow-[0_0_0_1.5px_#0A0A0A]" unoptimized />
              <figcaption className="mt-2 flex justify-between text-[15px] font-bold">
                {c.name}<span className="font-mono text-[10px]">{c.kb} KB</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="m-0 mt-3 text-[13px] text-grey">Same 1:1 pixel crop of the helmet. At normal size you can’t tell them apart.</p>
      </section>

      <section className="bg-paper px-4 py-12 md:px-14 md:py-16" aria-labelledby="goes">
        <h2 id="goes" className="m-0 font-display text-[30px] font-bold tracking-[-0.045em] md:text-[44px]">Where your photo goes</h2>
        <p className="m-0 mt-2 text-[15px] text-ink/80">We counted every byte each site sent out. Your photo is 1,006,200 bytes.</p>
        <div className="mt-6 overflow-x-auto rounded-xl bg-ink p-4 font-mono text-[11px] text-white md:p-5 md:text-[12px]">
          <p className="m-0 mb-3 font-bold uppercase tracking-[0.04em] text-lime">Biggest requests sent while compressing the same 1,006,200-byte photo</p>
          <table className="w-full min-w-[560px] border-collapse">
            <tbody>
              {REQUESTS.map(([who, req, what], i) => (
                <tr key={i}>
                  <td className={`py-1 pr-4 font-bold uppercase ${who === "SammaPix" ? "text-lime" : "text-[#9A9A95]"}`}>{who}</td>
                  <td className="py-1 pr-4">{req}</td>
                  <td className="py-1">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="px-4 py-12 md:px-14 md:py-16" aria-labelledby="which">
        <h2 id="which" className="m-0 font-display text-[30px] font-bold tracking-[-0.045em] md:text-[44px]">Who should pick which</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {[
            { t: "Pick SammaPix if you…", items: ["Don’t want your photos on someone else’s server", "Work with files over 5 MB", "Need more than compress: PDF, video, resize, AI rename", "Want to choose the quality yourself"], lime: true },
            { t: "Pick TinyPNG if you…", items: ["Want the smallest possible file", "Use WordPress (official plugin)", "Want the cheapest Pro plan", "Need a free API (500 a month)"], lime: false },
          ].map((c) => (
            <div key={c.t} className={`rounded-2xl p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6 ${c.lime ? "bg-lime" : "bg-white"}`}>
              <p className="m-0 font-display text-[20px] font-bold tracking-[-0.02em]">{c.t}</p>
              <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[14px]">
                {c.items.map((i) => <li key={i}>→ {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper px-4 py-12 md:px-14 md:py-16" aria-labelledby="every">
        <h2 id="every" className="m-0 font-display text-[30px] font-bold tracking-[-0.045em] md:text-[44px]">Every feature, side by side</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b-2 border-ink font-mono text-[10px] uppercase tracking-[0.06em]">
                <th className="py-2 pr-4 font-bold">Feature</th><th className="py-2 pr-4 font-bold">SammaPix</th><th className="py-2 font-bold">TinyPNG</th>
              </tr>
            </thead>
            <tbody>
              {FEATURES.map(([f, s, t]) => (
                <tr key={f} className="border-b border-hair">
                  <th scope="row" className="py-3 pr-4 font-medium text-grey">{f}</th>
                  <td className="py-3 pr-4 font-bold">{s}</td>
                  <td className="py-3 font-bold">{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.04em] text-grey">
          Checked 22 Dec 2026 on tinypng.com/pricing/web, /developers and /terms · test run 22 Dec 2026 · 48 h deletion: tinypng.com/terms
        </p>
      </section>

      <ToolFaq title="Questions" items={FAQ} />

      <section className="px-4 pb-14 md:px-14">
        <div className="flex flex-col gap-5 rounded-2xl bg-ink p-6 text-white md:flex-row md:items-center md:justify-between md:px-9 md:py-8">
          <p className="m-0 font-display text-[28px] font-bold leading-none tracking-[-0.04em] md:text-[40px]">Ready to try a better alternative?</p>
          <Link href="/tools/compress" className="inline-flex h-12 shrink-0 items-center justify-center rounded-[10px] bg-lime px-6 text-[15px] font-bold text-ink transition-colors duration-150 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-white">
            Compress images free →
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "SammaPix vs TinyPNG — tested on the same photo",
            description: "Same photo through SammaPix and TinyPNG: file size, speed, fidelity, where the photo goes, prices and limits.",
            author: { "@type": "Person", name: "Luca Sammarco" },
            publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
            datePublished: "2026-03-05",
            dateModified: "2026-12-22",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${APP_URL}` },
              { "@type": "ListItem", position: 2, name: "Comparisons", item: `${APP_URL}/vs` },
              { "@type": "ListItem", position: 3, name: "SammaPix vs TinyPNG", item: `${APP_URL}/vs/tinypng` },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </main>
  );
}
