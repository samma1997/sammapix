"use client";

// Dati comuni a tutte le pagine della dashboard: chi sei, piano, crediti di oggi, link invito.
// Le chiamate partono una volta sola e il risultato resta in memoria finché la pagina è aperta.
import React, { createContext, useContext, useEffect, useState } from "react";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY } from "@/lib/constants";

export type DashUser = { name: string | null; email: string | null; image: string | null; plan: string };

const Ctx = createContext<DashUser>({ name: null, email: null, image: null, plan: "free" });
export const DashUserProvider = ({ user, children }: { user: DashUser; children: React.ReactNode }) => (
  <Ctx.Provider value={user}>{children}</Ctx.Provider>
);
export const useDashUser = () => useContext(Ctx);
export const useIsPro = () => useContext(Ctx).plan === "pro";

export function initials(name: string | null, email: string | null): string {
  const words = (name || email || "?").trim().split(/[\s@.]+/).filter(Boolean);
  return ((words[0]?.[0] ?? "?") + (name && words[1] ? words[1][0] : "")).toUpperCase();
}

// ── Piccola cache: più riquadri leggono lo stesso dato senza chiamate doppie ──
const cache = new Map<string, { at: number; p: Promise<unknown> }>();
function getOnce<T>(url: string): Promise<T | null> {
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < 15_000) return hit.p as Promise<T | null>;
  const p = fetch(url, { credentials: "include" })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  cache.set(url, { at: Date.now(), p });
  return p as Promise<T | null>;
}

function useGet<T>(url: string): { data: T | null; done: boolean } {
  const [s, setS] = useState<{ data: T | null; done: boolean }>({ data: null, done: false });
  useEffect(() => {
    let alive = true;
    getOnce<T>(url).then((data) => { if (alive) setS({ data, done: true }); });
    return () => { alive = false; };
  }, [url]);
  return s;
}

/** Azioni AI usate oggi. null finché non si sa (o se il server non risponde). */
export function useAiUsage(): { used: number | null; limit: number } {
  const pro = useIsPro();
  const first = useGet<{ used?: number; limit?: number }>("/api/ai/usage").data;
  const [fresh, setFresh] = useState<{ used?: number; limit?: number } | null>(null);
  // Appena un tool finisce una richiesta AI, il contatore si rilegge da solo.
  useEffect(() => {
    if (typeof PerformanceObserver === "undefined") return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new PerformanceObserver((list) => {
      const spent = list.getEntries().some((e) => /\/api\/ai\/(?!usage)/.test(e.name));
      if (!spent) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        cache.delete("/api/ai/usage");
        getOnce<{ used?: number; limit?: number }>("/api/ai/usage").then((d) => {
          if (alive && d) setFresh(d);
        });
      }, 400);
    });
    observer.observe({ entryTypes: ["resource"] });
    return () => { alive = false; clearTimeout(timer); observer.disconnect(); };
  }, []);
  const data = fresh ?? first;
  const limit = data?.limit ?? (pro ? AI_OPS_PRO_PER_DAY : AI_OPS_FREE_PER_DAY);
  return { used: typeof data?.used === "number" ? Math.min(data.used, limit) : null, limit };
}

/** Crediti comprati o ricevuti. null finché non si sa. */
export function useCredits(): number | null {
  const { data } = useGet<{ credits?: number }>("/api/credits/balance");
  return typeof data?.credits === "number" ? data.credits : null;
}

/** Link di invito personale. */
export function useInviteLink(): { code: string; link: string } | null {
  const { data } = useGet<{ code?: string; link?: string }>("/api/referral/generate");
  return data?.code && data.link ? { code: data.code, link: data.link } : null;
}
