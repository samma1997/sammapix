"use client";

/**
 * Hides AdSense units on the pages that actually sell Day Passes.
 *
 * Why: GA4 (23 nov – 20 dic 2026) — the Day Pass offer was seen by 3,136 users
 * and clicked by ~1.5%. On these pages ads compete with the one action that pays
 * (AdSense made ~€18/month on the whole site, a Day Pass is $2.99). So on money
 * pages the only ask is the Day Pass. Every other /tools page keeps its ads.
 */

import { usePathname } from "next/navigation";

// Tools that drive Day Pass revenue (archive extractors, ZIP, color-match, remove-bg).
export const MONEY_TOOL_PATHS = [
  "/tools/unrar",
  "/tools/rar-to-zip",
  "/tools/open-7z",
  "/tools/7z-to-zip",
  "/tools/apk-extractor",
  "/tools/ipa-extractor",
  "/tools/iso-extractor",
  "/tools/minecraft-extractor",
  "/tools/extract-jar",
  "/tools/tar-gz",
  "/tools/tar-to-zip",
  "/tools/zip-creator",
  "/tools/color-match",
  "/tools/remove-bg",
];

export function isMoneyPage(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const p = pathname.replace(/^\/it(?=\/)/, "").replace(/\/$/, "");
  return MONEY_TOOL_PATHS.includes(p);
}

export default function MoneyPageAdGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isMoneyPage(pathname)) return null;
  return <>{children}</>;
}
