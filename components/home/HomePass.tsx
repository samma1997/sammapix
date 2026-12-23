// Home · 05 gratis o Day Pass (rebrand 2026, tavola "Home · 05 Day Pass · B · Gratis o Day Pass").
// Ogni valore viene dal codice, non dalla tavola:
//   prezzo        lib/constants DAY_PASS_PRICE (299 cent) · 24h lib/day-pass (il Day Pass vale come Pro)
//   file insieme  PLAN_LIMITS maxFiles 20 / 500 (DropZone)
//   peso foto     MAX_FILE_SIZE_FREE 20 MB / MAX_FILE_SIZE_PRO 50 MB
//   archivi       MAX_BYTES_FREE 200 MB negli strumenti archivio, oltre solo Pro/Day Pass
//   AI al giorno  AI_OPS_FREE_PER_DAY 10 / AI_OPS_PRO_PER_DAY 200
//   ZIP           download ZIP del lotto solo Pro/Day Pass
//   combo         Node Studio FREE_MAX_STEPS 3, senza limite per Pro/Day Pass
// La tavola diceva "Downloads: a few a day / Unlimited", "Big files: Limited / Yes",
// "Build your own combos: — / Yes": corretti con i limiti veri.
import Link from "next/link";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import {
  DAY_PASS_PRICE,
  MAX_FILES_FREE,
  MAX_FILES_PRO,
  MAX_FILE_SIZE_FREE,
  MAX_FILE_SIZE_PRO,
  AI_OPS_FREE_PER_DAY,
  AI_OPS_PRO_PER_DAY,
} from "@/lib/constants";

const MB = (b: number) => `${Math.round(b / (1024 * 1024))} MB`;
const PRICE = `$${(DAY_PASS_PRICE / 100).toFixed(2)}`;
// In italiano il Day Pass costa €2,99, come su /pricing e nel checkout italiano.
const PRICE_IT = `€${(DAY_PASS_PRICE / 100).toFixed(2).replace(".", ",")}`;

const ROWS: { icon: PixelKind; label: string; free: string; pass: string }[] = [
  { icon: "img", label: "Every tool", free: "Yes", pass: "Yes" },
  { icon: "dl", label: "Files at once", free: String(MAX_FILES_FREE), pass: String(MAX_FILES_PRO) },
  { icon: "big", label: "Photo size", free: `Up to ${MB(MAX_FILE_SIZE_FREE)}`, pass: `Up to ${MB(MAX_FILE_SIZE_PRO)}` },
  { icon: "arch", label: "Archives", free: "Up to 200 MB", pass: "Over 200 MB" },
  { icon: "app", label: "AI actions a day", free: String(AI_OPS_FREE_PER_DAY), pass: String(AI_OPS_PRO_PER_DAY) },
  { icon: "compress", label: "Export all as ZIP", free: "—", pass: "Yes" },
  { icon: "node", label: "Build your own combos", free: "Up to 3 steps", pass: "No step limit" },
];
const ROWS_IT: typeof ROWS = [
  { icon: "img", label: "Tutti gli strumenti", free: "Sì", pass: "Sì" },
  { icon: "dl", label: "File insieme", free: String(MAX_FILES_FREE), pass: String(MAX_FILES_PRO) },
  { icon: "big", label: "Peso della foto", free: `Fino a ${MB(MAX_FILE_SIZE_FREE)}`, pass: `Fino a ${MB(MAX_FILE_SIZE_PRO)}` },
  { icon: "arch", label: "Archivi", free: "Fino a 200 MB", pass: "Oltre 200 MB" },
  { icon: "app", label: "Azioni AI al giorno", free: String(AI_OPS_FREE_PER_DAY), pass: String(AI_OPS_PRO_PER_DAY) },
  { icon: "compress", label: "Scarica tutto in ZIP", free: "—", pass: "Sì" },
  { icon: "node", label: "Crea le tue combo", free: "Fino a 3 passi", pass: "Passi senza limite" },
];

function Mono({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-mono font-semibold tracking-[0.06em] ${className}`}>{children}</span>;
}

export default function HomePass({ pricingHref = "/pricing", it = false }: { pricingHref?: string; it?: boolean }) {
  const passHref = `${pricingHref}#day-pass`;
  const price = it ? PRICE_IT : PRICE;
  return (
    <section className="bg-white px-[18px] pb-11 pt-10 text-ink md:px-14 md:py-24">
      <div className="flex max-w-[1000px] flex-col gap-[18px]">
        <h2 className="m-0 font-display text-[30px] font-bold leading-none tracking-[-0.045em] md:text-[52px]">
          {it ? `Gratis ogni giorno. ${price} per un giorno impegnativo.` : `Free for everyday. ${price} for a big day.`}
        </h2>
        <p className="m-0 hidden max-w-[760px] text-[19px] leading-[1.55] text-grey md:block">
          {it
            ? "Tutti gli strumenti sono gratis. Quando per un giorno ti serve di più, sblocchi tutto per 24 ore, senza abbonamento."
            : "Every tool is free to use. When you need more for a day, unlock everything for 24 hours — no subscription."}
        </p>
      </div>

      <div className="mt-[18px] md:mt-10">
        <div className="grid grid-cols-[1.3fr_1fr_1fr] border-b-2 border-ink md:grid-cols-[1.2fr_1fr_1fr]">
          <span />
          <span className="flex flex-col gap-1 px-2 py-2.5 md:gap-2 md:p-6">
            <Mono className="text-[9px] text-grey md:text-xs">{it ? "GRATIS" : "FREE"}</Mono>
            <span className="font-display text-[22px] font-bold md:text-[44px] md:tracking-[-0.05em]">{it ? "€0" : "$0"}</span>
          </span>
          <span className="flex flex-col gap-1 bg-ink px-2 py-2.5 md:gap-2 md:p-6">
            <Mono className="text-[9px] text-lime md:text-xs">
              <span className="md:hidden">24H</span>
              <span className="hidden md:inline">DAY PASS · 24H</span>
            </Mono>
            <span className="font-display text-[22px] font-bold text-white md:text-[44px] md:tracking-[-0.05em]">{price}</span>
          </span>
        </div>

        {(it ? ROWS_IT : ROWS).map((r) => (
          <div
            key={r.label}
            className="grid grid-cols-[1.3fr_1fr_1fr] items-center border-b border-ink transition-colors duration-150 hover:bg-paper md:grid-cols-[1.2fr_1fr_1fr]"
          >
            <span className="flex items-center gap-2 py-3 text-[13px] font-semibold md:gap-3.5 md:py-5 md:text-lg">
              <PixelIcon kind={r.icon} size={18} className="md:hidden" />
              <PixelIcon kind={r.icon} size={27} className="hidden md:block" />
              {r.label}
            </span>
            <span className="px-2 py-3 text-[13px] text-[#8A8A85] md:px-6 md:py-5 md:text-lg">{r.free}</span>
            <span className="flex items-center self-stretch bg-lime px-2 py-3 text-[13px] font-bold md:px-6 md:py-5 md:font-display md:text-[22px] md:tracking-[-0.02em]">
              {r.pass}
            </span>
          </div>
        ))}

        <div className="hidden grid-cols-[1.2fr_1fr_1fr] md:grid">
          <span />
          <span className="p-6">
            <Link href="/tools" className="text-base font-bold underline decoration-2 underline-offset-4 hover:decoration-lime">
              {it ? "Continua gratis" : "Keep using free"}
            </Link>
          </span>
          <span className="pt-5">
            <Link href={passHref} className="inline-flex h-[52px] items-center gap-3 rounded-xl bg-ink px-[22px] text-base font-bold text-white">
              {it ? "Prendi il Day Pass" : "Get a Day Pass"} <span className="text-lime">→</span>
            </Link>
          </span>
        </div>
      </div>

      <Link
        href={passHref}
        className="mt-[18px] flex h-[52px] items-center justify-between rounded-xl bg-ink px-[18px] text-base font-bold text-white md:hidden"
      >
        {it ? "Prendi il Day Pass" : "Get a Day Pass"} <span className="text-lime">→</span>
      </Link>
    </section>
  );
}
