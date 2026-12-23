"use client";

// Home · 04 combo (rebrand 2026, tavole canvas "Home · 04 combo · A · La catena" + foto che cambia).
// Passaggi e valori presi dalle combo vere (lib/combos.ts). La foto è un'illustrazione:
// dimensioni e GPS sono di esempio (etichetta EXAMPLE). "1 UPLOAD" della tavola -> "1 DROP":
// le combo lavorano nel browser.
import React, { useState } from "react";
import Link from "next/link";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";

type Step = { n: string; v: string; icon: PixelKind; flag: string };
const S = {
  resize: (v: string): Step => ({ n: "Resize", v, icon: "resize", flag: "r" }),
  crop: (v: string): Step => ({ n: "Crop", v, icon: "crop", flag: "k" }),
  compress: (): Step => ({ n: "Compress", v: "80%", icon: "compress", flag: "c" }),
  webp: (): Step => ({ n: "Convert", v: "WebP", icon: "convert", flag: "v" }),
  exif: (): Step => ({ n: "Strip EXIF", v: "GPS · camera", icon: "exif", flag: "x" }),
};
const COMBOS: { name: string; href: string; steps: Step[]; out: string }[] = [
  { name: "Optimize for web", href: "/tools/optimize-images", steps: [S.resize("1920 px"), S.compress(), S.webp()], out: "photo.webp" },
  { name: "Resize + compress", href: "/tools/resize-compress", steps: [S.resize("1920 px"), S.compress()], out: "photo.jpg" },
  { name: "Resize + WebP", href: "/tools/resize-webp", steps: [S.resize("1440 px"), S.webp()], out: "photo.webp" },
  { name: "Strip EXIF + compress", href: "/tools/strip-exif-compress", steps: [S.exif(), S.compress()], out: "photo.jpg" },
  { name: "Crop + resize", href: "/tools/crop-resize", steps: [S.crop("1:1"), S.resize("1080 px")], out: "photo.jpg" },
];

const LAND = ["M5 5h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM11 6h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM10 7h1v1h-1zM11 7h1v1h-1zM12 7h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM4 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM1 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM4 9h1v1h-1zM5 9h1v1h-1zM6 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM9 9h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1z", "M12 1h1v1h-1zM13 1h1v1h-1zM11 2h1v1h-1zM12 2h1v1h-1zM13 2h1v1h-1zM14 2h1v1h-1zM11 3h1v1h-1zM12 3h1v1h-1zM13 3h1v1h-1zM14 3h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM0 10h1v1h-1zM1 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM14 10h1v1h-1zM15 10h1v1h-1zM0 11h1v1h-1zM1 11h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM5 11h1v1h-1zM6 11h1v1h-1zM7 11h1v1h-1zM8 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1z"];
function Landscape({ w }: { w: number }) {
  return (
    <svg width={w} height={(w * 12) / 16} viewBox="0 0 16 12" shapeRendering="crispEdges" aria-hidden="true" className="block bg-white">
      <path d={LAND[0]} fill="#0A0A0A" />
      <path d={LAND[1]} fill="#CCFF4D" />
    </svg>
  );
}

// Testi italiani per la Home /it: la chiave è il testo inglese.
const IT: Record<string, string> = {
  Resize: "Ridimensiona", Crop: "Ritaglia", Compress: "Comprimi", Convert: "Converti", "Strip EXIF": "Togli EXIF", "GPS · camera": "GPS · fotocamera",
  "Optimize for web": "Ottimizza per il web", "Resize + compress": "Ridimensiona + comprimi", "Resize + WebP": "Ridimensiona + WebP",
  "Strip EXIF + compress": "Togli EXIF + comprimi", "Crop + resize": "Ritaglia + ridimensiona",
  "EXAMPLE PHOTO": "FOTO DI ESEMPIO", SIZE: "DIMENSIONI", WEIGHT: "PESO", FORMAT: "FORMATO", "LOCATION DATA": "POSIZIONE GPS",
  STEP: "PASSO", "BEFORE · EXAMPLE": "PRIMA · ESEMPIO", AFTER: "DOPO",
};
const tr = (it: boolean | undefined, en: string) => (it ? IT[en] ?? en : en);

const sizeAfter = (steps: Step[], it?: boolean) => {
  let rz = "4032 × 3024";
  for (const s of steps) {
    if (s.n === "Crop") rz = "3024 × 3024";
    if (s.n === "Resize") rz = s.v.replace(" px", "") + (it ? " px di larghezza" : " px wide");
  }
  return rz;
};
const fmtAfter = (steps: Step[]) => (steps.some((s) => s.n === "Convert") ? "WebP" : "JPG");

function Mono({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-mono text-[11px] font-semibold tracking-[0.06em] ${className}`}>{children}</span>;
}

function Swap({ a, b, on }: { a: string; b: string; on: string }) {
  return (
    <span className="relative block h-[34px] font-display text-[28px] font-bold tracking-[-0.03em]">
      <span className={`absolute left-0 top-0 whitespace-nowrap ${on}-a`}>{a}</span>
      <span className={`absolute left-0 top-0 whitespace-nowrap ${on}-b`}>{b}</span>
    </span>
  );
}

function Meter({ label, children, it }: { label: string; children: React.ReactNode; it?: boolean }) {
  return (
    <div className="flex flex-col gap-2.5 border-t border-ink py-4">
      <Mono className="text-grey">{tr(it, label)}</Mono>
      {children}
    </div>
  );
}

function Stage({ steps, k, it }: { steps: Step[]; k: number; it?: boolean }) {
  const flags = steps.map((s) => s.flag).join(" ");
  return (
    <div key={k} className={`cmb-stg ${flags} flex items-end justify-between gap-12 px-10 pb-8 pt-2`}>
      <div className="relative flex h-[360px] items-end justify-center">
        <Mono className="absolute left-0 top-0 text-grey">{tr(it, "EXAMPLE PHOTO")}</Mono>
        <div className="cmb-ph bg-white p-2.5 shadow-[inset_0_0_0_2px_#0A0A0A]"><Landscape w={400} /></div>
      </div>
      <div className="flex w-[340px] flex-col">
        <Meter it={it} label="SIZE"><Swap a="4032 × 3024" b={sizeAfter(steps, it)} on="cmb-z" /></Meter>
        <Meter it={it} label="WEIGHT">
          <span className="block h-[18px] shadow-[inset_0_0_0_1.5px_#0A0A0A]"><span className="cmb-wb block h-full w-full bg-ink" /></span>
        </Meter>
        <Meter it={it} label="FORMAT"><Swap a="JPG" b={fmtAfter(steps)} on="cmb-f" /></Meter>
        <Meter it={it} label="LOCATION DATA">
          <span className="cmb-gp relative self-start font-mono text-[15px] font-semibold">
            GPS 45.4642, 9.1900
            <span className="cmb-gs absolute left-0 top-1/2 h-0.5 w-0 bg-ink" />
          </span>
        </Meter>
      </div>
    </div>
  );
}

function EndNode({ label, name, dark, small }: { label: string; name: string; dark?: boolean; small?: boolean }) {
  return (
    <div className={`flex ${small ? "flex-row items-center gap-3 p-3" : "min-w-[150px] flex-col gap-3 p-[18px]"} ${dark ? "bg-ink text-white" : "bg-white text-ink"} shadow-[inset_0_0_0_2px_#0A0A0A]`}>
      {dark ? (
        <span className={`inline-block bg-lime ${small ? "p-[3px]" : "p-1.5"}`}><PixelIcon kind="img" size={small ? 27 : 45} /></span>
      ) : (
        <PixelIcon kind="img" size={small ? 27 : 54} />
      )}
      <span className="flex flex-col gap-1.5">
        <Mono className={dark ? "text-lime" : "text-grey"}>{label}</Mono>
        <span className={`font-display font-bold tracking-[-0.02em] ${small ? "text-base" : "text-[22px]"}`}>{name}</span>
      </span>
    </div>
  );
}

function StepNode({ s, i, small, it }: { s: Step; i: number; small?: boolean; it?: boolean }) {
  return (
    <div className={`cmb-node flex bg-white shadow-[inset_0_0_0_2px_#0A0A0A] ${small ? "flex-row items-center gap-3 p-3" : "min-w-[150px] flex-col gap-3 p-[18px]"}`}>
      <span className="cmb-pop inline-block" style={{ animationDelay: `${(i * 0.55).toFixed(2)}s` }}>
        <PixelIcon kind={s.icon} size={small ? 27 : 54} />
      </span>
      <span className="flex flex-col gap-1.5">
        <Mono className="text-grey">{tr(it, "STEP")} {i}</Mono>
        <span className={`font-display font-bold tracking-[-0.02em] ${small ? "text-base" : "text-[22px]"}`}>{tr(it, s.n)}</span>
        <Mono>{tr(it, s.v)}</Mono>
      </span>
    </div>
  );
}

const Wire = () => <div className="h-0.5 min-w-7 flex-1 bg-ink" />;

export default function HomeCombos({ it = false }: { it?: boolean }) {
  const [c, setC] = useState(0);
  const combo = COMBOS[c];
  const chips = (small?: boolean) => (
    <div className={`flex gap-2 ${small ? "overflow-x-auto" : "flex-wrap gap-2.5"}`}>
      {COMBOS.map((x, i) => (
        <button
          key={x.name}
          type="button"
          onClick={() => setC(i)}
          aria-pressed={c === i}
          className={`inline-flex shrink-0 items-center rounded-full px-[18px] text-[15px] font-semibold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 ${small ? "h-10 text-sm" : "h-11"} ${c === i ? "bg-ink text-white" : "bg-white text-ink hover:bg-paper"}`}
        >
          {tr(it, x.name)}
        </button>
      ))}
    </div>
  );
  const tryBtn = (
    <Link href={combo.href} className="flex h-[52px] items-center justify-between gap-3 rounded-xl bg-ink px-[18px] text-base font-bold text-white md:inline-flex md:px-[22px]">
      {it ? "Prova questa combo" : "Try this combo"} <span className="text-lime">→</span>
    </Link>
  );

  return (
    <section className="bg-white px-[18px] pb-11 pt-10 text-ink md:px-14 md:py-24">
      {/* Computer */}
      <div className="hidden flex-col gap-9 lg:flex">
        <div className="flex items-end justify-between gap-12">
          <div className="flex max-w-[760px] flex-col gap-[18px]">
            <h2 className="m-0 font-display text-[52px] font-bold leading-none tracking-[-0.045em]">{it ? "Più strumenti. Un clic." : "Several tools. One click."}</h2>
            <p className="m-0 text-[19px] leading-[1.55] text-grey">
              {it
                ? "Le combo mettono in fila gli strumenti che useresti uno dopo l’altro. Trascini le foto una volta e le riprendi già finite."
                : "Combos chain the tools you’d use one after another. Drop your photos once, get them back finished."}
            </p>
          </div>
          <Link href="/combos" className="whitespace-nowrap text-[15px] font-bold underline decoration-2 underline-offset-4 hover:decoration-lime">{it ? "Vedi tutte le combo" : "See all combos"}</Link>
        </div>
        {chips()}
        <div className="flex flex-col gap-8 bg-paper px-10 pb-12 pt-10">
          <Stage steps={combo.steps} k={c} it={it} />
          <div className="relative">
            <div className="flex items-center">
              <EndNode label="IN" name="photo.jpg" />
              {combo.steps.map((s, i) => (
                <React.Fragment key={s.n}>
                  <Wire />
                  <StepNode s={s} i={i + 1} it={it} />
                </React.Fragment>
              ))}
              <Wire />
              <EndNode label="OUT" name={combo.out} dark />
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-1/2"><span className="cmb-run" /></div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex gap-7 font-mono text-xs font-bold tracking-[0.06em]">
            {it ? <><span>1 TRASCINAMENTO</span><span>1 CLIC</span><span>IN BLOCCO · ZIP</span></> : <><span>1 DROP</span><span>1 CLICK</span><span>BATCH · ZIP</span></>}
          </span>
          {tryBtn}
        </div>
      </div>

      {/* Telefono */}
      <div className="flex flex-col gap-[18px] lg:hidden">
        <h2 className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.045em]">{it ? "Più strumenti. Un clic." : "Several tools. One click."}</h2>
        <p className="m-0 text-base leading-[1.55] text-grey">{it ? "Trascini le foto una volta e le riprendi già finite." : "Drop your photos once, get them back finished."}</p>
        {chips(true)}
        <div className="flex items-end gap-3.5 bg-paper p-4">
          <div className="flex flex-1 flex-col gap-2">
            <Mono className="text-[10px] text-grey">{tr(it, "BEFORE · EXAMPLE")}</Mono>
            <div className="bg-white p-1.5 shadow-[inset_0_0_0_2px_#0A0A0A]"><Landscape w={138} /></div>
            <span className="text-xs font-bold">4032 px · JPG</span>
            <span className="block h-2 bg-ink" />
          </div>
          <span className="pb-10 font-display text-[22px]">→</span>
          <div className="flex flex-1 flex-col justify-end gap-2">
            <Mono className="text-[10px] font-bold">{tr(it, "AFTER")}</Mono>
            <div className="self-start bg-lime p-[5px] shadow-[inset_0_0_0_2px_#0A0A0A]"><Landscape w={86} /></div>
            <span className="text-xs font-bold">{sizeAfter(combo.steps, it).replace(" wide", "").replace(" di larghezza", "").replace("3024 × 3024", "3024 px")} · {fmtAfter(combo.steps)}</span>
            <span className={`block h-2 bg-ink ${combo.steps.some((s) => s.n === "Compress") ? "w-[30%]" : "w-full"}`} />
          </div>
        </div>
        <div className="flex flex-col bg-paper p-[18px]">
          {[<EndNode key="in" label="IN" name="photo.jpg" small />, ...combo.steps.map((s, i) => <StepNode key={s.n} s={s} i={i + 1} small it={it} />), <EndNode key="out" label="OUT" name={combo.out} dark small />].map((el, i) => (
            <React.Fragment key={i}>
              {i > 0 && <div className="ml-[22px] h-4 w-0.5 bg-ink" />}
              {el}
            </React.Fragment>
          ))}
        </div>
        {tryBtn}
      </div>
    </section>
  );
}
