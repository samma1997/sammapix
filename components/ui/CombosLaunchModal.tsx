"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { X, ArrowRight, Sparkles } from "lucide-react";
import ComboFlowDemo from "@/components/tools/ComboFlowDemo";
import { COMBO_SLUGS } from "@/lib/combos";

/**
 * CombosLaunchModal — a visual, one-time announcement of the one-click combos,
 * shown to visitors with the animated node pipeline. DESKTOP ONLY on purpose:
 * a full-screen interstitial on mobile hurts SEO (Google's intrusive-interstitial
 * signal) and clashes with the cookie banner. Dismissible, shown once (localStorage).
 */

const LS_KEY = "sammapix-combos-modal-seen";
const COMBO_PATHS = new Set(COMBO_SLUGS.map((s) => `/tools/${s}`));

export default function CombosLaunchModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const hiddenHere =
    !pathname ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/auth") ||
    pathname === "/combos" ||
    COMBO_PATHS.has(pathname);

  useEffect(() => {
    if (hiddenHere) return;
    if (typeof window === "undefined") return;
    if (localStorage.getItem(LS_KEY)) return;
    const t = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(t);
  }, [hiddenHere]);

  const dismiss = () => {
    try { localStorage.setItem(LS_KEY, "1"); } catch { /* ignore */ }
    setOpen(false);
  };

  if (!open || hiddenHere) return null;

  return (
    <div
      className="hidden md:flex fixed inset-0 z-[60] items-center justify-center p-4"
      style={{ background: "rgba(10,10,15,0.55)", backdropFilter: "blur(3px)", animation: "combosModalFade .25s ease-out" }}
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label="New: one-click combos"
    >
      <style>{`
        @keyframes combosModalFade { from { opacity:0 } to { opacity:1 } }
        @keyframes combosModalPop { from { opacity:0; transform:translateY(12px) scale(.98) } to { opacity:1; transform:none } }
      `}</style>
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] shadow-2xl overflow-hidden"
        style={{ animation: "combosModalPop .35s cubic-bezier(0.32,0.72,0,1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={dismiss}
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-[#A3A3A3] hover:text-[#171717] dark:hover:text-[#E5E5E5] hover:bg-[#F5F5F5] dark:hover:bg-[#252525] transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        {/* Animated node pipeline */}
        <div className="px-5 pt-5">
          <ComboFlowDemo
            nodes={[
              { label: "Resize", icon: "resize" },
              { label: "Compress", icon: "compress" },
              { label: "WebP", icon: "webp" },
            ]}
            demoSrc="/demo/cull-italy.webp"
          />
        </div>

        {/* Copy */}
        <div className="px-6 pt-4 pb-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#6366F1]/12 text-[#4338CA] dark:text-[#A5B4FC] mb-3">
            <Sparkles className="h-3 w-3" strokeWidth={2} /> New
          </span>
          <h2 className="text-xl font-bold text-[#171717] dark:text-[#E5E5E5] tracking-tight mb-1.5">
            28 one-click combos
          </h2>
          <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-5 max-w-xs mx-auto">
            Resize, compress, crop for Instagram, round profile pics &mdash; chained into a single pass. Free, in your browser.
          </p>
          <Link
            href="/combos"
            onClick={dismiss}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors"
          >
            See the combos <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
          <button onClick={dismiss} className="block mx-auto mt-3 text-xs text-[#A3A3A3] hover:text-[#737373] transition-colors">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
