"use client";

import React, { useCallback, useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import { usePathname } from "next/navigation";
import { Upload, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ACCEPTED_MIME_TYPES, PLAN_LIMITS, MAX_FILES_PRO, resolveFileLimit } from "@/lib/constants";
import { isValidImageFile } from "@/lib/utils";
import { useImageStore } from "@/store/imageStore";
import { useSession } from "next-auth/react";
import ImportSourceButtons from "@/components/ui/ImportSourceButtons";
import { trackEvent } from "@/lib/analytics";
import { isHeicFile, heicToJpegFile } from "@/lib/heic";

interface DropZoneProps {
  onFilesAdded?: (files: File[]) => void;
  className?: string;
  /** Tool slug for analytics. Defaults to "compress" for backwards compat. */
  toolName?: string;
  /** Free user hit the file limit. When provided, opens the Day Pass upsell modal
   *  instead of linking to the monthly-subscription page. */
  onLimitReached?: () => void;
}

export default function DropZone({ onFilesAdded, className, toolName = "compress", onLimitReached }: DropZoneProps) {
  const { addFiles, items } = useImageStore();
  const { data: session } = useSession();

  const plan = (session?.user as { plan?: string } | undefined)?.plan ?? "free";
  const limits = useMemo(() => PLAN_LIMITS[plan] ?? PLAN_LIMITS.free, [plan]);
  // Con un account gratuito i file insieme sono 50, non 20 (stessa regola di ToolInterface).
  const maxFiles = resolveFileLimit({ isPro: plan === "pro", isAuthenticated: !!session?.user, freeCap: limits.maxFiles, proCap: MAX_FILES_PRO });
  const maxFileSize = limits.maxFileSizeBytes;
  const isIt = usePathname().startsWith("/it");

  // iPhone HEIC photos are converted to JPEG locally before being added,
  // instead of being silently dropped by isValidImageFile.
  const [heicNote, setHeicNote] = useState<string | null>(null);
  const prepareFiles = useCallback(
    async (files: File[]): Promise<File[]> => {
      const heic = files.filter(isHeicFile);
      if (heic.length === 0) return files.filter(isValidImageFile);
      setHeicNote(isIt ? `Converto ${heic.length} foto HEIC…` : `Converting ${heic.length} HEIC photo${heic.length > 1 ? "s" : ""}…`);
      const out: File[] = [];
      let failed = 0;
      for (const f of files) {
        if (!isHeicFile(f)) {
          if (isValidImageFile(f)) out.push(f);
          continue;
        }
        try {
          out.push(await heicToJpegFile(f));
        } catch {
          failed++;
        }
      }
      setHeicNote(
        failed > 0
          ? isIt
            ? `${failed} foto HEIC non leggibile. Prova con il convertitore HEIC.`
            : `${failed} HEIC photo${failed > 1 ? "s" : ""} couldn't be read. Try the HEIC converter.`
          : null
      );
      return out;
    },
    [isIt]
  );

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const valid = await prepareFiles(acceptedFiles);
      if (valid.length > 0) {
        const currentCount = useImageStore.getState().items.length;
        addFiles(valid, maxFiles);
        trackEvent("tool_used", { tool_name: toolName, files_count: valid.length });
        // If user tried to add more files than remaining slots, they hit the limit
        if (currentCount + valid.length > maxFiles) {
          trackEvent("limit_hit", { limit_type: "files" });
        }
        onFilesAdded?.(valid);
      }
    },
    [addFiles, onFilesAdded, maxFiles, toolName, prepareFiles]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: ACCEPTED_MIME_TYPES,
    maxSize: maxFileSize,
    multiple: true,
  });

  const canAddMore = items.length < maxFiles;
  // Once there are photos the next step matters more: the drop area becomes a thin strip.
  const slim = items.length > 0;

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative flex flex-col items-center justify-center gap-3",
        "w-full px-6 rounded-lg cursor-pointer",
        slim ? "py-4" : "py-14",
        "border-[1.5px] border-dashed border-hair bg-paper",
        "transition-all duration-150",
        isDragActive && !isDragReject && "border-brand border-solid bg-brand-light",
        isDragReject && "border-error border-solid bg-error-light",
        !isDragActive && "hover:border-ink hover:bg-paper",
        !canAddMore && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <input {...getInputProps()} disabled={!canAddMore} />

      {/* Icon */}
      <div
        className={cn(
          "flex items-center justify-center h-10 w-10 rounded-lg border border-hair bg-white transition-colors",
          slim && "hidden",
          isDragActive && !isDragReject && "border-brand bg-brand-light",
          isDragReject && "border-error bg-error-light"
        )}
      >
        {isDragReject ? (
          <ImageIcon className="h-5 w-5 text-error" strokeWidth={1.5} />
        ) : (
          <Upload
            className={cn(
              "h-5 w-5 text-grey transition-colors",
              isDragActive && "text-brand"
            )}
            strokeWidth={1.5}
          />
        )}
      </div>

      {/* Text */}
      <div className="text-center">
        {isDragReject ? (
          <p className="text-sm font-medium text-error">
            {isIt ? "Tipo di file non supportato" : "File type not supported"}
          </p>
        ) : isDragActive ? (
          <p className="text-sm font-medium text-brand">
            {isIt ? "Rilascia per caricare" : "Drop to upload"}
          </p>
        ) : !canAddMore ? (
          <>
            <p className="text-sm font-medium text-ink">
              {isIt ? `Limite raggiunto (max ${maxFiles} file${plan === "free" ? " nel piano gratuito" : ""})` : `Limit reached (${maxFiles} files max${plan === "free" ? " on free plan" : ""})`}
            </p>
            {plan === "free" && (
              onLimitReached ? (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onLimitReached(); }}
                  className="text-xs mt-1 text-brand hover:underline font-medium"
                >
                  {isIt ? `Sblocca tutti i file ora · Day Pass €2,99 →` : `Unlock all files now · Day Pass $2.99 →`}
                </button>
              ) : (
                <p className="text-xs text-grey mt-1">
                  <a href="/dashboard/upgrade" className="text-brand hover:underline">{isIt ? "Passa a Pro" : "Upgrade to Pro"}</a> {isIt ? `per elaborare fino a ${PLAN_LIMITS.pro.maxFiles} file` : `to process up to ${PLAN_LIMITS.pro.maxFiles} files`}
                </p>
              )
            )}
          </>
        ) : (
          <>
            <p className="text-sm font-medium text-ink">
              {slim ? "" : isIt ? "Trascina qui le immagini o " : "Drop images here or "}
              <span className="text-ink underline underline-offset-2">
                {slim ? (isIt ? "Aggiungi altre foto" : "Add more photos") : isIt ? "clicca per caricare" : "click to upload"}
              </span>
            </p>
            <p className={cn("text-xs text-grey mt-1", slim && "hidden")}>
              {isIt ? `PNG, JPG, WebP, GIF, HEIC, fino a ${Math.round(maxFileSize / (1024 * 1024))}MB ciascuno` : `PNG, JPG, WebP, GIF, HEIC, up to ${Math.round(maxFileSize / (1024 * 1024))}MB each`}
            </p>
            {heicNote && (
              <p className="text-xs font-medium text-grey mt-1" role="status">
                {heicNote}
              </p>
            )}
            <div className={cn(slim && "hidden")} onClick={(e) => e.stopPropagation()}>
            <ImportSourceButtons
              onFilesImported={async (files) => {
                const valid = await prepareFiles(files);
                if (valid.length > 0) {
                  addFiles(valid, maxFiles);
                  onFilesAdded?.(valid);
                }
              }}
              disabled={!canAddMore}
            />
            </div>
          </>
        )}
      </div>

      {/* File count indicator with upgrade nudge */}
      {items.length > 0 && canAddMore && (
        <div className="w-full max-w-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-grey">
              {items.length} / {maxFiles} {isIt ? "file" : "files"}
            </span>
            {plan === "free" && items.length >= 3 && (
              onLimitReached ? (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onLimitReached(); }}
                  className="text-xs text-ink hover:underline font-medium"
                >
                  {isIt ? `Sblocca tutti · Day Pass €2,99 →` : `Unlock all · Day Pass $2.99 →`}
                </button>
              ) : (
                <a href="/dashboard/upgrade" className="text-xs text-ink hover:underline font-medium">
                  {isIt ? `Sblocca ${PLAN_LIMITS.pro.maxFiles} →` : `Upgrade for ${PLAN_LIMITS.pro.maxFiles} →`}
                </a>
              )
            )}
          </div>
          <div className="h-1 w-full bg-hair rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300",
                items.length >= 4 ? "bg-lime" : "bg-ink"
              )}
              style={{ width: `${(items.length / maxFiles) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
