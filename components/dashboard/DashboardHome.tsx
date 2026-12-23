"use client";

// Home della dashboard (rebrand 2026, tavola "Dash · B · Banco"): lascia un file, scegli cosa farci.
// Sotto: usati di recente, preferiti, consigli per il tuo lavoro, tutti i gruppi.
// Del file qui si leggono solo nome e peso; resta nella scheda e passa al tool scelto.
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import PixelIcon from "@/components/brand/PixelIcon";
import FoundingBanner from "@/components/dashboard/FoundingBanner";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { EASE, H2, LINK, MONO } from "@/components/dashboard/shell/dash-ui";
import { searchTools } from "@/components/layout/NavSearch";
import { GROUPS } from "@/lib/all-tools";
import { TOOL_COUNT } from "@/lib/constants";
import { DASH_TOOLS, PERSONAS, PERSONA_KEY, dashTool, describeFile, fileSize, toolIcon } from "@/lib/dashboard/dash-tools";
import { PERSONA_CHAIN, chainHref, mostUsed, stepName, usualChain } from "@/lib/dashboard/for-you";
import { setHandoff } from "@/lib/dashboard/file-handoff";
import { clearRecents, getFavoriteSlugs, getRecentSlugs, getRecentWhen, toggleFavorite } from "@/lib/dashboard/tool-history";
import type { Persona } from "@/types/persona";

function ago(ms: number | undefined): string {
  if (!ms) return "";
  const min = Math.floor((Date.now() - ms) / 60000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min} min ago`;
  if (min < 1440) return `${Math.floor(min / 60)} h ago`;
  const d = Math.floor(min / 1440);
  return d === 1 ? "Yesterday" : `${d} days ago`;
}

function Star({ slug, name, on }: { slug: string; name: string; on: boolean }) {
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
      className="absolute right-2 top-2 z-10 inline-flex h-10 w-10 items-center justify-center text-lg leading-none transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:scale-125 active:scale-90"
    >
      <span aria-hidden="true">{on ? "★" : "☆"}</span>
    </button>
  );
}

function Tile({ slug, fav, when }: { slug: string; fav: boolean; when?: string }) {
  const t = dashTool(slug);
  if (!t) return null;
  return (
    <div className="relative">
      <Link
        href={t.href}
        className={`flex h-full flex-col gap-3 rounded-xl bg-white p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-[background-color,transform] duration-200 ${EASE} hover:-translate-y-0.5 hover:bg-paper active:translate-y-0`}
      >
        <span className="inline-flex h-11 w-11 items-center justify-center bg-lime shadow-[inset_0_0_0_1.5px_#0A0A0A]"><PixelIcon kind={toolIcon(slug)} size={24} /></span>
        <span className="text-[15px] font-bold leading-tight">{t.name}</span>
        {when && <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">{when}</span>}
      </Link>
      <Star slug={slug} name={t.name} on={fav} />
    </div>
  );
}
const GRID = "grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4";
const Head = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="mb-3.5 flex items-baseline justify-between gap-4"><h2 className={H2}>{title}</h2>{children}</div>
);

// ── Riquadro lime: lascia un file, poi scegli ────────────────────────────────
function DropCard({ recents, most, chain }: { recents: string[]; most: string[]; chain: string[] | null }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [over, setOver] = useState(false);

  useEffect(() => {
    const has = (e: DragEvent) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
    const onOver = (e: DragEvent) => { if (has(e)) { e.preventDefault(); setOver(true); } };
    const onLeave = (e: DragEvent) => { if (!e.relatedTarget) setOver(false); };
    const onDrop = (e: DragEvent) => {
      if (!has(e)) return;
      e.preventDefault();
      setOver(false);
      const list = Array.from(e.dataTransfer!.files);
      if (list.length) setFiles(list);
    };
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
  }, []);

  const first = files[0];
  const info = first ? describeFile(first.name) : null;
  // Tipo che conosciamo: azioni pronte. Altrimenti si cerca tra tutti i tool.
  let actions = info?.type?.actions ?? [];
  if (first && !actions.length && info?.ext) {
    actions = searchTools(info.ext).list.map((t) => ({ title: t.name, slug: t.href.split("/").pop() || "" }));
  }
  const usual = [...most, ...recents].find((s) => actions.some((a) => a.slug === s));
  if (usual) actions = [...actions.filter((a) => a.slug === usual), ...actions.filter((a) => a.slug !== usual)];

  const go = (slug: string) => {
    setHandoff(files, slug);
    router.push(`/dashboard/tools/${slug}`);
  };
  // Le foto entrano nella catena di sempre senza sceglierle due volte.
  const canChain = !!chain && files.length > 0 && files.every((f) => /\.(jpe?g|png|webp)$/i.test(f.name));
  const goChain = () => { setHandoff(files, "studio"); router.push(chainHref(chain!)); };
  const picker = (
    <input ref={input} type="file" multiple className="hidden" onChange={(e) => { const l = Array.from(e.target.files ?? []); if (l.length) setFiles(l); e.target.value = ""; }} />
  );

  if (!first || !info) {
    return (
      <section className={`flex flex-col gap-3.5 rounded-[18px] p-[18px] shadow-[inset_0_0_0_2px_#0A0A0A] transition-colors duration-200 ${EASE} md:flex-row md:items-center md:gap-6 md:p-7 ${over ? "bg-ink text-white" : "bg-lime text-ink"}`}>
        {picker}
        <span className={`inline-flex h-16 w-16 shrink-0 items-center justify-center ${over ? "bg-lime" : "bg-ink [&_path]:fill-lime"}`}><PixelIcon kind="dl" size={34} /></span>
        <div className="flex flex-1 flex-col gap-1.5">
          <h2 className="m-0 font-display text-[22px] font-bold leading-[1.05] tracking-[-0.035em] md:text-[30px]">
            {over ? "Let go." : "Drop any file."}<br />Then pick what to do.
          </h2>
          <p className="m-0 text-sm leading-normal">Photos, PDF, video or archives. We show only what works for that file, and it stays on your device until you pick a tool.</p>
        </div>
        <button type="button" onClick={() => input.current?.click()} className={`inline-flex h-[52px] shrink-0 items-center justify-center rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ${EASE} active:scale-[.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${over ? "bg-lime text-ink" : "bg-ink text-white hover:bg-white hover:text-ink"}`}>
          Choose files
        </button>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4 rounded-[18px] bg-lime p-[18px] text-ink shadow-[inset_0_0_0_2px_#0A0A0A] md:p-7" aria-live="polite">
      {picker}
      <div className="flex items-center gap-3.5">
        <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center bg-white shadow-[inset_0_0_0_2px_#0A0A0A]"><PixelIcon kind={info.type?.icon ?? "app"} size={28} /></span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-mono text-[13px] font-bold">{first.name}{files.length > 1 ? ` + ${files.length - 1} more` : ""}</span>
          <span className="text-[13px]">{fileSize(files.reduce((n, f) => n + f.size, 0))}{info.type ? ` · ${info.type.label}` : ""}</span>
        </div>
        <button type="button" onClick={() => input.current?.click()} className="shrink-0 text-sm font-bold underline underline-offset-4">Change file</button>
      </div>
      <h2 className="m-0 font-display text-[22px] font-bold leading-tight tracking-[-0.035em] md:text-[28px]">
        {actions.length ? "What do you want to do with it?" : "We have no tool for this kind of file yet."}
      </h2>
      {canChain && (
        <button type="button" onClick={goChain} className={`flex items-center gap-3 rounded-xl bg-white p-3.5 text-left shadow-[inset_0_0_0_2px_#0A0A0A] transition-[transform,background-color,color] duration-200 ${EASE} hover:bg-ink hover:text-white active:scale-[.98]`}>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-lime"><PixelIcon kind="node" size={20} /></span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[15px] font-bold leading-tight">{chain!.map(stepName).join(" → ")}, in one go</span>
            <span className="text-xs">Your usual steps, in Node Studio</span>
          </span>
          <span aria-hidden="true">→</span>
        </button>
      )}
      {actions.length > 0 && (
        <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
          {actions.map((a, i) => (
            <button
              key={a.slug}
              type="button"
              onClick={() => go(a.slug)}
              className={`group flex items-center gap-3 rounded-xl p-3.5 text-left shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-[transform,background-color,color] duration-200 ${EASE} active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${i === 0 ? "bg-ink text-white" : "bg-white hover:bg-ink hover:text-white"}`}
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-lime"><PixelIcon kind={toolIcon(a.slug)} size={20} /></span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-bold leading-tight">{a.title}</span>
                <span className={`text-xs ${i === 0 ? "text-[#A3A3A3]" : "text-grey group-hover:text-[#A3A3A3]"}`}>{dashTool(a.slug)?.name}{a.slug === usual ? " · your usual" : ""}</span>
              </span>
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      )}
      <p className="m-0 text-[13px]">
        Not here? <Link href="/dashboard/tools" className="font-bold underline underline-offset-2">Look at all {TOOL_COUNT} tools</Link>
      </p>
    </section>
  );
}

// ── Una catena pronta: quella che fa di solito, o una per il suo lavoro ──────
function ChainCard({ slugs, label, text }: { slugs: string[]; label: string; text: string }) {
  return (
    <section className="flex flex-col gap-5 rounded-[18px] p-5 shadow-[inset_0_0_0_2px_#0A0A0A] md:p-6">
      <div className="flex flex-col gap-1"><h2 className={H2}>{label}</h2><p className="m-0 text-sm text-grey">{text}</p></div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <ol className="m-0 flex list-none flex-wrap items-center gap-y-3 p-0">
          {slugs.map((s, i) => (
            <li key={s} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className="h-0.5 w-4 bg-ink md:w-7" />}
              <span className="inline-flex h-12 items-center gap-2 rounded-xl px-3 text-sm font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A]"><PixelIcon kind={toolIcon(s)} size={18} />{stepName(s)}</span>
            </li>
          ))}
        </ol>
        <Link href={chainHref(slugs)} className={`inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-ink px-5 text-sm font-bold text-white transition-colors duration-200 ${EASE} hover:bg-lime hover:text-ink`}>Open this chain</Link>
      </div>
    </section>
  );
}

const Note = ({ children, onClose }: { children: React.ReactNode; onClose: () => void }) => (
  <div role="status" className="flex items-start justify-between gap-4 rounded-2xl bg-ink px-5 py-4 text-[15px] text-white">
    <p className="m-0">{children}</p>
    <button type="button" onClick={onClose} aria-label="Close" className="shrink-0 font-bold text-lime">✕</button>
  </div>
);

export default function DashboardHome({ userName, userPlan }: { userName: string | null; userPlan: string }) {
  const isPro = userPlan === "pro";
  const firstName = userName?.split(" ")[0];
  const searchParams = useSearchParams();
  const { update: updateSession } = useSession();
  const [dayPass, setDayPass] = useState<"active" | "canceled" | null>(null);
  const [today, setToday] = useState("");
  const [persona, setPersona] = useState<Persona | "skipped" | null>(null);
  const [asking, setAsking] = useState(false);
  const [recents, setRecents] = useState<string[]>([]);
  const [when, setWhen] = useState<Record<string, number>>({});
  const [favs, setFavs] = useState<string[]>([]);
  const [most, setMost] = useState<{ slug: string; times: number }[]>([]);
  const [chain, setChain] = useState<string[] | null>(null);
  const [ready, setReady] = useState(false);

  // Ritorno dal pagamento del Day Pass: rilegge subito la sessione, così il piano è già Pro.
  useEffect(() => {
    const p = searchParams.get("daypass");
    if (p !== "active" && p !== "canceled") return;
    setDayPass(p);
    if (p === "active") updateSession().catch(() => {});
    const url = new URL(window.location.href);
    url.searchParams.delete("daypass");
    window.history.replaceState({}, "", url.toString());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const read = useCallback(() => {
    setRecents(getRecentSlugs().filter(dashTool));
    setWhen(getRecentWhen());
    setFavs(getFavoriteSlugs().filter(dashTool));
    setMost(mostUsed().filter((m) => dashTool(m.slug)));
    setChain(usualChain());
  }, []);
  useEffect(() => {
    read();
    setToday(new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }));
    const p = localStorage.getItem(PERSONA_KEY) as Persona | "skipped" | null;
    setPersona(p);
    setAsking(!p);
    setReady(true);
    window.addEventListener("sammapix-tools-changed", read);
    return () => window.removeEventListener("sammapix-tools-changed", read);
  }, [read]);

  const pick = (p: Persona | "skipped") => {
    localStorage.setItem(PERSONA_KEY, p);
    setPersona(p);
    setAsking(false);
    window.dispatchEvent(new CustomEvent("sammapix-persona-change", { detail: p === "skipped" ? null : p }));
  };
  const role = PERSONAS.find((p) => p.id === persona);
  // Ogni tool compare una volta sola: prima i più usati, poi i recenti, poi i consigli per il lavoro.
  const top = most.slice(0, 4);
  const latest = recents.filter((s) => !top.some((t) => t.slug === s)).slice(0, 4);
  const forRole = role?.tools.filter((s) => !top.some((t) => t.slug === s) && !latest.includes(s)) ?? [];

  return (
    <DashPage>
      {dayPass === "active" && <Note onClose={() => setDayPass(null)}><b className="text-lime">Your Day Pass is on.</b> You have everything in Pro for the next 24 hours.</Note>}
      {dayPass === "canceled" && <Note onClose={() => setDayPass(null)}>Payment stopped. You were not charged.</Note>}
      <FoundingBanner isPro={isPro} />

      <div className="flex flex-col gap-1.5">
        <span className={`min-h-[17px] text-grey ${MONO}`}>{today}</span>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="m-0 font-display text-[30px] font-bold leading-[1.05] tracking-[-0.045em] md:text-[44px]">Welcome{ready && recents.length > 0 ? " back" : ""}{firstName ? `, ${firstName}` : ""}</h1>
          <span className={`px-2.5 py-1 shadow-[inset_0_0_0_1.5px_#0A0A0A] ${MONO} ${isPro ? "bg-lime" : ""}`}>{isPro ? "Pro" : "Free"}</span>
          {role && <span className={`bg-paper px-2.5 py-1 text-grey ${MONO}`}>{role.label}</span>}
        </div>
      </div>

      <DropCard recents={recents} most={most.map((m) => m.slug)} chain={chain} />

      {chain ? (
        <ChainCard slugs={chain} label="Your usual steps, in one go" text="You often use these tools one after the other. Node Studio runs them together on all your photos." />
      ) : role && !asking ? (
        <ChainCard slugs={PERSONA_CHAIN[role.id]} label={`A ready chain for ${role.plural}`} text="Drop your photos once, get them back with every step done. You can change each step." />
      ) : null}

      {top.length > 0 && (
        <section>
          <Head title="You use these most"><button type="button" onClick={clearRecents} className={LINK}>Clear</button></Head>
          <div className={GRID}>{top.map((m) => <Tile key={m.slug} slug={m.slug} fav={favs.includes(m.slug)} when={`${m.times} times`} />)}</div>
        </section>
      )}

      {latest.length > 0 && (
        <section>
          <Head title="Recently opened">{top.length === 0 && <button type="button" onClick={clearRecents} className={LINK}>Clear</button>}</Head>
          <div className={GRID}>{latest.map((s) => <Tile key={s} slug={s} fav={favs.includes(s)} when={ago(when[s])} />)}</div>
        </section>
      )}

      {favs.length > 0 && (
        <section>
          <Head title="Favourites"><span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey sm:inline">Tap the star on any tool</span></Head>
          <div className={GRID}>{favs.map((s) => <Tile key={s} slug={s} fav />)}</div>
        </section>
      )}

      {ready && asking && (
        <section className="flex flex-col gap-4 rounded-2xl p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6">
          <div className="flex flex-col gap-1">
            <h2 className={H2}>What do you do?</h2>
            <p className="m-0 text-sm text-grey">We use it only to suggest tools here. It stays in this browser.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PERSONAS.map((p) => (
              <button key={p.id} type="button" onClick={() => pick(p.id)} className={`rounded-full bg-white px-4 py-2.5 text-sm font-bold shadow-[inset_0_0_0_2px_#0A0A0A] transition-[transform,background-color] duration-200 ${EASE} hover:bg-lime active:scale-95`}>{p.label}</button>
            ))}
            <button type="button" onClick={() => pick("skipped")} className="px-3 py-2.5 text-sm font-semibold text-grey underline underline-offset-4 hover:text-ink">Skip</button>
          </div>
        </section>
      )}

      {role && !asking && forRole.length > 0 && (
        <section>
          <Head title={`For ${role.plural}`}><button type="button" onClick={() => setAsking(true)} className={LINK}>Change profile</button></Head>
          <div className={GRID}>{forRole.map((s) => <Tile key={s} slug={s} fav={favs.includes(s)} />)}</div>
        </section>
      )}

      <section>
        <Head title={`All ${TOOL_COUNT} tools`}><Link href="/dashboard/tools" className={LINK}>Open the full list</Link></Head>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-8 border-t-2 border-ink p-0 md:grid-cols-2">
          {GROUPS.map((g) => (
            <li key={g.key}>
              <Link href={`/dashboard/tools?g=${g.key}`} className={`flex items-center gap-3.5 border-b border-hair py-3.5 transition-[background-color,padding] duration-200 ${EASE} hover:bg-lime hover:pl-3`}>
                <PixelIcon kind={g.icon} size={24} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[15px] font-bold">{g.title}</span>
                  <span className="truncate text-[13px] text-grey">{g.desc}</span>
                </span>
                <span className="font-mono text-xs font-bold">{DASH_TOOLS.filter((t) => t.g === g.key).length}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </DashPage>
  );
}
