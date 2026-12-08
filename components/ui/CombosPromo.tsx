"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Layers, X, ArrowRight } from "lucide-react";
import { COMBO_SLUGS } from "@/lib/combos";

/**
 * CombosPromo — a small, dismissible nudge (not an intrusive popup) that invites
 * people to try the one-click combos. Bottom-left, slides up after a few seconds,
 * dismiss forever via localStorage. Hidden where it would be noise: dashboard,
 * the /combos hub, the combo pages themselves, and auth.
 */

const LS_KEY = "sammapix-combos-promo-dismissed";
const COMBO_PATHS = new Set(COMBO_SLUGS.map((s) => `/tools/${s}`));

export default function CombosPromo() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  const hiddenHere =
    !pathname ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/auth") ||
    pathname === "/combos" ||
    COMBO_PATHS.has(pathname);

  useEffect(() => {
    if (hiddenHere) {
      setShow(false);
      return;
    }
    if (typeof window === "undefined") return;
    if (localStorage.getItem(LS_KEY)) return;
    // Show after a short dwell, OR immediately at the download moment — when the
    // user just got their file (highest intent). lib/zip.ts fires this event.
    const t = setTimeout(() => setShow(true), 8000);
    const onDownloaded = () => setShow(true);
    window.addEventListener("sx:file-downloaded", onDownloaded);
    return () => {
      clearTimeout(t);
      window.removeEventListener("sx:file-downloaded", onDownloaded);
    };
  }, [hiddenHere]);

  const dismiss = () => {
    try {
      localStorage.setItem(LS_KEY, "1");
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  if (!show || hiddenHere) return null;

  return (
    <div
      className="hidden sm:block fixed bottom-4 left-4 z-40 max-w-[300px] rounded-xl border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#1A1A1A] shadow-lg p-3.5"
      style={{ animation: "combosPromoIn 0.4s cubic-bezier(0.32,0.72,0,1)" }}
      role="complementary"
      aria-label="Try one-click combos"
    >
      <style>{`@keyframes combosPromoIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <button
        onClick={dismiss}
        className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded text-[#A3A3A3] hover:text-[#171717] dark:hover:text-[#E5E5E5] hover:bg-[#F5F5F5] dark:hover:bg-[#252525] transition-colors"
        aria-label="Dismiss"
      >
        <X className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
      <div className="flex items-center gap-1.5 mb-1">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#6366F1]/12">
          <Layers className="h-3 w-3 text-[#6366F1]" strokeWidth={2} />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6366F1]">New</span>
      </div>
      <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] leading-snug mb-0.5">
        One-click combos
      </p>
      <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-snug mb-2.5">
        Resize + compress + convert, crop for Instagram, round profile pics — all in one pass. Free, in your browser.
      </p>
      <Link
        onClick={dismiss}
        href="/combos"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6366F1] hover:underline"
      >
        See the combos <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
      </Link>
    </div>
  );
}
