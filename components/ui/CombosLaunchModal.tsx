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
      style={{ background: "rgba(10,10,10,0.5)", backdropFilter: "blur(4px)", animation: "combosModalFade .25s cubic-bezier(.32,.72,0,1)" }}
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
        className="relative w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-[inset_0_0_0_1.5px_#0A0A0A,0_24px_60px_-20px_rgba(10,10,10,0.45)]"
        style={{ animation: "combosModalPop .35s cubic-bezier(0.32,0.72,0,1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={dismiss}
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-lime transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        {/* Animated node pipeline */}
        <div className="px-5 pt-14">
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
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-lime text-ink mb-3">
            <Sparkles className="h-3 w-3" strokeWidth={2} /> New
          </span>
          <h2 className="font-display text-2xl font-bold text-ink tracking-tight mb-1.5">
            28 one-click combos
          </h2>
          <p className="text-sm text-grey leading-relaxed mb-5 max-w-xs mx-auto">
            Resize, compress, crop for Instagram, round profile pics &mdash; chained into a single pass. Free, in your browser.
          </p>
          <Link
            href="/combos"
            onClick={dismiss}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-ink text-white hover:bg-lime hover:text-ink transition-colors"
          >
            See the combos <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
          <button onClick={dismiss} className="block mx-auto mt-3 font-mono text-xs text-grey hover:text-ink transition-colors">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
