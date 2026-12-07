"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Camera,
  PenLine,
  ShoppingBag,
  Code,
  Share2,
  Crown,
  ArrowRight,
  Download,
  X,
  Sparkles,
  Clock,
  Wand2,
  Star,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react";
import { COMBOS } from "@/lib/combos";
import {
  getRecentSlugs,
  getFavoriteSlugs,
  toggleFavorite,
} from "@/lib/dashboard/tool-history";
import { CATEGORY_ORDER, categoryForSlug } from "@/lib/dashboard/tool-categories";
import type { LucideIcon } from "lucide-react";
import type { Persona } from "@/types/persona";
import DashboardReferralCard from "@/components/referral/DashboardReferralCard";
import FoundingBanner from "@/components/dashboard/FoundingBanner";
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
  IconJpgToPdf,
  IconJxl,
  IconRemoveBg,
  IconUpscale,
  IconPassportPhoto,
  IconUnrar,
  IconOpen7z,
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
  IconCompressVideo,
  IconConvertVideo,
  IconVideoToGif,
  IconMuteVideo,
  IconResizeVideo,
  IconTrimVideo,
  IconExtractAudio,
  IconBlurCensor,
  IconRedactPdf,
  IconZipCreator,
  IconTarGz,
  IconRawConverter,
  IconInstagramGrid,
  IconOpenCab,
  IconAspectRatio,
  type ToolCardData,
} from "@/components/ui/ToolCard";

// ─── Local icons (same as ToolsPageClient) ──────────────────────────────────

const IconAltText: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes dh-alt-pulse { 0%, 100% { opacity: 0.5; transform: scale(0.95); } 50% { opacity: 1; transform: scale(1); } }
      @keyframes dh-alt-cursor { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      .dh-alt-img { transform-origin: 13px 20px; animation: dh-alt-pulse 2s ease-in-out infinite; }
      .dh-alt-cursor { animation: dh-alt-cursor 0.9s step-end infinite; }
    `}</style>
    <g className="dh-alt-img">
      <rect x="2" y="8" width="22" height="18" rx="2.5" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5"/>
      <circle cx="8" cy="14" r="2.5" fill={accent} fillOpacity="0.5"/>
      <path d="M2 22 L9 16 L14 20 L18 16 L24 22" stroke={accent} strokeWidth="1.25" fill="none" strokeLinecap="round"/>
    </g>
    <rect x="4" y="30" width="40" height="12" rx="3" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text x="9" y="39" fontSize="6" fill={accent} fontWeight="700" fontFamily="monospace">alt=</text>
    <rect x="26" y="33" width="13" height="6" rx="1" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="0.75"/>
    <rect className="dh-alt-cursor" x="27" y="34.5" width="1.25" height="3" rx="0.5" fill={accent}/>
  </svg>
);

const IconExtractDocument: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes dh-ed-scan { 0%, 100% { top: 25%; opacity: 0.4; } 50% { top: 70%; opacity: 1; } }
      @keyframes dh-ed-pop { 0%, 40% { opacity: 0; transform: translateX(-3px); } 60%, 90% { opacity: 1; transform: translateX(0); } 100% { opacity: 0; transform: translateX(-3px); } }
      .dh-ed-f1 { animation: dh-ed-pop 2.4s ease-out 0.3s infinite; }
      .dh-ed-f2 { animation: dh-ed-pop 2.4s ease-out 0.6s infinite; }
      .dh-ed-f3 { animation: dh-ed-pop 2.4s ease-out 0.9s infinite; }
    `}</style>
    {/* Document */}
    <rect x="2" y="4" width="22" height="30" rx="2.5" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.5"/>
    <rect x="6" y="8" width="14" height="2" rx="1" fill={accent} fillOpacity="0.4"/>
    <rect x="6" y="12" width="10" height="1.5" rx="0.75" fill={accent} fillOpacity="0.3"/>
    <rect x="6" y="15.5" width="12" height="1.5" rx="0.75" fill={accent} fillOpacity="0.3"/>
    <rect x="6" y="19" width="8" height="1.5" rx="0.75" fill={accent} fillOpacity="0.3"/>
    <text x="13" y="31" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">PDF</text>
    {/* Arrow */}
    <path d="M26 18 L30 18 M28 16 L30 18 L28 20" stroke={accent} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Fields panel */}
    <rect x="31" y="8" width="16" height="22" rx="2" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
    <g className="dh-ed-f1">
      <rect x="33" y="11" width="12" height="3" rx="1" fill={accent} fillOpacity="0.35"/>
    </g>
    <g className="dh-ed-f2">
      <rect x="33" y="17" width="10" height="3" rx="1" fill={accent} fillOpacity="0.35"/>
    </g>
    <g className="dh-ed-f3">
      <rect x="33" y="23" width="8" height="3" rx="1" fill={accent} fillOpacity="0.6"/>
    </g>
    {/* Total badge */}
    <rect x="30" y="33" width="18" height="9" rx="2" fill={accent}/>
    <text x="39" y="39.5" fontSize="5" fill="white" textAnchor="middle" fontWeight="700" fontFamily="monospace">TOTAL</text>
  </svg>
);

const IconTranscribe: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes dh-tr-wave { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }
      .dh-tr-b1 { transform-origin: 8px 22px; animation: dh-tr-wave 1.2s ease-in-out 0s infinite; }
      .dh-tr-b2 { transform-origin: 12px 22px; animation: dh-tr-wave 1.2s ease-in-out 0.15s infinite; }
      .dh-tr-b3 { transform-origin: 16px 22px; animation: dh-tr-wave 1.2s ease-in-out 0.3s infinite; }
      .dh-tr-b4 { transform-origin: 20px 22px; animation: dh-tr-wave 1.2s ease-in-out 0.45s infinite; }
      .dh-tr-b5 { transform-origin: 24px 22px; animation: dh-tr-wave 1.2s ease-in-out 0.6s infinite; }
    `}</style>
    <g className="dh-tr-b1"><rect x="6" y="18" width="3" height="8" rx="1.5" fill={accent} fillOpacity="0.6"/></g>
    <g className="dh-tr-b2"><rect x="11" y="15" width="3" height="14" rx="1.5" fill={accent} fillOpacity="0.8"/></g>
    <g className="dh-tr-b3"><rect x="16" y="12" width="3" height="20" rx="1.5" fill={accent}/></g>
    <g className="dh-tr-b4"><rect x="21" y="15" width="3" height="14" rx="1.5" fill={accent} fillOpacity="0.8"/></g>
    <g className="dh-tr-b5"><rect x="26" y="18" width="3" height="8" rx="1.5" fill={accent} fillOpacity="0.6"/></g>
    <path d="M33 22 L38 22 M35 19 L38 22 L35 25" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="28" y="29" width="16" height="2.5" rx="1.25" fill={accent} fillOpacity="0.5"/>
    <rect x="28" y="34" width="12" height="2.5" rx="1.25" fill={accent} fillOpacity="0.5"/>
  </svg>
);

const IconWebLift: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes dh-wl-lift { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
      @keyframes dh-wl-glow { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
      .dh-wl-lift { animation: dh-wl-lift 2s ease-in-out infinite; }
      .dh-wl-glow { animation: dh-wl-glow 2s ease-in-out infinite; }
    `}</style>
    <g className="dh-wl-lift">
      <rect x="4" y="10" width="20" height="16" rx="2.5" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5"/>
      <rect x="7" y="13" width="8" height="5" rx="1" fill={accent} fillOpacity="0.25"/>
    </g>
    <path d="M26 18 L30 18 M28 16 L30 18 L28 20" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <g className="dh-wl-glow">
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
      @keyframes dh-bd-drop { 0%, 30% { transform: translateY(-6px); opacity: 0; } 60%, 100% { transform: translateY(0); opacity: 1; } }
      .dh-bd-drop { animation: dh-bd-drop 2.2s ease-out infinite; }
    `}</style>
    <rect x="8" y="4" width="32" height="40" rx="3" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
    <g className="dh-bd-drop">
      <rect x="12" y="8" width="24" height="14" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.25"/>
      <path d="M14 18 L20 14 L26 17 L34 12" stroke={accent} strokeWidth="1" fill="none" strokeLinecap="round"/>
    </g>
    <line x1="12" y1="27" x2="36" y2="27" stroke={accent} strokeWidth="1.25" strokeLinecap="round"/>
    <line x1="12" y1="31" x2="30" y2="31" stroke={accent} strokeWidth="1.25" strokeLinecap="round"/>
    <rect x="30" y="36" width="12" height="8" rx="2" fill={accent}/>
    <text x="36" y="42" fontSize="4.5" fill="white" textAnchor="middle" fontWeight="700" fontFamily="monospace">BLOG</text>
  </svg>
);

const IconBatchName: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes dh-bn-count { 0%, 33% { opacity: 1; } 34%, 66% { opacity: 0.4; } 67%, 100% { opacity: 1; } }
      .dh-bn-n1 { animation: dh-bn-count 3s ease-in-out 0s infinite; }
      .dh-bn-n2 { animation: dh-bn-count 3s ease-in-out 1s infinite; }
      .dh-bn-n3 { animation: dh-bn-count 3s ease-in-out 2s infinite; }
    `}</style>
    <rect x="6" y="4" width="28" height="10" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text className="dh-bn-n1" x="20" y="12" fontSize="6" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">001</text>
    <rect x="6" y="18" width="28" height="10" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text className="dh-bn-n2" x="20" y="26" fontSize="6" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">002</text>
    <rect x="6" y="32" width="28" height="10" rx="2" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <text className="dh-bn-n3" x="20" y="40" fontSize="6" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">003</text>
    <path d="M38 14 L42 14 M38 24 L42 24 M38 34 L42 34" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4"/>
    <path d="M40 10 L40 38" stroke={accent} strokeWidth="1" strokeLinecap="round" strokeOpacity="0.2"/>
  </svg>
);

const IconPdfToImage: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes dh-pdf-flip { 0%, 20% { transform: translateX(0px); } 50% { transform: translateX(5px); } 80%, 100% { transform: translateX(0px); } }
      @keyframes dh-pdf-img { 0%, 30% { opacity: 0; transform: scale(0.8); } 55%, 88% { opacity: 1; transform: scale(1); } 98%, 100% { opacity: 0; transform: scale(0.8); } }
      .dh-pdf-doc { animation: dh-pdf-flip 2.6s ease-in-out infinite; }
      .dh-pdf-img { transform-origin: 36px 30px; animation: dh-pdf-img 2.6s cubic-bezier(0.34,1.4,0.64,1) infinite; }
    `}</style>
    <g className="dh-pdf-doc">
      <rect x="4" y="4" width="22" height="30" rx="2.5" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5"/>
      <rect x="9" y="9" width="8" height="2" rx="1" fill={accent} fillOpacity="0.4"/>
      <rect x="9" y="13" width="12" height="2" rx="1" fill={accent} fillOpacity="0.3"/>
      <rect x="9" y="17" width="10" height="2" rx="1" fill={accent} fillOpacity="0.3"/>
      <text x="15" y="29" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">PDF</text>
    </g>
    <path d="M28 18 L32 18 M30 16 L32 18 L30 20" stroke={accent} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <g className="dh-pdf-img" style={{ opacity: 0 }}>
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
      @keyframes dh-ss-shuffle { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(3px); } }
      .dh-ss-f1 { animation: dh-ss-shuffle 2s ease-in-out 0s infinite; }
      .dh-ss-f2 { animation: dh-ss-shuffle 2s ease-in-out 0.3s infinite; }
    `}</style>
    <g className="dh-ss-f1">
      <rect x="2" y="6" width="14" height="12" rx="2" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="1.25"/>
      <rect x="4" y="8" width="6" height="4" rx="1" fill={accent} fillOpacity="0.3"/>
    </g>
    <g className="dh-ss-f2">
      <rect x="2" y="22" width="14" height="12" rx="2" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="1.25"/>
      <rect x="4" y="24" width="6" height="4" rx="1" fill={accent} fillOpacity="0.3"/>
    </g>
    <path d="M20 12 L26 8 M20 28 L26 22" stroke={accent} strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.5"/>
    <rect x="28" y="4" width="18" height="14" rx="2.5" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
    <text x="37" y="13" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">A</text>
    <rect x="28" y="22" width="18" height="14" rx="2.5" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1.25"/>
    <text x="37" y="31" fontSize="5" fill={accent} textAnchor="middle" fontWeight="700" fontFamily="monospace">B</text>
  </svg>
);


const IconAiOrganize: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <style>{`
      @keyframes dh-ao-drop { 0% { transform: translateY(-8px); opacity: 0; } 40%, 70% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(4px); opacity: 0; } }
      @keyframes dh-ao-sparkle { 0%, 100% { opacity: 0; transform: scale(0.5); } 50% { opacity: 1; transform: scale(1); } }
      .dh-ao-d1 { animation: dh-ao-drop 2.4s ease-in-out 0s infinite; }
      .dh-ao-d2 { animation: dh-ao-drop 2.4s ease-in-out 0.4s infinite; }
      .dh-ao-d3 { animation: dh-ao-drop 2.4s ease-in-out 0.8s infinite; }
      .dh-ao-s1 { transform-origin: 40px 8px; animation: dh-ao-sparkle 2s ease-in-out 0.2s infinite; }
      .dh-ao-s2 { transform-origin: 44px 14px; animation: dh-ao-sparkle 2s ease-in-out 0.8s infinite; }
    `}</style>
    {/* Folder body */}
    <path d="M4 16 L4 40 Q4 42 6 42 L38 42 Q40 42 40 40 L40 20 Q40 18 38 18 L22 18 L18 12 L6 12 Q4 12 4 14 Z" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25"/>
    <path d="M4 14 Q4 12 6 12 L18 12 L22 18 L38 18 Q40 18 40 20" stroke={accent} strokeWidth="1.25" fill={accent} fillOpacity="0.06"/>
    {/* Dropping items */}
    <g className="dh-ao-d1"><rect x="10" y="6" width="6" height="5" rx="1" fill={accent} fillOpacity="0.5" stroke={accent} strokeWidth="0.75"/></g>
    <g className="dh-ao-d2"><rect x="19" y="4" width="6" height="5" rx="1" fill={accent} fillOpacity="0.4" stroke={accent} strokeWidth="0.75"/></g>
    <g className="dh-ao-d3"><rect x="28" y="7" width="6" height="5" rx="1" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="0.75"/></g>
    {/* Folder labels */}
    <rect x="8" y="26" width="10" height="4" rx="1" fill={accent} fillOpacity="0.2"/>
    <rect x="21" y="26" width="10" height="4" rx="1" fill={accent} fillOpacity="0.2"/>
    <rect x="12" y="33" width="12" height="4" rx="1" fill={accent} fillOpacity="0.15"/>
    {/* AI sparkles */}
    <g className="dh-ao-s1">
      <path d="M40 8 L41 5 L42 8 L45 9 L42 10 L41 13 L40 10 L37 9 Z" fill={accent} fillOpacity="0.7"/>
    </g>
    <g className="dh-ao-s2">
      <path d="M44 14 L44.5 12.5 L45 14 L46.5 14.5 L45 15 L44.5 16.5 L44 15 L42.5 14.5 Z" fill={accent} fillOpacity="0.5"/>
    </g>
  </svg>
);

// ─── Constants ────────────────────────────────────────────────────────────────

const LS_PERSONA_KEY = "sammapix-persona";
const LS_INSTALL_DISMISSED_KEY = "sammapix-install-banner-dismissed";

/** Slugs surfaced in the top "Workflows" row — kept out of the grid to avoid duplicates. */
const WORKFLOW_FEATURED = new Set<string>(["weblift", "blogdrop"]);

// ─── Persona config ───────────────────────────────────────────────────────────

const PERSONA_LABELS: Record<Persona, { label: string; Icon: LucideIcon }> = {
  photographer: { label: "Photographer", Icon: Camera },
  blogger: { label: "Blogger / Content Creator", Icon: PenLine },
  ecommerce: { label: "E-commerce Seller", Icon: ShoppingBag },
  developer: { label: "Web Developer", Icon: Code },
  social: { label: "Social Media Manager", Icon: Share2 },
};

const PERSONAS: {
  id: Persona;
  label: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  { id: "photographer", label: "Photographer", description: "Shoots, edits, and delivers galleries", Icon: Camera },
  { id: "blogger", label: "Blogger / Content Creator", description: "Publishes articles with lots of images", Icon: PenLine },
  { id: "ecommerce", label: "E-commerce Seller", description: "Product photos for online stores", Icon: ShoppingBag },
  { id: "developer", label: "Web Developer", description: "Optimizes images for fast websites", Icon: Code },
  { id: "social", label: "Social Media Manager", description: "Creates content for multiple platforms", Icon: Share2 },
];

// ─── Persona -> Tool mappings ────────────────────────────────────────────────

const PERSONA_TOOL_MAP: Record<Persona, string[]> = {
  photographer: ["cull", "compress", "ai-rename", "filmlab", "geosort", "travelmap", "exif", "weblift", "smartsort"],
  blogger: ["compress", "ai-rename", "alt-text", "webp", "blogdrop", "resizepack", "batchname"],
  ecommerce: ["compress", "ai-rename", "resizepack", "stampit", "webp", "batchname"],
  developer: ["compress", "webp", "resizepack", "exif", "croproatio", "batchname", "3d-viewer", "json-formatter"],
  social: ["compress", "resizepack", "croproatio", "filmlab", "stampit", "batchname"],
};

// ─── Category tabs ────────────────────────────────────────────────────────────

/** All tab labels for the Browse-all filter bar: "All" + the 8 sidebar categories. */
const CATEGORIES: string[] = ["All", ...CATEGORY_ORDER];

// ─── Tool data (matching /tools page style with dashboard hrefs) ─────────────

interface DashToolEntry extends ToolCardData {
  slug: string;
  /** Legacy field kept for backwards compatibility — not used for filtering. */
  category: string[];
  isCombo?: boolean;
  /** Extra keywords for smart search — matches user intent, not just tool name */
  keywords: string[];
}

/** Suggested search phrases shown as placeholder rotation */
const SEARCH_SUGGESTIONS = [
  "make my photos smaller",
  "rename files for SEO",
  "convert HEIC from iPhone",
  "resize for Instagram",
  "remove metadata from photos",
  "add watermark to images",
  "find duplicate photos",
  "sort photos by location",
  "create subtitles from video",
  "convert images to WebP",
];

const ALL_DASH_TOOLS: DashToolEntry[] = [
  // Optimize
  {
    name: "Compress",
    slug: "compress",
    href: "/dashboard/tools/compress",
    tagline: "Shrink JPG, PNG, WebP, GIF -- no quality loss. Up to 90% smaller.",
    accent: "#6366F1",
    badges: ["Free", "Up to 90% smaller"],
    Icon: IconCompress,
    category: ["Optimize"],
    keywords: ["make photos smaller", "reduce file size", "optimize images", "shrink", "lighter", "weight", "kb", "mb", "slow website", "page speed", "too big", "too heavy"],
  },
  {
    name: "WebP Converter",
    slug: "webp",
    href: "/dashboard/tools/webp",
    tagline: "Convert any image to WebP. 25-34% smaller than JPEG.",
    accent: "#10B981",
    badges: ["Free", "25-34% smaller"],
    Icon: IconWebP,
    category: ["Optimize"],
    keywords: ["convert format", "change format", "webp", "modern format", "next gen", "jpg to webp", "png to webp", "save as webp"],
  },
  {
    name: "PNG to JPG",
    slug: "png-to-jpg",
    href: "/dashboard/tools/png-to-jpg",
    tagline: "Convert PNG to JPG. 70-90% smaller for photos. Batch up to 20 files.",
    accent: "#6366F1",
    badges: ["Free", "70-90% smaller"],
    Icon: IconPngToJpg,
    category: ["Optimize"],
    keywords: ["png to jpg", "png to jpeg", "convert png", "transparent png", "smaller png", "jpg export"],
  },
  {
    name: "WebP to JPG",
    slug: "webp-to-jpg",
    href: "/dashboard/tools/webp-to-jpg",
    tagline: "Convert WebP to JPG for universal compatibility. Batch up to 20 files.",
    accent: "#10B981",
    badges: ["Free", "Compatibility"],
    Icon: IconWebpToJpg,
    category: ["Optimize"],
    keywords: ["webp to jpg", "webp to jpeg", "convert webp", "webp compatibility", "email images", "legacy photoshop"],
  },
  {
    name: "WebP to PNG",
    slug: "webp-to-png",
    href: "/dashboard/tools/webp-to-png",
    tagline: "Convert WebP to PNG — lossless, transparency preserved.",
    accent: "#8B5CF6",
    badges: ["Free", "Transparency", "Lossless"],
    Icon: IconWebpToPng,
    category: ["Optimize"],
    keywords: ["webp to png", "webp transparent png", "transparent sticker", "alpha channel", "lossless convert", "preserve transparency"],
  },
  {
    name: "SVG to PNG",
    slug: "svg-to-png",
    href: "/dashboard/tools/svg-to-png",
    tagline: "Rasterize SVG vectors to PNG — 1x-4x or custom resolution.",
    accent: "#F97316",
    badges: ["Free", "Any size", "Transparency"],
    Icon: IconSvgToPng,
    category: ["Optimize"],
    keywords: ["svg to png", "rasterize svg", "svg converter", "high resolution png", "app icon", "favicon source", "vector to raster"],
  },
  {
    name: "GIF to MP4",
    slug: "gif-to-mp4",
    href: "/dashboard/tools/gif-to-mp4",
    tagline: "Convert animated GIF to MP4/WebM — 80-90% smaller files.",
    accent: "#EC4899",
    badges: ["Free", "Video", "Batch"],
    Icon: IconGifToMp4,
    category: ["Optimize"],
    keywords: ["gif to mp4", "animated gif to video", "compress gif", "twitter gif", "discord gif", "webm", "video converter"],
  },
  {
    name: "Favicon Generator",
    slug: "ico-generator",
    href: "/dashboard/tools/ico-generator",
    tagline: "Build multi-size favicon.ico from PNG, SVG, JPG, WebP or GIF.",
    accent: "#0EA5E9",
    badges: ["Free", "Dev"],
    Icon: IconIcoGenerator,
    category: ["Optimize"],
    keywords: ["favicon", "ico generator", "favicon.ico", "png to ico", "svg to ico", "browser tab icon", "website icon"],
  },
  {
    name: "Merge PDF",
    slug: "pdf-merge",
    href: "/dashboard/tools/pdf-merge",
    tagline: "Combine multiple PDFs into one — drag to reorder.",
    accent: "#DC2626",
    badges: ["Free", "Privacy", "Batch"],
    Icon: IconPdfMerge,
    category: ["Optimize"],
    keywords: ["merge pdf", "combine pdf", "pdf merger", "join pdf", "pdf combiner", "concatenate pdf", "invoice pack"],
  },
  {
    name: "Color Picker",
    slug: "color-picker",
    href: "/dashboard/tools/color-picker",
    tagline: "Eyedrop HEX/RGB/HSL from any image + auto 6-color palette.",
    accent: "#A855F7",
    badges: ["Free", "Design"],
    Icon: IconColorPicker,
    category: ["Creative"],
    keywords: ["color picker", "eyedropper", "hex from image", "rgb picker", "palette extractor", "brand colors", "dominant colors"],
  },
  {
    name: "HEIC Converter",
    slug: "heic",
    href: "/dashboard/tools/heic",
    tagline: "Convert iPhone HEIC photos to JPG or WebP. Free, no upload limit.",
    accent: "#6366F1",
    badges: ["Free", "iPhone", "Batch"],
    Icon: IconHEIC,
    category: ["Optimize"],
    keywords: ["iphone photos", "heic to jpg", "apple photos", "cant open photos", "heif", "ios", "convert iphone"],
  },
  {
    name: "PDF to Image",
    slug: "pdf-to-image",
    href: "/dashboard/tools/pdf-to-image",
    tagline: "Convert each PDF page to JPG, PNG, or WebP. Adjustable resolution. ZIP download.",
    accent: "#6366F1",
    badges: ["Free", "No upload"],
    Icon: IconPdfToImage,
    category: ["Optimize"],
    keywords: ["pdf to jpg", "pdf to png", "extract pages", "document to image", "screenshot pdf", "convert pdf"],
  },
  {
    name: "Batch Resize",
    slug: "resizepack",
    href: "/dashboard/tools/resizepack",
    tagline: "Resize for Instagram, Twitter, LinkedIn with one click.",
    accent: "#14B8A6",
    badges: ["Free", "Social presets"],
    Icon: IconResizePack,
    category: ["Optimize"],
    keywords: ["resize", "dimensions", "pixels", "instagram size", "facebook size", "twitter size", "thumbnail", "social media", "make bigger", "make smaller", "scale"],
  },
  {
    name: "Crop & Ratio",
    slug: "croproatio",
    href: "/dashboard/tools/croproatio",
    tagline: "Crop to exact ratios -- 1:1, 16:9, 4:3, A4 and more.",
    accent: "#EC4899",
    badges: ["Free", "9 ratios"],
    Icon: IconCropRatio,
    category: ["Optimize"],
    keywords: ["crop", "cut", "aspect ratio", "square", "portrait", "landscape", "16:9", "4:3", "1:1", "trim", "a4", "print"],
  },

  // AI
  {
    name: "LUT Generator",
    slug: "color-match",
    href: "/dashboard/tools/color-match",
    tagline: "Extract 3D LUT from any photo, batch-apply to 50 photos, export .cube for Lightroom.",
    accent: "#F59E0B",
    badges: ["Free", "NEW"],
    Icon: IconColorPicker,
    category: ["AI"],
    keywords: ["lut", "cube", "color match", "color grading", "extract lut", "color transfer", "lightroom lut", "premiere lut", "davinci lut", "match colors", "consistent look", "color palette"],
  },
  {
    name: "Batch Photo Enhancer",
    slug: "photo-enhance",
    href: "/dashboard/tools/photo-enhance",
    tagline: "AI clean compressed photos + 2x super-resolution on a batch. Runs in browser.",
    accent: "#8B5CF6",
    badges: ["Free", "NEW"],
    Icon: IconUpscale,
    category: ["AI"],
    keywords: ["enhance photo", "fix blurry", "improve quality", "jpeg artifacts", "compression", "ai enhance", "super resolution", "swin2sr", "batch enhance"],
  },
  {
    name: "AI Rename",
    slug: "ai-rename",
    href: "/dashboard/tools/ai-rename",
    tagline: "AI generates SEO-optimized filenames and alt text in under 3 seconds.",
    accent: "#8B5CF6",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconAIRename,
    category: ["AI"],
    keywords: ["rename files", "seo filename", "seo name", "image name", "file name", "optimize name", "google images", "search engine"],
  },
  {
    name: "AI Alt Text",
    slug: "alt-text",
    href: "/dashboard/tools/alt-text",
    tagline: "Generate accessibility-compliant alt text for images using Gemini AI.",
    accent: "#8B5CF6",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconAltText,
    category: ["AI"],
    keywords: ["alt text", "alt tag", "accessibility", "screen reader", "a11y", "description", "wcag", "seo alt"],
  },
  {
    name: "Document Extractor",
    slug: "extract-document",
    href: "/dashboard/tools/extract-document",
    tagline: "Extract data from receipts & invoices with AI — JSON & CSV export.",
    accent: "#6366F1",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconExtractDocument,
    category: ["AI"],
    keywords: ["receipt scanner", "invoice parser", "extract receipt data", "document ocr", "pdf invoice", "receipt to spreadsheet", "structured data", "line items"],
  },
  {
    name: "Transcribe",
    slug: "transcribe",
    href: "/dashboard/tools/transcribe",
    tagline: "AI transcription with timestamps. SRT subtitles in seconds.",
    accent: "#0891B2",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconTranscribe,
    category: ["AI"],
    keywords: ["subtitles", "captions", "srt", "speech to text", "video to text", "audio to text", "transcript", "closed captions"],
  },
  {
    name: "Web Optimize",
    slug: "weblift",
    href: "/dashboard/tools/weblift",
    tagline: "Compress, convert to WebP, and AI-rename in one click.",
    accent: "#3B82F6",
    badges: ["Login required", "Multi-step"],
    Icon: IconWebLift,
    category: ["AI"],
    isCombo: true,
    keywords: ["web ready", "website images", "optimize for web", "page speed", "lighthouse", "core web vitals", "fast website"],
  },
  {
    name: "AI Photo Sort",
    slug: "smartsort",
    href: "/dashboard/tools/smartsort",
    tagline: "AI analyzes images and sorts them into categories automatically.",
    accent: "#22C55E",
    badges: ["AI-powered", "Login required"],
    Icon: IconSmartSort,
    category: ["AI"],
    keywords: ["organize photos", "sort images", "categorize", "classify", "auto folder", "group photos", "smart folders"],
  },
  {
    name: "AI Organize",
    slug: "ai-organize",
    href: "/dashboard/tools/ai-organize",
    tagline: "Drop 100+ photos. AI sorts into folders, finds duplicates, renames for SEO.",
    accent: "#8B5CF6",
    badges: ["Login required", "Gemini Flash", "NEW"],
    Icon: IconAiOrganize,
    category: ["AI"],
    keywords: ["organize photos", "sort folders", "categorize", "auto folders", "bulk organize", "clean up photos", "sort by category", "ai folders", "group images", "mass organize"],
  },

  // Workflows
  {
    name: "Blog Ready",
    slug: "blogdrop",
    href: "/dashboard/tools/blogdrop",
    tagline: "Blog-ready images in one drop. Compress, resize, WebP, SEO names.",
    accent: "#8B5CF6",
    badges: ["Login required", "Multi-step"],
    Icon: IconBlogDrop,
    category: ["Workflows"],
    isCombo: true,
    keywords: ["blog images", "wordpress", "article photos", "blog post", "content images", "publish"],
  },

  // Creative
  {
    name: "Film Filters",
    slug: "filmlab",
    href: "/dashboard/tools/filmlab",
    tagline: "14 analog film presets -- Kodak Gold, Fuji, Ilford and 8 Samma originals.",
    accent: "#F59E0B",
    badges: ["Free", "14 presets"],
    Icon: IconFilmLab,
    category: ["Creative"],
    keywords: ["filter", "preset", "vintage", "analog", "film look", "kodak", "fuji", "retro", "color grade", "mood"],
  },
  {
    name: "Watermark",
    slug: "stampit",
    href: "/dashboard/tools/stampit",
    tagline: "Batch watermark with text or logo. 9 positions + tiled filigrana.",
    accent: "#06B6D4",
    badges: ["Free", "Batch"],
    Icon: IconStampIt,
    category: ["Creative"],
    keywords: ["watermark", "logo", "copyright", "stamp", "protect photos", "brand", "overlay text", "signature"],
  },

  // Organize
  {
    name: "EXIF Viewer",
    slug: "exif",
    href: "/dashboard/tools/exif",
    tagline: "Strip GPS, camera data and all metadata from photos.",
    accent: "#EF4444",
    badges: ["Free", "Privacy"],
    Icon: IconEXIF,
    category: ["Organize"],
    keywords: ["metadata", "gps", "location data", "privacy", "remove data", "camera info", "exif data", "strip metadata", "where was photo taken"],
  },
  {
    name: "Find Duplicates",
    slug: "twinhunt",
    href: "/dashboard/tools/twinhunt",
    tagline: "Perceptual hashing finds exact and near-duplicate photos.",
    accent: "#F97316",
    badges: ["Free", "pHash"],
    Icon: IconTwinHunt,
    category: ["Organize"],
    keywords: ["duplicates", "duplicate photos", "same photo", "similar images", "clean up", "free space", "delete copies"],
  },
  {
    name: "Sort by Location",
    slug: "geosort",
    href: "/dashboard/tools/geosort",
    tagline: "Sort photos by country using GPS EXIF data.",
    accent: "#22C55E",
    badges: ["Free", "GPS"],
    Icon: IconGeoSort,
    category: ["Organize"],
    keywords: ["sort by country", "organize by place", "travel photos", "gps sort", "location sort", "where taken", "group by city"],
  },
  {
    name: "Photo Map",
    slug: "travelmap",
    href: "/dashboard/tools/travelmap",
    tagline: "Generate an interactive map from your travel photos.",
    accent: "#3B82F6",
    badges: ["Free", "GPS"],
    Icon: IconTravelMap,
    category: ["Organize"],
    keywords: ["map", "travel map", "photo map", "where i traveled", "trip map", "gps map", "pin photos on map"],
  },
  {
    name: "Cull",
    slug: "cull",
    href: "/dashboard/tools/cull",
    tagline: "Rate and cull a shoot in minutes. Star rating system.",
    accent: "#F43F5E",
    badges: ["Free", "Star rating"],
    Icon: IconCull,
    category: ["Organize"],
    keywords: ["cull photos", "rate photos", "star rating", "select best", "pick photos", "review shoot", "delete bad photos", "lightroom cull"],
  },
  {
    name: "Batch Rename",
    slug: "batchname",
    href: "/dashboard/tools/batchname",
    tagline: "Rename files with a custom pattern. No AI, 100% client-side, unlimited.",
    accent: "#F59E0B",
    badges: ["Free", "Unlimited"],
    Icon: IconBatchName,
    category: ["Organize"],
    keywords: ["rename many files", "bulk rename", "pattern rename", "sequential", "number files", "prefix", "suffix"],
  },
  {
    name: "Clean Background",
    slug: "remove-bg",
    href: "/dashboard/tools/remove-bg",
    tagline: "Remove image background instantly with AI. Get transparent PNG or white background.",
    accent: "#EC4899",
    badges: ["Free", "AI-powered"],
    Icon: IconRemoveBg,
    category: ["AI"],
    keywords: ["remove background", "transparent", "cut out", "erase background", "white background", "product photo", "profile picture", "bg remover"],
  },
  {
    name: "Enhance Resolution",
    slug: "upscale",
    href: "/dashboard/tools/upscale",
    tagline: "AI upscale images 2x or 4x without losing quality.",
    accent: "#8B5CF6",
    badges: ["Login required", "AI"],
    Icon: IconUpscale,
    category: ["AI"],
    keywords: ["upscale", "enhance", "increase resolution", "make bigger", "enlarge", "4k", "hd", "higher resolution", "super resolution"],
  },
  {
    name: "Passport Photo",
    slug: "passport-photo",
    href: "/dashboard/tools/passport-photo",
    tagline: "AI passport & visa photo maker for 140+ countries. Auto background removal.",
    accent: "#3B82F6",
    badges: ["Free", "140+ countries"],
    Icon: IconPassportPhoto,
    category: ["AI"],
    keywords: ["passport photo", "visa photo", "id photo", "passport size", "biometric", "2x2", "35x45", "white background passport"],
  },
  {
    name: "Image to Text",
    slug: "image-to-text",
    href: "/dashboard/tools/image-to-text",
    tagline: "Extract text from images with AI-powered OCR. 50+ languages.",
    accent: "#F59E0B",
    badges: ["Login required", "Gemini Flash"],
    Icon: IconAIRename,
    category: ["AI"],
    keywords: ["ocr", "extract text", "image to text", "read text from image", "scan document", "copy text from photo", "handwriting"],
  },
  {
    name: "JPG to PDF",
    slug: "jpg-to-pdf",
    href: "/dashboard/tools/jpg-to-pdf",
    tagline: "Merge multiple images into a single PDF. Reorder pages, choose page size.",
    accent: "#DC2626",
    badges: ["Free", "No upload"],
    Icon: IconJpgToPdf,
    category: ["Optimize"],
    keywords: ["jpg to pdf", "images to pdf", "merge pdf", "combine images", "photo to pdf", "pictures to document", "create pdf", "make pdf"],
  },
  {
    name: "JXL Converter",
    slug: "jxl",
    href: "/dashboard/tools/jxl",
    tagline: "Convert JPEG XL to JPG/PNG/WebP or vice versa. Next-gen format.",
    accent: "#F59E0B",
    badges: ["Free", "Next-Gen"],
    Icon: IconJxl,
    category: ["Optimize"],
    keywords: ["jxl", "jpeg xl", "jxl to jpg", "jxl to png", "convert jxl", "next gen format", "jxl converter", "open jxl"],
  },
  {
    name: "Open RAR Online",
    slug: "unrar",
    href: "/dashboard/tools/unrar",
    tagline: "Extract RAR files in-browser. View list, download files, convert to ZIP.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconUnrar,
    category: ["Optimize"],
    keywords: ["open rar", "unrar", "extract rar", "rar to zip", "open rar mac", "rar extractor", "rar opener", "view rar", "rar file", "archive extractor"],
  },
  {
    name: "Open 7z Online",
    slug: "open-7z",
    href: "/dashboard/tools/open-7z",
    tagline: "Extract .7z files in-browser. View list, download files, convert to ZIP.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpen7z,
    category: ["Optimize"],
    keywords: ["open 7z", "extract 7z", "7z to zip", "open 7z mac", "7z extractor", "7z opener", "view 7z", "7z file", "7zip online", "7z extractor online"],
  },
  {
    name: "Open PSD",
    slug: "open-psd",
    href: "/dashboard/tools/open-psd",
    tagline: "View Photoshop .psd files in-browser. Export PNG/JPG, no Photoshop. Batch + ZIP.",
    accent: "#6366F1",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfToImage,
    category: ["Optimize"],
    keywords: ["open psd", "psd viewer", "view psd without photoshop", "psd to png", "psd to jpg", "open photoshop file", "psd opener"],
  },
  {
    name: "Open TIFF",
    slug: "open-tiff",
    href: "/dashboard/tools/open-tiff",
    tagline: "View .tif / .tiff files in-browser and convert to PNG/JPG. Browsers can't show TIFF — this can.",
    accent: "#10B981",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfToImage,
    category: ["Optimize"],
    keywords: ["open tiff", "tiff viewer", "view tiff", "open tif file", "tiff to jpg", "tiff to png", "multipage tiff"],
  },
  {
    name: "Open AI File",
    slug: "open-ai",
    href: "/dashboard/tools/open-ai",
    tagline: "View Illustrator .ai files in-browser and export PNG/JPG. No Illustrator needed.",
    accent: "#F97316",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfToImage,
    category: ["Optimize"],
    keywords: ["open ai file", "ai file viewer", "view ai file", "open illustrator file", "ai to png", "ai to jpg", "illustrator viewer"],
  },
  {
    name: "CAB File Opener",
    slug: "open-cab",
    href: "/dashboard/tools/open-cab",
    tagline: "Extract Windows Cabinet .cab files in-browser. View drivers, installers, and update packages. No upload.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpenCab,
    category: ["Optimize"],
    keywords: ["open cab file", "extract cab", "cab extractor", "windows cabinet", "cab to zip", "open cab mac", "cab file viewer", "open cab online", "cab extractor online", "driver cab extractor"],
  },
  {
    name: "Aspect Ratio Calculator",
    slug: "aspect-ratio",
    href: "/dashboard/tools/aspect-ratio",
    tagline: "Convert any aspect ratio to exact pixels (9:16, 16:9, 4:3) and back. No upload needed.",
    accent: "#6366F1",
    badges: ["Free", "No upload"],
    Icon: IconAspectRatio,
    category: ["Creative"],
    keywords: ["aspect ratio", "9:16 in px", "16:9 pixels", "ratio calculator", "pixels to ratio", "resolution calculator", "9:16 size", "4:3 in pixels", "ratio to pixels", "image dimensions"],
  },
  {
    name: "Compress PDF",
    slug: "pdf-compress",
    href: "/dashboard/tools/pdf-compress",
    tagline: "Reduce PDF file size with Low/Medium/High quality presets. See before/after. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfCompress,
    category: ["Optimize"],
    keywords: ["compress pdf", "reduce pdf size", "shrink pdf", "pdf compressor", "smaller pdf", "pdf for email", "pdf file size", "make pdf smaller", "pdf optimizer"],
  },
  {
    name: "Rotate PDF",
    slug: "pdf-rotate",
    href: "/dashboard/tools/pdf-rotate",
    tagline: "Rotate PDF pages per-page or all at once. Text stays selectable. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfRotate,
    category: ["Optimize"],
    keywords: ["rotate pdf", "turn pdf sideways", "fix pdf orientation", "pdf rotation", "rotate scanned pdf", "rotate single page pdf", "rotate pdf and save", "rotate pdf free"],
  },
  {
    name: "Unlock PDF",
    slug: "pdf-unlock",
    href: "/dashboard/tools/pdf-unlock",
    tagline: "Remove PDF usage restrictions (printing, copying, editing) in your browser. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfUnlock,
    category: ["Optimize"],
    keywords: ["unlock pdf", "remove pdf password", "pdf restrictions", "enable printing pdf", "copy text from pdf", "pdf permissions", "remove owner password pdf", "unlock pdf online free"],
  },
  {
    name: "PDF Page Numbers",
    slug: "pdf-page-numbers",
    href: "/dashboard/tools/pdf-page-numbers",
    tagline: "Add page numbers to every page of a PDF in your browser. 6 positions, 3 formats. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfPageNumbers,
    category: ["Optimize"],
    keywords: ["add page numbers to pdf", "number pdf pages", "insert page numbers pdf", "pdf page numbering", "pdf pagination", "pdf page counter", "add folio numbers pdf"],
  },
  {
    name: "Password Protect PDF",
    slug: "pdf-protect",
    href: "/dashboard/tools/pdf-protect",
    tagline: "Add a password to any PDF in your browser. Encrypted locally — never uploaded. Free, instant.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfProtect,
    category: ["Optimize"],
    keywords: ["password protect pdf", "add password to pdf", "encrypt pdf", "lock pdf", "pdf password free", "protect pdf online", "pdf encryption", "secure pdf", "add open password pdf"],
  },
  {
    name: "Rotate Image",
    slug: "rotate-image",
    href: "/dashboard/tools/rotate-image",
    tagline: "Rotate JPG, PNG and WebP 90°, 180° or any custom angle. Batch rotate up to 200 files on Pro. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconRotateImage,
    category: ["Optimize", "Creative"],
    keywords: ["rotate image", "rotate photo", "rotate picture", "turn image sideways", "rotate jpg", "rotate png", "rotate 90 degrees", "rotate 180 degrees", "batch rotate", "fix sideways photo", "straighten photo", "image rotation"],
  },
  {
    name: "Flip Image",
    slug: "flip-image",
    href: "/dashboard/tools/flip-image",
    tagline: "Mirror JPG, PNG and WebP horizontally or vertically. Batch flip up to 200 files on Pro. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconFlipImage,
    category: ["Optimize", "Creative"],
    keywords: ["flip image", "mirror image", "mirror photo", "flip photo horizontal", "flip photo vertical", "flip picture", "mirror picture", "flip image online", "batch flip images", "flip image free", "mirror image online", "flip horizontally", "flip vertically"],
  },
  {
    name: "Add Border to Image",
    slug: "add-border",
    href: "/dashboard/tools/add-border",
    tagline: "Add a colored border or frame to photos. Custom color, width 1-200 px, per-side mode. Batch + ZIP. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconAddBorder,
    category: ["Optimize", "Creative"],
    keywords: ["add border to image", "add frame to photo", "image border online", "white border photo", "black border image", "polaroid border", "photo frame free", "picture border", "add border no upload", "batch border images", "custom border color"],
  },
  {
    name: "Round Image",
    slug: "round-image",
    href: "/dashboard/tools/round-image",
    tagline: "Circle crop or rounded corners with transparent PNG output. Batch + ZIP. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Batch", "No upload"],
    Icon: IconRoundImage,
    category: ["Optimize", "Creative"],
    keywords: ["round image", "circle crop image", "crop image into circle", "round profile picture", "rounded corners image", "circle avatar maker", "transparent png circle", "make image round", "circular image online", "round corners photo free"],
  },
  {
    name: "Add Text to Image",
    slug: "add-text-to-image",
    href: "/dashboard/tools/add-text-to-image",
    tagline: "Write text on any photo. Font, size, color, outline, 9-position grid, live preview. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "No upload"],
    Icon: IconAddText,
    category: ["Optimize", "Creative"],
    keywords: ["add text to image", "add text to photo", "write on image", "image caption maker", "text on picture", "add words to photo", "add caption to photo free", "text overlay image", "photo text editor online", "watermark text photo"],
  },
  {
    name: "Image to Base64",
    slug: "image-to-base64",
    href: "/dashboard/tools/image-to-base64",
    tagline: "Encode any image to a Base64 Data URI — or decode a base64 string back to an image. Copy as CSS, HTML or plain string. No upload.",
    accent: "#6366F1",
    badges: ["Free", "Dev", "No upload"],
    Icon: IconImageToBase64,
    category: ["Optimize", "Creative"],
    keywords: ["image to base64", "base64 image", "data uri", "encode image", "base64 to image", "embed image css", "embed image html", "inline image", "base64 string", "base64 converter", "data uri generator", "base64 decoder"],
  },
  {
    name: "Photo Collage Maker",
    slug: "collage-maker",
    href: "/dashboard/tools/collage-maker",
    tagline: "Combine 2-9 photos into a grid collage. 8 layouts, custom gap, color. Download JPG or PNG. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "No upload"],
    Icon: IconCollageMaker,
    category: ["Creative"],
    keywords: ["collage", "photo collage", "grid", "combine photos", "picture grid", "image grid", "collage maker", "photo grid", "merge photos", "photo mosaic", "multi photo"],
  },
  {
    name: "Delete PDF Pages",
    slug: "remove-pdf-pages",
    href: "/dashboard/tools/remove-pdf-pages",
    tagline: "Remove specific pages from a PDF. Click thumbnails to mark, range input supported. No upload.",
    accent: "#EF4444",
    badges: ["Free", "No upload"],
    Icon: IconRemovePdfPages,
    category: ["Optimize"],
    keywords: ["delete pdf pages", "remove pdf pages", "pdf page remover", "delete page pdf", "remove page from pdf", "pdf editor", "pdf page delete"],
  },
  {
    name: "Watermark PDF",
    slug: "pdf-watermark",
    href: "/dashboard/tools/pdf-watermark",
    tagline: "Stamp CONFIDENTIAL, DRAFT or your logo on every PDF page. Opacity, rotation, tile. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfWatermark,
    category: ["Optimize"],
    keywords: ["watermark pdf", "add watermark to pdf", "pdf watermark", "stamp pdf", "confidential pdf", "draft watermark", "pdf logo watermark", "watermark document", "stamp confidential", "pdf stamp"],
  },
  {
    name: "Sign PDF",
    slug: "pdf-sign",
    href: "/dashboard/tools/pdf-sign",
    tagline: "Draw or upload a signature and embed it on any PDF page. No upload, no account.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No Signup"],
    Icon: IconPdfSign,
    category: ["Optimize"],
    keywords: ["sign pdf", "add signature to pdf", "esign pdf", "draw signature pdf", "pdf signature", "sign pdf online", "pdf sign free", "electronic signature pdf", "pdf e-sign", "sign document online"],
  },
  {
    name: "Organize PDF Pages",
    slug: "pdf-organize",
    href: "/dashboard/tools/pdf-organize",
    tagline: "Drag thumbnails or use arrow buttons to reorder PDF pages. No upload, no quality loss.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No Signup"],
    Icon: IconPdfOrganize,
    category: ["Optimize"],
    keywords: ["organize pdf pages", "reorder pdf pages", "rearrange pdf pages", "sort pdf pages", "move pdf pages", "pdf page organizer", "change pdf page order", "reorder pdf online free"],
  },
  {
    name: "Crop PDF",
    slug: "crop-pdf",
    href: "/dashboard/tools/crop-pdf",
    tagline: "Trim Top/Right/Bottom/Left margins from every PDF page. Live preview. Points or %. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No Signup"],
    Icon: IconCropPdf,
    category: ["Optimize"],
    keywords: ["crop pdf", "crop pdf online", "trim pdf margins", "remove white margins pdf", "crop pdf pages", "crop pdf free", "pdf margin cutter", "reduce pdf margins", "pdf crop tool"],
  },
  {
    name: "Flatten PDF",
    slug: "flatten-pdf",
    href: "/dashboard/tools/flatten-pdf",
    tagline: "Merge form fields into the page — filled values become permanent and non-editable. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconFlattenPdf,
    category: ["Optimize"],
    keywords: ["flatten pdf", "flatten pdf online", "flatten pdf form", "make pdf non-editable", "flatten fillable pdf", "lock pdf form fields", "flatten pdf free", "pdf flatten fields browser"],
  },
  {
    name: "TXT to PDF",
    slug: "txt-to-pdf",
    href: "/dashboard/tools/txt-to-pdf",
    tagline: "Convert .txt files or pasted text to PDF in your browser. Word-wrap, A4/Letter, Courier or Helvetica. No upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTxtToPdf,
    category: ["Optimize"],
    keywords: ["txt to pdf", "convert text to pdf", "text file to pdf", "txt to pdf converter", "notepad to pdf", "txt to pdf no upload", "plain text to pdf", "convert txt to pdf browser"],
  },
  {
    name: "Word to PDF",
    slug: "word-to-pdf",
    href: "/dashboard/tools/word-to-pdf",
    tagline: "Convert .docx files to PDF in your browser. Preserves headings, paragraphs, lists and images. Nothing uploaded. Free for single files.",
    accent: "#6366F1",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconWordToPdf,
    category: ["Optimize"],
    keywords: ["word to pdf", "docx to pdf", "convert word to pdf free", "word to pdf no upload", "docx to pdf converter", "word document to pdf", "convert docx to pdf online"],
  },
  {
    name: "RAR to ZIP",
    slug: "rar-to-zip",
    href: "/dashboard/tools/rar-to-zip",
    tagline: "Convert RAR archives to ZIP in your browser. Extract + repackage, folder structure preserved, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconRarToZip,
    category: ["Optimize"],
    keywords: ["rar to zip", "convert rar to zip", "rar to zip online", "change rar to zip", "rar to zip free", "open rar as zip", "rar converter", "rar to zip no upload", "rar to zip mac"],
  },
  {
    name: "7Z to ZIP",
    slug: "7z-to-zip",
    href: "/dashboard/tools/7z-to-zip",
    tagline: "Convert 7Z archives to ZIP in your browser. Extract + repackage, folder structure preserved, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconSevenZToZip,
    category: ["Optimize"],
    keywords: ["7z to zip", "convert 7z to zip", "7z to zip online", "extract 7z to zip", "7z to zip free", "7z converter", "7z to zip no upload", "7z to zip mac", "open 7z as zip"],
  },
  {
    name: "TAR to ZIP",
    slug: "tar-to-zip",
    href: "/dashboard/tools/tar-to-zip",
    tagline: "Convert TAR archives (.tar, .tar.gz, .tgz, .tar.bz2, .tar.xz) to ZIP in your browser. Extract + repackage, folder structure preserved, no upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTarToZip,
    category: ["Optimize"],
    keywords: ["tar to zip", "convert tar to zip", "tar.gz to zip", "tgz to zip", "tar bz2 to zip", "tar xz to zip", "extract tar online", "tar to zip no upload", "tar to zip free"],
  },
  {
    name: "Minecraft File Extractor",
    slug: "minecraft-extractor",
    href: "/dashboard/tools/minecraft-extractor",
    tagline: "Open .mcpack, .mcworld and .mctemplate files in your browser. View contents, download files or export as ZIP. No upload.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconMinecraftExtractor,
    category: ["Optimize"],
    keywords: ["mcpack extractor", "open mcworld", "extract mcpack", "minecraft pack extractor", "mctemplate", "mcworld to zip", "open minecraft file", "mcpack viewer", "minecraft extractor online"],
  },
  {
    name: "APK Extractor",
    slug: "apk-extractor",
    href: "/dashboard/tools/apk-extractor",
    tagline: "An APK is a ZIP archive. Open and extract its contents in your browser — no upload, no tools to install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconApkExtractor,
    category: ["Optimize"],
    keywords: ["extract apk", "open apk file", "apk extractor", "unzip apk", "view apk contents", "apk to zip", "xapk extractor", "open apk online", "apk file viewer"],
  },
  {
    name: "IPA Extractor",
    slug: "ipa-extractor",
    href: "/dashboard/tools/ipa-extractor",
    tagline: "An IPA is a ZIP archive. Open and extract the contents of an iOS .ipa app package in your browser — no upload, no install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconIpaExtractor,
    category: ["Optimize"],
    keywords: ["extract ipa", "open ipa file", "ipa extractor", "unzip ipa", "ipa to zip", "open ipa online", "ios app extractor", "ipa file viewer"],
  },
  {
    name: "ISO Extractor",
    slug: "iso-extractor",
    href: "/dashboard/tools/iso-extractor",
    tagline: "Browse and extract files from an ISO disc image in your browser — no upload, no need to mount or burn it.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconIsoExtractor,
    category: ["Optimize"],
    keywords: ["extract iso", "open iso file", "iso extractor", "browse iso contents", "iso to zip", "open iso online", "iso image extractor", "no mount iso", "iso file viewer"],
  },
  {
    name: "JAR File Extractor",
    slug: "extract-jar",
    href: "/dashboard/tools/extract-jar",
    tagline: "Open and extract Java .jar and .war archives in your browser. View class files and resources. No Java install, no upload.",
    accent: "#6366F1",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconExtractJar,
    category: ["Optimize"],
    keywords: ["jar extractor", "open jar file", "extract jar online", "jar to zip", "war file extractor", "java archive extractor", "open jar browser", "jar file viewer"],
  },
  {
    name: "GZ File Opener",
    slug: "open-gz",
    href: "/dashboard/tools/open-gz",
    tagline: "Open and extract .gz and .gzip files in your browser. Plain GZ and tar.gz both supported. No upload, no software to install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpenGz,
    category: ["Optimize"],
    keywords: ["gz opener", "open gz file", "extract gz online", "open gzip browser", "gz to zip", "tar gz opener", "gzip extractor", "open gz mac", "gzip file viewer"],
  },
  {
    name: "XZ File Opener",
    slug: "open-xz",
    href: "/dashboard/tools/open-xz",
    tagline: "Open and extract .xz files (LZMA2) in your browser. Plain XZ and tar.xz both supported. No upload, no software to install.",
    accent: "#0EA5E9",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconOpenXz,
    category: ["Optimize"],
    keywords: ["xz opener", "open xz file", "extract xz online", "open xz browser", "xz to zip", "tar xz opener", "lzma extractor", "open xz mac", "xz file viewer"],
  },
  {
    name: "Barcode Generator",
    slug: "barcode-generator",
    href: "/dashboard/tools/barcode-generator",
    tagline: "Generate CODE128, EAN-13, UPC-A, CODE39, ITF-14 and more barcodes. Download PNG or SVG. 100% in your browser — no upload, no account.",
    accent: "#6366F1",
    badges: ["Free", "PNG + SVG", "No upload"],
    Icon: IconBarcodeGenerator,
    category: ["Optimize", "Creative"],
    keywords: ["barcode generator", "ean barcode generator", "code128 barcode", "upc barcode", "free barcode maker", "barcode png svg", "generate barcode online", "barcode no upload"],
  },
  {
    name: "QR Code Generator",
    slug: "qr-code-generator",
    href: "/dashboard/tools/qr-code-generator",
    tagline: "Generate QR codes for URL, text, Wi-Fi and email. Download PNG or SVG. 100% in your browser — no upload, no account.",
    accent: "#6366F1",
    badges: ["Free", "PNG + SVG", "No upload"],
    Icon: IconQrCodeGenerator,
    category: ["Optimize", "Creative"],
    keywords: ["qr code generator", "create qr code", "qr code free", "qr code no signup", "wifi qr code", "qr code png svg", "qr code maker", "generate qr code online"],
  },
  {
    name: "QR Code Reader",
    slug: "qr-code-reader",
    href: "/dashboard/tools/qr-code-reader",
    tagline: "Decode any QR code from an image or your camera. URL, Wi-Fi, text and more — 100% in your browser, no upload, no app.",
    accent: "#6366F1",
    badges: ["Free", "Image or Camera", "No upload"],
    Icon: IconQrCodeReader,
    category: ["Optimize", "Creative"],
    keywords: ["qr code reader", "decode qr code", "scan qr from image", "read qr code", "qr scanner online", "qr code decoder", "scan qr screenshot", "qr code reader no upload"],
  },
  {
    name: "Barcode Reader",
    slug: "barcode-reader",
    href: "/dashboard/tools/barcode-reader",
    tagline: "Decode EAN-13, UPC-A, CODE128, CODE39, QR and more from an image or camera — 100% in your browser, no upload, no app.",
    accent: "#6366F1",
    badges: ["Free", "EAN / UPC / CODE128", "No upload"],
    Icon: IconBarcodeReader,
    category: ["Optimize", "Creative"],
    keywords: ["barcode reader", "scan barcode from image", "decode ean upc", "read barcode picture", "barcode scanner online", "ean 13 reader", "upc decoder", "barcode reader no upload"],
  },
  {
    name: "Hash Generator",
    slug: "hash-generator",
    href: "/dashboard/tools/hash-generator",
    tagline: "Generate MD5, SHA-1, SHA-256, SHA-384, SHA-512 hashes from text or any file — 100% in your browser, no upload.",
    accent: "#6366F1",
    badges: ["Free", "SHA-256 / MD5", "No upload"],
    Icon: IconHashGenerator,
    category: ["Optimize", "Creative"],
    keywords: ["hash generator", "sha256 generator", "md5 hash online", "file checksum", "sha512 generator", "sha1 hash", "file hash browser", "hash text online", "checksum calculator", "hash no upload"],
  },
  {
    name: "URL Encoder / Decoder",
    slug: "url-encode-decode",
    href: "/dashboard/tools/url-encode-decode",
    tagline: "Encode or decode URL percent-encoded text instantly in your browser. encodeURIComponent + encodeURI. No upload.",
    accent: "#6366F1",
    badges: ["Free", "encodeURIComponent", "No upload"],
    Icon: IconUrlEncodeDecode,
    category: ["Optimize", "Creative"],
    keywords: ["url encode", "url decode", "percent encoding", "encode url online", "decode url", "url encoder", "url decoder", "encodeURIComponent", "encodeURI", "percent encode", "query string", "url encoding tool"],
  },
  {
    name: "Password Generator",
    slug: "password-generator",
    href: "/dashboard/tools/password-generator",
    tagline: "Generate strong, random passwords using CSPRNG (crypto.getRandomValues). Choose length, character sets, see entropy in bits. Nothing is ever sent anywhere.",
    accent: "#6366F1",
    badges: ["Free", "CSPRNG", "No upload"],
    Icon: IconPasswordGenerator,
    category: ["Optimize", "Creative"],
    keywords: ["password generator", "strong password", "random password", "secure password generator", "password maker", "generate password", "crypto password", "password entropy", "password generator no signup", "password no upload"],
  },
  {
    name: "Made with AI Label",
    slug: "ai-label",
    href: "/dashboard/tools/ai-label",
    tagline: "Add a visible AI disclosure label to images. EU AI Act Article 50(4) compliant. Custom text, 5 positions, 3 styles. Browser-based, no upload.",
    accent: "#6366F1",
    badges: ["Free", "EU AI Act", "No upload"],
    Icon: IconAiLabel,
    category: ["AI", "Creative"],
    keywords: ["made with ai label", "ai disclosure", "eu ai act", "ai generated label", "ai watermark", "ai content label", "disclosure label", "ai transparency", "ai tag image", "eu ai act article 50"],
  },
  {
    name: "Made with AI Label for Video",
    slug: "ai-label-video",
    href: "/dashboard/tools/ai-label-video",
    tagline: "Burn a visible Made with AI disclosure label into every frame of AI-generated video. Sora, Veo, Kling. EU AI Act Article 50 compliant. No upload.",
    accent: "#6366F1",
    badges: ["Free", "EU AI Act", "No upload"],
    Icon: IconAiLabelVideo,
    category: ["AI", "Creative"],
    keywords: ["made with ai label video", "ai video disclosure", "label ai video eu ai act", "add made with ai to video", "sora veo ai label", "ai generated video watermark label", "eu ai act article 50 video", "ai transparency video"],
  },
  {
    name: "AVIF to JPG",
    slug: "avif-to-jpg",
    href: "/dashboard/tools/avif-to-jpg",
    tagline: "Convert AVIF to JPG in your browser — open any .avif file without software. Batch up to 20, quality control, no upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "Batch"],
    Icon: IconAvifToJpg,
    category: ["Optimize"],
    keywords: ["avif to jpg", "open avif file", "avif converter", "convert avif", "avif to jpeg", "avif won't open", "avif compatibility", "avif image", "avif format", "avif browser"],
  },
  {
    name: "Convert to AVIF",
    slug: "convert-to-avif",
    href: "/dashboard/tools/convert-to-avif",
    tagline: "Convert JPG, PNG, WebP to AVIF — 40-60% smaller than JPEG at the same quality. Better Core Web Vitals, no upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "Web"],
    Icon: IconConvertToAvif,
    category: ["Optimize"],
    keywords: ["convert to avif", "jpg to avif", "png to avif", "webp to avif", "avif converter", "make images smaller avif", "avif format", "avif web", "image to avif", "avif compression"],
  },
  {
    name: "JSON Formatter & Validator",
    slug: "json-formatter",
    href: "/dashboard/tools/json-formatter",
    tagline: "Beautify, minify and validate JSON in your browser. Error line and column shown. Drag a .json file or paste — 100% client-side, no upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "Developer"],
    Icon: IconJsonFormatter,
    category: ["Optimize"],
    keywords: ["json formatter", "json validator", "json beautifier", "json minifier", "format json", "validate json", "json pretty print", "json lint", "json parser", "json formatter online", "json formatter no upload"],
  },
  {
    name: "3D Model Viewer and Converter",
    slug: "3d-viewer",
    href: "/dashboard/tools/3d-viewer",
    tagline: "View STL, OBJ, GLB, GLTF and PLY files in WebGL. Orbit controls, mesh stats (triangles, bounding box, volume), export to STL/OBJ/GLB/PLY. No upload.",
    accent: "#6366F1",
    badges: ["Free", "No upload", "WebGL"],
    Icon: Icon3dViewer,
    category: ["Optimize"],
    keywords: ["stl viewer", "3d model viewer", "stl to glb", "stl to obj", "obj viewer", "glb viewer", "ply viewer", "3d model converter", "view stl online", "gltf viewer", "stl file viewer", "convert stl"],
  },
  // ─── Video ───────────────────────────────────────────────────────────────
  {
    name: "Compress Video",
    slug: "compress-video",
    href: "/dashboard/tools/compress-video",
    tagline: "Shrink MP4, MOV, WebM and MKV up to 80% — WebCodecs-fast, live size preview. 100% in your browser, no upload.",
    accent: "#7C3AED",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconCompressVideo,
    category: ["Optimize"],
    keywords: ["compress video", "reduce video size", "shrink mp4", "smaller video", "video too big", "mov compress", "webm compress", "mkv compress", "video optimizer"],
  },
  {
    name: "Convert Video",
    slug: "convert-video",
    href: "/dashboard/tools/convert-video",
    tagline: "Convert MOV, AVI, MKV and WebM to MP4 (and back) — WebCodecs-fast with instant remux. 100% in your browser, no upload.",
    accent: "#0891B2",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconConvertVideo,
    category: ["Optimize"],
    keywords: ["convert video", "mov to mp4", "avi to mp4", "mkv to mp4", "webm to mp4", "video format", "change video format", "video converter"],
  },
  {
    name: "Video to GIF",
    slug: "video-to-gif",
    href: "/dashboard/tools/video-to-gif",
    tagline: "Turn MP4, MOV or WebM into a crisp animated GIF — width and frame-rate control, no watermark. 100% in your browser, no upload.",
    accent: "#E11D48",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconVideoToGif,
    category: ["Creative"],
    keywords: ["video to gif", "mp4 to gif", "mov to gif", "make a gif", "animated gif from video", "gif maker", "no watermark gif"],
  },
  {
    name: "Mute Video",
    slug: "mute-video",
    href: "/dashboard/tools/mute-video",
    tagline: "Remove the audio track from any video — instant, no quality loss because the video is not re-encoded. 100% in your browser, no upload.",
    accent: "#64748B",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconMuteVideo,
    category: ["Creative"],
    keywords: ["mute video", "remove audio from video", "silence video", "delete sound", "strip audio", "no sound video"],
  },
  {
    name: "Resize Video",
    slug: "resize-video",
    href: "/dashboard/tools/resize-video",
    tagline: "Change a video's resolution to 1080p, 720p, 480p or 360p with the aspect ratio preserved. 100% in your browser, no upload.",
    accent: "#2563EB",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconResizeVideo,
    category: ["Optimize"],
    keywords: ["resize video", "change video resolution", "1080p", "720p", "480p", "scale video", "downscale video", "video dimensions"],
  },
  {
    name: "Trim Video",
    slug: "trim-video",
    href: "/dashboard/tools/trim-video",
    tagline: "Cut a clip from any video — set start and end with a live preview, export MP4. No watermark, 100% in your browser, no upload.",
    accent: "#D97706",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTrimVideo,
    category: ["Creative"],
    keywords: ["trim video", "cut video", "clip video", "shorten video", "video cutter", "crop video length", "no watermark"],
  },
  {
    name: "Extract Audio",
    slug: "extract-audio",
    href: "/dashboard/tools/extract-audio",
    tagline: "Pull the audio out of any video as MP3 or M4A, 128 to 320 kbps. No watermark, 100% in your browser, no upload.",
    accent: "#059669",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconExtractAudio,
    category: ["Creative"],
    keywords: ["extract audio", "video to mp3", "video to m4a", "rip audio", "get sound from video", "audio from video", "mp3 from video"],
  },
  // ─── Privacy / PDF / Archive / Creative ────────────────────────────────────
  {
    name: "Blur & Censor",
    slug: "blur-censor",
    href: "/dashboard/tools/blur-censor",
    tagline: "Blur or pixelate faces, license plates and sensitive data in a photo. 100% in your browser, nothing uploaded.",
    accent: "#475569",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconBlurCensor,
    category: ["Creative"],
    keywords: ["blur face", "censor photo", "pixelate", "hide license plate", "blur sensitive data", "redact image", "anonymize photo"],
  },
  {
    name: "Redact PDF",
    slug: "redact-pdf",
    href: "/dashboard/tools/redact-pdf",
    tagline: "Permanently black out names, account numbers and sensitive text in a PDF. The hidden text is truly removed. No upload.",
    accent: "#334155",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconRedactPdf,
    category: ["Optimize"],
    keywords: ["redact pdf", "black out pdf", "hide text pdf", "remove sensitive data pdf", "censor pdf", "anonymize pdf"],
  },
  {
    name: "Split PDF",
    slug: "pdf-split",
    href: "/dashboard/tools/pdf-split",
    tagline: "Extract pages or split a PDF into multiple files. Drag, drop, done. 100% in your browser, no upload.",
    accent: "#EF4444",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconPdfMerge,
    category: ["Optimize"],
    keywords: ["split pdf", "extract pdf pages", "separate pdf", "divide pdf", "pdf splitter", "pull pages from pdf"],
  },
  {
    name: "RAW Converter",
    slug: "raw-converter",
    href: "/dashboard/tools/raw-converter",
    tagline: "Convert camera RAW (CR2, NEF, ARW, DNG, RAF and more) to JPG or WebP. 100% in your browser, nothing uploaded.",
    accent: "#0D9488",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconRawConverter,
    category: ["Optimize"],
    keywords: ["raw converter", "cr2 to jpg", "nef to jpg", "arw to jpg", "dng to jpg", "raf to jpg", "camera raw", "convert raw photo"],
  },
  {
    name: "Instagram Grid Splitter",
    slug: "instagram-grid-splitter",
    href: "/dashboard/tools/instagram-grid-splitter",
    tagline: "Split a photo into a 3×3 puzzle grid, tiles numbered for posting.",
    accent: "#EC4899",
    badges: ["Free", "No upload"],
    Icon: IconInstagramGrid,
    category: ["Creative"],
    keywords: ["instagram grid", "3x3 grid", "photo splitter", "instagram puzzle", "carousel splitter", "split photo for instagram", "grid post"],
  },
  {
    name: "Create a ZIP File",
    slug: "zip-creator",
    href: "/dashboard/tools/zip-creator",
    tagline: "Bundle files or a whole folder into one .zip. 100% in-browser, files never uploaded.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconZipCreator,
    category: ["Optimize"],
    keywords: ["create zip", "make a zip file", "zip files", "compress to zip", "bundle files", "zip folder", "archive files"],
  },
  {
    name: "Open tar.gz Online",
    slug: "tar-gz",
    href: "/dashboard/tools/tar-gz",
    tagline: "Extract & view .tar.gz, .tgz, .tar and .gz files in-browser. Download files or export as ZIP.",
    accent: "#8B5CF6",
    badges: ["Free", "Privacy", "No upload"],
    Icon: IconTarGz,
    category: ["Optimize"],
    keywords: ["open tar.gz", "extract tar.gz", "tgz", "untar", "tar extractor", "gz extractor", "open tar online"],
  },
];

// ─── Search icon ─────────────────────────────────────────────────────────────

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

// ─── Props ────────────────────────────────────────────────────────────────────

interface DashboardHomeProps {
  userName: string | null;
  userPlan: string;
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function DashboardHome({ userName, userPlan }: DashboardHomeProps) {
  const isPro = userPlan === "pro";
  const firstName = userName?.split(" ")[0] ?? "there";
  const router = useRouter();
  const searchParams = useSearchParams();
  const { update: updateSession } = useSession();

  // Day Pass success banner state
  const [showDayPassBanner, setShowDayPassBanner] = useState(false);
  const [dayPassCanceled, setDayPassCanceled] = useState(false);

  // On mount: detect ?daypass=active and force a session refresh so JWT picks
  // up the new "pro" plan from getUserPlan without waiting 5 minutes.
  useEffect(() => {
    const dpParam = searchParams.get("daypass");
    if (dpParam === "active") {
      setShowDayPassBanner(true);
      // Force session re-fetch so JWT reflects the new plan immediately
      updateSession().catch(() => {});
      // Clean up the query param from the URL without reloading the page
      const url = new URL(window.location.href);
      url.searchParams.delete("daypass");
      window.history.replaceState({}, "", url.toString());
    } else if (dpParam === "canceled") {
      setDayPassCanceled(true);
      const url = new URL(window.location.href);
      url.searchParams.delete("daypass");
      window.history.replaceState({}, "", url.toString());
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [persona, setPersona] = useState<Persona | null>(null);
  const [personaSkipped, setPersonaSkipped] = useState(false);
  const [showPersonaSelector, setShowPersonaSelector] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [credits, setCredits] = useState<number | null>(null);

  // Fetch AI credit balance (welcome gift shows here so users know they have it)
  useEffect(() => {
    let alive = true;
    fetch("/api/credits/balance", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (alive && d && typeof d.credits === "number") setCredits(d.credits); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  const [query, setQuery] = useState("");
  const [searchPlaceholder, setSearchPlaceholder] = useState("What do you want to do? (e.g. make photos smaller)");

  // Recently used + favorites (from localStorage, updated via event)
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [favSlugs, setFavSlugs] = useState<string[]>([]);
  // "Browse all" section: collapsed by default when there are recent tools, expanded otherwise (for new users)
  const [browseOpen, setBrowseOpen] = useState(false);

  // Rotate search placeholder suggestions
  useEffect(() => {
    if (query) return; // Don't rotate while user is typing
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % SEARCH_SUGGESTIONS.length;
      setSearchPlaceholder(`Try: "${SEARCH_SUGGESTIONS[idx]}"`);
    }, 3500);
    return () => clearInterval(interval);
  }, [query]);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const loadPersona = useCallback(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem(LS_PERSONA_KEY);
    if (!stored) {
      setShowPersonaSelector(true);
    } else if (stored === "skipped") {
      setPersonaSkipped(true);
      setShowPersonaSelector(false);
    } else {
      setPersona(stored as Persona);
      setShowPersonaSelector(false);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    loadPersona();
    const dismissed = localStorage.getItem(LS_INSTALL_DISMISSED_KEY);
    if (!dismissed) setShowInstallBanner(true);

    // Load initial recents + favs
    const recent = getRecentSlugs();
    setRecentSlugs(recent);
    setFavSlugs(getFavoriteSlugs());
    // Collapse browse-all only if the user already has recent tools
    setBrowseOpen(recent.length === 0);

    // Keep in sync when tools are used or starred (from any tab / the tool page)
    function onToolsChanged() {
      setRecentSlugs(getRecentSlugs());
      setFavSlugs(getFavoriteSlugs());
    }
    window.addEventListener("sammapix-tools-changed", onToolsChanged);
    return () => window.removeEventListener("sammapix-tools-changed", onToolsChanged);
  }, [loadPersona]);

  // Dispatch custom event when persona changes so sidebar can react
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent("sammapix-persona-change", { detail: persona }));
  }, [persona]);

  function handlePersonaSelect(p: Persona) {
    if (typeof window !== "undefined") {
      localStorage.setItem(LS_PERSONA_KEY, p);
    }
    setPersona(p);
    setShowPersonaSelector(false);
    setPersonaSkipped(false);
  }

  function handleChangeRole() {
    setShowPersonaSelector(true);
    setPersona(null);
    setPersonaSkipped(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem(LS_PERSONA_KEY);
    }
  }

  function handleSkipSurvey() {
    if (typeof window !== "undefined") {
      localStorage.setItem(LS_PERSONA_KEY, "skipped");
    }
    setPersonaSkipped(true);
    setShowPersonaSelector(false);
  }

  async function handleUpgradeClick() {
    if (checkoutLoading) return;
    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "monthly" }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      // Any failure (no url / error / non-JSON): never leave the user stuck.
      // Hard navigation to the upgrade page (more reliable than router.push here).
      // eslint-disable-next-line no-console
      console.error("[upgrade] checkout unavailable:", res.status, data?.error);
      window.location.href = "/dashboard/upgrade";
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[upgrade] checkout error:", err);
      window.location.href = "/dashboard/upgrade";
    } finally {
      setCheckoutLoading(false);
    }
  }

  // Filter tools based on search query and category
  const filteredTools = useMemo(() => {
    let result: DashToolEntry[] = ALL_DASH_TOOLS;

    // If persona is active and not searching, show persona-filtered view
    if (persona && !showPersonaSelector && !query.trim() && activeCategory === "All") {
      return result; // handled separately below
    }

    // Filter by category — uses the centralised slug->category map
    if (activeCategory !== "All") {
      result = result.filter((t) => categoryForSlug(t.slug) === activeCategory);
    }

    // Filter by search query (matches name, tagline, AND smart keywords)
    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
          // Also match if any word in query matches any keyword
          q.split(/\s+/).some((word) =>
            word.length >= 3 && t.keywords.some((kw) => kw.toLowerCase().includes(word))
          )
      );
    }

    return result;
  }, [query, activeCategory, persona, showPersonaSelector]);

  const isSearching = query.trim().length > 0;
  const isFiltering = activeCategory !== "All" || isSearching;

  // Tools already featured in the Workflows row — hidden from the grid when the
  // row is visible (!isFiltering) to avoid showing them twice. They still appear
  // in search/category results (row hidden there).
  const gridTools = isFiltering
    ? ALL_DASH_TOOLS
    : ALL_DASH_TOOLS.filter((t) => !WORKFLOW_FEATURED.has(t.slug));

  // Persona-based recommended/other split
  const recommendedSlugs = persona ? PERSONA_TOOL_MAP[persona] : [];
  const recommendedTools = persona
    ? gridTools.filter((t) => recommendedSlugs.includes(t.slug))
    : [];
  const otherTools = persona
    ? gridTools.filter((t) => !recommendedSlugs.includes(t.slug))
    : [];

  // ─── Derived data for new sections ────────────────────────────────────────

  // Map slugs to tool entries (ignoring unknown slugs)
  const recentTools = useMemo(
    () =>
      recentSlugs
        .slice(0, 8)
        .map((s) => ALL_DASH_TOOLS.find((t) => t.slug === s))
        .filter((t): t is DashToolEntry => t !== undefined),
    [recentSlugs]
  );

  const favoriteTools = useMemo(
    () =>
      favSlugs
        .map((s) => ALL_DASH_TOOLS.find((t) => t.slug === s))
        .filter((t): t is DashToolEntry => t !== undefined),
    [favSlugs]
  );

  // Newest tools to surface on the home (discovery, independent of history).
  const featuredTools = useMemo(
    () =>
      ["color-match", "open-psd", "open-tiff", "open-ai"]
        .map((s) => ALL_DASH_TOOLS.find((t) => t.slug === s))
        .filter((t): t is DashToolEntry => t !== undefined),
    []
  );

  // ─── Star toggle handler (does NOT need state — event dispatches re-render) ──
  function handleToggleFav(e: React.MouseEvent, slug: string) {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(slug);
    // getFavoriteSlugs() is re-read inside the event listener already
    setFavSlugs(getFavoriteSlugs());
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="h-5 w-5 rounded-full border-2 border-[#171717] dark:border-[#E5E5E5] border-t-transparent animate-spin" />
      </div>
    );
  }

  // ─── Shared helper: renders a ToolCard wrapped with a star-overlay ────────
  function ToolCardWithStar({ tool }: { tool: DashToolEntry }) {
    const fav = favSlugs.includes(tool.slug);
    return (
      <div key={tool.slug} className="relative h-full group/card">
        {/* MULTI-STEP badge */}
        {tool.isCombo && (
          <span
            className="absolute top-3 left-3 z-10 text-[9px] font-bold uppercase tracking-widest
                       bg-[#525252] dark:bg-[#737373] text-white px-2 py-0.5 rounded-full pointer-events-none"
          >
            MULTI-STEP
          </span>
        )}
        {/* Star favourite button */}
        <button
          onClick={(e) => handleToggleFav(e, tool.slug)}
          aria-label={fav ? "Remove from favourites" : "Add to favourites"}
          className={`
            absolute top-3 right-3 z-10 p-1 rounded-full
            transition-all duration-150
            ${fav
              ? "opacity-100 text-[#F59E0B]"
              : "opacity-0 group-hover/card:opacity-100 text-[#A3A3A3] dark:text-[#525252] hover:text-[#F59E0B]"
            }
            bg-white/80 dark:bg-[#1E1E1E]/80 backdrop-blur-sm
            hover:scale-110 active:scale-95
          `}
        >
          <Star
            className="h-3.5 w-3.5"
            strokeWidth={1.5}
            fill={fav ? "#F59E0B" : "none"}
          />
        </button>
        <ToolCard tool={tool} />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 md:py-8 pb-16 space-y-6 md:space-y-8">

      {/* ── Founding deal banner ── */}
      <FoundingBanner isPro={isPro} />

      {/* ── Day Pass active banner ── */}
      {showDayPassBanner && (
        <div className="flex items-start gap-3 rounded-md border border-[#6366F1]/30 dark:border-[#6366F1]/20 bg-[#EEF2FF]/60 dark:bg-[#6366F1]/10 px-4 py-3 text-sm text-[#4338CA] dark:text-[#A5B4FC]">
          <Clock className="h-4 w-4 shrink-0 mt-0.5 text-[#6366F1]" strokeWidth={1.5} />
          <span>
            <span className="font-semibold">Day Pass active</span> — all Pro tools unlocked for 24 hours.
            Enjoy the full experience.
          </span>
          <button
            onClick={() => setShowDayPassBanner(false)}
            className="ml-auto shrink-0 opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Dismiss Day Pass banner"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      )}

      {/* ── Day Pass canceled banner ── */}
      {dayPassCanceled && (
        <div className="flex items-start gap-3 rounded-md border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#252525] px-4 py-3 text-sm text-[#737373] dark:text-[#A3A3A3]">
          <span>Payment canceled. Your free plan is still active.</span>
          <button
            onClick={() => setDayPassCanceled(false)}
            className="ml-auto shrink-0 opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────────────
          1. HEADER — compact welcome + plan chip + AI limits
      ───────────────────────────────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between gap-4 mb-2">
          <h1 className="text-xl font-bold text-[#171717] dark:text-[#E5E5E5] tracking-tight">
            Welcome back, {firstName}
          </h1>
          <div className="flex items-center gap-2 shrink-0">
            {isPro ? (
              <span className="flex items-center gap-1 text-[11px] font-semibold bg-[#171717] dark:bg-white text-white dark:text-[#171717] px-2 py-0.5 rounded">
                <Crown className="h-3 w-3" strokeWidth={1.5} />
                PRO
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[11px] font-medium text-[#737373] bg-[#F5F5F5] dark:bg-[#252525] px-2 py-0.5 rounded border border-[#E5E5E5] dark:border-[#2A2A2A]">
                Free
              </span>
            )}
          </div>
        </div>

        {/* Persona chip row */}
        <div className="flex items-center gap-2 flex-wrap mb-2">
          {persona && !showPersonaSelector && (() => {
            const { label, Icon } = PERSONA_LABELS[persona];
            return (
              <>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-widest text-[#6366F1] bg-[#6366F1]/8 dark:bg-[#6366F1]/15 px-2 py-0.5 rounded">
                  <Icon className="h-3 w-3" strokeWidth={1.5} />
                  {label}
                </span>
                <button
                  onClick={handleChangeRole}
                  className="text-[11px] text-[#A3A3A3] hover:text-[#525252] dark:hover:text-[#A3A3A3] underline-offset-2 hover:underline transition-colors"
                >
                  Change
                </button>
              </>
            );
          })()}
          {personaSkipped && !showPersonaSelector && (
            <button
              onClick={handleChangeRole}
              className="text-[11px] text-[#A3A3A3] hover:text-[#525252] dark:hover:text-[#A3A3A3] underline-offset-2 hover:underline transition-colors"
            >
              Set your role to get recommendations
            </button>
          )}
        </div>

        {/* AI limits row */}
        <div className="flex items-center gap-2 text-xs text-[#737373]">
          <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" strokeWidth={1.5} />
          <span>
            AI tools: {isPro ? "unlimited" : "10/day"}
            {credits !== null && credits > 0 && (
              <>
                {" · "}
                <Link href="/dashboard/credits" className="text-[#8B5CF6] font-medium hover:underline">
                  {credits} AI credits
                </Link>
              </>
            )}
            {!isPro && (
              <>
                {" — "}
                <button
                  onClick={handleUpgradeClick}
                  disabled={checkoutLoading}
                  className="text-[#6366F1] hover:underline"
                >
                  {checkoutLoading ? "Redirecting..." : "Upgrade for unlimited"}
                </button>
              </>
            )}
          </span>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────
          1.5 ONE-CLICK COMBOS — pre-built node pipelines
      ───────────────────────────────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#6366F1]" strokeWidth={1.75} />
            <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5]">One-click combos</h2>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#6366F1]/12 text-[#4338CA] dark:text-[#A5B4FC]">New</span>
          </div>
          <Link href="/dashboard/studio" className="text-xs font-medium text-[#6366F1] hover:underline shrink-0">
            Build your own →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {Object.values(COMBOS).slice(0, 6).map((combo) => (
            <Link
              key={combo.slug}
              href={`/tools/${combo.slug}`}
              className="group p-3 bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg hover:border-[#6366F1] dark:hover:border-[#6366F1] transition-colors"
            >
              <p className="text-xs font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5 group-hover:text-[#6366F1] transition-colors">
                {combo.name}
              </p>
              <div className="flex flex-wrap items-center gap-1 text-[9px] font-medium text-[#525252] dark:text-[#A3A3A3]">
                {combo.pills.map((pill, i) => (
                  <React.Fragment key={i}>
                    <span className="inline-block px-1.5 py-0.5 rounded bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#333]">
                      {pill.replace(/^\d+\.\s*/, "")}
                    </span>
                    <ArrowRight className="h-2.5 w-2.5 text-[#A3A3A3]" strokeWidth={2.5} />
                  </React.Fragment>
                ))}
                <span className="inline-block px-1.5 py-0.5 rounded bg-[#16A34A]/10 text-[#16A34A]">ZIP</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────
          2. RECENTLY USED (max 8, only when non-empty)
      ───────────────────────────────────────────────────────────────────────── */}
      {recentTools.length > 0 && (
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A3A3A3] dark:text-[#525252] mb-3">
            Recently Used
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentTools.map((tool) => (
              <ToolCardWithStar key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────────────────
          3. FAVOURITES (only when non-empty)
      ───────────────────────────────────────────────────────────────────────── */}
      {favoriteTools.length > 0 && (
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F59E0B] mb-3">
            Favourites
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favoriteTools.map((tool) => (
              <ToolCardWithStar key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* ── New & fresh — discovery, independent of history ── */}
      {featuredTools.length > 0 && (
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6366F1] mb-3">
            ✨ New &amp; Fresh — just added
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {featuredTools.map((tool) => (
              <ToolCardWithStar key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────────────────
          4. RECOMMENDED FOR YOU (persona-based)
      ───────────────────────────────────────────────────────────────────────── */}
      {!showPersonaSelector && (
        <section>
          {persona ? (
            <>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6366F1] mb-3">
                Recommended for you
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {recommendedTools.map((tool) => (
                  <ToolCardWithStar key={tool.slug} tool={tool} />
                ))}
              </div>
            </>
          ) : (
            /* No persona set yet — quiet invite */
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-[#E5E5E5] dark:border-[#2A2A2A] px-4 py-3">
              <Sparkles className="h-4 w-4 text-[#A3A3A3] shrink-0" strokeWidth={1.5} />
              <span className="text-sm text-[#737373] dark:text-[#A3A3A3]">
                Set your role for tailored picks.{" "}
                <button
                  onClick={handleChangeRole}
                  className="text-[#6366F1] hover:underline font-medium"
                >
                  Set role
                </button>
              </span>
            </div>
          )}
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────────────────
          Inline persona selector (non-blocking, shows when showPersonaSelector)
      ───────────────────────────────────────────────────────────────────────── */}
      {showPersonaSelector && (
        <section>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#737373] dark:text-[#A3A3A3] mr-0.5">I use SammaPix for:</span>
            {PERSONAS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => handlePersonaSelect(id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#191919] text-xs font-medium text-[#171717] dark:text-[#E5E5E5] hover:border-[#6366F1] hover:text-[#6366F1] transition-colors"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                {label}
              </button>
            ))}
            <button
              onClick={handleSkipSurvey}
              className="text-xs text-[#A3A3A3] hover:text-[#737373] transition-colors ml-0.5"
            >
              Skip
            </button>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────────────────
          5. NODE STUDIO — single card in evidenza
      ───────────────────────────────────────────────────────────────────────── */}
      <section>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6366F1] mb-3">
          Node Studio
        </p>
        <Link
          href="/dashboard/studio"
          className="group relative flex items-center gap-4 rounded-xl border border-[#6366F1]/40 bg-gradient-to-r from-[#6366F1]/6 to-transparent dark:from-[#6366F1]/12 p-4 hover:border-[#6366F1]/70 hover:shadow-[0_2px_16px_rgba(99,102,241,0.12)] transition-all duration-200"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/15">
            <Wand2 className="h-5 w-5 text-[#6366F1]" strokeWidth={1.5} />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5]">Node Studio</span>
              <span className="text-[9px] font-bold uppercase tracking-widest bg-[#6366F1] text-white px-2 py-0.5 rounded-full">
                Multi-step
              </span>
            </div>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-snug">
              Connect tools on a visual canvas. Output of one block feeds the next.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-[#6366F1] ml-auto shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200" strokeWidth={1.5} />
        </Link>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────
          6. BROWSE ALL TOOLS — collapsible
      ───────────────────────────────────────────────────────────────────────── */}
      <section>
        {/* Collapsible header */}
        <button
          onClick={() => setBrowseOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-3 group mb-3"
          aria-expanded={browseOpen}
        >
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A3A3A3] dark:text-[#525252] group-hover:text-[#737373] dark:group-hover:text-[#A3A3A3] transition-colors">
            Browse all {gridTools.length} tools
          </p>
          {browseOpen
            ? <ChevronUp className="h-3.5 w-3.5 text-[#A3A3A3] dark:text-[#525252]" strokeWidth={1.5} />
            : <ChevronDown className="h-3.5 w-3.5 text-[#A3A3A3] dark:text-[#525252]" strokeWidth={1.5} />
          }
        </button>

        {browseOpen && (
          <>
            {/* ── Sticky search bar + Category tabs (inside Browse All) ── */}
            <div className="fixed top-12 left-0 right-0 md:sticky md:top-0 md:left-auto md:right-auto z-30 bg-white dark:bg-[#191919] md:bg-white/95 md:dark:bg-[#191919]/95 md:backdrop-blur-sm px-4 sm:px-6 md:-mx-6 pt-2 pb-2 border-b border-[#E5E5E5] dark:border-[#333] md:border-b-0">
              <div className="flex flex-col gap-2.5">
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A3A3A3] dark:text-[#525252] pointer-events-none">
                    <SearchIcon />
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    aria-label="Search tools — describe what you want to do"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-[#2A2A2A]
                               bg-[#FAFAFA] dark:bg-[#1E1E1E] text-[#171717] dark:text-[#E5E5E5]
                               placeholder-[#A3A3A3] dark:placeholder-[#525252]
                               focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent
                               shadow-sm transition-all"
                  />
                </div>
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
                      onClick={() => { setActiveCategory(cat); setQuery(""); }}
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

            {/* Spacer for fixed bar on mobile */}
            <div className="h-20 md:h-0" aria-hidden="true" />

            {/* Grid */}
            {isFiltering ? (
              <div>
                <p className="text-xs text-gray-400 dark:text-[#525252] mb-4">
                  {isSearching
                    ? `${filteredTools.length} result${filteredTools.length !== 1 ? "s" : ""} for "${query}"`
                    : `${filteredTools.length} tool${filteredTools.length !== 1 ? "s" : ""} in ${activeCategory}`}
                </p>
                {filteredTools.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {filteredTools.map((tool) => (
                      <ToolCardWithStar key={tool.slug} tool={tool} />
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-sm text-gray-500 dark:text-[#737373]">No tools found. Try a different search.</p>
                    <button
                      onClick={() => { setQuery(""); setActiveCategory("All"); }}
                      className="mt-4 text-xs text-[#6366F1] hover:underline"
                    >
                      Clear search
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <p className="text-xs text-gray-400 dark:text-[#525252] mb-4">
                  {gridTools.length} tools
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {gridTools.map((tool) => (
                    <ToolCardWithStar key={tool.slug} tool={tool} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────
          7. FOOTER — install + referral + upgrade
      ───────────────────────────────────────────────────────────────────────── */}
      <div className="pt-2 space-y-4 border-t border-[#F0F0F0] dark:border-[#222]">
        {showInstallBanner && (
          <div className="flex items-start gap-3 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg px-4 py-3 bg-[#FAFAFA] dark:bg-[#1E1E1E]">
            <Download className="h-4 w-4 text-[#A3A3A3] dark:text-[#525252] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#171717] dark:text-[#E5E5E5] leading-snug">Install SammaPix app</p>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-0.5 leading-snug">
                Add to your desktop for instant access. Click the install icon in your browser&apos;s address bar.
              </p>
            </div>
            <button
              onClick={() => { localStorage.setItem(LS_INSTALL_DISMISSED_KEY, "1"); setShowInstallBanner(false); }}
              aria-label="Dismiss install banner"
              className="shrink-0 p-1 rounded text-[#A3A3A3] hover:text-[#525252] dark:hover:text-[#E5E5E5] hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] transition-colors"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        )}

        <DashboardReferralCard userPlan={isPro ? "pro" : "free"} />
      </div>

      {!isPro && (
        <section>
          <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1">Upgrade to Pro</h3>
                <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">Unlimited AI, no ads, ZIP downloads. Go annual and save ~40%.</p>
              </div>
              <Link
                href="/dashboard/upgrade"
                prefetch={false}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#6366F1] text-[#6366F1] rounded-md hover:bg-[#6366F1]/5 dark:hover:bg-[#6366F1]/10 transition-colors shrink-0"
              >
                Upgrade to Pro
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
