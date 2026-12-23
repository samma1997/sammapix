"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import { takeHandoff } from "@/lib/dashboard/file-handoff";
import { chainSteps } from "@/lib/dashboard/for-you";

// SSR must be disabled here (and ONLY here, never in a Server Component)
// because ReactFlow uses browser APIs (ResizeObserver, DOM measurements).
const StudioCanvas = dynamic(() => import("./StudioCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[420px] items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-ink" strokeWidth={1.5} />
    </div>
  ),
});

// chain: "resizepack,compress" dai consigli della dashboard. Le foto già scelte nella Home arrivano con lei.
export default function StudioClientWrapper({ chain }: { chain?: string }) {
  const steps = useMemo(() => chainSteps(chain), [chain]);
  const [files, setFiles] = useState<File[] | null>(null);
  useEffect(() => { const f = takeHandoff("studio", "image/*"); setFiles((cur) => f ?? cur ?? []); }, []);
  if (!files) return null;
  return <StudioCanvas startSteps={steps} startFiles={files} />;
}
