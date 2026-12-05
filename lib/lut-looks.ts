/**
 * SammaPix Cinematic Looks — owned, parametric color-grade LUT generator.
 *
 * Every look here is defined by our OWN grading parameters and baked into a
 * standard 3D LUT (the same `Lut3D` shape the reference-extraction engine
 * produces). Nothing is copied or redistributed from third-party LUT packs,
 * so there is no licensing risk: these looks are ours.
 *
 * The grade chain per input color (all in [0,1]):
 *   1. White balance (temperature / tint)
 *   2. Lift / Gamma / Gain  (shadows / mids / highlights brightness, per channel)
 *   3. Contrast around a filmic pivot
 *   4. Saturation (toward Rec.709 luma)
 *   5. Split-toning (color into shadows + highlights by luma)
 *
 * Pure math, deterministic, runs in a few milliseconds, no AI, no network.
 * A chatbot cannot produce a .cube LUT a colorist can drop into DaVinci; this can.
 */

import type { Lut3D } from "./lut-engine";

// ── Look parameters ────────────────────────────────────────────────────────

export interface LookParams {
  /** White balance. temp: <0 cooler (blue), >0 warmer (orange). range ~[-0.15,0.15] */
  temp: number;
  /** Tint. <0 green, >0 magenta. range ~[-0.15,0.15] */
  tint: number;
  /** Lift (raise/crush shadows), per channel, added scaled by (1-x). ~[-0.1,0.15] */
  lift: [number, number, number];
  /** Gamma (midtone brightness), per channel. 1 = neutral, >1 brighter mids. ~[0.8,1.25] */
  gamma: [number, number, number];
  /** Gain (highlight multiplier), per channel. 1 = neutral. ~[0.85,1.2] */
  gain: [number, number, number];
  /** Contrast around pivot. 1 = none, >1 punchier. ~[0.9,1.35] */
  contrast: number;
  /** Saturation. 1 = none, 0 = grayscale, >1 more saturated. ~[0,1.4] */
  saturation: number;
  /** Shadow tint color [r,g,b] in 0..1, mixed into shadows. */
  shadowColor: [number, number, number];
  /** Strength of shadow tint. ~[0,0.25] */
  shadowStrength: number;
  /** Highlight tint color [r,g,b] in 0..1, mixed into highlights. */
  highlightColor: [number, number, number];
  /** Strength of highlight tint. ~[0,0.25] */
  highlightStrength: number;
}

const PIVOT = 0.435; // filmic mid-grey pivot for contrast

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/** Rec.709 luminance of a linear-ish [0,1] color. */
function luma(r: number, g: number, b: number): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Grade a single input color (r,g,b in [0,1]) through the full chain.
 * Returns the graded [r,g,b], each in [0,1].
 */
export function gradeColor(
  r: number,
  g: number,
  b: number,
  p: LookParams
): [number, number, number] {
  // 1. White balance — temp pushes red up / blue down (warm) or vice-versa,
  //    tint trades green vs magenta.
  r = clamp01(r + p.temp * 0.5 - p.tint * 0.25);
  g = clamp01(g + p.tint * 0.5);
  b = clamp01(b - p.temp * 0.5 - p.tint * 0.25);

  // 2. Lift / Gamma / Gain per channel.
  const ch: [number, number, number] = [r, g, b];
  for (let i = 0; i < 3; i++) {
    let x = ch[i];
    // Gain: multiply (affects highlights most)
    x = x * p.gain[i];
    // Lift: raise shadows — add lift scaled by how dark the pixel is
    x = x + p.lift[i] * (1 - x);
    x = clamp01(x);
    // Gamma: midtone curve
    if (p.gamma[i] !== 1) x = Math.pow(x, 1 / p.gamma[i]);
    ch[i] = clamp01(x);
  }
  r = ch[0];
  g = ch[1];
  b = ch[2];

  // 3. Contrast around filmic pivot.
  if (p.contrast !== 1) {
    r = clamp01((r - PIVOT) * p.contrast + PIVOT);
    g = clamp01((g - PIVOT) * p.contrast + PIVOT);
    b = clamp01((b - PIVOT) * p.contrast + PIVOT);
  }

  // 4. Saturation toward luma.
  if (p.saturation !== 1) {
    const l = luma(r, g, b);
    r = clamp01(l + (r - l) * p.saturation);
    g = clamp01(l + (g - l) * p.saturation);
    b = clamp01(l + (b - l) * p.saturation);
  }

  // 5. Split-toning: shadows get shadowColor (weighted by darkness),
  //    highlights get highlightColor (weighted by brightness).
  const l = luma(r, g, b);
  const shadowW = (1 - l) * (1 - l) * p.shadowStrength;
  const highW = l * l * p.highlightStrength;
  r = clamp01(r + (p.shadowColor[0] - 0.5) * 2 * shadowW + (p.highlightColor[0] - 0.5) * 2 * highW);
  g = clamp01(g + (p.shadowColor[1] - 0.5) * 2 * shadowW + (p.highlightColor[1] - 0.5) * 2 * highW);
  b = clamp01(b + (p.shadowColor[2] - 0.5) * 2 * shadowW + (p.highlightColor[2] - 0.5) * 2 * highW);

  return [r, g, b];
}

/**
 * Bake a look into a 3D LUT compatible with the extraction engine
 * (same index layout: (bi*size*size + gi*size + ri) * 3).
 */
export function generateLookLut(
  params: LookParams,
  title: string,
  size: number = 33
): Lut3D {
  const data = new Float32Array(size * size * size * 3);
  const denom = size - 1;
  for (let bi = 0; bi < size; bi++) {
    const bIn = bi / denom;
    for (let gi = 0; gi < size; gi++) {
      const gIn = gi / denom;
      for (let ri = 0; ri < size; ri++) {
        const rIn = ri / denom;
        const [ro, go, bo] = gradeColor(rIn, gIn, bIn, params);
        const out = (bi * size * size + gi * size + ri) * 3;
        data[out] = ro;
        data[out + 1] = go;
        data[out + 2] = bo;
      }
    }
  }
  return { size, data, title };
}

// ── The curated look library (all our own) ───────────────────────────────────

export interface CinematicLook {
  id: string;
  name: string;
  /** Grouping shown in the UI. */
  category: "Cinematic" | "Film" | "Mood" | "Clean";
  params: LookParams;
}

/** Neutral identity used as the base for small variations. */
const NEUTRAL: LookParams = {
  temp: 0,
  tint: 0,
  lift: [0, 0, 0],
  gamma: [1, 1, 1],
  gain: [1, 1, 1],
  contrast: 1,
  saturation: 1,
  shadowColor: [0.5, 0.5, 0.5],
  shadowStrength: 0,
  highlightColor: [0.5, 0.5, 0.5],
  highlightStrength: 0,
};

export const CINEMATIC_LOOKS: CinematicLook[] = [
  {
    id: "teal-orange",
    name: "Teal & Orange",
    category: "Cinematic",
    params: {
      ...NEUTRAL,
      contrast: 1.18,
      saturation: 1.15,
      shadowColor: [0.15, 0.55, 0.62], // teal
      shadowStrength: 0.22,
      highlightColor: [0.95, 0.68, 0.38], // orange
      highlightStrength: 0.2,
    },
  },
  {
    id: "cinematic-cold",
    name: "Cinematic Cold",
    category: "Cinematic",
    params: {
      ...NEUTRAL,
      temp: -0.07,
      lift: [0.0, 0.015, 0.04],
      contrast: 1.18,
      saturation: 1.0,
      shadowColor: [0.18, 0.4, 0.68],
      shadowStrength: 0.2,
    },
  },
  {
    id: "cinematic-warm",
    name: "Cinematic Warm",
    category: "Cinematic",
    params: {
      ...NEUTRAL,
      temp: 0.08,
      gain: [1.05, 1.0, 0.92],
      contrast: 1.1,
      saturation: 1.08,
      highlightColor: [0.98, 0.72, 0.45],
      highlightStrength: 0.18,
    },
  },
  {
    id: "blockbuster",
    name: "Blockbuster",
    category: "Cinematic",
    params: {
      ...NEUTRAL,
      contrast: 1.28,
      saturation: 1.2,
      gamma: [1.0, 0.98, 0.95],
      shadowColor: [0.1, 0.45, 0.6],
      shadowStrength: 0.2,
      highlightColor: [1.0, 0.7, 0.4],
      highlightStrength: 0.22,
    },
  },
  {
    id: "kodak-gold",
    name: "Kodak Gold",
    category: "Film",
    params: {
      ...NEUTRAL,
      temp: 0.06,
      lift: [0.03, 0.015, 0.0],
      gamma: [1.02, 1.0, 0.96],
      contrast: 0.98,
      saturation: 1.1,
      highlightColor: [0.98, 0.82, 0.5],
      highlightStrength: 0.14,
    },
  },
  {
    id: "portra",
    name: "Portra Soft",
    category: "Film",
    params: {
      ...NEUTRAL,
      temp: 0.04,
      lift: [0.04, 0.03, 0.03],
      contrast: 0.92,
      saturation: 0.95,
      highlightColor: [0.96, 0.8, 0.62],
      highlightStrength: 0.1,
    },
  },
  {
    id: "faded-vintage",
    name: "Faded Vintage",
    category: "Film",
    params: {
      ...NEUTRAL,
      lift: [0.08, 0.07, 0.06],
      contrast: 0.85,
      saturation: 0.82,
      temp: 0.03,
      shadowColor: [0.55, 0.5, 0.42],
      shadowStrength: 0.12,
    },
  },
  {
    id: "bleach-bypass",
    name: "Bleach Bypass",
    category: "Mood",
    params: {
      ...NEUTRAL,
      contrast: 1.32,
      saturation: 0.55,
      gamma: [0.95, 0.95, 0.95],
      temp: -0.03,
    },
  },
  {
    id: "noir",
    name: "Noir",
    category: "Mood",
    params: {
      ...NEUTRAL,
      saturation: 0,
      contrast: 1.3,
      gamma: [0.95, 0.95, 0.95],
      shadowColor: [0.42, 0.46, 0.6],
      shadowStrength: 0.1,
    },
  },
  {
    id: "moody-green",
    name: "Moody Green",
    category: "Mood",
    params: {
      ...NEUTRAL,
      tint: -0.07,
      contrast: 1.15,
      saturation: 0.95,
      shadowColor: [0.3, 0.5, 0.38],
      shadowStrength: 0.2,
    },
  },
  {
    id: "night-blue",
    name: "Night Blue",
    category: "Mood",
    params: {
      ...NEUTRAL,
      temp: -0.12,
      gamma: [0.95, 0.98, 1.05],
      contrast: 1.15,
      saturation: 0.9,
      shadowColor: [0.12, 0.25, 0.55],
      shadowStrength: 0.24,
    },
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    category: "Mood",
    params: {
      ...NEUTRAL,
      temp: 0.055,
      gain: [1.04, 1.0, 0.93],
      contrast: 1.06,
      saturation: 1.06,
      highlightColor: [1.0, 0.78, 0.5],
      highlightStrength: 0.15,
    },
  },
  {
    id: "crisp-clean",
    name: "Crisp Clean",
    category: "Clean",
    params: {
      ...NEUTRAL,
      contrast: 1.12,
      saturation: 1.08,
      gamma: [1.0, 1.0, 1.0],
    },
  },
  {
    id: "pastel-soft",
    name: "Pastel Soft",
    category: "Clean",
    params: {
      ...NEUTRAL,
      lift: [0.06, 0.06, 0.07],
      contrast: 0.88,
      saturation: 0.9,
      temp: 0.02,
      highlightColor: [0.95, 0.9, 0.95],
      highlightStrength: 0.08,
    },
  },
];
