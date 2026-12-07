"use client";

import React, { useMemo } from "react";
import StudioCanvas, { buildComboGraph } from "./studio/StudioCanvas";
import type { NodeKind } from "@/lib/studio/nodes";

/**
 * ComboStudio — embeds the REAL Node Studio canvas (same nodes, edges and engine
 * as the dashboard) on a public combo landing page, pre-wired with a preset
 * pipeline. Drop images in the Input node, it auto-runs and flows through the
 * nodes to the Output. Adding more than the free step limit triggers the same
 * sign-in / Pro upsell as the dashboard — the monetization ladder.
 */

export interface ComboStudioStep {
  kind: NodeKind;
  config?: Record<string, unknown>;
}

interface ComboStudioProps {
  toolName: string;
  steps: ComboStudioStep[];
}

export default function ComboStudio({ toolName, steps }: ComboStudioProps) {
  const graph = useMemo(() => buildComboGraph(steps), [steps]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
      <div
        className="rounded-xl border border-[#E5E5E5] dark:border-[#2A2A2A] overflow-hidden shadow-sm bg-white dark:bg-[#1A1A1A]"
        aria-label={`${toolName} node pipeline`}
      >
        {/* Window chrome — same vibe as the dashboard studio */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F5] dark:bg-[#1E1E1E]">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <span className="text-[11px] font-medium text-[#737373] ml-1">{toolName} · pipeline</span>
          <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded text-[#4338CA] bg-[#6366F1]/12 dark:text-[#A5B4FC]">
            drop → run → download
          </span>
        </div>

        {/* The real studio canvas */}
        <div className="h-[520px] sm:h-[560px]">
          <StudioCanvas initialGraph={graph} disableOnboarding />
        </div>
      </div>
    </section>
  );
}
