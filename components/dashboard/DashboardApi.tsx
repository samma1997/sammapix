"use client";

// API e MCP (rebrand 2026, tavola "Api · A · Banco"): chiavi, come si usa, regole e costi.
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { BTN_LIME, CARD, EASE, H2, MONO, PageHead, useCopy } from "@/components/dashboard/shell/dash-ui";
import { APP_URL } from "@/lib/constants";

type KeyMeta = { id: string; createdAt: number; label: string };
const RULES = [
  ["Free every day", "25 units, new ones at midnight UTC. Pro: 500."],
  ["Free once", "50 credits when you make your first key."],
  ["Then", "Your credits. The same ones you use on the website."],
  ["If it fails", "You get the credits back automatically."],
  ["Limits", "20 MB a file, 25 MB a request, 10 keys an account."],
  ["No key yet", "5 free calls a day to try, up to 5 MB, no AI."],
];

export default function DashboardApi({ costs }: { costs: { label: string; ops: string[] }[] }) {
  const [keys, setKeys] = useState<KeyMeta[] | null>(null);
  const [fresh, setFresh] = useState<{ key: string; granted: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ask, setAsk] = useState<string | null>(null); // chiave da revocare: si chiede conferma sulla riga
  const [own, setOwn] = useState(false); // esempio con la chiave Google dell'utente
  const [tab, setTab] = useState<"mcp" | "rest">("mcp");
  const [copied, copy] = useCopy();

  const refresh = useCallback(async () => {
    const d = await fetch("/api/v1/keys").then((r) => (r.ok ? r.json() : null)).catch(() => null);
    setKeys(d?.keys ?? []);
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  const create = async () => {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/v1/keys", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label: "default" }) });
      const d = await r.json().catch(() => ({}));
      if (d?.key) {
        setFresh({ key: d.key, granted: d.freeCreditsGranted ?? 0 });
        await refresh();
      } else setError(d?.detail ?? "The key was not created. Please try again.");
    } catch {
      setError("No connection. Please try again.");
    }
    setBusy(false);
  };
  const revoke = async (id: string) => {
    setAsk(null);
    setError(null);
    const r = await fetch(`/api/v1/keys?id=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => null);
    if (r?.ok) setKeys((p) => (p ?? []).filter((k) => k.id !== id));
    else setError("The key was not revoked. Please try again.");
  };

  const k = fresh?.key ?? "sk_live_YOUR_KEY";
  const code = tab === "mcp"
    ? `{
  "mcpServers": {
    "sammapix": {
      "url": "${APP_URL}/api/mcp",
      "headers": {
        "Authorization": "Bearer ${k}"${own ? `,
        "x-gemini-key": "YOUR_GOOGLE_AI_KEY"` : ""}
      }
    }
  }
}`
    : own ? `curl -X POST ${APP_URL}/api/v1/alt-text \\
  -H "Authorization: Bearer ${k}" \\
  -H "x-gemini-key: YOUR_GOOGLE_AI_KEY" \\
  -F "file=@photo.jpg"`
    : `curl -X POST ${APP_URL}/api/v1/pipeline \\
  -H "Authorization: Bearer ${k}" \\
  -F "file=@photo.jpg" \\
  -F 'steps=[{"op":"resize","params":{"width":1200}},{"op":"convert","params":{"format":"webp","quality":80}}]' \\
  -o out.webp`;

  return (
    <DashPage>
      <PageHead crumb="API" title="API & MCP" sub="Let AI agents and your code run SammaPix image and PDF tools. Make a key, paste it, done." />

      <section className="flex flex-col gap-3.5">
        <h2 className={H2}>Your API keys</h2>
        <div className={`${CARD} flex flex-col items-start justify-between gap-3.5 p-[18px] sm:flex-row sm:items-center`}>
          <span className="text-[15px]">
            {keys === null ? "Loading your keys…" : keys.length ? `${keys.length} of 10 keys.` : <>No keys yet. Make one and get <b>50 free credits</b>, plus 25 free units every day.</>}
          </span>
          <button type="button" onClick={create} disabled={busy} className={`${BTN_LIME} h-11 shrink-0`}>{busy ? "Making it…" : "+ Generate key"}</button>
        </div>
        {error && <p role="alert" className="m-0 text-sm font-bold text-[#B42318]">{error}</p>}
        {fresh && (
          <div className="flex flex-col gap-3 rounded-xl bg-ink p-[18px] text-white" role="status">
            <span className={`${MONO} text-lime`}>Your new key · copy it now</span>
            <div className="flex items-center justify-between gap-3 rounded-[10px] bg-[#1F1F1F] px-3.5 py-3">
              <code className="min-w-0 break-all font-mono text-sm">{fresh.key}</code>
              <button type="button" onClick={() => copy(fresh.key, "key")} className="shrink-0 text-[13px] font-bold text-lime hover:underline">{copied === "key" ? "Copied" : "Copy"}</button>
            </div>
            <span className="text-[13px] text-[#A3A3A3]">This is the only time we show it.{fresh.granted > 0 ? ` +${fresh.granted} free credits added.` : ""} Keep it somewhere safe.</span>
          </div>
        )}
        {!!keys?.length && (
          <ul className="m-0 list-none p-0">
            {keys.map((x) => (
              <li key={x.id} className="flex items-center justify-between gap-3 border-t border-hair py-3.5 text-sm">
                <span className="flex min-w-0 flex-col gap-0.5">
                  <b>{x.label}</b>
                  <span className="truncate font-mono text-[11px] text-grey">{x.id}…{x.createdAt ? ` · created ${new Date(x.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}` : ""}</span>
                </span>
                {ask === x.id ? (
                  <span className="flex shrink-0 items-center gap-4">
                    <span className="hidden text-grey sm:inline">Apps using it stop working.</span>
                    <button type="button" onClick={() => revoke(x.id)} className="font-bold text-[#B42318] underline underline-offset-4">Yes, revoke</button>
                    <button type="button" onClick={() => setAsk(null)} className="font-bold underline underline-offset-4">Keep</button>
                  </span>
                ) : (
                  <button type="button" onClick={() => setAsk(x.id)} className="shrink-0 font-bold underline underline-offset-4">Revoke</button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-3.5">
        <h2 className={H2}>How to use it</h2>
        <div className="overflow-hidden rounded-2xl bg-ink text-white">
          <div className="flex items-center justify-between border-b border-[#333]">
            <div className="flex" role="tablist">
              {([["mcp", "MCP · AI agents"], ["rest", "REST API"]] as const).map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`px-4 py-3 font-mono text-xs font-bold uppercase transition-colors duration-200 ${EASE} ${tab === id ? "bg-lime text-ink" : "text-white hover:text-lime"}`}>{label}</button>
              ))}
            </div>
            <button type="button" onClick={() => copy(code, "code")} className="px-4 text-[13px] font-bold text-lime hover:underline">{copied === "code" ? "Copied" : "Copy"}</button>
          </div>
          <pre className="m-0 whitespace-pre-wrap break-all p-5 font-mono text-[13px] leading-[1.6]">{code}</pre>
          <label className="mx-5 mb-4 flex cursor-pointer items-start gap-2.5 text-sm">
            <input type="checkbox" checked={own} onChange={(e) => setOwn(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#CCFF4D]" />
            <span><b>Use my own Google AI key</b> <span className="text-[#A3A3A3]">Pro. AI calls then cost 0 credits here, Google bills you. Works where you can set headers, not with one-click sign-in. </span><Link href="/dashboard/credits#own-key" className="font-bold text-lime hover:underline">How it works</Link></span>
          </label>
          <p className="m-0 px-5 pb-5 text-[13px] text-[#A3A3A3]">{own && tab === "rest" ? "Alt text for one photo, on your own key." : tab === "mcp" ? "Add this to your agent’s MCP config. It finds the tools by itself." : "Resize to 1200 px, then WebP at 80. 2 steps = 2 units."}</p>
        </div>
      </section>

      <dl className="m-0 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {RULES.map(([t, d]) => <div key={t} className="flex flex-col gap-1.5 rounded-xl p-4 shadow-[inset_0_0_0_1.5px_#0A0A0A]"><dt className={`text-grey ${MONO}`}>{t}</dt><dd className="m-0 text-[15px] font-bold leading-[1.45]">{d}</dd></div>)}
      </dl>

      <section className="flex flex-col gap-3.5">
        <h2 className={H2}>What each call costs</h2>
        <div className="overflow-hidden rounded-[14px] border-[1.5px] border-ink">
          {[...costs, { label: "1 per step", ops: ["pipeline (up to 12 steps)"] }].map((r, i) => (
            <div key={r.label} className={`grid gap-3 px-[18px] py-4 md:grid-cols-[150px_1fr] md:gap-5 ${i ? "border-t border-ink" : ""}`}>
              <span className="font-display text-xl font-bold tracking-[-0.02em]">{r.label}</span>
              <span className="flex flex-wrap gap-1.5">{r.ops.map((o) => <span key={o} className="rounded-md bg-paper px-2 py-1 font-mono text-[11px] font-semibold">{o}</span>)}</span>
            </div>
          ))}
        </div>
      </section>
    </DashPage>
  );
}
