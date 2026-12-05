"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { useDropzone } from "react-dropzone";
import {
  Upload,
  Download,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Play,
  FileText,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import {
  extractLUTFromReference,
  applyLUTToFile,
  applyLUTToImageData,
  downloadCubeFile,
  loadLUTFromCubeFile,
  type Lut3D,
  type LUTApplyResult,
} from "@/lib/lut-engine";
import { CINEMATIC_LOOKS, generateLookLut, type CinematicLook, type LookParams } from "@/lib/lut-looks";
import { useSession } from "next-auth/react";
import { recordBatchRun, shouldShowUpsell } from "@/lib/session-tracking";
import ProUpsellModal, { type UpsellTrigger } from "@/components/ui/ProUpsellModal";
import { resolveFileLimit } from "@/lib/constants";

const ACCEPTED: Record<string, string[]> = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
};

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_FILES_FREE = 50;
const MAX_FILES_PRO = 300;

type Status = "idle" | "processing" | "done" | "error";

interface BatchFile {
  id: string;
  file: File;
  previewUrl: string;
  status: Status;
  resultBlob?: Blob;
  resultUrl?: string;
  result?: LUTApplyResult;
  error?: string;
}

let _counter = 0;
function uid() {
  return `cm_${Date.now()}_${++_counter}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Custom-look designer: intuitive slider values → grade parameters.
interface CustomUI {
  warmth: number;        // -100 (cool) .. 100 (warm)
  contrast: number;      // -50 .. 50
  saturation: number;    // -100 .. 100
  fade: number;          // 0 .. 100 (lifts/milks the blacks)
  shadowTone: number;    // -100 (teal) .. 100 (orange)
  highlightTone: number; // -100 (cool) .. 100 (warm)
}

function deriveCustomParams(ui: CustomUI): LookParams {
  const sTone = ui.shadowTone / 100;
  const hTone = ui.highlightTone / 100;
  const teal: [number, number, number] = [0.15, 0.55, 0.62];
  const orange: [number, number, number] = [0.95, 0.68, 0.38];
  const cool: [number, number, number] = [0.45, 0.55, 0.85];
  const warm: [number, number, number] = [1.0, 0.78, 0.5];
  const fade = (ui.fade / 100) * 0.12;
  return {
    temp: (ui.warmth / 100) * 0.13,
    tint: 0,
    lift: [fade, fade * 0.92, fade * 0.85],
    gamma: [1, 1, 1],
    gain: [1, 1, 1],
    contrast: 1 + (ui.contrast / 100) * 0.9,
    saturation: Math.max(0, 1 + (ui.saturation / 100) * 0.6),
    shadowColor: sTone < 0 ? teal : orange,
    shadowStrength: Math.abs(sTone) * 0.24,
    highlightColor: hTone < 0 ? cool : warm,
    highlightStrength: Math.abs(hTone) * 0.22,
  };
}

// Draggable before/after comparison. `before` and `after` are the SAME photo
// (original vs graded) so they share dimensions and align pixel-perfect; the
// top image is revealed left-to-right via clip-path driven by a draggable handle.
function BeforeAfter({ before, after }: { before: string; after: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(55);
  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={ref}
      className="relative w-full select-none touch-none cursor-ew-resize rounded-lg overflow-hidden bg-black"
      onPointerDown={(e) => {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) move(e.clientX);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt="After" className="block w-full" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={before}
        alt="Before"
        draggable={false}
        className="absolute inset-0 w-full h-full"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      {/* labels */}
      <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/55 text-white text-[10px] font-medium">
        Before
      </span>
      <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#6366F1] text-white text-[10px] font-medium">
        After
      </span>
      {/* divider + handle */}
      <div className="absolute inset-y-0 w-0.5 bg-white/90 pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-white shadow flex items-center justify-center">
          <ChevronDown className="h-3.5 w-3.5 text-[#6366F1] -rotate-90" strokeWidth={2.5} />
          <ChevronDown className="h-3.5 w-3.5 text-[#6366F1] rotate-90 -ml-1" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}

export default function ColorMatchClient() {
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string })?.plan === "pro";
  const isAuthenticated = Boolean(session?.user);
  const maxFiles = resolveFileLimit({ isPro, isAuthenticated, freeCap: MAX_FILES_FREE, proCap: MAX_FILES_PRO });

  const [selectedLookId, setSelectedLookId] = useState<string | null>(null);
  // Custom look designer (sliders → live LUT).
  const [customMode, setCustomMode] = useState(false);
  const [customUI, setCustomUI] = useState<CustomUI>({
    warmth: 0,       // -100..100
    contrast: 12,    // -50..50
    saturation: 6,   // -100..100
    fade: 0,         // 0..100
    shadowTone: -20, // -100 (teal) .. 100 (orange)
    highlightTone: 20, // -100 (cool) .. 100 (warm)
  });
  // Saved custom looks (the user's reusable "signature" grades), persisted in the
  // browser — no account needed, zero server cost, fits the anonymous audience.
  const [savedLooks, setSavedLooks] = useState<{ id: string; name: string; ui: CustomUI }[]>([]);
  const [namingOpen, setNamingOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [refFile, setRefFile] = useState<File | null>(null);
  const [refPreviewUrl, setRefPreviewUrl] = useState<string>("");
  const [cubeFile, setCubeFile] = useState<File | null>(null);
  const [lut, setLut] = useState<Lut3D | null>(null);
  const [refLoading, setRefLoading] = useState(false);
  const [refProgress, setRefProgress] = useState(0);
  const [refError, setRefError] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [files, setFiles] = useState<BatchFile[]>([]);
  const filesRef = useRef<BatchFile[]>([]);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  // Live look previews: a small thumbnail of the first uploaded photo, graded
  // through each look so the library shows the actual result on the user's image.
  const [baseThumb, setBaseThumb] = useState<ImageData | null>(null);
  const [lookPreviews, setLookPreviews] = useState<Record<string, string>>({});
  // Large preview of the first photo with the current look applied (for the before/after).
  const [heroAfter, setHeroAfter] = useState<string | null>(null);

  const [intensity, setIntensity] = useState(100);
  const [running, setRunning] = useState(false);
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellTrigger, setUpsellTrigger] = useState<UpsellTrigger>("daily");
  const lutUpsellShown = useRef(false);
  const cancelRef = useRef(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (refPreviewUrl) URL.revokeObjectURL(refPreviewUrl);
      files.forEach((f) => {
        URL.revokeObjectURL(f.previewUrl);
        if (f.resultUrl) URL.revokeObjectURL(f.resultUrl);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Build a small baseline thumbnail of the first uploaded photo (for look previews).
  const firstFileId = files[0]?.id;
  useEffect(() => {
    const first = filesRef.current[0];
    if (!first) {
      setBaseThumb(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const bmp = await createImageBitmap(first.file);
        const MAX = 120;
        const scale = Math.min(MAX / bmp.width, MAX / bmp.height, 1);
        const w = Math.max(1, Math.round(bmp.width * scale));
        const h = Math.max(1, Math.round(bmp.height * scale));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d", { willReadFrequently: true })!;
        ctx.drawImage(bmp, 0, 0, w, h);
        bmp.close();
        if (!cancelled) setBaseThumb(ctx.getImageData(0, 0, w, h));
      } catch {
        if (!cancelled) setBaseThumb(null);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstFileId]);

  // Grade the baseline thumbnail through every look → live preview images.
  useEffect(() => {
    if (!baseThumb) {
      setLookPreviews({});
      return;
    }
    let cancelled = false;
    setLookPreviews({});
    (async () => {
      for (const look of CINEMATIC_LOOKS) {
        if (cancelled) return;
        const lut = generateLookLut(look.params, look.name, 17);
        const data = new Uint8ClampedArray(baseThumb.data);
        applyLUTToImageData(data, lut, 1);
        const c = document.createElement("canvas");
        c.width = baseThumb.width;
        c.height = baseThumb.height;
        const ctx = c.getContext("2d")!;
        ctx.putImageData(new ImageData(data, baseThumb.width, baseThumb.height), 0, 0);
        const url = c.toDataURL("image/jpeg", 0.82);
        if (cancelled) return;
        setLookPreviews((prev) => ({ ...prev, [look.id]: url }));
        // Yield so the UI stays responsive while thumbnails fill in.
        await new Promise((r) => setTimeout(r, 0));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [baseThumb]);

  // Large preview of the first photo graded with the current look + intensity.
  const intensityNorm = intensity / 100;
  useEffect(() => {
    const first = filesRef.current[0];
    if (!first || !lut) {
      setHeroAfter(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const bmp = await createImageBitmap(first.file);
        const MAX = 760;
        const scale = Math.min(MAX / bmp.width, MAX / bmp.height, 1);
        const w = Math.max(1, Math.round(bmp.width * scale));
        const h = Math.max(1, Math.round(bmp.height * scale));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d", { willReadFrequently: true })!;
        ctx.drawImage(bmp, 0, 0, w, h);
        bmp.close();
        const id = ctx.getImageData(0, 0, w, h);
        applyLUTToImageData(id.data, lut, intensityNorm);
        ctx.putImageData(id, 0, 0);
        if (!cancelled) setHeroAfter(c.toDataURL("image/jpeg", 0.9));
      } catch {
        if (!cancelled) setHeroAfter(null);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lut, firstFileId, intensityNorm]);

  // Custom look designer: rebuild the LUT live from the sliders (debounced).
  useEffect(() => {
    if (!customMode) return;
    const t = setTimeout(() => {
      setSelectedLookId("__custom__");
      setLut(generateLookLut(deriveCustomParams(customUI), "Custom Look", 33));
    }, 60);
    return () => clearTimeout(t);
  }, [customMode, customUI]);

  // ── Reference dropzone ─────────────────────────────────────────────────
  const onDropRef = useCallback(
    async (accepted: File[]) => {
      const f = accepted[0];
      if (!f) return;
      if (f.size > MAX_FILE_SIZE) return;

      if (refPreviewUrl) URL.revokeObjectURL(refPreviewUrl);
      setCustomMode(false);
      setSelectedLookId(null);
      setRefFile(f);
      setRefPreviewUrl(URL.createObjectURL(f));
      setLut(null);
      setRefLoading(true);
      setRefProgress(0);
      try {
        const lut3d = await extractLUTFromReference(f, {
          onProgress: (pct) => setRefProgress(pct),
        });
        setLut(lut3d);
        trackEvent("color_match_lut_extracted", { size: lut3d.size });
      } catch (e) {
        console.error("LUT extraction failed", e);
      } finally {
        setRefLoading(false);
      }
    },
    [refPreviewUrl]
  );

  // Pick a built-in cinematic look (our own, baked to a 33³ LUT on the fly).
  const selectLook = useCallback((look: CinematicLook) => {
    setCustomMode(false);
    setSelectedLookId(look.id);
    setRefError("");
    // A look overrides any reference-photo / .cube source for coherence.
    setRefFile((prev) => {
      if (prev) setRefPreviewUrl("");
      return null;
    });
    setCubeFile(null);
    setLut(generateLookLut(look.params, look.name, 33));
    trackEvent("color_match_look_selected", { look: look.id });
    // On narrow screens the result is below — bring it into view so the user
    // sees the before/after instead of thinking nothing happened.
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, []);

  // Load saved looks once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("sammapix_saved_looks");
      if (raw) setSavedLooks(JSON.parse(raw));
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  const persistLooks = useCallback((next: { id: string; name: string; ui: CustomUI }[]) => {
    setSavedLooks(next);
    try {
      localStorage.setItem("sammapix_saved_looks", JSON.stringify(next));
    } catch {
      /* storage full / disabled — keep in memory for this session */
    }
  }, []);

  const saveCurrentLook = useCallback(
    (name: string) => {
      const clean = (name.trim() || `My Look ${savedLooks.length + 1}`).slice(0, 40);
      persistLooks([...savedLooks, { id: uid(), name: clean, ui: customUI }]);
      setNamingOpen(false);
      setNameDraft("");
      trackEvent("color_match_look_saved");
    },
    [savedLooks, customUI, persistLooks]
  );

  const applySavedLook = useCallback((l: { id: string; name: string; ui: CustomUI }) => {
    setCustomMode(true);
    setCustomUI(l.ui);
    trackEvent("color_match_saved_look_applied");
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, []);

  const deleteSavedLook = useCallback(
    (id: string) => persistLooks(savedLooks.filter((l) => l.id !== id)),
    [savedLooks, persistLooks]
  );

  const handleDownloadCube = useCallback(() => {
    if (!lut) return;
    const base = refFile
      ? refFile.name.replace(/\.[^.]+$/, "")
      : (lut.title || "look").replace(/[^a-z0-9]+/gi, "-").toLowerCase().replace(/^-+|-+$/g, "");
    downloadCubeFile(lut, `sammapix-${base}.cube`);
    trackEvent("color_match_cube_downloaded");
    // Soft upsell: show once per session for free users after the download completes.
    // Chi estrae un singolo LUT è mono-uso: il pitch "batch 500 foto" (lut_export)
    // non lo tocca (89 mostrati / 1 click). Uso il pitch "success" (Day Pass una
    // tantum, niente ads) come sul crop, l'unico che converte sul traffico mono-uso.
    if (!isPro && !lutUpsellShown.current) {
      lutUpsellShown.current = true;
      setUpsellTrigger("success");
      setShowUpsell(true);
    }
  }, [lut, refFile, isPro]);

  // ── .cube import dropzone ──────────────────────────────────────────────
  const onDropCube = useCallback(async (accepted: File[]) => {
    const f = accepted[0];
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) {
      setRefError("File too large (max 10 MB).");
      return;
    }
    setCustomMode(false);
    setSelectedLookId(null);
    setCubeFile(f);
    setRefLoading(true);
    setRefError("");
    setRefProgress(50);
    try {
      const parsed = await loadLUTFromCubeFile(f);
      setLut(parsed);
      setRefProgress(100);
      trackEvent("color_match_cube_imported", { size: parsed.size });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Failed to parse";
      setRefError(msg);
      setLut(null);
    } finally {
      setRefLoading(false);
    }
  }, []);

  const cubeDz = useDropzone({
    onDrop: onDropCube,
    accept: { "application/octet-stream": [".cube"], "text/plain": [".cube"] },
    multiple: false,
    maxFiles: 1,
  });

  const refDz = useDropzone({
    onDrop: onDropRef,
    accept: ACCEPTED,
    multiple: false,
    maxFiles: 1,
  });

  // ── Batch dropzone ─────────────────────────────────────────────────────
  const onDropBatch = useCallback(
    (accepted: File[]) => {
      const available = maxFiles - files.length;
      const toAdd = accepted
        .filter((f) => f.size <= MAX_FILE_SIZE)
        .slice(0, Math.max(0, available));

      const newFiles: BatchFile[] = toAdd.map((f) => ({
        id: uid(),
        file: f,
        previewUrl: URL.createObjectURL(f),
        status: "idle" as const,
      }));

      setFiles((prev) => [...prev, ...newFiles]);
      trackEvent("color_match_batch_added", { count: newFiles.length });
    },
    [files.length, maxFiles]
  );

  const batchDz = useDropzone({
    onDrop: onDropBatch,
    accept: ACCEPTED,
    multiple: true,
    maxFiles,
    noClick: files.length > 0,
  });

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const item = prev.find((f) => f.id === id);
      if (item) {
        URL.revokeObjectURL(item.previewUrl);
        if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
      }
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const clearAll = useCallback(() => {
    files.forEach((f) => {
      URL.revokeObjectURL(f.previewUrl);
      if (f.resultUrl) URL.revokeObjectURL(f.resultUrl);
    });
    setFiles([]);
    setRunning(false);
    cancelRef.current = true;
  }, [files]);

  // ── Run batch ──────────────────────────────────────────────────────────
  const runBatch = useCallback(async () => {
    if (!lut) return;
    cancelRef.current = false;
    setRunning(true);
    trackEvent("color_match_batch_started", { count: files.length, intensity });
    const intensityNorm = intensity / 100;

    while (!cancelRef.current) {
      const next = filesRef.current.find((f) => f.status === "idle");
      if (!next) break;
      setFiles((prev) =>
        prev.map((f) => (f.id === next.id ? { ...f, status: "processing" as const } : f))
      );
      try {
        const result = await applyLUTToFile(next.file, lut, intensityNorm);
        const url = URL.createObjectURL(result.blob);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === next.id
              ? {
                  ...f,
                  status: "done" as const,
                  resultBlob: result.blob,
                  resultUrl: url,
                  result,
                }
              : f
          )
        );
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Failed";
        setFiles((prev) =>
          prev.map((f) =>
            f.id === next.id ? { ...f, status: "error" as const, error: msg } : f
          )
        );
      }
      await new Promise((r) => setTimeout(r, 10));
    }

    setRunning(false);
    trackEvent("color_match_batch_done");

    // Soft session tracking + upsell decision (no hard block).
    const processedCount = filesRef.current.filter((f) => f.status === "done").length;
    if (processedCount > 0) {
      trackEvent("tool_used", { tool_name: "color-match", files_count: processedCount });
      recordBatchRun("color_match", processedCount);
      const isLoggedIn = !!session?.user?.email;
      const decision = shouldShowUpsell("color_match", isLoggedIn, isPro);
      if (decision.showModal) {
        setUpsellTrigger("daily");
        setShowUpsell(true);
        trackEvent("upsell_shown", {
          tool: "color_match",
          reason: decision.reason ?? "unknown",
          daily_batches: decision.current.dailyBatches,
        });
      }
    }
  }, [lut, files.length, intensity, session, isPro]);

  // ── Download one ───────────────────────────────────────────────────────
  const downloadOne = useCallback((f: BatchFile) => {
    if (!f.resultUrl) return;
    const a = document.createElement("a");
    a.href = f.resultUrl;
    const base = f.file.name.replace(/\.[^.]+$/, "");
    const ext = f.file.type === "image/png" ? "png" : "jpg";
    a.download = `${base}-matched.${ext}`;
    a.click();
  }, []);

  // ── Download ZIP ───────────────────────────────────────────────────────
  const downloadZip = useCallback(async () => {
    const done = files.filter((f) => f.status === "done" && f.resultBlob);
    if (done.length === 0) return;
    // Bulk "download all as ZIP" is the Pro / Day Pass moment (same proven gate
    // that converts on unrar/ipa/compress). Per-photo downloads stay free, so a
    // casual 1-photo user is never blocked and SEO/UX is unchanged.
    if (!isPro) {
      trackEvent("color_match_zip_gate", { count: done.length });
      setUpsellTrigger("zip");
      setShowUpsell(true);
      return;
    }
    const JSZip = (await import("jszip")).default;
    const { saveAs } = await import("file-saver");
    const zip = new JSZip();
    for (const f of done) {
      const base = f.file.name.replace(/\.[^.]+$/, "");
      const ext = f.file.type === "image/png" ? "png" : "jpg";
      zip.file(`${base}-matched.${ext}`, f.resultBlob!);
    }
    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, `sammapix-color-matched-${Date.now()}.zip`);
    trackEvent("color_match_zip_downloaded", { count: done.length });
  }, [files, isPro]);

  const stats = (() => {
    const total = files.length;
    const done = files.filter((f) => f.status === "done").length;
    const errored = files.filter((f) => f.status === "error").length;
    const idle = files.filter((f) => f.status === "idle").length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, errored, idle, pct };
  })();

  const canRun = !!lut && stats.idle > 0 && !running;

  return (
    <>
    <ProUpsellModal
      open={showUpsell}
      onClose={() => setShowUpsell(false)}
      trigger={upsellTrigger}
    />
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-8 sm:pb-10">
      <div className="grid lg:grid-cols-2 gap-4 lg:items-start">
      {/* LEFT column: controls */}
      <div className="space-y-4">

      {/* ══ STEP 1 — Add your photos ══════════════════════════════ */}
      <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-xl p-4 bg-white dark:bg-[#191919]">
        <div className="flex items-center gap-2.5 mb-3">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6366F1] text-white text-xs font-semibold flex items-center justify-center">1</span>
          <div>
            <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5]">Add your photos</p>
            <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
              {files.length === 0 ? `Up to ${maxFiles} at once · JPG, PNG, WebP` : `${files.length}/${maxFiles} loaded`}
            </p>
          </div>
        </div>

        <div
          {...batchDz.getRootProps()}
          className={cn(
            "border border-dashed rounded-lg text-center transition-colors flex items-center justify-center cursor-pointer",
            "border-[#E5E5E5] dark:border-[#333] bg-[#FAFAFA] dark:bg-[#1E1E1E] hover:border-[#6366F1] hover:bg-[#EEF2FF] dark:hover:bg-[#312E81]",
            batchDz.isDragActive && "border-[#6366F1] bg-[#EEF2FF] dark:bg-[#312E81]",
            files.length === 0 ? "min-h-[150px]" : "min-h-[64px]"
          )}
        >
          <input {...batchDz.getInputProps()} />
          <div className="flex flex-col items-center gap-1.5 py-4">
            <Upload className="h-5 w-5 text-[#6366F1]" strokeWidth={1.5} />
            <p className="text-xs font-medium text-[#171717] dark:text-[#E5E5E5]">
              {files.length === 0 ? "Drop photos here or click to choose" : `Add more (${maxFiles - files.length} slots left)`}
            </p>
          </div>
        </div>

        {files.length > 0 && (
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            {files.slice(0, 10).map((f) => (
              <div key={f.id} className="relative w-12 h-12 rounded-md overflow-hidden border border-[#E5E5E5] dark:border-[#2A2A2A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.previewUrl} alt="" className="w-full h-full object-cover" />
                {!running && (
                  <button
                    onClick={() => removeFile(f.id)}
                    className="absolute top-0 right-0 bg-black/60 hover:bg-black/80 text-white rounded-bl p-0.5"
                    title="Remove"
                  >
                    <X className="h-2.5 w-2.5" strokeWidth={2.5} />
                  </button>
                )}
              </div>
            ))}
            {files.length > 10 && (
              <span className="text-xs text-[#737373] dark:text-[#A3A3A3]">+{files.length - 10} more</span>
            )}
            {!running && (
              <button
                onClick={clearAll}
                className="ml-auto inline-flex items-center gap-1 text-[11px] text-[#737373] dark:text-[#A3A3A3] hover:text-[#DC2626]"
              >
                <Trash2 className="h-3 w-3" strokeWidth={1.8} />
                Clear all
              </button>
            )}
          </div>
        )}
      </div>

      {/* ══ STEP 2 — Pick a look ══════════════════════════════════ */}
      <div className={cn(
        "border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-xl p-4 bg-white dark:bg-[#191919] transition-opacity",
        files.length === 0 && "opacity-70"
      )}>
        <div className="flex items-center gap-2.5 mb-3">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6366F1] text-white text-xs font-semibold flex items-center justify-center">2</span>
          <div>
            <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5]">Pick a look</p>
            <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
              {baseThumb ? "Previewed on your photo · tap one" : "14 cinematic looks · tap one"}
            </p>
          </div>
        </div>

        {/* Your saved looks */}
        {savedLooks.length > 0 && (
          <div className="mb-3">
            <p className="text-[10px] font-medium text-[#737373] dark:text-[#A3A3A3] mb-1.5 uppercase tracking-wide">Your saved looks</p>
            <div className="flex flex-wrap gap-1.5">
              {savedLooks.map((l) => (
                <span
                  key={l.id}
                  className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full border border-[#C7D2FE] dark:border-[#3730A3] bg-[#EEF2FF] dark:bg-[#312E81] text-[11px] text-[#4338CA] dark:text-[#A5B4FC]"
                >
                  <button type="button" onClick={() => applySavedLook(l)} className="font-medium hover:underline max-w-[140px] truncate" title={`Apply "${l.name}"`}>
                    {l.name}
                  </button>
                  <button type="button" onClick={() => deleteSavedLook(l.id)} className="opacity-60 hover:opacity-100 hover:text-[#DC2626]" title="Delete">
                    <X className="h-3 w-3" strokeWidth={2.5} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Presets vs. custom toggle */}
        <div className="flex p-0.5 rounded-md bg-[#F5F5F5] dark:bg-[#252525] mb-3 max-w-[280px]">
          <button
            type="button"
            onClick={() => setCustomMode(false)}
            className={cn(
              "flex-1 px-2 py-1.5 text-[11px] font-medium rounded transition-colors",
              !customMode ? "bg-white dark:bg-[#191919] text-[#171717] dark:text-[#E5E5E5] shadow-sm" : "text-[#737373] dark:text-[#A3A3A3]"
            )}
          >
            Presets
          </button>
          <button
            type="button"
            onClick={() => setCustomMode(true)}
            className={cn(
              "flex-1 px-2 py-1.5 text-[11px] font-medium rounded transition-colors",
              customMode ? "bg-white dark:bg-[#191919] text-[#171717] dark:text-[#E5E5E5] shadow-sm" : "text-[#737373] dark:text-[#A3A3A3]"
            )}
          >
            Create your own
          </button>
        </div>

        {!customMode && (
        <>
        <div className={cn("grid gap-1.5", baseThumb ? "grid-cols-3 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3")}>
          {CINEMATIC_LOOKS.map((look) => {
            const active = selectedLookId === look.id;
            const thumb = lookPreviews[look.id];
            if (baseThumb) {
              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => selectLook(look)}
                  title={`${look.name} · ${look.category}`}
                  className={cn(
                    "relative aspect-square rounded-lg overflow-hidden border transition-all",
                    active
                      ? "border-[#6366F1] ring-2 ring-[#6366F1]/40"
                      : "border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#6366F1]"
                  )}
                >
                  {thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={thumb} alt={look.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-[#F5F5F5] dark:bg-[#252525] animate-pulse" />
                  )}
                  <span className="absolute inset-x-0 bottom-0 px-1.5 py-1 text-[9px] font-medium text-white leading-tight bg-gradient-to-t from-black/75 to-transparent truncate text-left">
                    {look.name}
                  </span>
                  {active && (
                    <span className="absolute top-1 right-1 bg-[#6366F1] text-white rounded-full p-0.5">
                      <CheckCircle2 className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                  )}
                </button>
              );
            }
            return (
              <button
                key={look.id}
                type="button"
                onClick={() => selectLook(look)}
                className={cn(
                  "text-left px-2.5 py-2 rounded-lg border transition-colors",
                  active
                    ? "border-[#6366F1] bg-[#EEF2FF] dark:bg-[#312E81]"
                    : "border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E] hover:border-[#6366F1]"
                )}
              >
                <p className={cn(
                  "text-[11px] font-medium truncate",
                  active ? "text-[#4338CA] dark:text-[#A5B4FC]" : "text-[#171717] dark:text-[#E5E5E5]"
                )}>
                  {look.name}
                </p>
                <p className="text-[10px] text-[#A3A3A3] dark:text-[#737373]">{look.category}</p>
              </button>
            );
          })}
        </div>
        {!baseThumb && (
          <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] mt-2.5">
            Add a photo in step 1 to preview each look live on your own image.
          </p>
        )}
        </>
        )}

        {/* Custom look designer */}
        {customMode && (
          <div className="space-y-3">
            <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
              {baseThumb ? "Drag the sliders — your photo updates live in step 3." : "Add a photo in step 1 to see your look live."}
            </p>
            {([
              { key: "warmth", label: "Warmth", min: -100, max: 100, left: "Cool", right: "Warm" },
              { key: "contrast", label: "Contrast", min: -50, max: 50, left: "Flat", right: "Punchy" },
              { key: "saturation", label: "Saturation", min: -100, max: 100, left: "B&W", right: "Vivid" },
              { key: "fade", label: "Fade", min: 0, max: 100, left: "None", right: "Milky" },
              { key: "shadowTone", label: "Shadows", min: -100, max: 100, left: "Teal", right: "Warm" },
              { key: "highlightTone", label: "Highlights", min: -100, max: 100, left: "Cool", right: "Warm" },
            ] as const).map((s) => (
              <div key={s.key}>
                <div className="flex items-center justify-between text-[11px] mb-0.5">
                  <span className="font-medium text-[#171717] dark:text-[#E5E5E5]">{s.label}</span>
                  <span className="text-[10px] text-[#A3A3A3] dark:text-[#737373]">{s.left} · {s.right}</span>
                </div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  value={customUI[s.key]}
                  onChange={(e) => setCustomUI((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
                  className="w-full accent-[#6366F1]"
                />
              </div>
            ))}
            <div className="flex items-center gap-3 pt-1">
              {!namingOpen ? (
                <>
                  <button
                    type="button"
                    onClick={() => { setNameDraft(""); setNamingOpen(true); }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[#EEF2FF] dark:bg-[#312E81] text-[#4338CA] dark:text-[#A5B4FC] hover:bg-[#E0E7FF] dark:hover:bg-[#3730A3] transition-colors"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
                    Save this look
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomUI({ warmth: 0, contrast: 12, saturation: 6, fade: 0, shadowTone: -20, highlightTone: 20 })}
                    className="text-[11px] text-[#737373] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-[#E5E5E5] underline"
                  >
                    Reset
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-1.5 w-full">
                  <input
                    autoFocus
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") saveCurrentLook(nameDraft); if (e.key === "Escape") setNamingOpen(false); }}
                    placeholder="Name your look (e.g. My Wedding)"
                    maxLength={40}
                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg text-[11px] border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#1E1E1E] text-[#171717] dark:text-[#E5E5E5] outline-none focus:border-[#6366F1]"
                  />
                  <button type="button" onClick={() => saveCurrentLook(nameDraft)} className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[#6366F1] text-white hover:bg-[#4F46E5]">Save</button>
                  <button type="button" onClick={() => setNamingOpen(false)} className="px-2 py-1.5 text-[11px] text-[#737373] dark:text-[#A3A3A3]">Cancel</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Advanced sources: reference photo / .cube */}
        <div className="mt-3 pt-3 border-t border-[#F0F0F0] dark:border-[#242424]">
          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            className="inline-flex items-center gap-1 text-[11px] text-[#737373] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-[#E5E5E5]"
          >
            <ChevronDown className={cn("h-3 w-3 transition-transform", showAdvanced ? "rotate-180" : "")} strokeWidth={2} />
            Advanced: use a reference photo or import a .cube
          </button>
          {showAdvanced && (
            <div className="mt-3 space-y-3">
              {/* Reference photo */}
              <div>
                <p className="text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3] mb-1">Match colors from a reference photo</p>
                {!refFile ? (
                  <div
                    {...refDz.getRootProps()}
                    className={cn(
                      "border border-dashed rounded-lg p-3 text-center cursor-pointer transition-colors",
                      "border-[#E5E5E5] dark:border-[#333] bg-[#FAFAFA] dark:bg-[#1E1E1E] hover:border-[#6366F1] hover:bg-[#EEF2FF] dark:hover:bg-[#312E81]",
                      refDz.isDragActive && "border-[#6366F1] bg-[#EEF2FF] dark:bg-[#312E81]"
                    )}
                  >
                    <input {...refDz.getInputProps()} />
                    <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">Drop a photo whose colors you want to copy</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg p-2 bg-[#FAFAFA] dark:bg-[#1E1E1E]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={refPreviewUrl} alt="Reference" className="w-10 h-10 object-cover rounded" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#171717] dark:text-[#E5E5E5] truncate">{refFile.name}</p>
                      {refLoading ? (
                        <p className="text-[10px] text-[#4338CA] dark:text-[#A5B4FC] inline-flex items-center gap-1">
                          <Loader2 className="h-2.5 w-2.5 animate-spin" strokeWidth={2} /> Building LUT ({refProgress}%)
                        </p>
                      ) : lut ? (
                        <p className="text-[10px] text-[#16A34A] inline-flex items-center gap-1">
                          <CheckCircle2 className="h-2.5 w-2.5" strokeWidth={2} /> Ready
                        </p>
                      ) : null}
                    </div>
                    <button
                      onClick={() => {
                        if (refPreviewUrl) URL.revokeObjectURL(refPreviewUrl);
                        setRefFile(null);
                        setRefPreviewUrl("");
                        setLut(null);
                        setRefProgress(0);
                      }}
                      className="text-[#A3A3A3] hover:text-[#DC2626]"
                      title="Remove"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                )}
              </div>
              {/* .cube import */}
              <div>
                <p className="text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3] mb-1">Import a .cube LUT</p>
                {!cubeFile ? (
                  <div
                    {...cubeDz.getRootProps()}
                    className={cn(
                      "border border-dashed rounded-lg p-3 text-center cursor-pointer transition-colors",
                      "border-[#E5E5E5] dark:border-[#333] bg-[#FAFAFA] dark:bg-[#1E1E1E] hover:border-[#6366F1] hover:bg-[#EEF2FF] dark:hover:bg-[#312E81]",
                      cubeDz.isDragActive && "border-[#6366F1] bg-[#EEF2FF] dark:bg-[#312E81]"
                    )}
                  >
                    <input {...cubeDz.getInputProps()} />
                    <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">Drop a .cube from Lightroom / Premiere / VSCO</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg p-2 bg-[#FAFAFA] dark:bg-[#1E1E1E]">
                    <FileText className="h-4 w-4 text-[#6366F1] flex-shrink-0" strokeWidth={1.5} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#171717] dark:text-[#E5E5E5] truncate">{cubeFile.name}</p>
                      {lut && !refLoading && <p className="text-[10px] text-[#16A34A]">Loaded</p>}
                      {refError && <p className="text-[10px] text-[#DC2626]">{refError}</p>}
                    </div>
                    <button
                      onClick={() => { setCubeFile(null); setLut(null); setRefError(""); }}
                      className="text-[#A3A3A3] hover:text-[#DC2626]"
                      title="Remove"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
      {/* RIGHT column: live result — sticky so it stays visible while picking looks */}
      <div className="lg:sticky lg:top-20 space-y-4" ref={resultRef}>

      {/* Placeholder until there's something to preview */}
      {!(lut && files.length > 0) && (
        <div className="border border-dashed border-[#E5E5E5] dark:border-[#2A2A2A] rounded-xl p-8 bg-[#FAFAFA] dark:bg-[#1E1E1E] text-center">
          <p className="text-sm font-medium text-[#171717] dark:text-[#E5E5E5] mb-1">Your result appears here</p>
          <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
            {files.length === 0 ? "Add a photo in step 1" : "Pick a look in step 2"} to see the before / after.
          </p>
        </div>
      )}

      {/* ══ STEP 3 — Preview & download ═══════════════════════════ */}
      {lut && files.length > 0 && (
        <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-xl p-4 bg-white dark:bg-[#191919]">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6366F1] text-white text-xs font-semibold flex items-center justify-center">3</span>
            <div>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5]">Preview &amp; download</p>
              <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">Drag the slider to compare · then download</p>
            </div>
          </div>

          {/* Big before/after of the first photo */}
          {heroAfter && files[0] ? (
            <BeforeAfter before={files[0].previewUrl} after={heroAfter} />
          ) : (
            <div className="w-full aspect-video rounded-lg bg-[#FAFAFA] dark:bg-[#1E1E1E] flex items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin text-[#6366F1]" strokeWidth={1.5} />
            </div>
          )}

          {/* Intensity */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] text-[#737373] dark:text-[#A3A3A3] mb-1">
              <span>Intensity</span>
              <span className="font-mono">{intensity}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full accent-[#6366F1]"
            />
          </div>

          {/* Actions */}
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            {canRun && (
              <button
                onClick={runBatch}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors"
              >
                <Play className="h-4 w-4" strokeWidth={1.5} />
                Apply to all {stats.total} {stats.total === 1 ? "photo" : "photos"}
              </button>
            )}
            {running && (
              <span className="inline-flex items-center gap-2 px-3 py-2.5 text-sm text-[#737373] dark:text-[#A3A3A3]">
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                Applying… {stats.pct}%
              </span>
            )}
            {stats.done > 0 && (
              <button
                onClick={stats.done === 1 ? () => { const f = files.find((x) => x.status === "done"); if (f) downloadOne(f); } : downloadZip}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#171717] text-white dark:bg-[#E5E5E5] dark:text-[#171717] hover:bg-[#404040] dark:hover:bg-white transition-colors"
              >
                <Download className="h-4 w-4" strokeWidth={1.5} />
                {stats.done === 1 ? "Download photo" : `Download all (${stats.done}) as ZIP`}
              </button>
            )}
            <button
              onClick={handleDownloadCube}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#4338CA] dark:text-[#A5B4FC] hover:bg-[#EEF2FF] dark:hover:bg-[#312E81] transition-colors"
              title="Download this look as a standard .cube for Lightroom / Premiere / DaVinci"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} />
              Download .cube
            </button>
          </div>

          {stats.errored > 0 && (
            <p className="text-[11px] text-[#DC2626] mt-2">{stats.errored} photo(s) failed.</p>
          )}

          {/* Results grid (after applying) */}
          {stats.done > 0 && (
            <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {files.map((f) => (
                <div key={f.id} className="relative rounded-md overflow-hidden border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
                  <div className="relative aspect-square">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.resultUrl || f.previewUrl} alt="" className="w-full h-full object-cover" />
                    {f.status === "done" && (
                      <button
                        onClick={() => downloadOne(f)}
                        className="absolute bottom-1 right-1 bg-black/60 hover:bg-black/80 text-white rounded p-1"
                        title="Download"
                      >
                        <Download className="h-3 w-3" strokeWidth={2} />
                      </button>
                    )}
                    {f.status === "error" && (
                      <div className="absolute top-1 left-1 bg-[#DC2626] text-white rounded-full p-0.5">
                        <AlertCircle className="h-3 w-3" strokeWidth={2} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      </div>
      </div>
    </section>
    </>
  );
}
