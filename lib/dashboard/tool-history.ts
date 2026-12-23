/**
 * lib/dashboard/tool-history.ts
 *
 * Client-side helpers for recently used and favourite tools.
 * All data lives in localStorage. After every write, a custom event
 * "sammapix-tools-changed" is dispatched so any listener (e.g.
 * DashboardHome) can re-read and update immediately without a full reload.
 *
 * SSR-safe: every function is a no-op / returns [] when window is absent.
 */

const RECENT_KEY = "sammapix-recent-tools";
const FAV_KEY    = "sammapix-fav-tools";
const WHEN_KEY   = "sammapix-recent-when"; // { slug: millisecondi }
const USE_KEY    = "sammapix-tool-uses";   // { slug: quante volte usato davvero }
const PAIR_KEY   = "sammapix-tool-pairs";  // { "resizepack>compress": quante volte di seguito }
const LAST_KEY   = "sammapix-tool-last";   // { slug, at }: l'ultimo tool usato davvero
const RECENT_CAP = 12;
const SAME_JOB_MS = 30 * 60 * 1000; // due tool entro mezz'ora = stesso lavoro

function dispatch() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("sammapix-tools-changed"));
}

// ─── Recent tools ────────────────────────────────────────────────────────────

export function recordToolUse(slug: string): void {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const prev: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    // Dedup: remove previous occurrence of this slug, then unshift
    const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, RECENT_CAP);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    const when = getRecentWhen();
    when[slug] = Date.now();
    localStorage.setItem(WHEN_KEY, JSON.stringify(Object.fromEntries(next.filter((s) => when[s]).map((s) => [s, when[s]]))));
    dispatch();
  } catch {
    // localStorage unavailable or quota exceeded — silently ignore
  }
}

export function getRecentSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

/** Quando ogni tool è stato aperto l'ultima volta (manca per i più vecchi). */
export function getRecentWhen(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    return (JSON.parse(localStorage.getItem(WHEN_KEY) || "{}") as Record<string, number>) || {};
  } catch {
    return {};
  }
}

export function clearRecents(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(RECENT_KEY);
    [WHEN_KEY, USE_KEY, PAIR_KEY, LAST_KEY].forEach((k) => localStorage.removeItem(k));
    dispatch();
  } catch {
    // silent
  }
}

// ─── Uso vero (un file dato al tool, non solo la pagina aperta) ───────────────

function readMap(key: string): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    return (JSON.parse(localStorage.getItem(key) || "{}") as Record<string, number>) || {};
  } catch {
    return {};
  }
}
export const getUses = () => readMap(USE_KEY);
export const getPairs = () => readMap(PAIR_KEY);

/** Una visita in cui il tool ha lavorato davvero. Ricorda anche quale tool c'era subito prima. */
export function recordToolWork(slug: string): void {
  if (typeof window === "undefined") return;
  try {
    const now = Date.now();
    const uses = getUses();
    uses[slug] = (uses[slug] || 0) + 1;
    localStorage.setItem(USE_KEY, JSON.stringify(uses));
    const last = JSON.parse(localStorage.getItem(LAST_KEY) || "null") as { slug: string; at: number } | null;
    if (last && last.slug !== slug && now - last.at < SAME_JOB_MS) {
      const pairs = getPairs();
      const k = `${last.slug}>${slug}`;
      pairs[k] = (pairs[k] || 0) + 1;
      localStorage.setItem(PAIR_KEY, JSON.stringify(pairs));
    }
    localStorage.setItem(LAST_KEY, JSON.stringify({ slug, at: now }));
    dispatch();
  } catch {
    // silent
  }
}

// ─── Favourite tools ─────────────────────────────────────────────────────────

export function getFavoriteSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAV_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function isFavorite(slug: string): boolean {
  return getFavoriteSlugs().includes(slug);
}

export function toggleFavorite(slug: string): void {
  if (typeof window === "undefined") return;
  try {
    const favs = getFavoriteSlugs();
    const next = favs.includes(slug)
      ? favs.filter((s) => s !== slug)
      : [...favs, slug];
    localStorage.setItem(FAV_KEY, JSON.stringify(next));
    dispatch();
  } catch {
    // silent
  }
}
