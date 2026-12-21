/**
 * Free single-file download quota for the archive extractors
 * (unrar, 7z, apk, ipa, iso, minecraft).
 *
 * Why: GA4 (23 nov – 20 dic 2026) showed free users bypassing the ZIP gate by
 * downloading files one by one (~10 files each on unrar/7z, ~9 on apk), so the
 * Day Pass gate was seen by ~600 users and started checkout twice.
 *
 * Rule: free users get FREE_SINGLE_DOWNLOADS single-file downloads per tool in a
 * rolling 24h window. After that the Day Pass upsell ("extract_limit") opens.
 * Pro / active Day Pass users are never counted.
 *
 * Storage is localStorage (per browser). Every access is wrapped in try/catch:
 * if storage is unavailable we fail OPEN (download allowed), never block a user
 * because of a storage error.
 */

export const FREE_SINGLE_DOWNLOADS = 3;
const WINDOW_MS = 24 * 60 * 60 * 1000;
const KEY_PREFIX = "sammapix_free_single_";

export type ExtractTool = "unrar" | "open7z" | "apk" | "ipa" | "iso" | "minecraft";

/** True if an active Day Pass was recorded in this browser at purchase time. */
function hasLocalDayPass(): boolean {
  try {
    const exp = Number(localStorage.getItem("sammapix_daypass_expires") || 0);
    return exp > Date.now();
  } catch {
    return false;
  }
}

function readTimestamps(tool: ExtractTool): number[] {
  try {
    const raw = localStorage.getItem(KEY_PREFIX + tool);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    const cutoff = Date.now() - WINDOW_MS;
    return arr.filter((t) => typeof t === "number" && t > cutoff);
  } catch {
    return [];
  }
}

/** Free downloads already used for this tool in the last 24h. */
export function freeSinglesUsed(tool: ExtractTool): number {
  if (typeof window === "undefined") return 0;
  return readTimestamps(tool).length;
}

/** Can a free user download one more single file right now? */
export function canUseFreeSingle(tool: ExtractTool): boolean {
  if (typeof window === "undefined") return true;
  if (hasLocalDayPass()) return true;
  return readTimestamps(tool).length < FREE_SINGLE_DOWNLOADS;
}

/** Record one free single-file download. Call only for non-Pro users. */
export function recordFreeSingle(tool: ExtractTool): void {
  if (typeof window === "undefined") return;
  if (hasLocalDayPass()) return;
  try {
    const list = readTimestamps(tool);
    list.push(Date.now());
    localStorage.setItem(KEY_PREFIX + tool, JSON.stringify(list));
  } catch {
    /* storage off: fail open */
  }
}
