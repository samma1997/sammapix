"use client";

import Image from "next/image";
import {
  ArrowRight, Image as ImageIcon, Scaling, Minimize2, Download, Plus, Lock,
  FileImage, ShieldOff, Sparkles, Crop, Type, RefreshCw, Contrast, Circle,
  Square, RotateCw, FlipHorizontal2, SlidersHorizontal, Frame, Droplet, Grid3x3,
} from "lucide-react";

/**
 * ComboFlowDemo — a small Node-Studio-style visual of a combo pipeline for the
 * split hero on combo landing pages. Static + clean, brand indigo. Shows the
 * preset nodes connected, plus a ghosted "+ add node" that hints at the
 * sign-in / Pro upgrade ladder (more nodes = account / subscription).
 *
 * Icons are keyed by string (not passed as components) so a Server Component
 * page can configure the nodes without crossing the server→client boundary.
 */

export type IconKey =
  | "resize" | "compress" | "webp" | "exif" | "rename"
  | "crop" | "watermark" | "convert" | "filter" | "round"
  | "background" | "rotate" | "flip" | "adjust" | "border"
  | "blur" | "pixelate";

const NODE_ICONS: Record<IconKey, typeof Scaling> = {
  resize: Scaling,
  compress: Minimize2,
  webp: FileImage,
  exif: ShieldOff,
  rename: Sparkles,
  crop: Crop,
  watermark: Type,
  convert: RefreshCw,
  filter: Contrast,
  round: Circle,
  background: Square,
  rotate: RotateCw,
  flip: FlipHorizontal2,
  adjust: SlidersHorizontal,
  border: Frame,
  blur: Droplet,
  pixelate: Grid3x3,
};

interface Node {
  label: string;
  icon: IconKey;
}

interface ComboFlowDemoProps {
  /** The preset pipeline nodes, in order (excluding Input/Output). */
  nodes: Node[];
  /** A rendered demo image (from /public) shown flowing through. */
  demoSrc: string;
}

export default function ComboFlowDemo({ nodes, demoSrc }: ComboFlowDemoProps) {
  return (
    <div className="relative">
      <style>{`
        @keyframes cfdArrow { 0%,100% { opacity:.35; transform:translateX(-1px); } 50% { opacity:1; transform:translateX(2px); } }
        @keyframes cfdFloat { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-3px); } }
        @keyframes cfdShimmer { 0% { transform:translateX(-120%); } 100% { transform:translateX(220%); } }
        .cfd-arrow { animation: cfdArrow 1.4s ease-in-out infinite; }
        .cfd-float { animation: cfdFloat 3.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .cfd-arrow, .cfd-float, .cfd-shimmer { animation: none !important; } }
      `}</style>
      <div
        className="relative rounded-md overflow-hidden shadow-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#171717]"
        style={{ aspectRatio: "4/3" }}
      >
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-2 py-1.5 border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F5] dark:bg-[#1E1E1E]">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
            <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
            <span className="w-2 h-2 rounded-full bg-[#28C840]" />
          </div>
          <span className="text-[10px] font-medium text-[#737373] ml-1">Combo pipeline</span>
          <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded text-[#4338CA] bg-[#6366F1]/12 dark:text-[#A5B4FC]">1 click</span>
        </div>

        {/* Canvas with a subtle dotted grid */}
        <div
          className="relative p-3 h-[calc(100%-28px)] flex items-center"
          style={{ backgroundImage: "radial-gradient(#E5E5E5 0.6px, transparent 0.6px)", backgroundSize: "12px 12px" }}
        >
          <div className="flex items-center gap-1.5 w-full overflow-hidden">
            {/* Input node (image) */}
            <div className="shrink-0 w-[70px] rounded-lg border border-[#6366F1]/40 bg-white dark:bg-[#1E1E1E] overflow-hidden">
              <div className="px-1.5 py-1 flex items-center gap-1 border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
                <ImageIcon className="h-2.5 w-2.5 text-[#6366F1]" strokeWidth={2} />
                <span className="text-[8px] font-medium text-[#171717] dark:text-[#E5E5E5]">Input</span>
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image src={demoSrc} alt="input" fill sizes="70px" className="object-cover" />
                {/* processing shimmer sweep */}
                <span
                  className="cfd-shimmer pointer-events-none absolute inset-y-0 w-1/2"
                  style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent)", animation: "cfdShimmer 2.6s ease-in-out infinite" }}
                />
              </div>
            </div>

            {/* Preset step nodes */}
            {nodes.map((n, i) => {
              const NodeIcon = NODE_ICONS[n.icon];
              return (
                <div key={i} className="flex items-center gap-1.5 shrink-0">
                  <ArrowRight className="cfd-arrow h-3 w-3 text-[#6366F1]" strokeWidth={2.5} style={{ animationDelay: `${i * 0.18}s` }} />
                  <div className="cfd-float w-[62px] rounded-lg border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#1E1E1E] px-1.5 py-2 flex flex-col items-center gap-1" style={{ animationDelay: `${i * 0.3}s` }}>
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#6366F1]/12">
                      <NodeIcon className="h-3 w-3 text-[#6366F1]" strokeWidth={2} />
                    </span>
                    <span className="text-[8px] font-medium text-[#171717] dark:text-[#E5E5E5] text-center leading-tight">{n.label}</span>
                  </div>
                </div>
              );
            })}

            {/* Output node */}
            <div className="flex items-center gap-1.5 shrink-0">
              <ArrowRight className="cfd-arrow h-3 w-3 text-[#16A34A]" strokeWidth={2.5} style={{ animationDelay: "0.5s" }} />
              <div className="cfd-float w-[62px] rounded-lg border border-[#16A34A]/40 bg-[#16A34A]/[0.06] px-1.5 py-2 flex flex-col items-center gap-1" style={{ animationDelay: "0.6s" }}>
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#16A34A]/15">
                  <Download className="h-3 w-3 text-[#16A34A]" strokeWidth={2} />
                </span>
                <span className="text-[8px] font-medium text-[#171717] dark:text-[#E5E5E5]">Output</span>
              </div>
            </div>

            {/* Ghost "+ add node" — hints at the upgrade ladder */}
            <div className="flex items-center gap-1.5 shrink-0">
              <ArrowRight className="h-3 w-3 text-[#A3A3A3]/50" strokeWidth={2.5} />
              <div className="w-[62px] rounded-lg border border-dashed border-[#A3A3A3]/50 px-1.5 py-2 flex flex-col items-center gap-1">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F5F5F5] dark:bg-[#252525]">
                  <Plus className="h-3 w-3 text-[#A3A3A3]" strokeWidth={2.5} />
                </span>
                <span className="inline-flex items-center gap-0.5 text-[8px] font-medium text-[#A3A3A3]">
                  <Lock className="h-2 w-2" strokeWidth={2.5} /> more
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center gap-1.5 mt-1.5 text-[10px] text-[#737373] dark:text-[#A3A3A3]">
        <Minimize2 className="h-2.5 w-2.5 text-[#6366F1]" strokeWidth={2} />
        <span>Preset combo · add your own nodes with an account / Pro</span>
      </div>
    </div>
  );
}
