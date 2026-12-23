"use client";

import React, { useState, useCallback, useRef } from "react";
import Link from "next/link";
import FreeSignupAdBar from "@/components/ads/FreeSignupAdBar";
import { trackEvent } from "@/lib/analytics";

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId = "ratio-to-px" | "px-to-ratio" | "resize";

interface RatioPreset {
  label: string;
  w: number;
  h: number;
  cropSlug?: string;
}

// ─── Ratio data ───────────────────────────────────────────────────────────────

const RATIOS: { label: string; w: number; h: number; cropSlug?: string; presets: { label: string; w: number; h: number }[] }[] = [
  {
    label: "9:16",
    w: 9,
    h: 16,
    cropSlug: "9-16",
    presets: [
      { label: "720 × 1280", w: 720,  h: 1280 },
      { label: "1080 × 1920", w: 1080, h: 1920 },
      { label: "1440 × 2560", w: 1440, h: 2560 },
    ],
  },
  {
    label: "16:9",
    w: 16,
    h: 9,
    cropSlug: "16-9",
    presets: [
      { label: "1280 × 720",   w: 1280, h: 720  },
      { label: "1920 × 1080",  w: 1920, h: 1080 },
      { label: "3840 × 2160",  w: 3840, h: 2160 },
    ],
  },
  {
    label: "1:1",
    w: 1,
    h: 1,
    cropSlug: "1-1",
    presets: [
      { label: "720 × 720",   w: 720,  h: 720  },
      { label: "1080 × 1080", w: 1080, h: 1080 },
      { label: "3000 × 3000", w: 3000, h: 3000 },
    ],
  },
  {
    label: "4:5",
    w: 4,
    h: 5,
    cropSlug: "4-5",
    presets: [
      { label: "864 × 1080",  w: 864,  h: 1080 },
      { label: "1080 × 1350", w: 1080, h: 1350 },
      { label: "1440 × 1800", w: 1440, h: 1800 },
    ],
  },
  {
    label: "4:3",
    w: 4,
    h: 3,
    cropSlug: "4-3",
    presets: [
      { label: "1024 × 768",  w: 1024, h: 768  },
      { label: "1920 × 1440", w: 1920, h: 1440 },
      { label: "2048 × 1536", w: 2048, h: 1536 },
    ],
  },
  {
    label: "3:4",
    w: 3,
    h: 4,
    cropSlug: "3-4",
    presets: [
      { label: "768 × 1024",  w: 768,  h: 1024 },
      { label: "1200 × 1600", w: 1200, h: 1600 },
      { label: "1536 × 2048", w: 1536, h: 2048 },
    ],
  },
  {
    label: "3:2",
    w: 3,
    h: 2,
    cropSlug: "3-2",
    presets: [
      { label: "1800 × 1200", w: 1800, h: 1200 },
      { label: "2400 × 1600", w: 2400, h: 1600 },
      { label: "6000 × 4000", w: 6000, h: 4000 },
    ],
  },
  {
    label: "2:3",
    w: 2,
    h: 3,
    cropSlug: "2-3",
    presets: [
      { label: "800 × 1200",  w: 800,  h: 1200 },
      { label: "1000 × 1500", w: 1000, h: 1500 },
      { label: "1200 × 1800", w: 1200, h: 1800 },
    ],
  },
  {
    label: "5:4",
    w: 5,
    h: 4,
    cropSlug: "5-4",
    presets: [
      { label: "1280 × 1024", w: 1280, h: 1024 },
      { label: "2500 × 2000", w: 2500, h: 2000 },
      { label: "3000 × 2400", w: 3000, h: 2400 },
    ],
  },
  {
    label: "21:9",
    w: 21,
    h: 9,
    cropSlug: "21-9",
    presets: [
      { label: "2560 × 1080", w: 2560, h: 1080 },
      { label: "3440 × 1440", w: 3440, h: 1440 },
      { label: "5120 × 2160", w: 5120, h: 2160 },
    ],
  },
  {
    label: "2:1",
    w: 2,
    h: 1,
    cropSlug: "2-1",
    presets: [
      { label: "1200 × 600",  w: 1200, h: 600  },
      { label: "2000 × 1000", w: 2000, h: 1000 },
      { label: "2400 × 1200", w: 2400, h: 1200 },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function simplifyRatio(w: number, h: number): string {
  if (!w || !h) return "";
  const g = gcd(Math.round(w), Math.round(h));
  return `${Math.round(w) / g}:${Math.round(h) / g}`;
}

function copyToClipboard(text: string, setCopied: (v: boolean) => void) {
  navigator.clipboard.writeText(text).then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  });
}

// ─── Tab bar ──────────────────────────────────────────────────────────────────

const TABS: { id: TabId; label: string }[] = [
  { id: "ratio-to-px", label: "Ratio to pixels" },
  { id: "px-to-ratio", label: "Pixels to ratio" },
  { id: "resize",      label: "Resize ratio" },
];

// ─── RatioToPx tab ────────────────────────────────────────────────────────────

function RatioToPxTab({ initialRatio }: { initialRatio?: string }) {
  const first = RATIOS.find((r) => r.label === initialRatio) ?? RATIOS[0];
  const [selectedRatio, setSelectedRatio] = useState(first);
  const [widthInput,  setWidthInput]  = useState(initialRatio ? String(first.presets[1].w) : "1080");
  const [heightInput, setHeightInput] = useState("");
  const [lastChanged, setLastChanged] = useState<"width" | "height">("width");
  const [copied, setCopied] = useState(false);

  const computedWidth  = lastChanged === "height" && heightInput
    ? Math.round((Number(heightInput) * selectedRatio.w) / selectedRatio.h)
    : Number(widthInput) || 0;

  const computedHeight = lastChanged === "width" && widthInput
    ? Math.round((Number(widthInput) * selectedRatio.h) / selectedRatio.w)
    : Number(heightInput) || 0;

  const resultW = lastChanged === "width"  ? computedWidth  : Number(widthInput)  || 0;
  const resultH = lastChanged === "height" ? computedHeight : Number(heightInput) || 0;
  const finalW  = lastChanged === "width"  ? resultW : computedWidth;
  const finalH  = lastChanged === "height" ? resultH : computedHeight;

  const resultText = finalW && finalH ? `${finalW} × ${finalH} px` : "";

  function handleWidthChange(val: string) {
    setWidthInput(val);
    setLastChanged("width");
  }
  function handleHeightChange(val: string) {
    setHeightInput(val);
    setLastChanged("height");
  }
  function handlePreset(preset: { w: number; h: number }) {
    setWidthInput(String(preset.w));
    setHeightInput(String(preset.h));
    setLastChanged("width");
  }
  function handleRatioChange(label: string) {
    const r = RATIOS.find((x) => x.label === label);
    if (r) {
      setSelectedRatio(r);
      setWidthInput(lastChanged === "height" ? widthInput : widthInput);
    }
  }
  function handleCalculate() {
    if (!finalW || !finalH) return;
    try {
      trackEvent("aspect_ratio_calculated", { mode: "ratio-to-px", ratio: selectedRatio.label, width: finalW, height: finalH });
    } catch {}
  }

  return (
    <div className="space-y-5">
      {/* Split hero: left = inputs, right = result */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Left: inputs */}
        <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6 space-y-4">
          {/* Ratio selector */}
          <div>
            <label className="block text-[13px] font-bold text-ink mb-1.5">
              Aspect ratio
            </label>
            <select
              value={selectedRatio.label}
              onChange={(e) => handleRatioChange(e.target.value)}
              className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
            >
              {RATIOS.map((r) => (
                <option key={r.label} value={r.label}>{r.label}</option>
              ))}
            </select>
          </div>

          {/* Width */}
          <div>
            <label className="block text-[13px] font-bold text-ink mb-1.5">
              Width (px)
            </label>
            <input
              type="number"
              min="1"
              value={widthInput}
              onChange={(e) => handleWidthChange(e.target.value)}
              onBlur={handleCalculate}
              placeholder="e.g. 1080"
              className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>

          {/* OR divider */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-hair" />
            <span className="text-xs text-grey">or enter height</span>
            <div className="flex-1 h-px bg-hair" />
          </div>

          {/* Height */}
          <div>
            <label className="block text-[13px] font-bold text-ink mb-1.5">
              Height (px)
            </label>
            <input
              type="number"
              min="1"
              value={heightInput}
              onChange={(e) => handleHeightChange(e.target.value)}
              onBlur={handleCalculate}
              placeholder="e.g. 1920"
              className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>

          {/* Common presets */}
          <div>
            <p className="text-[13px] font-bold text-ink mb-2">
              Common sizes for {selectedRatio.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedRatio.presets.map((p) => (
                <button
                  key={p.label}
                  onClick={() => handlePreset(p)}
                  className="rounded-full bg-white px-3 py-1.5 text-[13px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: result */}
        <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6 flex flex-col">
          <p className="text-[13px] font-bold text-ink mb-3">Result</p>

          {finalW && finalH ? (
            <>
              {/* Big result */}
              <div className="flex-1 flex flex-col items-center justify-center py-4">
                <div
                  className="mb-4 border-2 border-ink"
                  style={{
                    aspectRatio: `${selectedRatio.w}/${selectedRatio.h}`,
                    [selectedRatio.w >= selectedRatio.h ? "width" : "height"]: "72px",
                    background: "#CCFF4D",
                  }}
                />
                <p className="font-display text-3xl md:text-[44px] leading-none font-bold tracking-[-0.04em] text-ink tabular-nums text-center">
                  {finalW} <span className="text-grey font-normal">x</span> {finalH}
                </p>
                <p className="text-sm text-grey mt-1">pixels ({selectedRatio.label})</p>
              </div>

              {/* Copy button */}
              <button
                onClick={() => copyToClipboard(`${finalW}x${finalH}`, setCopied)}
                className="mt-3 w-full h-12 rounded-xl bg-white text-[15px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
              >
                {copied ? "Copied!" : `Copy ${finalW}x${finalH}`}
              </button>

              {/* CTAs */}
              <div className="mt-3 space-y-2">
                {selectedRatio.cropSlug && (
                  <Link
                    href={`/crop/${selectedRatio.cropSlug}`}
                    className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-ink text-[15px] font-bold text-white transition-colors duration-150 hover:bg-lime hover:text-ink"
                  >
                    Crop image to {selectedRatio.label}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Link>
                )}
                <Link
                  href="/tools/resizepack"
                  className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-white text-[15px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
                >
                  Resize to {finalW}x{finalH}
                </Link>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
              <div className="w-14 h-10 rounded-md border-2 border-dashed border-ink mb-3" />
              <p className="text-sm text-grey">
                Enter a width or height to see the result
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PxToRatio tab ────────────────────────────────────────────────────────────

function PxToRatioTab() {
  const [width,  setWidth]  = useState("1920");
  const [height, setHeight] = useState("1080");
  const [copied, setCopied] = useState(false);

  const w = Number(width)  || 0;
  const h = Number(height) || 0;
  const ratio = w && h ? simplifyRatio(w, h) : "";
  const decimal = w && h ? (w / h).toFixed(3) : "";

  // Find closest named ratio
  const closestNamed = ratio
    ? RATIOS.find((r) => simplifyRatio(r.w, r.h) === ratio)
    : null;

  function handleCalculate() {
    if (!w || !h) return;
    try {
      trackEvent("aspect_ratio_calculated", { mode: "px-to-ratio", width: w, height: h, ratio });
    } catch {}
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Left: inputs */}
      <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6 space-y-4">
        <div>
          <label className="block text-[13px] font-bold text-ink mb-1.5">
            Width (px)
          </label>
          <input
            type="number"
            min="1"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            onBlur={handleCalculate}
            placeholder="e.g. 1920"
            className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
          />
        </div>
        <div>
          <label className="block text-[13px] font-bold text-ink mb-1.5">
            Height (px)
          </label>
          <input
            type="number"
            min="1"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            onBlur={handleCalculate}
            placeholder="e.g. 1080"
            className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
          />
        </div>
        <p className="text-xs text-grey">
          The ratio is simplified using the greatest common divisor (GCD) of width and height.
        </p>
      </div>

      {/* Right: result */}
      <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6 flex flex-col">
        <p className="text-[13px] font-bold text-ink mb-3">Result</p>

        {ratio ? (
          <>
            <div className="flex-1 flex flex-col items-center justify-center py-4">
              <p className="font-display text-5xl md:text-[64px] leading-none font-bold tracking-[-0.05em] text-ink text-center mb-2">
                {ratio}
              </p>
              <p className="text-sm text-grey">= {decimal}:1</p>
              {closestNamed && (
                <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lime/50 text-ink text-xs font-medium">
                  Standard ratio: {closestNamed.label}
                </span>
              )}
            </div>

            <button
              onClick={() => copyToClipboard(ratio, setCopied)}
              className="mt-3 w-full h-12 rounded-xl bg-white text-[15px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              {copied ? "Copied!" : `Copy ${ratio}`}
            </button>

            {closestNamed?.cropSlug && (
              <Link
                href={`/crop/${closestNamed.cropSlug}`}
                className="mt-2 flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-ink text-[15px] font-bold text-white transition-colors duration-150 hover:bg-lime hover:text-ink"
              >
                Crop image to {closestNamed.label}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            )}
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
            <p className="text-sm text-grey">
              Enter width and height to compute the ratio
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Resize tab ───────────────────────────────────────────────────────────────

function ResizeTab() {
  const [origW,  setOrigW]  = useState("1920");
  const [origH,  setOrigH]  = useState("1080");
  const [newW,   setNewW]   = useState("1280");
  const [newH,   setNewH]   = useState("");
  const [lastResizeChanged, setLastResizeChanged] = useState<"width" | "height">("width");
  const [copied, setCopied] = useState(false);

  const ow = Number(origW) || 0;
  const oh = Number(origH) || 0;
  const nw = Number(newW)  || 0;
  const nh = Number(newH)  || 0;

  const computedNewH = lastResizeChanged === "width" && nw && ow && oh
    ? Math.round((nw * oh) / ow)
    : 0;
  const computedNewW = lastResizeChanged === "height" && nh && ow && oh
    ? Math.round((nh * ow) / oh)
    : 0;

  const finalNewW = lastResizeChanged === "width"  ? nw : computedNewW;
  const finalNewH = lastResizeChanged === "height" ? nh : computedNewH;

  const resultText = finalNewW && finalNewH ? `${finalNewW} × ${finalNewH} px` : "";

  function handleCalculate() {
    if (!finalNewW || !finalNewH) return;
    try {
      trackEvent("aspect_ratio_calculated", { mode: "resize", origW: ow, origH: oh, newW: finalNewW, newH: finalNewH });
    } catch {}
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Left: inputs */}
      <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Original size</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[13px] font-bold text-ink mb-1.5">Width</label>
            <input
              type="number" min="1" value={origW}
              onChange={(e) => setOrigW(e.target.value)}
              placeholder="1920"
              className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>
          <div>
            <label className="block text-[13px] font-bold text-ink mb-1.5">Height</label>
            <input
              type="number" min="1" value={origH}
              onChange={(e) => setOrigH(e.target.value)}
              placeholder="1080"
              className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>
        </div>

        <div className="h-px bg-hair" />

        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">New size (enter one)</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[13px] font-bold text-ink mb-1.5">New width</label>
            <input
              type="number" min="1" value={newW}
              onChange={(e) => { setNewW(e.target.value); setLastResizeChanged("width"); }}
              onBlur={handleCalculate}
              placeholder="1280"
              className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>
          <div>
            <label className="block text-[13px] font-bold text-ink mb-1.5">New height</label>
            <input
              type="number" min="1" value={newH}
              onChange={(e) => { setNewH(e.target.value); setLastResizeChanged("height"); }}
              onBlur={handleCalculate}
              placeholder="720"
              className="w-full h-12 rounded-xl border-[1.5px] border-ink bg-white px-3.5 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>
        </div>
      </div>

      {/* Right: result */}
      <div className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-6 flex flex-col">
        <p className="text-[13px] font-bold text-ink mb-3">Result</p>

        {finalNewW && finalNewH ? (
          <>
            <div className="flex-1 flex flex-col items-center justify-center py-4 text-center">
              <p className="text-xs text-grey mb-1">{ow} x {oh} scaled to</p>
              <p className="font-display text-3xl md:text-[44px] leading-none font-bold tracking-[-0.04em] text-ink tabular-nums">
                {finalNewW} <span className="text-grey font-normal">x</span> {finalNewH}
              </p>
              <p className="text-sm text-grey mt-1">px, same ratio</p>
              {ow && oh && (
                <p className="text-xs text-grey mt-1">({simplifyRatio(ow, oh)})</p>
              )}
            </div>

            <button
              onClick={() => copyToClipboard(`${finalNewW}x${finalNewH}`, setCopied)}
              className="mt-3 w-full h-12 rounded-xl bg-white text-[15px] font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              {copied ? "Copied!" : `Copy ${finalNewW}x${finalNewH}`}
            </button>
            <Link
              href="/tools/resizepack"
              className="mt-2 flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-ink text-[15px] font-bold text-white transition-colors duration-150 hover:bg-lime hover:text-ink"
            >
              Resize image to {finalNewW}x{finalNewH}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
            <p className="text-sm text-grey">
              Enter original size and one new dimension
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

/** `initialRatio` opens the calculator on that ratio; `wide` lets the page set the width. */
export default function AspectRatioClient({ initialRatio, wide }: { initialRatio?: string; wide?: boolean } = {}) {
  const [activeTab, setActiveTab] = useState<TabId>("ratio-to-px");

  return (
    <div className={wide ? "w-full" : "mx-auto w-full max-w-3xl px-4 pb-6 sm:px-6"}>
      <FreeSignupAdBar tool="aspect-ratio" />

      {/* Tab bar */}
      <div className="mb-5 mt-4 flex gap-1 rounded-xl bg-white p-1 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[40px] flex-1 rounded-lg px-2 py-2 text-[13px] font-bold transition-colors duration-150 sm:text-[15px] ${
              activeTab === tab.id
                ? "bg-ink text-white"
                : "text-grey hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "ratio-to-px" && <RatioToPxTab initialRatio={initialRatio} />}
      {activeTab === "px-to-ratio" && <PxToRatioTab />}
      {activeTab === "resize"      && <ResizeTab />}
    </div>
  );
}
