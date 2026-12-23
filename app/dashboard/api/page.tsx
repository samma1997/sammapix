import type { Metadata } from "next";
import DashboardApi from "@/components/dashboard/DashboardApi";
import { OP_COST } from "@/lib/api/meter";

export const metadata: Metadata = { title: "API & MCP | SammaPix", robots: { index: false, follow: false } };

// I costi arrivano dal listino vero (lib/api/meter), così la tabella non può restare indietro.
export default function ApiPage() {
  const costs = [1, 2, 3].map((c) => ({
    label: c === 1 ? "1 credit" : `${c} credits`,
    ops: Object.entries(OP_COST).filter(([, v]) => v === c).map(([k]) => k),
  })).filter((r) => r.ops.length);
  return <DashboardApi costs={costs} />;
}
