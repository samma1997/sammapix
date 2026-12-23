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
    <section aria-label={`${toolName}: the steps`} className="overflow-hidden bg-white shadow-[0_0_0_1.5px_#0A0A0A] lg:h-[640px]">
      <StudioCanvas initialGraph={graph} disableOnboarding />
    </section>
  );
}
