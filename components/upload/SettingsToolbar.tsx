"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Sparkles, Zap } from "lucide-react";
import { useImageStore } from "@/store/imageStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY } from "@/lib/constants";
import { getOwnKey } from "@/lib/own-key-client";
import { Globe } from "lucide-react";

const AI_RENAME_LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
];

interface SettingsToolbarProps {
  onAiRenameClick?: () => void;
  showWebPToggle?: boolean;
  showAiToggle?: boolean;
  mode?: "compress" | "webp" | "ai-rename";
}

export default function SettingsToolbar({ onAiRenameClick, showWebPToggle = false, showAiToggle = false, mode = "compress" }: SettingsToolbarProps) {
  const {
    settings,
    isProcessing,
    items,
    setQuality,
    setConvertToWebP,
    setAiRenameEnabled,
    setAiRenameLocale,
    processAll,
    aiRenameUsedToday,
  } = useImageStore();

  const { data: session } = useSession();
  const isIt = (usePathname() || "").startsWith("/it");
  const hasQueuedItems = items.some((i) => i.status === "queued");
  const allDone = items.length > 0 && items.every((i) => i.status === "done" || i.status === "error");
  const isPro = (session?.user as { plan?: string } | undefined)?.plan === "pro";
  // Con la chiave Google propria (solo Pro) non c'è un limite nostro da mostrare.
  const [ownKey, setOwnKeyOn] = useState(false);
  useEffect(() => { setOwnKeyOn(isPro && !!getOwnKey()); }, [isPro]);
  const dailyLimit = isPro ? AI_OPS_PRO_PER_DAY : AI_OPS_FREE_PER_DAY;
  const remaining = ownKey ? Infinity : Math.max(0, dailyLimit - aiRenameUsedToday);
  const left = ownKey ? (isIt ? "La tua chiave" : "Your key") : `${remaining}/${dailyLimit}`;

  const handleAiRenameToggle = () => {
    if (!session) {
      // Prompt sign-in
      onAiRenameClick?.();
      return;
    }
    if (remaining === 0 && session) {
      // Don't toggle- limit reached
      return;
    }
    setAiRenameEnabled(!settings.aiRenameEnabled);
  };

  return (
    <div className="animate-slide-down border border-hair rounded-md bg-white p-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        {/* Quality slider - hidden for AI Rename (no compression) */}
        {mode !== "ai-rename" && (
          <div className="flex-1 min-w-[160px]">
            <Slider
              label={isIt ? "Qualità" : "Quality"}
              showValue
              min={1}
              max={100}
              step={1}
              value={[settings.quality]}
              onValueChange={(val) => setQuality(val[0])}
            />
          </div>
        )}

        {/* Language selector - shown for AI Rename */}
        {mode === "ai-rename" && (
          <div className="flex items-center gap-1.5 flex-1">
            <Globe className="h-3.5 w-3.5 text-grey" strokeWidth={1.5} />
            <select
              value={settings.aiRenameLocale}
              onChange={(e) => setAiRenameLocale(e.target.value)}
              className="text-xs bg-transparent border border-ink rounded px-2 py-1.5 text-grey focus:outline-none focus:border-ink cursor-pointer"
            >
              {AI_RENAME_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.label}
                </option>
              ))}
            </select>
            {session && (
              <span className="text-xs text-grey ml-2">
                {left}{ownKey ? "" : isIt ? " rimaste" : " remaining"}
              </span>
            )}
          </div>
        )}

        {/* Toggles */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Convert to WebP */}
          {showWebPToggle && (
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                className={cn(
                  "relative w-9 h-5 rounded-full transition-colors duration-150",
                  settings.convertToWebP ? "bg-ink" : "bg-hair"
                )}
                onClick={() => setConvertToWebP(!settings.convertToWebP)}
              >
                <div
                  className={cn(
                    "absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-150",
                    settings.convertToWebP && "translate-x-4"
                  )}
                />
              </div>
              <span className="text-sm text-grey">{isIt ? "Converti in WebP" : "Convert to WebP"}</span>
            </label>
          )}

          {/* AI Rename */}
          {showAiToggle && (
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                className={cn(
                  "relative w-9 h-5 rounded-full transition-colors duration-150",
                  settings.aiRenameEnabled ? "bg-brand" : "bg-hair"
                )}
                onClick={handleAiRenameToggle}
              >
                <div
                  className={cn(
                    "absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-150",
                    settings.aiRenameEnabled && "translate-x-4"
                  )}
                />
              </div>
              <span className="text-sm text-grey flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brand" strokeWidth={1.5} />
                AI Rename
              </span>
              {session ? (
                <span
                  className={cn(
                    "text-xs font-semibold tabular-nums px-1.5 py-0.5 rounded",
                    remaining === 0
                      ? "bg-white text-[#B42318]"
                      : remaining <= 2
                      ? "bg-paper text-ink"
                      : "bg-paper text-grey"
                  )}
                >
                  {left}
                </span>
              ) : (
                <Badge variant="default">{isIt ? "Accedi" : "Login"}</Badge>
              )}
            </label>
          )}
          {/* Language selector - visible when AI Rename is enabled */}
          {showAiToggle && settings.aiRenameEnabled && session && (
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-grey" strokeWidth={1.5} />
              <select
                value={settings.aiRenameLocale}
                onChange={(e) => setAiRenameLocale(e.target.value)}
                className="text-xs bg-transparent border border-ink rounded px-1.5 py-1 text-grey focus:outline-none focus:border-ink cursor-pointer"
              >
                {AI_RENAME_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {showAiToggle && remaining === 0 && session && (
            <span className="text-[10px] text-[#B42318]">
              {isIt ? "Limite raggiunto" : "Limit reached"} &middot;{" "}
              <a href={isPro ? "/dashboard/credits" : isIt ? "/it/prezzi" : "/dashboard/upgrade"} className="underline">{isPro ? (isIt ? "Altri crediti" : "More credits") : isIt ? "Passa a Pro" : "Go Pro"}</a>
            </span>
          )}
        </div>

        {/* Process button */}
        <Button
          variant="primary"
          size="md"
          className="min-h-[52px] w-full shrink-0 text-base font-bold sm:min-h-11 sm:w-auto"
          disabled={!hasQueuedItems || isProcessing}
          loading={isProcessing}
          onClick={processAll}
        >
          {(() => {
            const label = mode === "webp" ? (isIt ? "Converti tutto" : "Convert all") : mode === "ai-rename" ? (isIt ? "Rinomina tutto" : "Rename all") : (isIt ? "Comprimi tutto" : "Compress all");
            if (isProcessing) return "...";
            if (allDone) return label;
            return <><Zap className="h-4 w-4" strokeWidth={1.5} />{label}</>;
          })()}
        </Button>
      </div>
    </div>
  );
}
