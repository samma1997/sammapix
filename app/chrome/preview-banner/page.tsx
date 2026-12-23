import { Metadata } from "next";
import ExtensionCta from "@/components/ExtensionCta";

export const metadata: Metadata = { title: "Banner preview", robots: { index: false, follow: false } };

export default function PreviewBanner() {
  return (
    <div className="min-h-screen bg-white">
      {/* OPTION A — top bar (site-wide, under the navbar) */}
      <div className="text-center pt-8 pb-3 text-xs font-semibold uppercase tracking-wider text-ink">Option A · slim top bar (site-wide)</div>
      <div className="border-y border-hair">
        {/* fake navbar for context */}
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-semibold text-ink">SammaPix</span>
          <span className="text-sm text-grey">Tools · Pricing · Blog · About</span>
        </div>
      </div>
      <ExtensionCta variant="bar" forcePreview />
      <div className="max-w-2xl mx-auto px-6 py-10 text-center text-grey/70 text-sm">…the page content continues below the bar…</div>

      {/* OPTION B — card at the bottom of a tool page */}
      <div className="text-center pt-10 pb-3 text-xs font-semibold uppercase tracking-wider text-ink border-t border-hair">Option B · card at the bottom of tool pages</div>
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="rounded-xl border border-dashed border-hair p-6 text-center text-grey/70 text-sm mb-6">…a tool page (e.g. /tools/compress) — the compressor UI sits here…</div>
        <ExtensionCta variant="card" forcePreview />
        <div className="mt-6 text-center text-grey/70 text-sm">…related tools / footer below…</div>
      </div>
    </div>
  );
}
