"use client";

import React, { useState, useCallback, useRef } from "react";
import {
  RotateCcw,
  Download,
  AlertCircle,
  FileText,
  CheckCircle2,
  Loader2,
  GripVertical,
  Trash2,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { resolveFileLimit } from "@/lib/constants";
import ProUpsellModal from "@/components/ui/ProUpsellModal";
import { incrementDownloadCount, shouldShowSuccessUpsell, markSuccessUpsellShown } from "@/lib/success-upsell";

// ── Constants ─────────────────────────────────────────────────────────────────

const MAX_IMAGES_FREE = 20;
const MAX_IMAGES_PRO = 500;

type PageSize = "a4" | "letter" | "fit";
type PageOrientation = "portrait" | "landscape" | "auto";
type UIState = "idle" | "building" | "done";

interface ImageItem {
  id: string;
  file: File;
  objectUrl: string;
  width: number;
  height: number;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Points (PDF units): 1 inch = 72pt */
const PAGE_SIZES: Record<string, { w: number; h: number }> = {
  a4: { w: 595.28, h: 841.89 },
  letter: { w: 612, h: 792 },
};

const ACCEPTED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/tiff",
]);

// ── Main Component ────────────────────────────────────────────────────────────

export default function JpgToPdfClient() {
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string })?.plan === "pro";
  const imageLimit = resolveFileLimit({ isPro, isAuthenticated: !!session, freeCap: MAX_IMAGES_FREE, proCap: MAX_IMAGES_PRO });

  const [images, setImages] = useState<ImageItem[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uiState, setUiState] = useState<UIState>("idle");
  const [pageSize, setPageSize] = useState<PageSize>("a4");
  const [orientation, setOrientation] = useState<PageOrientation>("auto");
  const [progress, setProgress] = useState(0);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultSize, setResultSize] = useState(0);
  const [showProBanner, setShowProBanner] = useState(false);
  const [buildError, setBuildError] = useState<string | null>(null);
  const [successUpsellOpen, setSuccessUpsellOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  // ── Load images ─────────────────────────────────────────────────────────────

  const loadImage = useCallback(
    (file: File): Promise<ImageItem | null> =>
      new Promise((resolve) => {
        if (!ACCEPTED_TYPES.has(file.type)) {
          resolve(null);
          return;
        }
        const objectUrl = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () =>
          resolve({
            id: generateId(),
            file,
            objectUrl,
            width: img.naturalWidth,
            height: img.naturalHeight,
          });
        img.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          resolve(null);
        };
        img.src = objectUrl;
      }),
    []
  );

  const addFiles = useCallback(
    async (files: FileList | File[]) => {
      const arr = Array.from(files);
      const remaining = imageLimit - images.length;

      if (arr.length > remaining) {
        if (!isPro) setShowProBanner(true);
      }

      const toProcess = arr.slice(0, remaining);
      const loaded = (await Promise.all(toProcess.map(loadImage))).filter(
        Boolean
      ) as ImageItem[];

      if (loaded.length > 0) {
        setImages((prev) => [...prev, ...loaded]);
      }
    },
    [images.length, imageLimit, isPro, loadImage]
  );

  // ── Drag & drop ─────────────────────────────────────────────────────────────

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      if (e.dataTransfer.files.length > 0) {
        addFiles(e.dataTransfer.files);
      }
    },
    [addFiles]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) addFiles(e.target.files);
      e.target.value = "";
    },
    [addFiles]
  );

  // ── Reorder (drag sort) ─────────────────────────────────────────────────────

  const handleDragStart = (index: number) => {
    dragItem.current = index;
  };

  const handleDragEnter = (index: number) => {
    dragOverItem.current = index;
  };

  const handleDragEnd = () => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    const copy = [...images];
    const [dragged] = copy.splice(dragItem.current, 1);
    copy.splice(dragOverItem.current, 0, dragged);
    setImages(copy);
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.objectUrl);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  // ── Build PDF ───────────────────────────────────────────────────────────────

  const buildPdf = useCallback(async () => {
    if (images.length === 0) return;

    setUiState("building");
    setProgress(0);

    try {
      const { PDFDocument } = await import("pdf-lib");
      const pdfDoc = await PDFDocument.create();

      for (let i = 0; i < images.length; i++) {
        setProgress(Math.round((i / images.length) * 90));

        const img = images[i];
        const bytes = new Uint8Array(await img.file.arrayBuffer());

        let pdfImage;
        if (img.file.type === "image/png") {
          pdfImage = await pdfDoc.embedPng(bytes);
        } else {
          // For JPG, WebP, GIF, BMP — convert to JPG via canvas
          if (img.file.type === "image/jpeg") {
            pdfImage = await pdfDoc.embedJpg(bytes);
          } else {
            // Convert non-JPG/PNG to JPG via canvas
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d")!;
            const bitmap = await createImageBitmap(img.file);
            ctx.drawImage(bitmap, 0, 0);
            bitmap.close();
            const jpgBlob = await new Promise<Blob>((resolve, reject) =>
              canvas.toBlob(
                (b) => (b ? resolve(b) : reject(new Error("toBlob failed"))),
                "image/jpeg",
                0.92
              )
            );
            const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
            pdfImage = await pdfDoc.embedJpg(jpgBytes);
          }
        }

        const imgW = pdfImage.width;
        const imgH = pdfImage.height;

        let pageW: number;
        let pageH: number;

        if (pageSize === "fit") {
          // Page matches image dimensions (72 DPI)
          pageW = imgW;
          pageH = imgH;
        } else {
          const size = PAGE_SIZES[pageSize];
          const isLandscape =
            orientation === "landscape" ||
            (orientation === "auto" && imgW > imgH);

          pageW = isLandscape ? size.h : size.w;
          pageH = isLandscape ? size.w : size.h;
        }

        const page = pdfDoc.addPage([pageW, pageH]);

        // Scale image to fit within the page with margins
        const margin = pageSize === "fit" ? 0 : 36; // 0.5 inch margin
        const availW = pageW - margin * 2;
        const availH = pageH - margin * 2;

        const scale = Math.min(availW / imgW, availH / imgH, 1);
        const drawW = imgW * scale;
        const drawH = imgH * scale;

        // Center on page
        const x = (pageW - drawW) / 2;
        const y = (pageH - drawH) / 2;

        page.drawImage(pdfImage, { x, y, width: drawW, height: drawH });

        // Yield to keep UI responsive
        await new Promise((r) => setTimeout(r, 0));
      }

      setProgress(95);
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });

      setResultBlob(blob);
      setResultSize(blob.size);
      setProgress(100);
      setUiState("done");
    } catch (err) {
      console.error("PDF build failed:", err);
      setUiState("idle");
      setBuildError(
        err instanceof Error
          ? err.message
          : "Failed to create PDF. Try fewer images or smaller files."
      );
    }
  }, [images, pageSize, orientation]);

  // ── Download ────────────────────────────────────────────────────────────────

  const handleDownload = useCallback(() => {
    if (!resultBlob) return;
    const url = URL.createObjectURL(resultBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sammapix-merged-${images.length}-pages.pdf`;
    a.click();
    URL.revokeObjectURL(url);
    const dlCount = incrementDownloadCount();
    if (shouldShowSuccessUpsell(isPro, dlCount)) {
      markSuccessUpsellShown();
      setSuccessUpsellOpen(true);
    }
  }, [resultBlob, images.length, isPro]);

  // ── Reset ───────────────────────────────────────────────────────────────────

  const handleReset = useCallback(() => {
    images.forEach((i) => URL.revokeObjectURL(i.objectUrl));
    setImages([]);
    setUiState("idle");
    setProgress(0);
    setResultBlob(null);
    setResultSize(0);
    setShowProBanner(false);
    setBuildError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [images]);

  const hasImages = images.length > 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-16">
      {/* Build error banner */}
      {buildError && (
        <div className="mb-4 flex items-start justify-between gap-3 px-4 py-3 border border-[#B42318] bg-white rounded-md">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-[#B42318] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-xs font-medium text-[#B42318] mb-0.5">
                PDF creation failed
              </p>
              <p className="text-xs text-[#B42318]">{buildError}</p>
            </div>
          </div>
          <button
            onClick={() => setBuildError(null)}
            className="shrink-0 text-[#B42318] hover:text-[#B42318] text-xs font-medium"
            aria-label="Dismiss error"
          >
            &times;
          </button>
        </div>
      )}

      {/* ── Idle / image list ── */}
      {uiState !== "done" && (
        <>
          {/* Drop zone */}
          <div
            role="button"
            tabIndex={0}
            aria-label="Drop zone: click or drag images to upload"
            className={[
              "border-2 border-dashed rounded-lg p-8 sm:p-12 text-center cursor-pointer transition-colors",
              isDragOver
                ? "border-ink bg-lime/50"
                : "border-ink bg-paper hover:border-ink hover:bg-paper",
            ].join(" ")}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
              multiple
              className="hidden"
              onChange={handleFileInput}
            />
            <div className="flex flex-col items-center gap-3">
              <div className="h-12 w-12 rounded-lg border border-hair bg-white flex items-center justify-center">
                <FileText
                  className={[
                    "h-6 w-6 transition-colors",
                    isDragOver ? "text-ink" : "text-grey",
                  ].join(" ")}
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <p className="text-sm font-medium text-ink mb-1">
                  {hasImages ? "Add more images" : "Drop images or click to browse"}
                </p>
                <p className="text-xs text-grey">
                  JPG, PNG, WebP, GIF &mdash; drag to reorder after upload
                </p>
              </div>
              <p className="text-xs text-grey">
                100% in your browser &mdash; your images never leave your device
              </p>
              {!isPro && (
                <p className="text-[11px] text-grey">
                  Free: up to {imageLimit} images &middot;{" "}
                  <Link href="/dashboard/upgrade" className="underline hover:text-grey">
                    Pro: {MAX_IMAGES_PRO} images
                  </Link>
                </p>
              )}
            </div>
          </div>

          {/* Pro banner */}
          {showProBanner && (
            <div className="mt-4 flex items-start justify-between gap-3 px-4 py-3 border border-ink bg-paper rounded-md">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-ink shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs font-medium text-ink mb-0.5">
                    Free plan limit reached &mdash; {imageLimit} images max
                  </p>
                  <p className="text-xs text-ink">
                    Upgrade to Pro for up to {MAX_IMAGES_PRO} images per PDF.{" "}
                    <Link href="/dashboard/upgrade" className="underline font-medium hover:text-ink">
                      See Pro plans
                    </Link>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowProBanner(false)}
                className="shrink-0 text-ink hover:text-ink text-xs font-medium"
              >
                &times;
              </button>
            </div>
          )}

          {/* Image list (reorderable) */}
          {hasImages && uiState === "idle" && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-ink">
                  {images.length} image{images.length !== 1 ? "s" : ""} &mdash; drag to reorder
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 text-xs text-ink hover:text-ink font-medium"
                >
                  <Plus className="h-3 w-3" strokeWidth={2} />
                  Add more
                </button>
              </div>

              <div className="space-y-1.5">
                {images.map((img, index) => (
                  <div
                    key={img.id}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragEnter={() => handleDragEnter(index)}
                    onDragEnd={handleDragEnd}
                    onDragOver={(e) => e.preventDefault()}
                    className="flex items-center gap-3 px-3 py-2 border border-hair rounded-md bg-white cursor-grab active:cursor-grabbing hover:border-ink transition-colors"
                  >
                    <GripVertical className="h-4 w-4 text-[#D4D4D4] shrink-0" strokeWidth={1.5} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.objectUrl}
                      alt={`Page ${index + 1}`}
                      className="w-8 h-10 object-cover rounded border border-hair shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-ink truncate">
                        {img.file.name}
                      </p>
                      <p className="text-[11px] text-grey">
                        {img.width}&times;{img.height} &middot; {formatBytes(img.file.size)}
                      </p>
                    </div>
                    <span className="text-[11px] text-grey font-medium tabular-nums shrink-0">
                      #{index + 1}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage(img.id);
                      }}
                      className="p-1 text-[#D4D4D4] hover:text-[#B42318] transition-colors shrink-0"
                      aria-label={`Remove ${img.file.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Settings */}
              <div className="border border-hair rounded-lg p-5 bg-white space-y-5">
                {/* Page size */}
                <div>
                  <p className="text-xs font-medium text-grey mb-2">
                    Page size
                  </p>
                  <div className="flex gap-2">
                    {(
                      [
                        { value: "a4" as const, label: "A4" },
                        { value: "letter" as const, label: "Letter" },
                        { value: "fit" as const, label: "Fit to image" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setPageSize(opt.value)}
                        className={[
                          "px-4 py-2 text-sm font-medium rounded-md border transition-colors",
                          pageSize === opt.value
                            ? "border-ink bg-ink text-white"
                            : "border-hair bg-white text-grey hover:border-ink",
                        ].join(" ")}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Orientation (only for A4/Letter) */}
                {pageSize !== "fit" && (
                  <div>
                    <p className="text-xs font-medium text-grey mb-2">
                      Orientation
                    </p>
                    <div className="flex gap-2">
                      {(
                        [
                          { value: "auto" as const, label: "Auto" },
                          { value: "portrait" as const, label: "Portrait" },
                          { value: "landscape" as const, label: "Landscape" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setOrientation(opt.value)}
                          className={[
                            "px-4 py-2 text-sm font-medium rounded-md border transition-colors",
                            orientation === opt.value
                              ? "border-ink bg-ink text-white"
                              : "border-hair bg-white text-grey hover:border-ink",
                          ].join(" ")}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-grey mt-1.5">
                      Auto rotates each page to best fit the image
                    </p>
                  </div>
                )}
              </div>

              {/* Build button */}
              <button
                onClick={buildPdf}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-ink text-white rounded-md hover:bg-ink/85 transition-colors shadow-sm"
              >
                <FileText className="h-4 w-4" strokeWidth={1.5} />
                Create PDF ({images.length} page{images.length !== 1 ? "s" : ""}) &rarr;
              </button>
            </div>
          )}

          {/* Building progress */}
          {uiState === "building" && (
            <div className="mt-6 border border-hair rounded-lg p-8 bg-white">
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium text-grey">
                    Building PDF
                  </span>
                  <span className="text-xs text-grey tabular-nums">{progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-paper rounded-full overflow-hidden">
                  <div
                    className="h-full bg-ink rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <p className="text-xs text-grey">
                Embedding {images.length} images into PDF...
              </p>
            </div>
          )}
        </>
      )}

      {/* ── Done ── */}
      {uiState === "done" && resultBlob && (
        <div className="space-y-4">
          <div className="border border-ink bg-lime/50 rounded-lg p-8 text-center">
            <CheckCircle2 className="h-10 w-10 text-ink mx-auto mb-3" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-ink mb-1">
              PDF created successfully
            </p>
            <p className="text-xs text-ink">
              {images.length} page{images.length !== 1 ? "s" : ""} &middot; {formatBytes(resultSize)}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={handleDownload}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-ink text-white rounded-md hover:bg-ink/85 transition-colors"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              Download PDF
            </button>
            <button
              onClick={handleReset}
              className="sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-hair rounded-md text-grey hover:border-ink bg-white transition-colors"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              New batch
            </button>
          </div>
        </div>
      )}

      {successUpsellOpen && (
        <ProUpsellModal open={successUpsellOpen} onClose={() => setSuccessUpsellOpen(false)} trigger="success" />
      )}
    </div>
  );
}
