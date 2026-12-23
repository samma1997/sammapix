"use client";

// I "combo" di lib/combos dentro la dashboard: stesso tool della pagina pubblica.
// File a parte, caricato solo quando serve (la lista dei combo è pesante).
import { useEffect } from "react";
import ComboStudio from "@/components/tools/ComboStudio";
import { COMBOS } from "@/lib/combos";

export default function ComboInDash({ slug, onMeta }: { slug: string; onMeta: (m: { label: string; tagline: string } | null) => void }) {
  const def = COMBOS[slug];
  useEffect(() => {
    onMeta(def ? { label: def.name, tagline: def.lede.replace(/\*\*/g, "") } : null);
  }, [def, onMeta]);
  return def ? <ComboStudio toolName={def.name} steps={def.steps} /> : null;
}
