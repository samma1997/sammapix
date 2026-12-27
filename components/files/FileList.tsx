"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Trash2, ImageOff, Lock } from "lucide-react";
import { useImageStore } from "@/store/imageStore";
import { Button } from "@/components/ui/button";
import FileCard from "./FileCard";
import { cn, formatBytes } from "@/lib/utils";
import { useSession } from "next-auth/react";
import ProUpsellModal from "@/components/ui/ProUpsellModal";

interface FileListProps {
  onAiRename?: (fileId: string) => void;
  /** Called after any download completes (single file or ZIP batch). Non-blocking. */
  onDownloadSuccess?: () => void;
}

export default function FileList({ onAiRename, onDownloadSuccess }: FileListProps) {
  const { items, clearAll, downloadAll, downloadFile, isZipping, targetBytes } = useImageStore();
  const isIt = (usePathname() || "").startsWith("/it");
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string })?.plan === "pro";
  const [showUpsell, setShowUpsell] = useState(false);
  const doneFiles = items.filter((i) => i.status === "done");
  const hasDoneFiles = doneFiles.length > 0;
  // Una foto sola: il pulsante grande scarica quella, gratis. Lo ZIP serve solo da due in su.
  const busy = items.some((i) => i.status !== "done" && i.status !== "error");
  const single = doneFiles.length === 1 && !busy ? doneFiles[0] : null;

  // On a phone the result can land below the screen: bring the button into view.
  const singleRef = useRef<HTMLButtonElement>(null);
  const singleId = single?.id;
  useEffect(() => {
    if (singleId) singleRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [singleId]);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="h-10 w-10 rounded-lg border border-hair dark:border-[#2A2A2A] flex items-center justify-center mb-3 bg-paper dark:bg-[#1E1E1E]">
          <ImageOff className="h-5 w-5 text-[#A3A3A3] dark:text-[#525252]" strokeWidth={1.5} />
        </div>
        <p className="text-sm text-grey dark:text-[#525252]">{isIt ? "Ancora nessuna immagine" : "No images yet"}</p>
        <p className="text-xs text-[#A3A3A3] dark:text-[#525252] mt-1">{isIt ? "Trascina qui sopra delle immagini per iniziare" : "Drop some images above to get started"}</p>
      </div>
    );
  }

  const handleDownloadAll = async () => {
    if (!isPro) {
      setShowUpsell(true);
      return;
    }
    await downloadAll();
    // Notify parent that downloads completed — triggers success upsell if eligible
    onDownloadSuccess?.();
  };

  return (
    <div className="space-y-3 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-grey dark:text-[#E5E5E5]">
          {items.length} {items.length === 1 || isIt ? "file" : "files"}
          {hasDoneFiles && (
            <span className="text-grey dark:text-[#525252] font-normal ml-1">
             · {doneFiles.length} {isIt ? "pronti" : "done"}
            </span>
          )}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAll}
          className="text-grey dark:text-[#525252] hover:text-grey dark:hover:text-[#A3A3A3] text-xs"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          {isIt ? "Svuota tutto" : "Clear all"}
        </Button>
      </div>

      {/* File cards */}
      <div className="flex flex-col gap-2">
        {items.map((file) => (
          <FileCard key={file.id} file={file} onAiRename={onAiRename} onDownloadSuccess={onDownloadSuccess} />
        ))}
      </div>

      {/* Download all ZIP */}
      {hasDoneFiles && (
        <div
          className={cn(
            "pt-3 border-t border-hair dark:border-[#2A2A2A] flex flex-col gap-2",
            "animate-slide-up"
          )}
        >
          {single && targetBytes && single.savedBytes === 0 && (
            <p className="text-sm text-ink">
              {isIt ? "Questa foto è già sotto il limite, non l'abbiamo toccata." : "This photo is already under the limit, so we left it as it is."}
            </p>
          )}
          {single ? (
            <button
              ref={singleRef}
              type="button"
              onClick={() => {
                downloadFile(single.id);
                onDownloadSuccess?.();
              }}
              className="mb-3 inline-flex min-h-[56px] w-full scroll-mb-24 items-center justify-center gap-2.5 bg-lime px-8 text-[17px] font-bold text-ink shadow-[inset_0_0_0_2px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-ink hover:text-white sm:ml-auto sm:w-auto"
            >
              <Download className="h-5 w-5" strokeWidth={2} />
              {isIt ? "Scarica" : "Download"}
              {single.compressedSize !== undefined && <span className="text-sm font-medium">{formatBytes(single.compressedSize)}</span>}
            </button>
          ) : (
          <div className="flex items-center justify-between">
            <p className="text-xs text-grey dark:text-[#525252]">
              {doneFiles.length} {doneFiles.length === 1 ? (isIt ? "file pronto" : "file ready") : (isIt ? "file pronti" : "files ready")}
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={handleDownloadAll}
              loading={isZipping}
              className="gap-1.5"
            >
              {!isZipping && !isPro && <Lock className="h-3 w-3" strokeWidth={1.5} />}
              {!isZipping && isPro && <Download className="h-3.5 w-3.5" strokeWidth={1.5} />}
              {isZipping ? (isIt ? "Creazione ZIP..." : "Zipping...") : (isIt ? "Scarica tutto in ZIP" : "Download all ZIP")}
            </Button>
          </div>
          )}
        </div>
      )}

      {/* Pro upsell modal for ZIP download */}
      <ProUpsellModal
        open={showUpsell}
        onClose={() => setShowUpsell(false)}
        trigger="zip"
      />
    </div>
  );
}
