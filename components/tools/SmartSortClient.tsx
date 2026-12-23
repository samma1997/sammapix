"use client";

import { aiFetch } from "@/lib/own-key-client";
import React, { useState, useCallback, useRef, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import { useDropzone } from "react-dropzone";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import {
  Upload,
  Download,
  Lock,
  Sparkles,
  Play,
  Loader2,
  ChevronDown,
  ChevronRight,
  Trash2,
  AlertCircle,
} from "lucide-react";
import ProUpsellModal from "@/components/ui/ProUpsellModal";

// ─── Types ──────────────────────────────────────────────────────────────────

interface FileEntry {
  id: string;
  file: File;
  name: string;
  thumbnailUrl: string;
  category: string | null;
  confidence: number | null;
  status: "pending" | "processing" | "done" | "error";
  error?: string;
}

interface AiUsage {
  used: number;
  remaining: number;
  limit: number;
}

interface ImageUsage {
  used: number;
  remaining: number;
  limit: number;
  plan: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  landscape: "Landscapes",
  portrait: "Portraits",
  food: "Food",
  architecture: "Architecture",
  screenshot: "Screenshots",
  document: "Documents",
  product: "Products",
  animal: "Animals",
  art: "Art",
  other: "Other",
};

const ACCEPTED_TYPES: Record<string, string[]> = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
  "image/avif": [".avif"],
  "image/heic": [".heic"],
};

// ─── Helpers ────────────────────────────────────────────────────────────────

function createThumbnailUrl(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

// All'AI basta una copia piccola: parte prima e passa anche con foto molto pesanti.
async function smallCopy(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1024 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bmp.width * k));
    canvas.height = Math.max(1, Math.round(bmp.height * k));
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.85));
    return blob ?? file;
  } catch {
    return file; // formato che il browser non sa aprire (HEIC): si manda com'è
  }
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function SmartSortClient() {
  const { data: session, status: authStatus } = useSession();
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [sorting, setSorting] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [downloading, setDownloading] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());
  const [limitError, setLimitError] = useState<string | null>(null);
  const [aiUsage, setAiUsage] = useState<AiUsage | null>(null);
  const [imageUsage, setImageUsage] = useState<ImageUsage | null>(null);
  const [zipUpsellOpen, setZipUpsellOpen] = useState(false);
  const abortRef = useRef(false);

  const isAuthenticated = authStatus === "authenticated" && !!session?.user;
  const isPro = (session?.user as { plan?: string } | undefined)?.plan === "pro";

  // Fetch AI usage and image usage on mount once authenticated
  useEffect(() => {
    if (!isAuthenticated) return;

    async function fetchUsage() {
      try {
        const [aiRes, imgRes] = await Promise.all([
          aiFetch("/api/ai/usage"),
          fetch("/api/usage/images"),
        ]);
        if (aiRes.ok) {
          const data = (await aiRes.json()) as AiUsage;
          setAiUsage(data);
        }
        if (imgRes.ok) {
          const data = (await imgRes.json()) as ImageUsage;
          setImageUsage(data);
        }
      } catch {
        // Silent — usage display is non-critical
      }
    }

    void fetchUsage();
  }, [isAuthenticated]);

  const onDrop = useCallback(async (accepted: File[]) => {
    const entries: FileEntry[] = await Promise.all(
      accepted.map(async (f) => ({
        id: `${f.name}-${f.size}-${Date.now()}-${Math.random()}`,
        file: f,
        name: f.name,
        thumbnailUrl: await createThumbnailUrl(f),
        category: null,
        confidence: null,
        status: "pending" as const,
      }))
    );
    setFiles((prev) => [...prev, ...entries]);
    setLimitError(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    multiple: true,
  });

  // Categorize all files, capped by both AI ops and daily image limits
  async function handleSort() {
    if (files.length === 0) return;
    setLimitError(null);

    // Pre-check limits before starting
    let currentAiRemaining = aiUsage?.remaining ?? Infinity;
    let currentImgRemaining = imageUsage?.remaining ?? Infinity;

    try {
      const [aiRes, imgRes] = await Promise.all([
        aiFetch("/api/ai/usage"),
        fetch("/api/usage/images"),
      ]);
      if (aiRes.ok) {
        const data = (await aiRes.json()) as AiUsage;
        setAiUsage(data);
        currentAiRemaining = data.remaining;
      }
      if (imgRes.ok) {
        const data = (await imgRes.json()) as ImageUsage;
        setImageUsage(data);
        currentImgRemaining = data.remaining;
      }
    } catch {
      // Continue with stale values if fetch fails
    }

    if (currentAiRemaining <= 0) {
      setLimitError(
        "You've used all your AI sorts for today (10 a day on Free). Pro gives you 200 a day."
      );
      return;
    }

    if (currentImgRemaining <= 0) {
      setLimitError(
        "You've reached your daily image limit. Upgrade to Pro for unlimited processing."
      );
      return;
    }

    // Cap the number of files to process
    const pendingFiles = files.filter((f) => f.status !== "done");
    const processable = Math.min(
      pendingFiles.length,
      currentAiRemaining,
      currentImgRemaining
    );

    if (processable <= 0) {
      setLimitError("No files to process within your remaining daily limits.");
      return;
    }

    const skipped = pendingFiles.length - processable;
    const filesToProcess = new Set(pendingFiles.slice(0, processable).map((f) => f.id));

    setSorting(true);
    abortRef.current = false;
    setProgress({ done: 0, total: processable });

    let aiOpsUsedThisSession = 0;

    for (let i = 0; i < files.length; i++) {
      if (abortRef.current) break;
      const entry = files[i];

      if (entry.status === "done") {
        continue;
      }

      if (!filesToProcess.has(entry.id)) {
        // Beyond limit — mark as skipped (leave as pending)
        continue;
      }

      // Update status to processing
      setFiles((prev) =>
        prev.map((f) => (f.id === entry.id ? { ...f, status: "processing" } : f))
      );

      try {
        const form = new FormData();
        form.append("file", await smallCopy(entry.file), entry.name);

        const res = await aiFetch("/api/ai/smart-sort", { method: "POST", body: form });

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          const errObj = errorData as { error?: string; code?: string; remaining?: number };

          // If rate-limited mid-run, stop processing further
          if (res.status === 429) {
            setFiles((prev) =>
              prev.map((f) =>
                f.id === entry.id
                  ? { ...f, status: "error", error: "Daily AI limit reached" }
                  : f
              )
            );
            setLimitError(
              errObj.error ??
                "Daily AI limit reached. Upgrade to Pro for more operations."
            );
            abortRef.current = true;
            break;
          }

          throw new Error(errObj.error ?? `HTTP ${res.status}`);
        }

        const data = (await res.json()) as {
          data: { category: string; confidence: number };
          remaining?: number;
        };

        // Update AI usage from the response header/body remaining
        if (typeof data.remaining === "number") {
          setAiUsage((prev) =>
            prev
              ? { ...prev, remaining: data.remaining!, used: prev.limit - data.remaining! }
              : null
          );
        }

        setFiles((prev) =>
          prev.map((f) =>
            f.id === entry.id
              ? {
                  ...f,
                  category: data.data.category,
                  confidence: data.data.confidence,
                  status: "done",
                }
              : f
          )
        );

        aiOpsUsedThisSession += 1;

        // Track against daily image limit
        try {
          const imgTrackRes = await fetch("/api/usage/images", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ count: 1 }),
          });
          if (imgTrackRes.ok) {
            const imgData = (await imgTrackRes.json()) as ImageUsage;
            setImageUsage(imgData);
          } else if (imgTrackRes.status === 429) {
            // Daily image limit hit mid-run — stop gracefully
            const imgErr = (await imgTrackRes.json().catch(() => ({}))) as { error?: string };
            setLimitError(
              imgErr.error ?? "Daily image limit reached. Upgrade to Pro for unlimited processing."
            );
            abortRef.current = true;
          }
        } catch {
          // Image usage tracking failure is non-blocking
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        setFiles((prev) =>
          prev.map((f) =>
            f.id === entry.id
              ? { ...f, status: "error", error: msg }
              : f
          )
        );
      }

      setProgress((p) => ({ ...p, done: p.done + 1 }));
    }

    if (skipped > 0 && !limitError) {
      setLimitError(
        `${skipped} file${skipped !== 1 ? "s" : ""} skipped — daily limit reached. Upgrade to Pro for more.`
      );
    }

    setSorting(false);
  }

  // Group files by category
  const categorized = files.reduce<Record<string, FileEntry[]>>((acc, f) => {
    if (f.category) {
      if (!acc[f.category]) acc[f.category] = [];
      acc[f.category].push(f);
    }
    return acc;
  }, {});

  const sortedFiles = files.filter((f) => f.status === "done");
  const hasResults = sortedFiles.length > 0;

  function toggleCategory(cat: string) {
    setCollapsedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  async function downloadCategory(category: string) {
    const catFiles = categorized[category];
    if (!catFiles || catFiles.length === 0) return;

    if (catFiles.length === 1) {
      const url = URL.createObjectURL(catFiles[0].file);
      const a = document.createElement("a");
      a.href = url;
      a.download = catFiles[0].name;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    if (!isPro) {
      setZipUpsellOpen(true);
      return;
    }

    const zip = new JSZip();
    for (const f of catFiles) {
      zip.file(f.name, f.file);
    }
    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, `smartsort-${category}.zip`);
  }

  async function downloadAll() {
    if (!hasResults) return;
    if (!isPro) {
      setZipUpsellOpen(true);
      return;
    }
    setDownloading(true);
    try {
      const zip = new JSZip();
      for (const f of sortedFiles) {
        const folder = CATEGORY_LABELS[f.category!] || f.category!;
        zip.file(`${folder}/${f.name}`, f.file);
      }
      const blob = await zip.generateAsync({ type: "blob" });
      saveAs(blob, "smartsort-organized.zip");
    } finally {
      setDownloading(false);
    }
  }

  function clearAll() {
    setFiles([]);
    setProgress({ done: 0, total: 0 });
    setLimitError(null);
  }

  // ─── Auth gate ────────────────────────────────────────────────────────────

  if (authStatus === "loading") {
    return (
      <section className="py-10 px-4 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto flex justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-grey" strokeWidth={1.5} />
        </div>
      </section>
    );
  }

  if (!isAuthenticated) {
    return (
      <section className="py-10 px-4 sm:px-6 bg-white">
        <div className="max-w-md mx-auto text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-lime/50 flex items-center justify-center">
            <Lock className="h-5 w-5 text-ink" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-lg font-semibold text-ink">
            Sign in to use SmartSort
          </h2>
          <p className="text-sm text-grey">
            SmartSort uses AI to categorize your images. Sign in for free to get started.
          </p>
          <button
            onClick={() => signIn("google")}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-white text-sm font-medium rounded-md hover:bg-ink/85 transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </section>
    );
  }

  // ─── Main UI ──────────────────────────────────────────────────────────────

  return (
    <section className="py-6 px-4 sm:px-6 bg-white">
      <ProUpsellModal
        open={zipUpsellOpen}
        onClose={() => setZipUpsellOpen(false)}
        trigger="zip"
      />
      <div className="max-w-3xl mx-auto space-y-6">

        {/* DropZone */}
        {files.length === 0 && (
          <div
            {...getRootProps()}
            className={`
              relative flex flex-col items-center justify-center gap-3 p-10
              border-[1.5px] border-dashed rounded-lg cursor-pointer transition-all
              ${isDragActive
                ? "border-ink bg-lime/50"
                : "border-ink bg-paper hover:border-ink hover:bg-paper"
              }
            `}
          >
            <input {...getInputProps()} />
            <Upload className="h-6 w-6 text-grey" strokeWidth={1.5} />
            <p className="text-sm text-grey">
              {isDragActive ? "Drop images here" : "Drop images or click to browse"}
            </p>
            <p className="text-xs text-grey">
              JPG, PNG, WebP, GIF, AVIF.{" "}
              {isPro
                ? "200 AI sorts/day (Pro)."
                : "10 AI sorts/day (free) · 200/day (Pro)."}
            </p>
          </div>
        )}

        {/* Files loaded, ready to sort */}
        {files.length > 0 && (
          <>
            {/* Controls */}
            <div className="flex items-center justify-between">
              <div
                {...getRootProps()}
                className="cursor-pointer text-xs text-ink hover:underline"
              >
                <input {...getInputProps()} />
                + Add more images
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-grey">
                  {files.length} file{files.length !== 1 ? "s" : ""}
                </span>
                <button
                  onClick={clearAll}
                  className="flex items-center gap-1 text-xs text-grey hover:text-[#B42318] transition-colors"
                >
                  <Trash2 className="h-3 w-3" strokeWidth={1.5} />
                  Clear
                </button>
              </div>
            </div>

            {/* AI usage info + sort button */}
            {!hasResults && (
              <div className="space-y-2">
                {/* AI usage badge — shown for free users */}
                {!isPro && aiUsage !== null && (
                  <div className="flex items-center justify-between text-xs text-grey">
                    <span>
                      AI:{" "}
                      <span
                        className={
                          aiUsage.remaining === 0
                            ? "text-[#B42318] font-medium"
                            : aiUsage.remaining <= 3
                            ? "text-ink font-medium"
                            : "text-grey"
                        }
                      >
                        {aiUsage.used}/{aiUsage.limit} used today
                      </span>
                      {aiUsage.remaining > 0 && (
                        <span className="ml-1 text-grey">
                          ({aiUsage.remaining} remaining)
                        </span>
                      )}
                    </span>
                    {aiUsage.remaining === 0 && (
                      <a
                        href="/dashboard/upgrade"
                        className="text-ink hover:text-ink transition-colors"
                      >
                        Upgrade to Pro
                      </a>
                    )}
                  </div>
                )}

                <button
                  onClick={handleSort}
                  disabled={sorting || files.length === 0 || (aiUsage?.remaining === 0 && !isPro)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3
                             bg-ink text-white
                             text-sm font-medium rounded-md
                             hover:bg-ink/85
                             disabled:opacity-50 disabled:cursor-not-allowed
                             transition-colors"
                >
                  {sorting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                      Analyzing {progress.done}/{progress.total}...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                      Sort with AI
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Progress bar */}
            {sorting && (
              <div className="w-full bg-hair rounded-full h-1.5">
                <div
                  className="bg-ink h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress.total > 0 ? (progress.done / progress.total) * 100 : 0}%` }}
                />
              </div>
            )}

            {/* Limit error / upsell */}
            {limitError && (
              <div className="flex items-start gap-2 px-3 py-2.5 rounded-md bg-white border border-[#B42318]">
                <AlertCircle className="h-4 w-4 text-[#B42318] mt-0.5 shrink-0" strokeWidth={1.5} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#B42318]">{limitError}</p>
                  {!isPro && (
                    <a
                      href="/dashboard/upgrade"
                      className="text-xs text-ink hover:text-ink transition-colors mt-0.5 inline-block"
                    >
                      Upgrade to Pro — $9/mo
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Results by category */}
            {hasResults && (
              <div className="space-y-3">
                {Object.entries(categorized)
                  .sort(([, a], [, b]) => b.length - a.length)
                  .map(([category, catFiles]) => {
                    const isCollapsed = collapsedCategories.has(category);
                    return (
                      <div
                        key={category}
                        className="border border-hair rounded-lg overflow-hidden"
                      >
                        {/* Category header */}
                        <div className="flex w-full items-stretch justify-between bg-paper">
                          <button
                            type="button"
                            aria-expanded={!isCollapsed}
                            onClick={() => toggleCategory(category)}
                            className="flex flex-1 items-center gap-2 px-4 py-3 text-left"
                          >
                            {isCollapsed ? (
                              <ChevronRight className="h-3.5 w-3.5 text-grey" strokeWidth={1.5} />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 text-grey" strokeWidth={1.5} />
                            )}
                            <span className="text-sm font-medium text-ink">
                              {CATEGORY_LABELS[category] || category}
                            </span>
                            <span className="text-xs text-grey">
                              {catFiles.length} file{catFiles.length !== 1 ? "s" : ""}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => downloadCategory(category)}
                            className="flex items-center gap-1 px-4 text-xs text-ink hover:text-ink transition-colors"
                          >
                            <Download className="h-3 w-3" strokeWidth={1.5} />
                            Download
                          </button>
                        </div>

                        {/* File thumbnails grid */}
                        {!isCollapsed && (
                          <div className="p-3 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                            {catFiles.map((f) => (
                              <div
                                key={f.id}
                                className="aspect-square rounded overflow-hidden border border-hair"
                                title={`${f.name} (${Math.round(f.confidence ?? 0)}% confidence)`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={f.thumbnailUrl}
                                  alt={f.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}

                {/* Download all */}
                <button
                  onClick={downloadAll}
                  disabled={downloading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5
                             bg-ink text-white
                             text-sm font-medium rounded-md
                             hover:bg-ink/85
                             disabled:opacity-50 disabled:cursor-not-allowed
                             transition-colors"
                >
                  {downloading ? (
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                  ) : isPro ? (
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Lock className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {downloading ? "Preparing ZIP..." : "Download All as ZIP"}
                </button>
              </div>
            )}

            {/* Errors summary */}
            {files.some((f) => f.status === "error") && (
              <div className="text-xs text-[#B42318]">
                {files.filter((f) => f.status === "error").length} file(s) failed to categorize.
                {files.find((f) => f.status === "error")?.error && (
                  <span className="ml-1 text-grey">
                    ({files.find((f) => f.status === "error")!.error})
                  </span>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
