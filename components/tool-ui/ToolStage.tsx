"use client";

// Pagina tool · il tool (rebrand 2026, tavola "Pagina tool · B · Passo 1 e passo 2 affiancati").
// Sopra i 3 passi numerati; sotto, finché non c'è un file: a sinistra il passo 1 (riquadro lime
// dove mettere il file), a destra il passo 2 già disegnato in grigio ("your files will show up here").
// Il lavoro vero lo fa il tool che c'era già (children): resta montato ma nascosto, e il file
// scelto qui gli viene passato nel suo <input type="file">. Così ogni tool tiene la sua logica
// (già provata) e la pagina ha un solo modo di cominciare. accept e multiple si leggono dal tool.
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { trackEvent } from "@/lib/analytics";
import PixelIcon from "@/components/brand/PixelIcon";
import type { ToolKind } from "@/lib/tool-kind";
import { HANDOFF_EVENT, filesThatFit, keepFiles, takeHandoff, useKeptFiles } from "@/lib/dashboard/file-handoff";

export type StageText = {
  direct?: boolean; // il tool si usa senza partire da un file: niente passo 1
  steps: [string, string, string];
  noun: string; // ".rar file", "photos", "PDF"
  button: string; // "Choose a RAR file"
  note: string; // riga sotto il bottone: solo cose vere
  ghost: string; // "Your files will show up here"
  ghostText: string; // "Then download one file, or all of them as ZIP."
  // Scritte fisse del riquadro: mancano = inglese. Le pagine /it passano quelle italiane.
  labels?: { start: string; pick: string; drop: string; letGo: string; or: string; step2: string };
};
const EN_LABELS = { start: "STEP 1 · START HERE", pick: "Pick your", drop: "Drop your", letGo: "Let go — it opens right away", or: "or", step2: "Step 2" };

const GHOST: Record<ToolKind, { k: "img" | "pdf" | "vid" | "arch" | "app"; w: number }[]> = {
  arch: [{ k: "img", w: 160 }, { k: "pdf", w: 120 }, { k: "vid", w: 140 }],
  img: [{ k: "img", w: 160 }, { k: "img", w: 120 }, { k: "img", w: 140 }],
  pdf: [{ k: "pdf", w: 160 }, { k: "pdf", w: 120 }, { k: "pdf", w: 140 }],
  vid: [{ k: "vid", w: 160 }, { k: "vid", w: 120 }, { k: "vid", w: 140 }],
  app: [{ k: "app", w: 160 }, { k: "img", w: 120 }, { k: "arch", w: 140 }],
};

function Stepper({ steps, cur }: { steps: [string, string, string]; cur: number }) {
  return (
    <ol className="m-0 flex list-none border-[1.5px] border-ink p-0">
      {steps.map((t, i) => {
        const tone = i === cur ? "bg-lime text-ink" : i < cur ? "bg-ink text-white" : "bg-white text-[#6B6B66]";
        return (
          <li
            key={t}
            aria-current={i === cur ? "step" : undefined}
            className={`flex flex-1 items-center gap-2 px-2.5 py-2.5 transition-colors duration-300 ease-[cubic-bezier(.32,.72,0,1)] md:gap-3 md:px-[18px] md:py-3.5 ${tone} ${i < 2 ? "border-r-[1.5px] border-ink" : ""}`}
          >
            <span className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center font-display text-xs font-bold shadow-[inset_0_0_0_1.5px_currentColor] md:h-7 md:w-7 md:text-[15px]">{i + 1}</span>
            <span className="text-[11px] font-bold leading-[1.15] md:text-base">{t}</span>
          </li>
        );
      })}
    </ol>
  );
}

// Accesso gratis con Google, sempre in vista sotto il passo 1. Il bottone uguale dei tool
// (FreeSignupAdBar) sta dentro children, quindi nascosto finché non c'è un file.
function StageSignIn({ it, tool }: { it: boolean; tool: string }) {
  const { status } = useSession();
  const path = usePathname() ?? "/";
  if (status === "authenticated") return null;
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent("free_signup_click", { source: "stage", tool });
        signIn("google", { callbackUrl: path });
      }}
      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-white px-4 text-[15px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-ink hover:text-white"
    >
      {it ? "Accedi gratis con Google e togli la pubblicità" : "Sign in free with Google and remove ads"}
    </button>
  );
}

export default function ToolStage({ kind, text, children, slug: given }: { kind: ToolKind; text: StageText; children: React.ReactNode; slug?: string }) {
  const path = usePathname();
  const slug = given ?? path?.match(/^\/tools\/([^/]+)$/)?.[1];
  const toolRef = useRef<HTMLDivElement>(null);
  const pickRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<0 | 1 | 2>(0); // 0 vuoto · 1 file dato al tool · 2 scaricato
  const [run, setRun] = useState(0); // cambia per rimontare il tool ("Open another file")
  const [over, setOver] = useState(false);
  const [input, setInput] = useState<{ accept: string; multiple: boolean }>({ accept: "", multiple: true });
  const kept = useKeptFiles(); // file usato nel tool di prima
  const early = useRef<File[] | null>(null); // file scelto prima che il tool sia caricato

  const [direct, setDirect] = useState(!!text.direct); // tool senza file (generatori, testo): si mostra subito

  const hand = useCallback((files: FileList | File[]) => {
    const list = Array.from(files);
    if (!list.length) return;
    const el = toolRef.current?.querySelector<HTMLInputElement>('input[type="file"]');
    if (!el) { early.current = list; return; }
    early.current = null;
    keepFiles(list); // resta nella barra in alto per il prossimo tool
    const dt = new DataTransfer();
    (el.multiple ? list : list.slice(0, 1)).forEach((f) => dt.items.add(f));
    el.files = dt.files;
    el.dispatchEvent(new Event("change", { bubbles: true }));
    setPhase(1);
    setOver(false);
    requestAnimationFrame(() => toolRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }, []);

  // accept / multiple dal tool vero, così il bottone sceglie gli stessi file. Il tool arriva
  // caricato a parte (dynamic), quindi si aspetta che compaia il suo input; se dopo 2,5 s non
  // c'è nessun input file, il tool non parte da un file e si mostra così com'è.
  useEffect(() => {
    const root = toolRef.current;
    if (!root) return;
    const read = () => {
      const el = root.querySelector<HTMLInputElement>('input[type="file"]');
      if (el) {
        setInput({ accept: el.accept, multiple: el.multiple });
        // File già scelto nella Home della dashboard: il tool parte subito con quello.
        const ready = (slug ? takeHandoff(slug, el.accept) : null) ?? early.current;
        if (ready) hand(ready);
        return true;
      }
      return false;
    };
    if (read()) return;
    const mo = new MutationObserver(() => { if (read()) { mo.disconnect(); clearTimeout(t); } });
    mo.observe(root, { childList: true, subtree: true });
    const t = setTimeout(() => { mo.disconnect(); if (!read()) setDirect(true); }, 2500);
    return () => { mo.disconnect(); clearTimeout(t); };
  }, [run, slug, hand]);

  // File scelto dalla ricerca mentre si è già su questo tool: si riparte da capo con quello.
  useEffect(() => {
    const onHand = (e: Event) => { if (slug && (e as CustomEvent).detail === slug) { setPhase(0); setRun((r) => r + 1); } };
    window.addEventListener(HANDOFF_EVENT, onHand);
    return () => window.removeEventListener(HANDOFF_EVENT, onHand);
  }, [slug]);

  // Il file si può lasciare cadere su tutta la pagina, finché il tool è vuoto.
  useEffect(() => {
    if (phase !== 0) return;
    const hasFiles = (e: DragEvent) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
    const onOver = (e: DragEvent) => { if (hasFiles(e)) { e.preventDefault(); setOver(true); } };
    const onLeave = (e: DragEvent) => { if (!e.relatedTarget) setOver(false); };
    const onDrop = (e: DragEvent) => { if (hasFiles(e)) { e.preventDefault(); hand(e.dataTransfer!.files); } };
    const onEnd = () => setOver(false); // lasciato altrove, per esempio sulla ricerca
    window.addEventListener("drop", onEnd, true);
    window.addEventListener("dragover", onOver);
    window.addEventListener("dragleave", onLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("drop", onEnd, true);
      window.removeEventListener("dragover", onOver);
      window.removeEventListener("dragleave", onLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, [phase, hand]);

  // Passo 3: quando nel tool si preme un bottone o un link per scaricare.
  const onToolClick = (e: React.MouseEvent) => {
    const t = (e.target as HTMLElement).closest("a, button");
    if (!t) return;
    if (t instanceof HTMLAnchorElement && t.hasAttribute("download")) return setPhase(2);
    const label = `${t.textContent ?? ""} ${t.getAttribute("aria-label") ?? ""} ${t.getAttribute("title") ?? ""}`;
    if (/\b(download|save)\b/i.test(label)) setPhase(2);
  };

  const reset = () => { setPhase(0); setRun((r) => r + 1); };

  const drop = over
    ? "bg-ink text-white"
    : "bg-lime text-ink hover:bg-ink hover:text-white";

  if (direct) {
    return <div ref={toolRef} className="tool-run">{children}</div>;
  }

  const L = text.labels ?? EN_LABELS;
  const again = phase === 0 ? filesThatFit(kept, input.accept) : [];
  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <Stepper steps={text.steps} cur={phase} />

      {again.length > 0 && (
        <div className="flex items-center gap-3 rounded-xl bg-white p-2.5 pl-3.5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <PixelIcon kind={kind} size={20} />
          <span className="min-w-0 flex-1 truncate text-sm">
            <span className="text-grey">{text.labels ? "Hai ancora" : "You still have"}</span> <b>{again[0].name}</b>{again.length > 1 ? ` +${again.length - 1}` : ""}
          </span>
          <button type="button" onClick={() => hand(again)} className="inline-flex h-10 shrink-0 items-center rounded-[10px] bg-lime px-4 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-ink hover:text-white active:scale-[.97]">
            {text.labels ? "Usalo qui" : "Use it here"}
          </button>
        </div>
      )}

      {phase === 0 && (
        <div className="grid gap-3 md:min-h-[380px] md:grid-cols-[1.1fr_0.9fr] md:gap-5">
          <button
            type="button"
            onClick={() => pickRef.current?.click()}
            className={`group flex flex-col items-center gap-3.5 rounded-2xl px-[18px] py-7 text-center shadow-[inset_0_0_0_2px_#0A0A0A] transition-colors duration-[250ms] ease-[cubic-bezier(.32,.72,0,1)] md:items-start md:justify-center md:gap-[18px] md:rounded-[18px] md:p-10 md:text-left md:shadow-[inset_0_0_0_2.5px_#0A0A0A] ${drop}`}
          >
            <span className="font-mono text-[11px] font-bold tracking-[0.06em] md:text-[13px]">{L.start}</span>
            <span className="flex items-center gap-5">
              <PixelIcon kind={kind} size={54} className="hidden md:block [&_path]:transition-colors group-hover:[&_path:first-child]:fill-white" />
              <span className="font-display text-[19px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[34px]">
                <span className="md:hidden">{L.pick} {text.noun}</span>
                <span className="hidden md:inline">{over ? L.letGo : <>{L.drop} {text.noun}{text.labels ? null : <><br />here</>}</>}</span>
              </span>
            </span>
            <span className="flex items-center gap-3.5 text-base font-semibold">
              <span className="hidden md:inline">{L.or}</span>
              <span className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-xl bg-ink px-7 text-[17px] font-bold text-white transition-colors duration-[250ms] group-hover:bg-lime group-hover:text-ink md:h-16 md:text-lg">
                {text.button}
              </span>
            </span>
            <span className="text-[13px] md:text-sm">{text.note}</span>
          </button>

          <div className="flex flex-col gap-1.5 px-1 md:rounded-[18px] md:px-8 md:py-7 md:shadow-[inset_0_0_0_1.5px_#D4D4CF]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey md:text-xs">{L.step2} · {text.ghost}</span>
            {GHOST[kind].map((g, i) => (
              <div key={i} className="flex items-center gap-3 border-b border-hair px-1 py-3 opacity-35" aria-hidden="true">
                <PixelIcon kind={g.k} size={18} className="md:hidden" />
                <PixelIcon kind={g.k} size={27} className="hidden md:block" />
                <span className="h-2.5 bg-[#D4D4CF]" style={{ width: g.w }} />
                <span className="flex-1" />
                <span className="h-2.5 w-12 bg-[#D4D4CF]" />
              </div>
            ))}
            <p className="m-0 pt-3 text-[13px] text-grey md:text-[15px]">{text.ghostText}</p>
          </div>

          <input
            ref={pickRef}
            type="file"
            accept={input.accept || undefined}
            multiple={input.multiple}
            className="hidden"
            onChange={(e) => { if (e.target.files) hand(e.target.files); e.target.value = ""; }}
          />
        </div>
      )}

      {phase === 0 && <StageSignIn it={!!text.labels} tool={slug ?? path ?? ""} />}

      {phase > 0 && (
        <div className="flex items-center justify-end">
          <button type="button" onClick={reset} className="text-[13px] font-semibold text-ink underline underline-offset-4 hover:text-grey">
            Start over with another file
          </button>
        </div>
      )}

      {/* Il tool vero: sempre montato, visibile solo dopo il file. */}
      <div key={run} ref={toolRef} onClickCapture={onToolClick} className={phase === 0 ? "hidden" : "tool-run"}>
        {children}
      </div>
    </div>
  );
}
