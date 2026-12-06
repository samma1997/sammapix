"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";

/**
 * Shared hero demo for the "Open X Online" family (PSD / TIFF / AI …).
 * A small app-window mockup: source file card → render arrow → rendered
 * image with a PNG/JPG output badge. Static + subtle, matches the site's
 * split-hero aesthetic. Brand: #6366F1 indigo.
 */

interface OpenFileHeroDemoProps {
  /** Source extension label, e.g. "PSD", "TIFF", "AI". */
  ext: string;
  /** Example file name, e.g. "poster.psd". */
  fileName: string;
  /** Rendered preview image (from /public). */
  demoSrc: string;
  /** Small caption under the mockup. */
  caption: string;
}

export default function OpenFileHeroDemo({ ext, fileName, demoSrc, caption }: OpenFileHeroDemoProps) {
  const outName = fileName.replace(/\.[^.]+$/, ".png");
  return (
    <div className="relative">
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
          <span className="text-[10px] font-medium text-[#737373] ml-1 truncate">{fileName}</span>
          <div className="ml-auto inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded text-[#4338CA] bg-[#6366F1]/12 dark:text-[#A5B4FC]">
            <Lock className="h-2.5 w-2.5" strokeWidth={2.5} />
            No upload
          </div>
        </div>

        {/* Body */}
        <div className="px-3 py-3 grid grid-rows-[1fr_auto] gap-2 h-[calc(100%-28px)]">
          <div className="grid grid-cols-[auto_auto_1fr] items-center gap-2.5">
            {/* Source file card */}
            <div className="flex flex-col items-center gap-1 px-3 py-3 rounded-lg border border-[#6366F1]/40 bg-[#6366F1]/[0.05]">
              <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#6366F1]/15 text-[#4338CA] dark:text-[#A5B4FC]">.{ext.toLowerCase()}</span>
              <span className="text-[8px] text-[#737373] mt-0.5">{ext} file</span>
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center gap-0.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2.5} />
              <ArrowRight className="h-3.5 w-3.5 text-[#A3A3A3]" strokeWidth={2} />
            </div>

            {/* Rendered preview */}
            <div className="relative rounded-lg overflow-hidden border border-[#E5E5E5] dark:border-[#2A2A2A] aspect-video">
              <Image src={demoSrc} alt={`${ext} rendered in the browser`} fill sizes="240px" className="object-cover" />
              <span className="absolute top-1 right-1 text-[8px] font-bold px-1 py-0.5 rounded bg-black/55 text-white">PNG</span>
            </div>
          </div>

          {/* Status banner */}
          <div className="rounded px-2 py-1.5 text-[10px] flex items-center gap-1.5 bg-[#22C55E]/10 border border-[#22C55E]/30">
            <CheckCircle2 className="h-3 w-3 text-[#22C55E] flex-shrink-0" strokeWidth={2.5} />
            <span className="font-mono text-[#171717] dark:text-[#E5E5E5] truncate">{fileName}</span>
            <span className="text-[#6366F1]">→</span>
            <span className="font-semibold text-[#4338CA] dark:text-[#A5B4FC] truncate">{outName}</span>
            <span className="ml-auto text-[9px] text-[#737373] flex-shrink-0">ready</span>
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center gap-1.5 mt-1.5 text-[10px] text-[#737373] dark:text-[#A3A3A3]">
        <Lock className="h-2.5 w-2.5 text-[#6366F1]" strokeWidth={2} />
        <span>{caption}</span>
      </div>
    </div>
  );
}
