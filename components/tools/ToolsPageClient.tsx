"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ToolCard,
  IconCompress,
  IconWebP,
  IconPngToJpg,
  IconWebpToJpg,
  IconWebpToPng,
  IconSvgToPng,
  IconGifToMp4,
  IconIcoGenerator,
  IconPdfMerge,
  IconColorPicker,
  IconAIRename,
  IconEXIF,
  IconFilmLab,
  IconStampIt,
  IconCropRatio,
  IconTwinHunt,
  IconGeoSort,
  IconTravelMap,
  IconResizePack,
  IconCull,
  IconHEIC,
  IconRemoveBg,
  IconUpscale,
  IconPassportPhoto,
  IconJpgToPdf,
  IconJxl,
  IconUnrar,
  IconOpen7z,
  IconZipCreator,
  IconTarGz,
  IconRawConverter,
  IconBlurCensor,
  IconRedactPdf,
  IconCompressVideo,
  IconConvertVideo,
  IconVideoToGif,
  IconMuteVideo,
  IconResizeVideo,
  IconTrimVideo,
  IconExtractAudio,
  IconPdfCompress,
  IconPdfRotate,
  IconPdfUnlock,
  IconPdfPageNumbers,
  IconPdfProtect,
  IconRotateImage,
  IconFlipImage,
  IconAddBorder,
  IconRoundImage,
  IconAddText,
  IconImageToBase64,
  IconCollageMaker,
  IconRemovePdfPages,
  IconPdfWatermark,
  IconPdfSign,
  IconPdfOrganize,
  IconCropPdf,
  IconFlattenPdf,
  IconTxtToPdf,
  IconRarToZip,
  IconSevenZToZip,
  IconTarToZip,
  IconMinecraftExtractor,
  IconApkExtractor,
  IconIpaExtractor,
  IconIsoExtractor,
  IconBarcodeGenerator,
  IconQrCodeGenerator,
  IconQrCodeReader,
  IconBarcodeReader,
  IconHashGenerator,
  IconUrlEncodeDecode,
  IconPasswordGenerator,
  IconAiLabel,
  IconAvifToJpg,
  IconConvertToAvif,
  IconAiLabelVideo,
  IconJsonFormatter,
  Icon3dViewer,
  IconExtractJar,
  IconOpenGz,
  IconOpenXz,
  IconWordToPdf,
  IconOpenCab,
  IconAspectRatio,
  type ToolCardData,
} from "@/components/ui/ToolCard";
import { COMBOS } from "@/lib/combos";

// ─── Local icons ─────────────────────────────────────────────────────────────

const IconCombo: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="5" y="19" width="11" height="10" rx="2" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.25" />
    <rect x="18.5" y="19" width="11" height="10" rx="2" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.25" />
    <rect x="32" y="19" width="11" height="10" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25" />
    <path d="M16 24 H18.5 M29.5 24 H32" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="24" r="1.4" fill={accent} />
    <circle cx="32" cy="24" r="1.4" fill={accent} />
  </svg>
);

const IconAltText: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes alt-pulse {
        0%, 100% { opacity: 0.5; transform: scale(0.95); }
        50%       { opacity: 1; transform: scale(1); }
      }
      .alt-img    { transform-origin: 13px 20px; animation: alt-pulse 2s ease-in-out infinite; }
      .alt-cursor { animation: alt-pulse 0.9s step-end infinite; }
    `}</style>
    <g className="alt-img">
      <rect x="2" y="8" width="22" height="18" rx="2.5" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5"/>
      <circle cx="8" cy="14" r="2.5" fill={accent} fillOpacity="0.5"/>
      <path d="M2 22 L9 16 L14 20 L18 16 L24 22" stroke={accent} strokeWidth="1.25" fill="none" strokeLinecap="round"/>
    </g>
    <rect x="4" y="30" width="40" height="12" rx="3" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text x="9" y="39" fontSize="6" fill={accent} fontWeight="700" fontFamily="monospace">alt=</text>
    <rect x="26" y="33" width="13" height="6" rx="1" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="0.75"/>
    <rect className="alt-cursor" x="27" y="34.5" width="1.25" height="3" rx="0.5" fill={accent}/>
  </svg>
);

const IconTranscribe: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes tr2-wave { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }
      @keyframes tr2-line { 0%, 100% { opacity: 0.3; transform: scaleX(0.6); } 50% { opacity: 1; transform: scaleX(1); } }
      .tr2-b1 { transform-origin: 8px 22px; animation: tr2-wave 1.2s ease-in-out 0s infinite; }
      .tr2-b2 { transform-origin: 12px 22px; animation: tr2-wave 1.2s ease-in-out 0.15s infinite; }
      .tr2-b3 { transform-origin: 16px 22px; animation: tr2-wave 1.2s ease-in-out 0.3s infinite; }
      .tr2-b4 { transform-origin: 20px 22px; animation: tr2-wave 1.2s ease-in-out 0.45s infinite; }
      .tr2-b5 { transform-origin: 24px 22px; animation: tr2-wave 1.2s ease-in-out 0.6s infinite; }
      .tr2-l1 { transform-origin: 28px 31px; animation: tr2-line 1.8s ease-in-out 0s infinite; }
      .tr2-l2 { transform-origin: 28px 36px; animation: tr2-line 1.8s ease-in-out 0.4s infinite; }
      .tr2-l3 { transform-origin: 28px 41px; animation: tr2-line 1.8s ease-in-out 0.8s infinite; }
    `}</style>
    <g className="tr2-b1"><rect x="6" y="18" width="3" height="8" rx="1.5" fill={accent} fillOpacity="0.6"/></g>
    <g className="tr2-b2"><rect x="11" y="15" width="3" height="14" rx="1.5" fill={accent} fillOpacity="0.8"/></g>
    <g className="tr2-b3"><rect x="16" y="12" width="3" height="20" rx="1.5" fill={accent}/></g>
    <g className="tr2-b4"><rect x="21" y="15" width="3" height="14" rx="1.5" fill={accent} fillOpacity="0.8"/></g>
    <g className="tr2-b5"><rect x="26" y="18" width="3" height="8" rx="1.5" fill={accent} fillOpacity="0.6"/></g>
    <path d="M33 22 L38 22 M35 19 L38 22 L35 25" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <g className="tr2-l1"><rect x="28" y="29" width="16" height="2.5" rx="1.25" fill={accent} fillOpacity="0.5"/></g>
    <g className="tr2-l2"><rect x="28" y="34" width="12" height="2.5" rx="1.25" fill={accent} fillOpacity="0.5"/></g>
    <g className="tr2-l3"><rect x="28" y="39" width="14" height="2.5" rx="1.25" fill={accent} fillOpacity="0.5"/></g>
  </svg>
);

const IconImageToText: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes itt-scan { 0%, 100% { transform: translateY(0); opacity: 0.3; } 50% { transform: translateY(16px); opacity: 1; } }
      .itt-scan { animation: itt-scan 2s ease-in-out infinite; }
    `}</style>
    <rect x="4" y="4" width="22" height="28" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.5"/>
    <circle cx="10" cy="12" r="3" fill={accent} fillOpacity="0.4"/>
    <path d="M4 24 L10 18 L16 22 L22 16 L26 20" stroke={accent} strokeWidth="1.25" fill="none" strokeLinecap="round"/>
    <path d="M30 8 L42 8 M30 14 L42 14 M30 20 L38 20 M30 26 L40 26" stroke={accent} strokeWidth="1.5" strokeLinecap="round" fillOpacity="0"/>
    <rect className="itt-scan" x="3" y="6" width="24" height="2" rx="1" fill={accent} fillOpacity="0.6"/>
  </svg>
);

// ─── Combo tool icons ─────────────────────────────────────────────────────────

const IconWebLift: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes wl-lift { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
      @keyframes wl-glow { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
      .wl-lift { animation: wl-lift 2s ease-in-out infinite; }
      .wl-glow { animation: wl-glow 2s ease-in-out infinite; }
    `}</style>
    <g className="wl-lift">
      <rect x="4" y="10" width="20" height="16" rx="2.5" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5"/>
      <rect x="7" y="13" width="8" height="5" rx="1" fill={accent} fillOpacity="0.25"/>
    </g>
    <path d="M26 18 L30 18 M28 16 L30 18 L28 20" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <g className="wl-glow">
      <rect x="32" y="12" width="14" height="12" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.25"/>
      <text x="39" y="20" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">.webp</text>
    </g>
    <path d="M24 30 L24 38 M20 34 L24 38 L28 34" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="14" y="39" width="20" height="6" rx="2" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="1"/>
    <text x="24" y="44" fontSize="4.5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">SEO</text>
  </svg>
);

const IconBlogDrop: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes bd-drop { 0%, 30% { transform: translateY(-6px); opacity: 0; } 60%, 100% { transform: translateY(0); opacity: 1; } }
      @keyframes bd-lines { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
      .bd-drop { animation: bd-drop 2.2s ease-out infinite; }
      .bd-l1 { animation: bd-lines 2s ease-in-out 0s infinite; }
      .bd-l2 { animation: bd-lines 2s ease-in-out 0.3s infinite; }
      .bd-l3 { animation: bd-lines 2s ease-in-out 0.6s infinite; }
    `}</style>
    <rect x="8" y="4" width="32" height="40" rx="3" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
    <g className="bd-drop">
      <rect x="12" y="8" width="24" height="14" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.25"/>
      <path d="M14 18 L20 14 L26 17 L34 12" stroke={accent} strokeWidth="1" fill="none" strokeLinecap="round"/>
    </g>
    <line className="bd-l1" x1="12" y1="27" x2="36" y2="27" stroke={accent} strokeWidth="1.25" strokeLinecap="round"/>
    <line className="bd-l2" x1="12" y1="31" x2="30" y2="31" stroke={accent} strokeWidth="1.25" strokeLinecap="round"/>
    <line className="bd-l3" x1="12" y1="35" x2="33" y2="35" stroke={accent} strokeWidth="1.25" strokeLinecap="round"/>
    <rect x="30" y="36" width="12" height="8" rx="2" fill={accent}/>
    <text x="36" y="42" fontSize="4.5" fill="white" textAnchor="middle" fontWeight="700" fontFamily="monospace">BLOG</text>
  </svg>
);

const IconBatchName: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes bn-count { 0%, 33% { opacity: 1; } 34%, 66% { opacity: 0.4; } 67%, 100% { opacity: 1; } }
      .bn-n1 { animation: bn-count 3s ease-in-out 0s infinite; }
      .bn-n2 { animation: bn-count 3s ease-in-out 1s infinite; }
      .bn-n3 { animation: bn-count 3s ease-in-out 2s infinite; }
    `}</style>
    <rect x="6" y="4" width="28" height="10" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text className="bn-n1" x="20" y="12" fontSize="6" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">001</text>
    <rect x="6" y="18" width="28" height="10" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text className="bn-n2" x="20" y="26" fontSize="6" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">002</text>
    <rect x="6" y="32" width="28" height="10" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text className="bn-n3" x="20" y="40" fontSize="6" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">003</text>
    <path d="M38 14 L42 14 M38 24 L42 24 M38 34 L42 34" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4"/>
    <path d="M40 10 L40 38" stroke={accent} strokeWidth="1" strokeLinecap="round" strokeOpacity="0.2"/>
  </svg>
);

const IconPdfToImage: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes pdf-flip {
        0%, 20%  { transform: translateX(0px); }
        50%       { transform: translateX(5px); }
        80%, 100%{ transform: translateX(0px); }
      }
      @keyframes pdf-img {
        0%, 30%  { opacity: 0; transform: scale(0.8); }
        55%, 88% { opacity: 1; transform: scale(1); }
        98%, 100%{ opacity: 0; transform: scale(0.8); }
      }
      .pdf-doc  { animation: pdf-flip 2.6s ease-in-out infinite; }
      .pdf-img  { transform-origin: 36px 30px; animation: pdf-img 2.6s cubic-bezier(0.34,1.4,0.64,1) infinite; }
    `}</style>
    <g className="pdf-doc">
      <rect x="4" y="4" width="22" height="30" rx="2.5" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5"/>
      <rect x="9" y="9" width="8" height="2" rx="1" fill={accent} fillOpacity="0.4"/>
      <rect x="9" y="13" width="12" height="2" rx="1" fill={accent} fillOpacity="0.3"/>
      <rect x="9" y="17" width="10" height="2" rx="1" fill={accent} fillOpacity="0.3"/>
      <text x="15" y="29" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">PDF</text>
    </g>
    <path d="M28 18 L32 18 M30 16 L32 18 L30 20" stroke={accent} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <g className="pdf-img" style={{ opacity: 0 }}>
      <rect x="32" y="20" width="14" height="14" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.25"/>
      <circle cx="36" cy="24" r="1.5" fill={accent} fillOpacity="0.5"/>
      <path d="M33 32 L36 28 L39 31 L41 28" stroke={accent} strokeWidth="1" fill="none" strokeLinecap="round"/>
    </g>
    <rect x="31" y="36" width="15" height="7" rx="1.5" fill={accent}/>
    <text x="38.5" y="41.5" fontSize="4.5" fill="white" textAnchor="middle" fontWeight="700" fontFamily="monospace">JPG</text>
  </svg>
);

const IconSmartSort: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes ss-shuffle { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(3px); } }
      .ss-f1 { animation: ss-shuffle 2s ease-in-out 0s infinite; }
      .ss-f2 { animation: ss-shuffle 2s ease-in-out 0.3s infinite; }
      .ss-f3 { animation: ss-shuffle 2s ease-in-out 0.6s infinite; }
    `}</style>
    <g className="ss-f1">
      <rect x="2" y="6" width="14" height="12" rx="2" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="1.25"/>
      <rect x="4" y="8" width="6" height="4" rx="1" fill={accent} fillOpacity="0.3"/>
    </g>
    <g className="ss-f2">
      <rect x="2" y="22" width="14" height="12" rx="2" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="1.25"/>
      <rect x="4" y="24" width="6" height="4" rx="1" fill={accent} fillOpacity="0.3"/>
    </g>
    <g className="ss-f3">
      <rect x="2" y="38" width="14" height="6" rx="2" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="1.25"/>
    </g>
    <path d="M20 12 L26 8 M20 28 L26 22 M20 41 L26 36" stroke={accent} strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.5"/>
    <rect x="28" y="4" width="18" height="14" rx="2.5" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
    <text x="37" y="13" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">A</text>
    <rect x="28" y="22" width="18" height="14" rx="2.5" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
    <text x="37" y="31" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">B</text>
    <rect x="28" y="40" width="18" height="6" rx="2" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
  </svg>
);

const IconAiOrganize: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes tp-ao-drop { 0% { transform: translateY(-8px); opacity: 0; } 40%, 70% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(4px); opacity: 0; } }
      @keyframes tp-ao-sparkle { 0%, 100% { opacity: 0; transform: scale(0.5); } 50% { opacity: 1; transform: scale(1); } }
      .tp-ao-d1 { animation: tp-ao-drop 2.4s ease-in-out 0s infinite; }
      .tp-ao-d2 { animation: tp-ao-drop 2.4s ease-in-out 0.4s infinite; }
      .tp-ao-d3 { animation: tp-ao-drop 2.4s ease-in-out 0.8s infinite; }
      .tp-ao-s1 { transform-origin: 40px 8px; animation: tp-ao-sparkle 2s ease-in-out 0.2s infinite; }
      .tp-ao-s2 { transform-origin: 44px 14px; animation: tp-ao-sparkle 2s ease-in-out 0.8s infinite; }
    `}</style>
    <path d="M4 16 L4 40 Q4 42 6 42 L38 42 Q40 42 40 40 L40 20 Q40 18 38 18 L22 18 L18 12 L6 12 Q4 12 4 14 Z" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <path d="M4 14 Q4 12 6 12 L18 12 L22 18 L38 18 Q40 18 40 20" stroke={accent} strokeWidth="1.25" fill={accent} fillOpacity="0.06"/>
    <g className="tp-ao-d1"><rect x="10" y="6" width="6" height="5" rx="1" fill={accent} fillOpacity="0.5" stroke={accent} strokeWidth="0.75"/></g>
    <g className="tp-ao-d2"><rect x="19" y="4" width="6" height="5" rx="1" fill={accent} fillOpacity="0.4" stroke={accent} strokeWidth="0.75"/></g>
    <g className="tp-ao-d3"><rect x="28" y="7" width="6" height="5" rx="1" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="0.75"/></g>
    <rect x="8" y="26" width="10" height="4" rx="1" fill={accent} fillOpacity="0.2"/>
    <rect x="21" y="26" width="10" height="4" rx="1" fill={accent} fillOpacity="0.2"/>
    <rect x="12" y="33" width="12" height="4" rx="1" fill={accent} fillOpacity="0.15"/>
    <g className="tp-ao-s1">
      <path d="M40 8 L41 5 L42 8 L45 9 L42 10 L41 13 L40 10 L37 9 Z" fill={accent} fillOpacity="0.7"/>
    </g>
    <g className="tp-ao-s2">
      <path d="M44 14 L44.5 12.5 L45 14 L46.5 14.5 L45 15 L44.5 16.5 L44 15 L42.5 14.5 Z" fill={accent} fillOpacity="0.5"/>
    </g>
  </svg>
);

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = "All" | "Optimize" | "AI" | "Creative" | "Organize" | "Workflows";

interface ToolWithCategory extends ToolCardData {
  category: Category[];
  isCombo?: boolean;
  isNew?: boolean;
}

// ─── Tool data ────────────────────────────────────────────────────────────────

// One-click combo pages (pre-built node pipelines), generated from the combo
// config so the catalog stays in sync as combos are added.
const COMBO_TOOL_ENTRIES: ToolWithCategory[] = Object.values(COMBOS).map((c) => ({
  name: c.name,
  href: `/tools/${c.slug}`,
  tagline: c.pills.map((p) => p.replace(/^\d+\.\s*/, "")).join(" → ") + " → ZIP",
  accent: "#6366F1",
  badges: ["Free", "1-click combo"],
  Icon: IconCombo,
  category: ["Optimize", "Workflows"],
  isCombo: true,
  isNew: true,
}));

const TOOLS: ToolWithCategory[] = [
  ...COMBO_TOOL_ENTRIES,
  // ── Optimize ──
  {
    name: "Compress",
    href: "/tools/compress",
    tagline: "Shrink JPG, PNG, WebP, GIF -- no quality loss. Up to 90% smaller.",
    accent: "#6366F1",
    badges: ["Free", "Up to 90% smaller"],
    Icon: IconCompress,
    category: ["Optimize"],
  },
  {
    name: "WebP Converter",
    href: "/tools/webp",
    tagline: "Convert any image to WebP. 25-34% smaller than JPEG.",
    accent: "#10B981",
    badges: ["Free", "25-34% smaller"],
    Icon: IconWebP,
    category: ["Optimize"],
  },
  {
    name: "PNG to JPG",
    href: "/tools/png-to-jpg",
    tagline: "Convert PNG to JPG. 70-90% smaller for photos. Batch up to 20 files.",
    accent: "#6366F1",
    badges: ["Free", "70-90% smaller"],
    Icon: IconPngToJpg,
    category: ["Optimize"],
  },
  {
    name: "WebP to JPG",
    href: "/tools/webp-to-jpg",
    tagline: "Convert WebP to JPG for universal compatibility with older apps.",
    accent: "#10B981",
    badges: ["Free", "Compatibility"],
    Icon: IconWebpToJpg,
    category: ["Optimize"],
  },
  {
    name: "WebP to PNG",
    href: "/tools/webp-to-png",
    tagline: "Convert WebP to PNG — transparency preserved, lossless.",
    accent: "#8B5CF6",
    badges: ["Free", "Transparency"],
    Icon: IconWebpToPng,
    category: ["Optimize"],
  },
  {
    name: "SVG to PNG",
    href: "/tools/svg-to-png",
    tagline: "Rasterize SVG vectors to PNG at any resolution up to 8192 px.",
    accent: "#F97316",
    badges: ["Free", "Any size"],
    Icon: IconSvgToPng,
    category: ["Optimize"],
  },
  {
    name: "GIF to MP4",
    href: "/tools/gif-to-mp4",
    tagline: "Convert animated GIF to MP4 or WebM — 80-90% smaller files.",
    accent: "#EC4899",
    badges: ["Free", "Video"],
    Icon: IconGifToMp4,
    category: ["Optimize"],
  },
  {
    name: "Favicon Generator",
    href: "/tools/ico-generator",
    tagline: "Build multi-size favicon.ico from PNG, SVG, JPG, WebP or GIF.",
    accent: "#0EA5E9",
    badges: ["Free", "Dev"],
    Icon: IconIcoGenerator,
    category: ["Optimize"],
  },
  {
    name: "Merge PDF",
    href: "/tools/pdf-merge",
    tagline: "Combine multiple PDFs into one — drag to reorder, no upload.",
    accent: "#DC2626",
    badges: ["Free", "Privacy"],
    Icon: IconPdfMerge,
    category: ["Optimize"],
  },
  {
    name: "Color Picker",
    href: "/tools/color-picker",
    tagline: "Eyedrop HEX/RGB/HSL from any image + auto 6-color palette.",
    accent: "#A855F7",
    badges: ["Free", "Design"],
    Icon: IconColorPicker,
    category: ["Creative"],
  },
  {
    name: "HEIC Converter",
    href: "/tools/heic",
    tagline: "Convert iPhone HEIC photos to JPG or WebP. Free, no upload limit.",
    accent: "#6366F1",
    badges: ["Free", "iPhone", "Batch"],
    Icon: IconHEIC,
    category: ["Optimize"],
  },
  {
    name: "PDF to Image",
    href: "/tools/pdf-to-image",
    tagline: "Convert each PDF page to JPG, PNG, or WebP. Adjustable resolution. ZIP download.",
    accent: "#6366F1",
    badges: ["Free", "No upload"],
    Icon: IconPdfToImage,
    category: ["Optimize"],
  },
  {
    name: "Batch Resize",
    href: "/tools/resizepack",
    tagline: "Resize for Instagram, Twitter, LinkedIn with one click.",
    accent: "#14B8A6",
    badges: ["Free", "Social presets"],
    Icon: IconResizePack,
    category: ["Optimize"],
  },
  {
    name: "Crop & Ratio",
    href: "/tools/croproatio",
    tagline: "Crop to exact ratios -- 1:1, 16:9, 4:3, A4 and more.",
    accent: "#EC4899",
    badges: ["Free", "9 ratios"],
    Icon: IconCropRatio,
    category: ["Optimize"],
  },

  // ── AI ──
  {
    name: "AI Rename",
    href: "/tools/ai-rename",
    tagline: "AI generates SEO-optimized filenames and alt text in under 3 seconds.",
    accent: "#8B5CF6",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconAIRename,
    category: ["AI"],
  },
  {
    name: "AI Alt Text",
    href: "/tools/alt-text",
    tagline: "Generate accessibility-compliant alt text for images using Gemini AI.",
    accent: "#8B5CF6",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconAltText,
    category: ["AI"],
  },
  {
    name: "Transcribe",
    href: "/tools/transcribe",
    tagline: "AI transcription with timestamps. SRT subtitles in seconds.",
    accent: "#0891B2",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconTranscribe,
    category: ["AI"],
  },
  {
    name: "Web Optimize",
    href: "/tools/weblift",
    tagline: "Compress, convert to WebP, and AI-rename in one click.",
    accent: "#3B82F6",
    badges: ["Login required", "Multi-step"],
    Icon: IconWebLift,
    category: ["AI"],
    isCombo: true,
  },
  {
    name: "Blog Ready",
    href: "/tools/blogdrop",
    tagline: "Blog-ready images in one drop. Compress, resize, WebP, SEO names.",
    accent: "#8B5CF6",
    badges: ["Login required", "Multi-step"],
    Icon: IconBlogDrop,
    category: ["Workflows"],
    isCombo: true,
  },
  {
    name: "AI Photo Sort",
    href: "/tools/smartsort",
    tagline: "AI analyzes images and sorts them into categories automatically.",
    accent: "#22C55E",
    badges: ["AI-powered", "Login required"],
    Icon: IconSmartSort,
    category: ["AI"],
  },
  {
    name: "AI Organize",
    href: "/tools/ai-organize",
    tagline: "Drop 100+ photos. AI sorts into folders, finds duplicates, renames for SEO.",
    accent: "#8B5CF6",
    badges: ["Login required", "Gemini Flash", "NEW"],
    Icon: IconAiOrganize,
    category: ["AI"],
  },

  // ── Creative ──
  {
    name: "Film Filters",
    href: "/tools/filmlab",
    tagline: "14 analog film presets -- Kodak Gold, Fuji, Ilford and 8 Samma originals.",
    accent: "#F59E0B",
    badges: ["Free", "14 presets"],
    Icon: IconFilmLab,
    category: ["Creative"],
  },
  {
    name: "Watermark",
    href: "/tools/stampit",
    tagline: "Batch watermark with text or logo. 9 positions + tiled filigrana.",
    accent: "#06B6D4",
    badges: ["Free", "Batch"],
    Icon: IconStampIt,
    category: ["Creative"],
  },

  // ── Organize ──
  {
    name: "EXIF Viewer",
    href: "/tools/exif",
    tagline: "Strip GPS, camera data and all metadata from photos.",
    accent: "#EF4444",
    badges: ["Free", "Privacy"],
    Icon: IconEXIF,
    category: ["Organize"],
  },
  {
    name: "Find Duplicates",
    href: "/tools/twinhunt",
    tagline: "Perceptual hashing finds exact and near-duplicate photos.",
    accent: "#F97316",
    badges: ["Free", "pHash"],
    Icon: IconTwinHunt,
    category: ["Organize"],
  },
  {
    name: "Sort by Location",
    href: "/tools/geosort",
    tagline: "Sort photos by country using GPS EXIF data.",
    accent: "#22C55E",
    badges: ["Free", "GPS"],
    Icon: IconGeoSort,
    category: ["Organize"],
  },
  {
    name: "Photo Map",
    href: "/tools/travelmap",
    tagline: "Generate an interactive map from your travel photos.",
    accent: "#3B82F6",
    badges: ["Free", "GPS"],
    Icon: IconTravelMap,
    category: ["Organize"],
  },
  {
    name: "Cull",
    href: "/tools/cull",
    tagline: "Rate and cull a shoot in minutes. Star rating system.",
    accent: "#F43F5E",
    badges: ["Free", "Star rating"],
    Icon: IconCull,
    category: ["Organize"],
  },
  {
    name: "Batch Rename",
    href: "/tools/batchname",
    tagline: "13 tokens (EXIF dates, camera, ISO), find/replace with regex, case conversion. Unlimited.",
    accent: "#F59E0B",
    badges: ["Free", "EXIF", "Regex"],
    Icon: IconBatchName,
    category: ["Organize"],
  },

  // ── New tools (Phase 2) ──
  {
    name: "Clean Background",
    href: "/tools/remove-bg",
    tagline: "Remove image backgrounds instantly with AI. 100% browser-based.",
    accent: "#EC4899",
    badges: ["Free", "AI-powered"],
    Icon: IconRemoveBg,
    category: ["Optimize"],
  },
  {
    name: "Enhance Resolution",
    href: "/tools/upscale",
    tagline: "AI upscale images 2x or 4x without losing quality.",
    accent: "#8B5CF6",
    badges: ["Free", "AI-powered"],
    Icon: IconUpscale,
    category: ["Optimize"],
  },
  {
    name: "Passport Photo",
    href: "/tools/passport-photo",
    tagline: "Auto crop + white background for passport and visa photos. 6 country presets.",
    accent: "#3B82F6",
    badges: ["Free", "6 countries"],
    Icon: IconPassportPhoto,
    category: ["AI"],
  },
  {
    name: "Image to Text",
    href: "/tools/image-to-text",
    tagline: "Extract text from images with AI-powered OCR. 50+ languages.",
    accent: "#F59E0B",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconImageToText,
    category: ["AI"],
  },
  {
    name: "JPG to PDF",
    href: "/tools/jpg-to-pdf",
    tagline: "Merge multiple JPG, PNG, or WebP images into a single PDF document.",
    accent: "#DC2626",
    badges: ["Free", "Client-side"],
    Icon: IconJpgToPdf,
    category: ["Optimize"],
  },
  {
    name: "JXL Converter",
    href: "/tools/jxl",
    tagline: "Convert JPEG XL to JPG/PNG/WebP or vice versa. Next-gen format, 30-60% smaller.",
    accent: "#F59E0B",
    badges: ["Free", "Next-Gen"],
    Icon: IconJxl,
    category: ["Optimize"],
  },
  {
    name: "Open RAR Online",
    href: "/tools/unrar",
    tagline: "Extract RAR files in-browser. View file list, download individually, or export as ZIP.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconUnrar,
    category: ["Optimize"],
  },
  {
    name: "Open 7z Online",
    href: "/tools/open-7z",
    tagline: "Extract .7z files in-browser. View file list, download individually, or export as ZIP. No Mac support needed.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpen7z,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "CAB File Opener",
    href: "/tools/open-cab",
    tagline: "Extract Windows Cabinet .cab files in-browser. View drivers, installer files, and Windows Update packages. No upload.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpenCab,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Aspect Ratio Calculator",
    href: "/tools/aspect-ratio",
    tagline: "Convert any aspect ratio to exact pixels (9:16, 16:9, 4:3) and back.",
    accent: "#6366F1",
    badges: ["Free", "No upload"],
    Icon: IconAspectRatio,
    category: ["Creative"],
    isNew: true,
  },
  {
    name: "Create a ZIP File",
    href: "/tools/zip-creator",
    tagline: "Bundle files or a whole folder into one .zip. 100% in-browser, files never uploaded.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconZipCreator,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Open tar.gz Online",
    href: "/tools/tar-gz",
    tagline: "Extract & view .tar.gz, .tgz, .tar and .gz files in-browser. Download files or export as ZIP.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTarGz,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "RAW Converter",
    href: "/tools/raw-converter",
    tagline: "Convert camera RAW (CR2, NEF, ARW, DNG, RAF and more) to JPG or WebP. 100% in your browser, nothing uploaded.",
    accent: "#0D9488",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconRawConverter,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Split PDF",
    href: "/tools/pdf-split",
    tagline: "Extract pages or split a PDF into multiple files. Drag, drop, done. 100% in your browser, no upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfMerge,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Compress PDF",
    href: "/tools/pdf-compress",
    tagline: "Reduce PDF file size with Low/Medium/High quality presets. See before/after size instantly. 100% in your browser, no upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfCompress,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Rotate PDF",
    href: "/tools/pdf-rotate",
    tagline: "Rotate PDF pages per-page or all at once. Text stays selectable — rotation is metadata, not rasterization. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfRotate,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Unlock PDF",
    href: "/tools/pdf-unlock",
    tagline: "Remove PDF usage restrictions (printing, copying, editing) in your browser. Owner-password locks removed instantly. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfUnlock,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "PDF Page Numbers",
    href: "/tools/pdf-page-numbers",
    tagline: "Add page numbers to every page of a PDF in your browser. Choose position (bottom-center, top-right…), format (1, 1/N, Page 1 of N) and font size. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfPageNumbers,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Password Protect PDF",
    href: "/tools/pdf-protect",
    tagline: "Add a password to any PDF in your browser. Encryption runs locally — your file and password are never uploaded. Free, instant, private.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfProtect,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Rotate Image",
    href: "/tools/rotate-image",
    tagline: "Rotate JPG, PNG and WebP images 90° CW, CCW, 180° or any custom angle. Batch rotate up to 20 files, download as ZIP. 100% in your browser, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconRotateImage,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Flip Image",
    href: "/tools/flip-image",
    tagline: "Mirror JPG, PNG and WebP images horizontally or vertically. Batch flip up to 20 files, download as ZIP. 100% in your browser, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconFlipImage,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Add Border to Image",
    href: "/tools/add-border",
    tagline: "Add a colored border or frame to photos. Custom color, width 1-200 px, per-side advanced mode, batch + ZIP. 100% in your browser, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconAddBorder,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Round Image",
    href: "/tools/round-image",
    tagline: "Circle crop or rounded corners with transparent PNG output. Batch + ZIP. 100% in your browser, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconRoundImage,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Add Text to Image",
    href: "/tools/add-text-to-image",
    tagline: "Write text on any photo — font, size, color, outline, 9-point position grid, live preview. 100% in your browser, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "No upload"],
    Icon: IconAddText,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Blur & Censor",
    href: "/tools/blur-censor",
    tagline: "Blur or pixelate faces, license plates and sensitive data in a photo. 100% in your browser, nothing uploaded.",
    accent: "#475569",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconBlurCensor,
    category: ["Creative"],
    isNew: true,
  },
  {
    name: "Redact PDF",
    href: "/tools/redact-pdf",
    tagline: "Permanently black out names, account numbers and sensitive text in a PDF. The hidden text is truly removed. No upload.",
    accent: "#334155",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconRedactPdf,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Compress Video",
    href: "/tools/compress-video",
    tagline: "Shrink MP4, MOV, WebM and MKV up to 80% — WebCodecs-fast, with a live size preview and before/after compare. 100% in your browser, no upload.",
    accent: "#7C3AED",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconCompressVideo,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Convert Video",
    href: "/tools/convert-video",
    tagline: "Convert MOV, AVI, MKV and WebM to MP4 (and back) — WebCodecs-fast with instant remux when the codec matches. 100% in your browser, no upload.",
    accent: "#0891B2",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconConvertVideo,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Video to GIF",
    href: "/tools/video-to-gif",
    tagline: "Turn MP4, MOV or WebM into a crisp animated GIF — width and frame-rate control, no watermark. 100% in your browser, no upload.",
    accent: "#E11D48",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconVideoToGif,
    category: ["Creative"],
    isNew: true,
  },
  {
    name: "Mute Video",
    href: "/tools/mute-video",
    tagline: "Remove the audio track from any video — instant, with no quality loss because the video is not re-encoded. 100% in your browser, no upload.",
    accent: "#64748B",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconMuteVideo,
    category: ["Creative"],
    isNew: true,
  },
  {
    name: "Resize Video",
    href: "/tools/resize-video",
    tagline: "Change a video's resolution to 1080p, 720p, 480p or 360p with the aspect ratio preserved. 100% in your browser, no upload.",
    accent: "#2563EB",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconResizeVideo,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Trim Video",
    href: "/tools/trim-video",
    tagline: "Cut a clip from any video — set start and end with a live preview, export MP4. No watermark, 100% in your browser, no upload.",
    accent: "#D97706",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTrimVideo,
    category: ["Creative"],
    isNew: true,
  },
  {
    name: "Extract Audio",
    href: "/tools/extract-audio",
    tagline: "Pull the audio out of any video as MP3 or M4A, 128 to 320 kbps. No watermark, 100% in your browser, no upload.",
    accent: "#059669",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconExtractAudio,
    category: ["Creative"],
    isNew: true,
  },
  {
    name: "Image to Base64",
    href: "/tools/image-to-base64",
    tagline: "Encode any image to a Base64 Data URI — or decode a base64 string back to an image. CSS, HTML, JSON ready. 100% in your browser, no upload.",
    accent: "#6366F1",
    badges: ["Free", "Dev", "No upload"],
    Icon: IconImageToBase64,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Photo Collage Maker",
    href: "/tools/collage-maker",
    tagline: "Combine 2-9 photos into a grid collage. 8 layouts, custom gap, color, cover/contain. Download as JPG or PNG. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "No upload"],
    Icon: IconCollageMaker,
    category: ["Creative"],
    isNew: true,
  },
  {
    name: "Delete PDF Pages",
    href: "/tools/remove-pdf-pages",
    tagline: "Remove specific pages from a PDF. Click thumbnails to mark for deletion. Range input supported. No upload.",
    accent: "#EF4444",
    badges: ["Free", "No upload"],
    Icon: IconRemovePdfPages,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Watermark PDF",
    href: "/tools/pdf-watermark",
    tagline: "Stamp CONFIDENTIAL, DRAFT or your logo on every PDF page. Opacity, rotation, tile mode. 100% in your browser, no upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfWatermark,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Sign PDF",
    href: "/tools/pdf-sign",
    tagline: "Draw or upload a signature and embed it on any PDF page. 100% in your browser — no upload, no account, no Adobe.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No Signup"],
    Icon: IconPdfSign,
    category: ["Optimize"],
    isNew: false,
  },
  {
    name: "Organize PDF Pages",
    href: "/tools/pdf-organize",
    tagline: "Drag thumbnails or use arrow buttons to reorder PDF pages. Rebuilt locally with pdf-lib — no upload, no quality loss.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No Signup"],
    Icon: IconPdfOrganize,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Crop PDF",
    href: "/tools/crop-pdf",
    tagline: "Trim Top, Right, Bottom, Left margins from every PDF page in your browser. Live preview. Points or %. No upload, no account.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No Signup"],
    Icon: IconCropPdf,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Flatten PDF",
    href: "/tools/flatten-pdf",
    tagline: "Merge form fields into the page so filled values become permanent and non-editable. PDF looks the same on every reader. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconFlattenPdf,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "TXT to PDF",
    href: "/tools/txt-to-pdf",
    tagline: "Convert any .txt file or pasted text to a PDF in your browser. Word-wrap, A4/Letter, Courier or Helvetica, custom margins. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTxtToPdf,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Word to PDF",
    href: "/tools/word-to-pdf",
    tagline: "Convert .docx files to PDF entirely in your browser. Preserves formatting, tables, and images. Nothing is uploaded — 100% private.",
    accent: "#6366F1",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconWordToPdf,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "RAR to ZIP",
    href: "/tools/rar-to-zip",
    tagline: "Convert RAR to ZIP in your browser — extract and repackage with folder structure preserved. No upload. RAR is proprietary; ZIP opens on any OS.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconRarToZip,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "7Z to ZIP",
    href: "/tools/7z-to-zip",
    tagline: "Convert 7Z to ZIP in your browser — extract and repackage with folder structure preserved. No upload. 7Z needs special software; ZIP opens on any OS.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconSevenZToZip,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "TAR to ZIP",
    href: "/tools/tar-to-zip",
    tagline: "Convert TAR archives (.tar, .tar.gz, .tgz, .tar.bz2, .tar.xz) to ZIP in your browser — extract and repackage with folder structure preserved. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTarToZip,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Minecraft File Extractor",
    href: "/tools/minecraft-extractor",
    tagline: "Open .mcpack, .mcworld and .mctemplate files in your browser. View contents, download individual files or export as ZIP. No upload, no Minecraft needed.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconMinecraftExtractor,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "APK Extractor",
    href: "/tools/apk-extractor",
    tagline: "An APK is a ZIP archive. Open and extract its contents in your browser — no upload, no tools to install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconApkExtractor,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "IPA Extractor",
    href: "/tools/ipa-extractor",
    tagline: "An IPA is a ZIP archive. Open and extract the contents of an iOS .ipa app package in your browser — no upload, no install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconIpaExtractor,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "ISO Extractor",
    href: "/tools/iso-extractor",
    tagline: "Browse and extract files from an ISO disc image in your browser — no upload, no need to mount or burn it. ISO9660 supported.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconIsoExtractor,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "JAR File Extractor",
    href: "/tools/extract-jar",
    tagline: "Open and extract Java .jar and .war archives in your browser. View class files, resources and META-INF. No Java install, no upload.",
    accent: "#6366F1",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconExtractJar,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "GZ File Opener",
    href: "/tools/open-gz",
    tagline: "Open and extract .gz and .gzip files in your browser. Plain GZ and tar.gz both supported. No upload, no software to install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpenGz,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "XZ File Opener",
    href: "/tools/open-xz",
    tagline: "Open and extract .xz files (LZMA2) in your browser. Plain XZ and tar.xz both supported. No upload, no software to install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpenXz,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Barcode Generator",
    href: "/tools/barcode-generator",
    tagline: "Generate CODE128, EAN-13, UPC-A, CODE39, ITF-14 and more barcodes. Download PNG or SVG. 100% in your browser — no upload, no account.",
    accent: "#6366F1",
    badges: ["Free", "PNG + SVG", "No upload"],
    Icon: IconBarcodeGenerator,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "QR Code Generator",
    href: "/tools/qr-code-generator",
    tagline: "Generate QR codes for URL, plain text, Wi-Fi and email. Download PNG or SVG. 100% in your browser — no upload, no account, no watermark.",
    accent: "#6366F1",
    badges: ["Free", "PNG + SVG", "No upload"],
    Icon: IconQrCodeGenerator,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "QR Code Reader",
    href: "/tools/qr-code-reader",
    tagline: "Decode any QR code from an image or your camera — URL, Wi-Fi, text and more. 100% in your browser, no upload, no app needed.",
    accent: "#6366F1",
    badges: ["Free", "Image or Camera", "No upload"],
    Icon: IconQrCodeReader,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Barcode Reader",
    href: "/tools/barcode-reader",
    tagline: "Decode EAN-13, UPC-A, CODE128, CODE39, ITF, QR Code and more from an image or your camera. 100% in your browser — no upload, no app.",
    accent: "#6366F1",
    badges: ["Free", "EAN / UPC / CODE128", "No upload"],
    Icon: IconBarcodeReader,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Hash Generator",
    href: "/tools/hash-generator",
    tagline: "Generate MD5, SHA-1, SHA-256, SHA-384, SHA-512 hashes from text or a file instantly. No upload — runs entirely in your browser.",
    accent: "#6366F1",
    badges: ["Free", "SHA-256 / MD5", "No upload"],
    Icon: IconHashGenerator,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "URL Encoder / Decoder",
    href: "/tools/url-encode-decode",
    tagline: "Encode or decode URL percent-encoded text instantly in your browser. Supports encodeURIComponent and encodeURI. No upload, no signup.",
    accent: "#6366F1",
    badges: ["Free", "encodeURIComponent", "No upload"],
    Icon: IconUrlEncodeDecode,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Password Generator",
    href: "/tools/password-generator",
    tagline: "Generate strong, random passwords in your browser using CSPRNG (crypto.getRandomValues). Choose length, character sets, see entropy in bits. Nothing is ever sent anywhere.",
    accent: "#6366F1",
    badges: ["Free", "CSPRNG", "No upload"],
    Icon: IconPasswordGenerator,
    category: ["Creative", "Optimize"],
    isNew: true,
  },
  {
    name: "Made with AI Label",
    href: "/tools/ai-label",
    tagline: "Add a visible AI disclosure label to images. Comply with EU AI Act Article 50(4). Custom text, 5 positions, 3 styles. Browser-based, no upload.",
    accent: "#6366F1",
    badges: ["Free", "EU AI Act", "No upload"],
    Icon: IconAiLabel,
    category: ["AI", "Creative"],
    isNew: true,
  },
  {
    name: "AVIF to JPG",
    href: "/tools/avif-to-jpg",
    tagline: "Convert AVIF images to JPG in your browser — open any .avif file without software. Batch up to 20, quality control, no upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "Batch"],
    Icon: IconAvifToJpg,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Convert to AVIF",
    href: "/tools/convert-to-avif",
    tagline: "Convert JPG, PNG, WebP to AVIF — 40-60% smaller than JPEG at the same quality. Perfect for web performance. Batch, no upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "Web"],
    Icon: IconConvertToAvif,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "Made with AI Label for Video",
    href: "/tools/ai-label-video",
    tagline: "Burn a visible Made with AI disclosure label into every frame of AI-generated video. EU AI Act Article 50 compliant. No upload, WebCodecs-fast.",
    accent: "#6366F1",
    badges: ["Free", "EU AI Act", "No upload"],
    Icon: IconAiLabelVideo,
    category: ["AI", "Creative"],
    isNew: true,
  },
  {
    name: "JSON Formatter & Validator",
    href: "/tools/json-formatter",
    tagline: "Beautify, minify and validate JSON in your browser. Error line and column shown. Drag a .json file or paste — 100% client-side, no upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "Developer"],
    Icon: IconJsonFormatter,
    category: ["Optimize"],
    isNew: true,
  },
  {
    name: "3D Model Viewer and Converter",
    href: "/tools/3d-viewer",
    tagline: "View STL, OBJ, GLB, GLTF and PLY files in WebGL. Orbit controls, mesh stats, export to STL/OBJ/GLB/PLY. 100% client-side, no upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "WebGL"],
    Icon: Icon3dViewer,
    category: ["Optimize"],
    isNew: true,
  },
];

// ─── Category tabs config ─────────────────────────────────────────────────────

const CATEGORIES: Category[] = ["All", "Optimize", "AI", "Creative", "Organize", "Workflows"];

// ─── Use cases ────────────────────────────────────────────────────────────────

const USE_CASES = [
  {
    title: "I'm a blogger and need SEO-ready images",
    tools: [
      { name: "Blog Ready", href: "/tools/blogdrop" },
      { name: "AI Rename", href: "/tools/ai-rename" },
      { name: "AI Alt Text", href: "/tools/alt-text" },
      { name: "Compress", href: "/tools/compress" },
    ],
  },
  {
    title: "I'm a photographer delivering to clients",
    tools: [
      { name: "Cull", href: "/tools/cull" },
      { name: "AI Photo Sort", href: "/tools/smartsort" },
      { name: "Film Filters", href: "/tools/filmlab" },
      { name: "Watermark", href: "/tools/stampit" },
    ],
  },
  {
    title: "I sell products online (e-commerce)",
    tools: [
      { name: "Compress", href: "/tools/compress" },
      { name: "WebP Converter", href: "/tools/webp" },
      { name: "AI Rename", href: "/tools/ai-rename" },
      { name: "EXIF Viewer", href: "/tools/exif" },
    ],
  },
  {
    title: "I'm a web developer optimizing for performance",
    tools: [
      { name: "Web Optimize", href: "/tools/weblift" },
      { name: "Compress", href: "/tools/compress" },
      { name: "WebP Converter", href: "/tools/webp" },
      { name: "Batch Rename", href: "/tools/batchname" },
    ],
  },
  {
    title: "I need to prepare photos for social media",
    tools: [
      { name: "Batch Resize", href: "/tools/resizepack" },
      { name: "Crop & Ratio", href: "/tools/croproatio" },
      { name: "Film Filters", href: "/tools/filmlab" },
      { name: "Batch Rename", href: "/tools/batchname" },
    ],
  },
  {
    title: "I need to organize travel photos",
    tools: [
      { name: "Sort by Location", href: "/tools/geosort" },
      { name: "Photo Map", href: "/tools/travelmap" },
      { name: "Cull", href: "/tools/cull" },
      { name: "EXIF Viewer", href: "/tools/exif" },
    ],
  },
];

// ─── Trust items ──────────────────────────────────────────────────────────────

const TRUST_ITEMS = [
  "Images never leave your browser",
  "No account required for core tools",
  "Works on mobile, tablet, desktop",
  "HEIC supported everywhere",
];

// ─── Search icon ──────────────────────────────────────────────────────────────

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 10L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ─── Arrow icon ───────────────────────────────────────────────────────────────

function ArrowRightIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ToolsPageClient() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredTools = useMemo(() => {
    let result = TOOLS;

    // Filter by category
    if (activeCategory !== "All") {
      result = result.filter((t) => t.category.includes(activeCategory));
    }

    // Filter by search query (matches name, tagline, and individual words)
    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          // Also match if individual words (3+ chars) appear in name or tagline
          q.split(/\s+/).some(
            (word) =>
              word.length >= 3 &&
              (t.name.toLowerCase().includes(word) ||
               t.tagline.toLowerCase().includes(word))
          )
      );
    }

    return result;
  }, [query, activeCategory]);

  const isSearching = query.trim().length > 0;

  return (
    <>
      {/* -- Search + Category tabs -- */}
      <div className="sticky top-14 z-20 bg-white dark:bg-[#191919] border-b border-gray-100 dark:border-[#2A2A2A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">

          {/* Search input */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#525252] pointer-events-none">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools... (e.g. compress, resize, watermark)"
              aria-label="Search tools"
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-[#2A2A2A]
                         bg-[#FAFAFA] dark:bg-[#1E1E1E] text-[#171717] dark:text-[#E5E5E5]
                         placeholder-gray-400 dark:placeholder-[#525252]
                         focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent
                         transition-all"
            />
          </div>

          {/* Category tabs */}
          <div
            className="flex gap-1.5 overflow-x-auto pb-0.5"
            style={{ scrollbarWidth: "none" }}
            role="tablist"
            aria-label="Filter tools by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setQuery("");
                }}
                className={`
                  flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all
                  ${activeCategory === cat
                    ? "bg-[#171717] dark:bg-[#E5E5E5] text-white dark:text-[#171717]"
                    : "bg-transparent text-gray-500 dark:text-[#737373] hover:bg-gray-100 dark:hover:bg-[#2A2A2A] hover:text-[#171717] dark:hover:text-[#E5E5E5]"
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* -- Tool grid -- */}
      <section className="py-10 px-4 sm:px-6 bg-white dark:bg-[#191919]">
        <div className="max-w-5xl mx-auto">

          {/* Result count */}
          <p className="text-xs text-gray-400 dark:text-[#525252] mb-5">
            {isSearching
              ? `${filteredTools.length} result${filteredTools.length !== 1 ? "s" : ""} for "${query}"`
              : activeCategory === "All"
              ? `${filteredTools.length} tools`
              : `${filteredTools.length} tool${filteredTools.length !== 1 ? "s" : ""} in ${activeCategory}`}
          </p>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredTools.map((tool) => (
                <div key={tool.name} className="relative h-full">
                  {tool.isCombo && (
                    <span
                      className="absolute top-3 right-3 z-10 text-[9px] font-bold uppercase tracking-widest
                                 bg-[#525252] dark:bg-[#737373] text-white px-2 py-0.5 rounded-full pointer-events-none"
                    >
                      MULTI-STEP
                    </span>
                  )}
                  <ToolCard tool={tool} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-sm text-gray-500 dark:text-[#737373]">
                No tools found. Try a different search.
              </p>
              <button
                onClick={() => { setQuery(""); setActiveCategory("All"); }}
                className="mt-4 text-xs text-[#6366F1] hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* -- Use case quick links -- */}
      {!isSearching && activeCategory === "All" && (
        <section className="py-12 px-4 sm:px-6 border-t border-gray-100 dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-medium text-gray-400 dark:text-[#525252] uppercase tracking-widest mb-5">
              Not sure where to start?
            </p>
            <h2 className="text-base font-semibold text-[#171717] dark:text-[#E5E5E5] mb-6">
              Find the right tool for your task
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {USE_CASES.map((uc) => (
                <div
                  key={uc.title}
                  className="bg-white dark:bg-[#191919] border border-gray-200 dark:border-[#2A2A2A]
                             rounded-xl p-4 hover:border-gray-300 dark:hover:border-[#444]
                             hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_2px_8px_rgba(0,0,0,0.3)]
                             transition-all"
                >
                  <p className="text-sm font-medium text-[#171717] dark:text-[#E5E5E5] leading-snug mb-3">
                    {uc.title}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {uc.tools.map((t) => (
                      <Link
                        key={t.name}
                        href={t.href}
                        className="inline-flex items-center gap-1 text-xs font-medium
                                   text-[#6366F1] dark:text-indigo-400
                                   hover:text-indigo-700 dark:hover:text-indigo-300
                                   transition-colors"
                      >
                        {t.name}
                        <ArrowRightIcon />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* -- Trust strip -- */}
      <section className="border-t border-gray-100 dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#191919] py-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3" role="list">
            {TRUST_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-[#A3A3A3]">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="flex-shrink-0"
                >
                  <circle cx="8" cy="8" r="7.5" fill="#D1FAE5" stroke="#6EE7B7" strokeWidth="0.5" />
                  <path d="M5 8 L7 10 L11 6" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
