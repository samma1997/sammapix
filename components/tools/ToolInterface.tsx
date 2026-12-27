"use client";

import React, { useState, useEffect } from "react";
import { Lock, Zap, FileImage, Sparkles, ArrowRight, Wand2 } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import DropZone from "@/components/upload/DropZone";
import SettingsToolbar from "@/components/upload/SettingsToolbar";
import FileList from "@/components/files/FileList";
import dynamic from "next/dynamic";
import FreeSignupAdBar from "@/components/ads/FreeSignupAdBar";

const AiRenameModal = dynamic(() => import("@/components/ai/AiRenameModal"), { ssr: false });
const ProUpsellModal = dynamic(() => import("@/components/ui/ProUpsellModal"), { ssr: false });
import { useImageStore } from "@/store/imageStore";
import { cn } from "@/lib/utils";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY, PRICE_PRO_MONTHLY, MAX_FILES_FREE, MAX_FILES_PRO, resolveFileLimit } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { incrementDownloadCount, shouldShowSuccessUpsell, markSuccessUpsellShown } from "@/lib/success-upsell";

export type ToolMode = "compress" | "webp" | "ai-rename";

interface ToolInterfaceProps {
  defaultMode?: ToolMode;
  /** Tool slug for analytics tool_used events. */
  toolName?: string;
  /** Reduce top padding to fit a split-hero pattern with animated demo above. */
  compactHero?: boolean;
  /** When true, hide the standalone marketing chrome (feature cards, privacy badge,
   *  third-party ad, big Go-Pro CTA) so the tool can live inline inside an article.
   *  The drop zone + the batch/ZIP Pro gate stay — that is the real conversion path. */
  embedded?: boolean;
  /** Compress on its own, as soon as a photo is chosen, down to this size. */
  targetBytes?: number;
}

export default function ToolInterface({ defaultMode, toolName, compactHero, embedded, targetBytes }: ToolInterfaceProps) {
  const {
    items,
    aiRenameFile,
    initAiRenameCounter,
    aiRenameUsedToday,
    setConvertToWebP,
    setAiRenameEnabled,
    clearAll,
    settings,
    setAiRenameDirective,
    setTargetBytes,
    processAll,
    isProcessing,
  } = useImageStore();
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string })?.plan === "pro";
  const isAuthenticated = Boolean(session?.user);
  const effectiveFileLimit = resolveFileLimit({ isPro, isAuthenticated, freeCap: MAX_FILES_FREE, proCap: MAX_FILES_PRO });
  const pathname = usePathname() || "";
  const inDashboard = pathname.startsWith("/dashboard");
  const isIt = pathname === "/it" || pathname.startsWith("/it/");

  // Clear files and force correct settings when switching between tool pages.
  // Without this, files from compress would persist when navigating to webp.
  useEffect(() => {
    clearAll();

    if (defaultMode === "compress") {
      setConvertToWebP(false);
      setAiRenameEnabled(false);
    } else if (defaultMode === "webp") {
      setConvertToWebP(true);
      setAiRenameEnabled(false);
    } else if (defaultMode === "ai-rename") {
      setConvertToWebP(false);
      setAiRenameEnabled(true);
    }
  }, [defaultMode, setConvertToWebP, setAiRenameEnabled]);

  useEffect(() => {
    setTargetBytes(targetBytes);
    return () => setTargetBytes(undefined);
  }, [targetBytes, setTargetBytes]);

  const hasQueued = items.some((i) => i.status === "queued");
  useEffect(() => {
    if (targetBytes && hasQueued && !isProcessing) void processAll();
  }, [targetBytes, hasQueued, isProcessing, processAll]);

  useEffect(() => {
    if (session?.user?.email) {
      initAiRenameCounter(session.user.email);
    }
  }, [session?.user?.email, initAiRenameCounter]);

  const hasFiles = items.length > 0;

  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiRenameFileId, setAiRenameFileId] = useState<string | undefined>();
  const [aiUpsellOpen, setAiUpsellOpen] = useState(false);
  const [directiveUpsellOpen, setDirectiveUpsellOpen] = useState(false);
  const [filesUpsellOpen, setFilesUpsellOpen] = useState(false);
  const [successUpsellOpen, setSuccessUpsellOpen] = useState(false);

  // Called after any download completes (single or batch). The download itself
  // has already started before this is invoked — non-blocking by design.
  const handleDownloadSuccess = () => {
    const dlCount = incrementDownloadCount();
    if (shouldShowSuccessUpsell(isPro, dlCount)) {
      markSuccessUpsellShown();
      setSuccessUpsellOpen(true);
    }
  };

  // Free user hit the file/batch limit inside the DropZone. Instead of shipping
  // them off to a monthly-subscription page (cold traffic never converts on that),
  // open the upsell modal that leads with the $2.99 Day Pass — the comodità that
  // matches one-shot intent.
  const handleFilesLimit = () => {
    if (isPro) return;
    trackEvent("upsell_view", { source: "dropzone_limit", tool: toolName ?? "" });
    setFilesUpsellOpen(true);
  };

  const handleAiRenameClick = async (fileId?: string) => {
    if (!session) {
      setAiRenameFileId(fileId);
      setAiModalOpen(true);
      return;
    }
    // Check daily limit for free users
    if (!isPro && aiRenameUsedToday >= AI_OPS_FREE_PER_DAY) {
      trackEvent("limit_hit", { limit_type: "ai_renames" });
      setAiUpsellOpen(true);
      return;
    }
    if (fileId) {
      await aiRenameFile(fileId);
    }
  };

  return (
    <>
      {/* ── Tools section ── */}
      <section className={cn(compactHero ? "pt-3" : "pt-6", "pb-4 px-4 sm:px-6")}>
        <div className="max-w-3xl mx-auto">

          {/* ── DropZone ── */}
          <DropZone toolName={toolName} onLimitReached={handleFilesLimit} />

          {/* Settings toolbar- appare dopo upload */}
          {hasFiles && !targetBytes && (
            <div className="mt-3">
              <SettingsToolbar onAiRenameClick={() => handleAiRenameClick()} mode={defaultMode} />
            </div>
          )}

          {/* Custom directive (PRO) — only on AI Rename tool */}
          {defaultMode === "ai-rename" && hasFiles && (
            <div className="mt-3">
              <DirectiveBar
                value={settings.aiRenameDirective}
                onChange={setAiRenameDirective}
                isPro={isPro}
                onLockedClick={() => {
                  trackEvent("upsell_view", { source: "ai_rename_directive" });
                  setDirectiveUpsellOpen(true);
                }}
              />
            </div>
          )}

          {/* File list- appare dopo upload */}
          {hasFiles && (
            <div className="mt-3">
              <FileList onAiRename={handleAiRenameClick} onDownloadSuccess={handleDownloadSuccess} />
            </div>
          )}
        </div>
      </section>

      {/* ── Features ── */}
      {!hasFiles && !embedded && (
        <section className="py-20 px-4 sm:px-6 border-t border-hair">
          <div className="max-w-5xl mx-auto">
            <div className={cn("grid grid-cols-1 gap-6", defaultMode ? "sm:grid-cols-1 max-w-md mx-auto" : "sm:grid-cols-3")}>
              {(!defaultMode || defaultMode === "compress") && (
                <FeatureCard
                  icon={<Zap className="h-5 w-5 text-ink" strokeWidth={1.5} />}
                  title={isIt ? "Compressione intelligente" : "Smart Compress"}
                  description={isIt ? "Fino all'80% più leggere. JPG, PNG, WebP, GIF. Tutto nel browser, niente da caricare." : "Up to 80% smaller. JPG, PNG, WebP, GIF. All in your browser - nothing uploaded."}
                />
              )}
              {(!defaultMode || defaultMode === "webp") && (
                <FeatureCard
                  icon={<FileImage className="h-5 w-5 text-ink" strokeWidth={1.5} />}
                  title={isIt ? "Converti in WebP" : "Convert to WebP"}
                  description={isIt ? "Il formato di nuova generazione di Google. 30% più leggero del JPEG a parità di qualità." : "Google's next-gen format. 30% smaller than JPEG with same quality."}
                />
              )}
              {(!defaultMode || defaultMode === "ai-rename") && (
                <FeatureCard
                  icon={<Sparkles className="h-5 w-5 text-brand" strokeWidth={1.5} />}
                  title={isIt ? "Rinomina con AI" : "AI Rename"}
                  description={isIt ? "Gemini analizza l'immagine e genera un nome file ottimizzato per la SEO e il testo alternativo." : "Gemini reads your image and generates an SEO-optimized filename + alt text."}
                  highlight
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── Privacy badge ── */}
      {!hasFiles && !embedded && (
        <section className="py-12 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="border border-hair rounded-md p-6 bg-paper">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="h-10 w-10 rounded-md border border-hair bg-white flex items-center justify-center shrink-0">
                  <Lock className="h-5 w-5 text-grey" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-ink mb-1">
                    {isIt ? "Le tue immagini non lasciano mai il browser" : "Your images never leave your browser"}
                  </h3>
                  <p className="text-sm text-grey">
                    {isIt ? "Tutta l'elaborazione avviene in locale sulla CPU del tuo dispositivo. Nessun caricamento, nessun server, nessuna conservazione dei dati. L'unica eccezione è Rinomina con AI, che invia una miniatura a Google Gemini per l'analisi." : <>All processing happens locally using your device&apos;s CPU. No uploads, no servers, no data retention. The only exception is AI Rename, which sends a thumbnail to Google Gemini for analysis.</>}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Ads + free-signup capture (reusable rung) ──
          Signed-in (free OR pro) → nothing (no ads = the perk). Logged-out →
          SiteGround ad + 1-click Google CTA that captures email into the drip.
          Hidden inside article embeds. */}
      {!embedded && <FreeSignupAdBar showAd tool={toolName ?? ""} />}

      {/* ── CTA ── */}
      {!hasFiles && !isPro && !inDashboard && !embedded && (
        <section className="py-16 px-4 sm:px-6 border-t border-hair">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-display text-2xl font-semibold text-ink mb-3 tracking-tight">
              {isIt ? "Ti serve di più? Passa a Pro." : "Need more? Go Pro."}
            </h2>
            <p className="text-grey mb-6 text-sm leading-relaxed">
              {isIt ? `${MAX_FILES_PRO} file alla volta, ${AI_OPS_PRO_PER_DAY} rinomine AI al giorno, download ZIP in blocco e zero pubblicità, tutto a €8,99/mese.` : `${MAX_FILES_PRO} files at a time, ${AI_OPS_PRO_PER_DAY} AI renames a day, bulk ZIP download and zero ads, all for $${PRICE_PRO_MONTHLY}/month.`}
            </p>
            <Link href={isIt ? "/it/prezzi" : "/dashboard/upgrade"}>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-white text-sm font-medium rounded-md hover:bg-ink transition-colors">
                {isIt ? "Vedi i prezzi" : "View pricing"}
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </Link>
          </div>
        </section>
      )}

      {/* Schema.org WebApplication */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "SammaPix",
            url: "https://sammapix.com",
            description:
              "Free online image optimizer. Compress JPG, PNG, WebP. Convert to WebP. AI-powered image renaming.",
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Web Browser",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            author: {
              "@type": "Person",
              name: "Luca Sammarco",
            },
          }),
        }}
      />

      {/* AI Rename Modal */}
      <AiRenameModal
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        fileId={aiRenameFileId}
      />

      {/* Pro Upsell Modal - AI rename daily limit */}
      <ProUpsellModal
        open={aiUpsellOpen}
        onClose={() => setAiUpsellOpen(false)}
        trigger="ai_rename"
      />

      {/* Pro Upsell Modal - Custom directive PRO gate */}
      <ProUpsellModal
        open={directiveUpsellOpen}
        onClose={() => setDirectiveUpsellOpen(false)}
        trigger="ai_rename"
      />

      {/* Pro Upsell Modal - file/batch limit hit in the DropZone (leads with Day Pass) */}
      <ProUpsellModal
        open={filesUpsellOpen}
        onClose={() => setFilesUpsellOpen(false)}
        trigger="batch"
        filesDropped={items.length}
        freeLimit={effectiveFileLimit}
      />

      {/* Pro Upsell Modal - moment of value: shown after a successful download (Day Pass primary) */}
      <ProUpsellModal
        open={successUpsellOpen}
        onClose={() => setSuccessUpsellOpen(false)}
        trigger="success"
      />
    </>
  );
}

// ── Custom directive bar (PRO-only freeform AI bias) ────────────────────────

interface DirectiveBarProps {
  value: string;
  onChange: (v: string) => void;
  isPro: boolean;
  onLockedClick: () => void;
}

const DIRECTIVE_EXAMPLES = [
  "Always include the brand name if visible",
  "Focus on color and material — ecommerce style",
  "Pinterest aesthetic, max 4 words",
  "Include city name for travel photos",
];

function DirectiveBar({ value, onChange, isPro, onLockedClick }: DirectiveBarProps) {
  const [exampleIdx, setExampleIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  // Rotate placeholder examples every 4s when collapsed and empty
  useEffect(() => {
    if (expanded || value) return;
    const id = setInterval(() => {
      setExampleIdx((i) => (i + 1) % DIRECTIVE_EXAMPLES.length);
    }, 4000);
    return () => clearInterval(id);
  }, [expanded, value]);

  const placeholder = DIRECTIVE_EXAMPLES[exampleIdx];
  const charsLeft = 200 - value.length;

  if (!isPro) {
    return (
      <button
        type="button"
        onClick={onLockedClick}
        className="w-full flex items-center gap-2 px-3 py-2.5 rounded-md border border-dashed border-hair bg-paper text-left hover:border-ink hover:bg-white transition-colors group"
      >
        <Lock className="h-3.5 w-3.5 text-grey shrink-0" strokeWidth={1.5} />
        <span className="text-xs text-grey flex-1 truncate">
          <span className="font-medium text-grey">Custom AI directive</span>
          {" — "}
          <span className="italic">{placeholder}</span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-ink bg-lime/50 px-2 py-0.5 rounded-full">
          PRO
        </span>
      </button>
    );
  }

  if (!expanded && !value) {
    return (
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="w-full flex items-center gap-2 px-3 py-2.5 rounded-md border border-hair bg-white text-left hover:border-ink transition-colors"
      >
        <Wand2 className="h-3.5 w-3.5 text-ink shrink-0" strokeWidth={1.5} />
        <span className="text-xs text-grey flex-1 truncate">
          Add a custom AI directive (e.g.{" "}
          <span className="italic">{placeholder}</span>)
        </span>
        <ArrowRight className="h-3 w-3 text-grey" strokeWidth={1.5} />
      </button>
    );
  }

  return (
    <div className="rounded-md border border-ink bg-white p-3 space-y-2">
      <div className="flex items-center gap-2">
        <Wand2 className="h-3.5 w-3.5 text-ink shrink-0" strokeWidth={1.5} />
        <label className="text-xs font-medium text-ink flex-1">
          Custom AI directive
        </label>
        <span
          className={`text-[10px] font-mono ${
            charsLeft < 20 ? "text-ink" : "text-grey"
          }`}
        >
          {charsLeft}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        maxLength={200}
        placeholder="e.g. Always include the brand name if visible. Focus on color, material, and product category for ecommerce listings."
        className="w-full px-2.5 py-2 text-sm border border-ink rounded
                   bg-paper text-ink
                   placeholder-grey/70
                   focus:outline-none focus:ring-2 focus:ring-ink focus:border-transparent
                   resize-none"
      />
      <div className="flex flex-wrap gap-1">
        {DIRECTIVE_EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => onChange(ex)}
            className="text-[10px] text-ink hover:underline"
          >
            {ex.length > 28 ? ex.slice(0, 28) + "..." : ex}
          </button>
        ))}
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-[10px] text-grey hover:text-[#B42318] ml-auto"
          >
            Clear
          </button>
        )}
      </div>
      <p className="text-[10px] text-grey leading-relaxed">
        Applied to every AI rename in this batch. Max 200 characters.
      </p>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight?: boolean;
}

function FeatureCard({ icon, title, description, highlight }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "p-5 border border-hair rounded-md bg-white transition-colors",
        highlight && "border-hair bg-brand-light/30"
      )}
    >
      <div
        className={cn(
          "h-9 w-9 rounded-md border flex items-center justify-center mb-4",
          highlight ? "border-hair bg-white" : "border-hair bg-paper"
        )}
      >
        {icon}
      </div>
      <h3 className="font-display text-sm font-semibold text-ink mb-1.5">{title}</h3>
      <p className="text-sm text-grey leading-relaxed">{description}</p>
    </div>
  );
}
