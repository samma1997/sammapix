"use client";

// Chiave Google AI dell'utente: si collega e si toglie da qui. Resta in questo browser (lib/own-key-client).
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BTN_LIME, CARD, H2, MONO } from "@/components/dashboard/shell/dash-ui";
import { OWN_KEY_SHAPE, getOwnKey, setOwnKey } from "@/lib/own-key-client";

const FACTS = [
  ["Who pays", "Google bills your Google account, with Google’s own limits. Your SammaPix credits stay untouched."],
  ["Where it is kept", "Only in this browser. It travels with each AI request and we never save it. Signing out removes it."],
  ["Your photos", "With a free Google key, outside the EEA, UK and Switzerland, Google can use what you send to improve its products. A key with billing turned on avoids this."],
];

export default function OwnKeyCard({ pro }: { pro: boolean }) {
  const [saved, setSaved] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { setSaved(getOwnKey()); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = value.trim();
    if (!OWN_KEY_SHAPE.test(key)) { setError("This does not look like a Google AI key. Copy it again from Google AI Studio."); return; }
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/ai/own-key", { method: "POST", headers: { "x-gemini-key": key } });
      if (r.ok) { setOwnKey(key); setSaved(getOwnKey()); setValue(""); }
      else setError(((await r.json().catch(() => ({}))) as { error?: string }).error ?? "The key was not checked. Please try again.");
    } catch {
      setError("No connection. Please try again.");
    }
    setBusy(false);
  };
  const remove = () => { setOwnKey(null); setSaved(null); setError(null); };

  return (
    <section id="own-key" className={`${CARD} flex scroll-mt-24 flex-col gap-5 p-5 md:p-[26px]`}>
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-3"><h2 className={H2}>Use your own Google AI key</h2><span className={`bg-ink px-[7px] py-[3px] text-lime ${MONO}`}>Pro</span></div>
        <p className="m-0 text-[15px] leading-normal text-grey">For big batches: connect a Gemini key and AI actions stop using your daily credits.</p>
      </div>
      {!pro ? (
        <Link href="/dashboard/upgrade" className={`${BTN_LIME} h-12 self-start`}>Go Pro to connect a key</Link>
      ) : saved ? (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-lime px-4 py-3.5">
          <span className="text-[15px] font-bold">Connected <span className="font-mono text-sm">•••• {saved.slice(-4)}</span></span>
          <button type="button" onClick={remove} className="text-sm font-bold underline underline-offset-4">Remove key</button>
        </div>
      ) : (
        <form onSubmit={save} className="flex flex-col gap-2.5">
          <label htmlFor="own-ai-key" className="text-sm font-bold">Your key</label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input id="own-ai-key" type="password" autoComplete="off" spellCheck={false} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Paste it here" className="h-12 min-w-0 flex-1 rounded-xl bg-white px-4 font-mono text-sm shadow-[inset_0_0_0_1.5px_#0A0A0A] focus:outline-none focus:shadow-[inset_0_0_0_2.5px_#0A0A0A]" />
            <button type="submit" disabled={busy || !value.trim()} className={`${BTN_LIME} h-12 shrink-0 disabled:opacity-50`}>{busy ? "Checking…" : "Check and save"}</button>
          </div>
          <span className="text-[13px] text-grey">No key yet? <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline underline-offset-4">Make one in Google AI Studio</a></span>
        </form>
      )}
      {error && <p role="alert" className="m-0 text-sm font-bold text-[#B42318]">{error}</p>}
      <dl className="m-0 grid gap-4 border-t border-hair pt-4 md:grid-cols-3">
        {FACTS.map(([t, d]) => <div key={t} className="flex flex-col gap-1"><dt className="text-sm font-bold">{t}</dt><dd className="m-0 text-[13px] leading-normal text-grey">{d}</dd></div>)}
      </dl>
    </section>
  );
}
