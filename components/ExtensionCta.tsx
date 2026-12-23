"use client";

import { useEffect, useState } from "react";

// TODO: swap for the real Chrome Web Store listing URL once approved.
const STORE_URL = "https://chromewebstore.google.com/detail/hjapemceemgeefiojpngmnpblokkacgd";

function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0A0A0A" />
      <g fill="#fff">
        <rect x="8" y="6" width="4" height="4" /><rect x="12" y="6" width="4" height="4" /><rect x="16" y="6" width="4" height="4" /><rect x="20" y="6" width="4" height="4" />
        <rect x="8" y="10" width="4" height="4" />
        <rect x="8" y="14" width="4" height="4" /><rect x="12" y="14" width="4" height="4" /><rect x="16" y="14" width="4" height="4" /><rect x="20" y="14" width="4" height="4" />
        <rect x="20" y="18" width="4" height="4" />
        <rect x="8" y="22" width="4" height="4" /><rect x="12" y="22" width="4" height="4" /><rect x="16" y="22" width="4" height="4" /><rect x="20" y="22" width="4" height="4" />
      </g>
    </svg>
  );
}

/**
 * Extension promo. Two variants:
 *  - "bar": slim dismissible strip, site-wide, high visibility
 *  - "card": a card for the bottom of tool pages, high-intent, non-intrusive
 */
export default function ExtensionCta({ variant = "card", forcePreview = false }: { variant?: "bar" | "card"; forcePreview?: boolean }) {
  const [show, setShow] = useState(forcePreview);
  useEffect(() => {
    if (forcePreview) return;
    try {
      if (localStorage.getItem("sp-ext-cta-dismissed") !== "1") setShow(true);
    } catch { setShow(true); }
  }, [forcePreview]);

  function dismiss() {
    setShow(false);
    try { localStorage.setItem("sp-ext-cta-dismissed", "1"); } catch {}
  }

  if (!show) return null;

  if (variant === "bar") {
    return (
      <div className="w-full bg-ink text-white">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-center gap-x-3 gap-y-1.5 text-sm flex-wrap">
          <span className="inline-flex items-center gap-2">
            <Mark size={17} />
            <span><b className="font-semibold">New</b> — SammaPix for Chrome: grab, compress &amp; clean images on any page.</span>
          </span>
          <a href={STORE_URL} target="_blank" rel="noopener" className="inline-flex items-center rounded-md bg-white text-ink font-semibold px-3 py-1.5 text-xs hover:bg-[#f0f0f0] transition-colors">
            Add to Chrome — free →
          </a>
          <button onClick={dismiss} aria-label="Dismiss" className="ml-1 text-white/60 hover:text-white text-lg leading-none">×</button>
        </div>
      </div>
    );
  }

  // card
  return (
    <div className="relative rounded-2xl border border-hair bg-paper p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 overflow-hidden">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.14),transparent)] pointer-events-none" aria-hidden="true" />
      <div className="flex-none inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white border border-hair">
        <Mark size={26} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-base font-semibold text-ink">Get SammaPix for Chrome</h3>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-ink bg-[#F5F3FF] px-2 py-0.5 rounded-full">Free</span>
        </div>
        <p className="mt-1 text-sm text-grey">
          The whole toolbox in your side panel — plus grab every image from any page in bulk.
        </p>
      </div>
      <a href={STORE_URL} target="_blank" rel="noopener" className="flex-none inline-flex items-center justify-center rounded-lg bg-ink text-white font-medium px-4 py-2.5 text-sm hover:opacity-90 transition-opacity">
        Add to Chrome →
      </a>
      <button onClick={dismiss} aria-label="Dismiss" className="absolute top-3 right-3 text-grey/70 hover:text-grey text-lg leading-none sm:static sm:ml-1">×</button>
    </div>
  );
}
