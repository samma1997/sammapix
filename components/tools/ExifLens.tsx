"use client";

import React, { useState, useCallback, useRef } from "react";
import {
  RotateCcw,
  AlertCircle,
  Camera,
  MapPin,
  Settings,
  Calendar,
  HardDrive,
  Shield,
  ShieldOff,
} from "lucide-react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { MAX_FILES_FREE, MAX_FILES_PRO, resolveFileLimit } from "@/lib/constants";
import ProUpsellModal from "@/components/ui/ProUpsellModal";

// ── Lazy library loaders (browser-only) ───────────────────────────────────────

type PiexifType = {
  remove: (data: string) => string;
  load: (data: string) => Record<string, unknown>;
  dump: (exifObj: Record<string, unknown>) => string;
  insert: (exifBytes: string, data: string) => string;
};

let _piexif: PiexifType | null = null;
async function getPiexif(): Promise<PiexifType> {
  if (!_piexif) {
    const mod = await import("piexifjs");
    _piexif = (mod.default ?? mod) as PiexifType;
  }
  return _piexif;
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface ExifLocation {
  latitude: number;
  longitude: number;
  altitude?: number;
}

interface ExifCamera {
  make?: string;
  model?: string;
  lensModel?: string;
}

interface ExifSettings {
  iso?: number;
  fNumber?: number;
  exposureTime?: number;
  focalLength?: number;
}

interface ExifDate {
  dateTimeOriginal?: Date;
}

interface ExifSoftware {
  software?: string;
}

interface ParsedExif {
  location?: ExifLocation;
  camera?: ExifCamera;
  settings?: ExifSettings;
  date?: ExifDate;
  software?: ExifSoftware;
  raw?: Record<string, unknown>;
}

type FileStatus =
  | "ready"
  | "removing-gps"
  | "removing-exif"
  | "done-gps"
  | "done-exif"
  | "error"
  | "no-support";

interface ProcessedFile {
  id: string;
  original: File;
  exif: ParsedExif | null;
  hasGps: boolean;
  status: FileStatus;
  currentBlob: Blob | null;
  errorMessage?: string;
  fileType: "jpeg" | "heic" | "png" | "other";
  downloadAsJpg?: boolean;
}

type UIState = "idle" | "parsing" | "results" | "cleaning" | "downloading";

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatCoord(value: number, posLabel: string, negLabel: string): string {
  const dir = value >= 0 ? posLabel : negLabel;
  return `${Math.abs(value).toFixed(4)}° ${dir}`;
}

function formatExposure(val: number): string {
  if (val >= 1) return `${val}s`;
  const denom = Math.round(1 / val);
  return `1/${denom}s`;
}

function formatDate(date: Date): string {
  return date
    .toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    .replace(",", " ·");
}

function detectFileType(file: File): "jpeg" | "heic" | "png" | "other" {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = file.type.toLowerCase();
  if (ext === "jpg" || ext === "jpeg" || mime === "image/jpeg") return "jpeg";
  if (
    ext === "heic" ||
    ext === "heif" ||
    mime === "image/heic" ||
    mime === "image/heif"
  )
    return "heic";
  if (ext === "png" || mime === "image/png") return "png";
  return "other";
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

function downloadName(f: ProcessedFile): string {
  if (f.downloadAsJpg) {
    const base = f.original.name.replace(/\.(heic|heif)$/i, "");
    return `${base}.jpg`;
  }
  return f.original.name;
}

// ── HEIC → JPEG conversion via server API ─────────────────────────────────────

async function convertHeicToJpegBlob(file: File): Promise<Blob> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/heic-preview", { method: "POST", body: fd });
  if (!res.ok) {
    throw new Error(`HEIC conversion failed: ${res.status}`);
  }
  return res.blob();
}

async function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = () => reject(new Error("Failed to read blob"));
    reader.readAsDataURL(blob);
  });
}

// ── EXIF Removal ──────────────────────────────────────────────────────────────

async function removeAllExif(file: File): Promise<Blob> {
  const piexif = await getPiexif();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result as string;
        const stripped = piexif.remove(data);
        const binary = atob(stripped.split(",")[1]);
        const arr = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
        resolve(new Blob([arr], { type: "image/jpeg" }));
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

async function removeGpsOnly(file: File): Promise<Blob> {
  const piexif = await getPiexif();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result as string;
        const exifObj = piexif.load(data);
        delete exifObj["GPS"];
        const exifBytes = piexif.dump(exifObj);
        const newData = piexif.insert(exifBytes, data);
        const binary = atob(newData.split(",")[1]);
        const arr = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
        resolve(new Blob([arr], { type: "image/jpeg" }));
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

async function heicRemoveGps(file: File): Promise<Blob> {
  const piexif = await getPiexif();
  const jpegBlob = await convertHeicToJpegBlob(file);
  const dataUrl = await blobToDataURL(jpegBlob);
  const exifObj = piexif.load(dataUrl);
  delete exifObj["GPS"];
  const exifBytes = piexif.dump(exifObj);
  const newData = piexif.insert(exifBytes, dataUrl);
  const binary = atob(newData.split(",")[1]);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
  return new Blob([arr], { type: "image/jpeg" });
}

async function heicRemoveAllExif(file: File): Promise<Blob> {
  const piexif = await getPiexif();
  const jpegBlob = await convertHeicToJpegBlob(file);
  const dataUrl = await blobToDataURL(jpegBlob);
  const stripped = piexif.remove(dataUrl);
  const binary = atob(stripped.split(",")[1]);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
  return new Blob([arr], { type: "image/jpeg" });
}

// ── EXIF Parsing ──────────────────────────────────────────────────────────────

async function parseExif(file: File): Promise<ParsedExif | null> {
  try {
    const exifr = await import("exifr");
    const raw = await exifr.parse(file, {
      pick: [
        "GPSLatitude",
        "GPSLongitude",
        "GPSAltitude",
        "GPSLatitudeRef",
        "GPSLongitudeRef",
        "Make",
        "Model",
        "LensModel",
        "ISO",
        "FNumber",
        "ExposureTime",
        "FocalLength",
        "DateTimeOriginal",
        "Software",
      ],
    });

    if (!raw) return null;

    let location: ExifLocation | undefined;
    try {
      const gps = await exifr.gps(file);
      if (gps) {
        location = {
          latitude: gps.latitude,
          longitude: gps.longitude,
          altitude:
            typeof raw.GPSAltitude === "number" ? raw.GPSAltitude : undefined,
        };
      }
    } catch {
      // no GPS
    }

    const camera: ExifCamera = {};
    if (raw.Make) camera.make = String(raw.Make);
    if (raw.Model) camera.model = String(raw.Model);
    if (raw.LensModel) camera.lensModel = String(raw.LensModel);

    const settings: ExifSettings = {};
    if (typeof raw.ISO === "number") settings.iso = raw.ISO;
    if (typeof raw.FNumber === "number") settings.fNumber = raw.FNumber;
    if (typeof raw.ExposureTime === "number")
      settings.exposureTime = raw.ExposureTime;
    if (typeof raw.FocalLength === "number")
      settings.focalLength = raw.FocalLength;

    const date: ExifDate = {};
    if (raw.DateTimeOriginal instanceof Date)
      date.dateTimeOriginal = raw.DateTimeOriginal;

    const software: ExifSoftware = {};
    if (raw.Software) software.software = String(raw.Software);

    const hasAny =
      location ||
      Object.keys(camera).length > 0 ||
      Object.keys(settings).length > 0 ||
      date.dateTimeOriginal ||
      software.software;

    if (!hasAny) return null;

    return {
      location,
      camera: Object.keys(camera).length ? camera : undefined,
      settings: Object.keys(settings).length ? settings : undefined,
      date: date.dateTimeOriginal ? date : undefined,
      software: software.software ? software : undefined,
      raw: raw as Record<string, unknown>,
    };
  } catch {
    return null;
  }
}

// ── Main Component ────────────────────────────────────────────────────────────

const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".heic", ".heif", ".png"];
const ACCEPTED_MIME = [
  "image/jpeg",
  "image/heic",
  "image/heif",
  "image/heic-sequence",
  "image/heif-sequence",
  "image/png",
];

type CleanMode = "gps" | "all";

export default function ExifLens() {
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string })?.plan === "pro";
  const exifLimit = resolveFileLimit({ isPro, isAuthenticated: !!session?.user, freeCap: MAX_FILES_FREE, proCap: MAX_FILES_PRO });

  const [uiState, setUiState] = useState<UIState>("idle");
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [parseProgress, setParseProgress] = useState(0);
  const [parseMessage, setParseMessage] = useState("");
  const [cleanMode, setCleanMode] = useState<CleanMode>("gps");
  const [heicWarningDismissed, setHeicWarningDismissed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [zipUpsellOpen, setZipUpsellOpen] = useState(false);

  const isAccepted = useCallback((file: File): boolean => {
    const ext = "." + (file.name.split(".").pop()?.toLowerCase() ?? "");
    return (
      ACCEPTED_EXTENSIONS.includes(ext) ||
      ACCEPTED_MIME.includes(file.type.toLowerCase())
    );
  }, []);

  const actuallyProcessFiles = useCallback(
    async (accepted: File[]) => {
      if (accepted.length === 0) return;

      setUiState("parsing");
      setParseProgress(0);
      setParseMessage("Reading metadata...");

      const processed: ProcessedFile[] = [];

      for (let i = 0; i < accepted.length; i++) {
        const file = accepted[i];
        setParseMessage(`Reading ${file.name} (${i + 1}/${accepted.length})`);
        setParseProgress(Math.round(((i + 1) / accepted.length) * 100));

        const fileType = detectFileType(file);
        let exif: ParsedExif | null = null;
        let status: FileStatus = "ready";

        if (fileType === "png") {
          status = "no-support";
        } else if (fileType === "heic" || fileType === "jpeg") {
          exif = await parseExif(file);
          status = "ready";
        } else {
          status = "no-support";
        }

        processed.push({
          id: generateId(),
          original: file,
          exif,
          hasGps: !!(exif?.location),
          status,
          currentBlob: null,
          fileType,
          downloadAsJpg: false,
        });
      }

      setFiles(processed);
      setUiState("results");
    },
    [isAccepted]
  );

  const processFiles = useCallback(
    (rawFiles: File[]) => {
      const allAccepted = rawFiles.filter(isAccepted);
      if (allAccepted.length === 0) return;

      if (allAccepted.length > exifLimit && !isPro) {
        setPendingFiles(allAccepted);
        setUpsellOpen(true);
        return;
      }

      actuallyProcessFiles(allAccepted.slice(0, exifLimit));
    },
    [isAccepted, exifLimit, isPro, actuallyProcessFiles]
  );

  const handleUpsellClose = useCallback(() => {
    setUpsellOpen(false);
    if (pendingFiles.length > 0) {
      actuallyProcessFiles(pendingFiles.slice(0, exifLimit));
      setPendingFiles([]);
    }
  }, [pendingFiles, exifLimit, actuallyProcessFiles]);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      processFiles(Array.from(e.dataTransfer.files));
    },
    [processFiles]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      processFiles(Array.from(e.target.files ?? []));
    },
    [processFiles]
  );

  // Step 1: Remove EXIF data from all files, update status, do NOT download
  const handleClean = useCallback(async () => {
    setUiState("cleaning");
    setParseProgress(0);

    const actionable = files.filter(
      (f) => f.fileType === "jpeg" || f.fileType === "heic"
    );

    const updated: ProcessedFile[] = [...files];

    for (let i = 0; i < actionable.length; i++) {
      const f = actionable[i];
      setParseMessage(`Cleaning ${f.original.name} (${i + 1}/${actionable.length})`);
      setParseProgress(Math.round((i / actionable.length) * 100));
      // 50ms yield: gives browser time to repaint the progress bar before heavy WASM work
      await new Promise((r) => setTimeout(r, 50));

      try {
        let blob: Blob;
        if (cleanMode === "gps") {
          blob = f.fileType === "heic"
            ? await heicRemoveGps(f.original)
            : await removeGpsOnly(f.original);
        } else {
          blob = f.fileType === "heic"
            ? await heicRemoveAllExif(f.original)
            : await removeAllExif(f.original);
        }

        const idx = updated.findIndex((c) => c.id === f.id);
        if (idx !== -1) {
          updated[idx] = {
            ...updated[idx],
            currentBlob: blob,
            hasGps: false,
            status: cleanMode === "gps" ? "done-gps" : "done-exif",
            downloadAsJpg: f.fileType === "heic",
          };
        }
      } catch (err) {
        const idx = updated.findIndex((c) => c.id === f.id);
        if (idx !== -1) {
          const msg =
            err instanceof Error ? err.message : "Failed to clean";
          updated[idx] = { ...updated[idx], status: "error", errorMessage: msg };
        }
      }
    }

    setFiles(updated);
    setUiState("results");
    setParseMessage("");
    setParseProgress(0);
  }, [files, cleanMode]);

  // Step 2: Build ZIP from already-cleaned blobs and trigger download
  const handleDownload = useCallback(async () => {
    // Free: each cleaned file on its own (ZIP stays a Pro feature).
    if (!isPro) {
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        saveAs(f.currentBlob ?? f.original, downloadName(f));
        if (i < files.length - 1) await new Promise((r) => setTimeout(r, 400));
      }
      return;
    }
    setUiState("downloading");
    try {
      const zip = new JSZip();
      for (const f of files) {
        const source = f.currentBlob ?? f.original;
        const buffer = await source.arrayBuffer();
        zip.file(downloadName(f), buffer);
      }
      const blob = await zip.generateAsync({ type: "blob" });
      saveAs(blob, "exiflens-cleaned.zip");
    } catch {
      // silently continue
    }
    setUiState("results");
  }, [files, isPro]);

  const handleReset = useCallback(() => {
    setFiles([]);
    setUiState("idle");
    setParseProgress(0);
    setParseMessage("");
    setCleanMode("gps");
    setHeicWarningDismissed(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  const filesWithGps = files.filter((f) => f.hasGps);
  const actionableCount = files.filter(
    (f) => f.fileType === "jpeg" || f.fileType === "heic"
  ).length;
  const heicCount = files.filter((f) => f.fileType === "heic").length;
  // True once every actionable file has been cleaned (or errored)
  const isCleaned =
    actionableCount > 0 &&
    files
      .filter((f) => f.fileType === "jpeg" || f.fileType === "heic")
      .every((f) => f.status === "done-gps" || f.status === "done-exif" || f.status === "error");

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-16">
      <ProUpsellModal
        open={upsellOpen}
        onClose={handleUpsellClose}
        trigger="files"
        filesDropped={pendingFiles.length}
        freeLimit={exifLimit}
      />
      <ProUpsellModal
        open={zipUpsellOpen}
        onClose={() => setZipUpsellOpen(false)}
        trigger="zip"
      />
      {uiState === "idle" && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Drop zone- click or drag photos to upload"
          className={[
            "border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors",
            isDragOver
              ? "border-ink bg-lime/50"
              : "border-[#D4D4D4] bg-paper hover:border-ink hover:bg-paper",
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
            multiple
            accept=".jpg,.jpeg,.heic,.heif,.png"
            className="hidden"
            onChange={handleFileInput}
          />
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 rounded-lg border border-hair bg-white flex items-center justify-center">
              <Shield className="h-6 w-6 text-grey" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm font-medium text-ink mb-1">
                Drop photos or click to browse
              </p>
              <p className="text-xs text-grey">
                JPG, JPEG, HEIC, PNG - EXIF metadata read locally
              </p>
            </div>
            <p className="text-xs text-grey/70 max-w-xs leading-relaxed">
              Your photos never leave your device- all processing happens in
              your browser
            </p>
            {isPro ? (
              <span className="text-[11px] text-grey/70">
                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold bg-ink text-white px-1.5 py-0.5 rounded mr-1">PRO</span>
                Up to 500 photos
              </span>
            ) : (
              <p className="text-[11px] text-[#C4C4C4]">
                Free: up to {exifLimit} files &middot;{" "}
                <Link href="/dashboard/upgrade" className="underline hover:text-grey">
                  Pro: 500
                </Link>
              </p>
            )}
          </div>
        </div>
      )}

      {uiState === "parsing" && (
        <div className="border border-hair rounded-lg p-8 bg-white">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-grey">
                Reading metadata
              </span>
              <span className="text-xs text-grey/70">{parseProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-paper rounded-full overflow-hidden">
              <div
                className="h-full bg-ink rounded-full transition-all duration-300"
                style={{ width: `${parseProgress}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-grey truncate">{parseMessage}</p>
        </div>
      )}

      {uiState === "cleaning" && (
        <div className="border border-hair rounded-lg p-8 bg-white">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-grey">
                Removing sensitive data
              </span>
              <span className="text-xs text-grey/70">{parseProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-paper rounded-full overflow-hidden">
              <div
                className="h-full bg-ink rounded-full transition-all duration-300"
                style={{ width: `${parseProgress}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-grey truncate">{parseMessage || "Processing…"}</p>
        </div>
      )}

      {uiState === "downloading" && (
        <div className="border border-hair rounded-lg p-8 bg-white">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-grey">
                Building ZIP archive
              </span>
              <span className="text-xs text-grey/70">…</span>
            </div>
            <div className="w-full h-1.5 bg-paper rounded-full overflow-hidden">
              <div className="h-full bg-ink rounded-full animate-pulse w-full" />
            </div>
          </div>
          <p className="text-xs text-grey">Preparing your files for download…</p>
        </div>
      )}

      {uiState === "results" && (
        <div className="space-y-4">
          {/* Summary bar */}
          <div className="flex items-center justify-between py-3 border-b border-hair">
            <p className="text-sm font-medium text-ink">
              {files.length} file{files.length !== 1 ? "s" : ""}
              {filesWithGps.length > 0 && (
                <span className="ml-2 inline-flex items-center gap-1 text-[11px] font-medium bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] px-2 py-0.5 rounded">
                  <MapPin className="h-3 w-3" strokeWidth={2} />
                  {filesWithGps.length} with GPS
                </span>
              )}
            </p>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs text-grey hover:text-ink transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              Start over
            </button>
          </div>

          {actionableCount > 0 && (
            <>
              {/* Mode selector */}
              <div>
                <p className="text-xs font-medium text-grey mb-2">What do you want to remove?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() => setCleanMode("gps")}
                    className={[
                      "text-left p-3 border rounded-md transition-colors",
                      cleanMode === "gps"
                        ? "border-ink bg-white"
                        : "border-hair bg-paper hover:border-ink",
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={[
                        "h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center shrink-0",
                        cleanMode === "gps" ? "border-ink" : "border-[#D4D4D4]",
                      ].join(" ")}>
                        {cleanMode === "gps" && <div className="h-1.5 w-1.5 rounded-full bg-ink" />}
                      </div>
                      <span className="text-sm font-medium text-ink">GPS location only</span>
                    </div>
                    <p className="text-xs text-grey pl-5.5">Keeps camera, date, settings. Removes just the coordinates.</p>
                  </button>

                  <button
                    onClick={() => setCleanMode("all")}
                    className={[
                      "text-left p-3 border rounded-md transition-colors",
                      cleanMode === "all"
                        ? "border-ink bg-white"
                        : "border-hair bg-paper hover:border-ink",
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={[
                        "h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center shrink-0",
                        cleanMode === "all" ? "border-ink" : "border-[#D4D4D4]",
                      ].join(" ")}>
                        {cleanMode === "all" && <div className="h-1.5 w-1.5 rounded-full bg-ink" />}
                      </div>
                      <span className="text-sm font-medium text-ink">All EXIF data</span>
                    </div>
                    <p className="text-xs text-grey pl-5.5">Complete clean- removes GPS, camera, date, everything.</p>
                  </button>
                </div>
              </div>

              {/* HEIC warning banner- shown before first clean when HEIC files are present */}
              {heicCount > 0 && !heicWarningDismissed && (
                <div className="flex items-start justify-between gap-3 px-4 py-3 border border-[#FED7AA] bg-[#FFF7ED] rounded-md">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs font-medium text-[#92400E] mb-0.5">
                        HEIC files take 15–30s each- please keep this tab open
                      </p>
                      <p className="text-xs text-[#B45309]">
                        {heicCount} HEIC file{heicCount !== 1 ? "s" : ""} detected. They will be converted to JPEG server-side before stripping EXIF. Output files will be saved as .jpg. Keep this tab open during processing.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setHeicWarningDismissed(true)}
                    className="shrink-0 text-[#D97706] hover:text-[#92400E] text-xs font-medium"
                    aria-label="Dismiss warning"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Step 1: Remove button- shown before cleaning */}
              {!isCleaned && (
                <button
                  onClick={handleClean}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-ink text-white rounded-md hover:bg-ink/85 transition-colors"
                >
                  <ShieldOff className="h-4 w-4" strokeWidth={1.5} />
                  {cleanMode === "gps" ? "Remove GPS data" : "Remove all EXIF"}
                </button>
              )}

              {/* Step 2: Success banner + Download button- shown after cleaning */}
              {isCleaned && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded-md">
                    <svg className="h-4 w-4 text-[#16A34A] shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm font-medium text-[#16A34A]">
                      {cleanMode === "gps" ? "GPS data removed from all files." : "All EXIF metadata removed."}
                    </p>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-ink text-white rounded-md hover:bg-ink/85 transition-colors"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
                      <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
                    </svg>
                    Download cleaned files
                  </button>
                </div>
              )}
            </>
          )}

          {/* File list- read-only, shows metadata */}
          <div className="space-y-3">
            {files.map((f) => (
              <ExifFileCard key={f.id} file={f} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── ExifFileCard ───────────────────────────────────────────────────────────────

interface ExifFileCardProps {
  file: ProcessedFile;
}

const ExifFileCard = ({ file }: ExifFileCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const isPng = file.fileType === "png";
  const isHeic = file.fileType === "heic";

  return (
    <div className="border border-hair rounded-md bg-white overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          className="flex items-center gap-3 flex-1 min-w-0 text-left"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          <svg
            className={[
              "h-4 w-4 text-grey/70 transition-transform shrink-0",
              expanded ? "rotate-180" : "",
            ].join(" ")}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            />
          </svg>
          <span className="text-sm font-medium text-ink truncate">
            {file.original.name}
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-grey bg-paper border border-hair px-2 py-0.5 rounded">
            {formatBytes(file.original.size)}
          </span>
          {file.hasGps && file.status !== "done-gps" && file.status !== "done-exif" && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] px-2 py-0.5 rounded">
              <MapPin className="h-3 w-3" strokeWidth={2} />
              GPS
            </span>
          )}
          {(file.status === "done-gps" || file.status === "done-exif") && (
            <span className="text-[11px] font-medium bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] px-2 py-0.5 rounded">
              ✓ Cleaned
            </span>
          )}
          {file.status === "error" && (
            <span className="text-[11px] font-medium bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] px-2 py-0.5 rounded">
              Error
            </span>
          )}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-hair bg-paper">
          {isPng && (
            <div className="px-4 py-3">
              <p className="text-xs text-grey">
                PNG files do not contain EXIF metadata.
              </p>
            </div>
          )}

          {(isHeic || file.fileType === "jpeg") && (
            (file.status === "done-gps" || file.status === "done-exif") ? (
              <div className="px-4 py-3">
                <p className="text-xs text-[#16A34A]">
                  {file.status === "done-gps" ? "GPS location removed." : "All EXIF metadata removed."}
                  {isHeic && " Downloaded as .jpg."}
                </p>
              </div>
            ) : (
              <ExifMetadataGrid exif={file.exif} />
            )
          )}

          {file.status === "error" && (
            <div className="px-4 pb-3 flex items-center gap-2">
              <AlertCircle
                className="h-4 w-4 text-[#D97706] shrink-0"
                strokeWidth={1.5}
              />
              <p className="text-xs text-[#D97706]">{file.errorMessage}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ── ExifMetadataGrid ──────────────────────────────────────────────────────────

interface ExifMetadataGridProps {
  exif: ParsedExif | null;
}

const ExifMetadataGrid = ({ exif }: ExifMetadataGridProps) => {
  if (!exif) {
    return (
      <div className="px-4 py-3">
        <p className="text-xs text-grey/70">
          No EXIF metadata found in this file.
        </p>
      </div>
    );
  }

  const googleMapsUrl = exif.location
    ? `https://www.google.com/maps?q=${exif.location.latitude},${exif.location.longitude}`
    : null;

  return (
    <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
      <MetaSection
        icon={<MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />}
        label="Location"
        present={!!exif.location}
        warning={!!exif.location}
      >
        {exif.location ? (
          <div className="space-y-0.5">
            <p className="text-xs text-grey">
              {formatCoord(exif.location.latitude, "N", "S")},{" "}
              {formatCoord(exif.location.longitude, "E", "W")}
            </p>
            {exif.location.altitude !== undefined && (
              <p className="text-xs text-grey">
                {exif.location.altitude.toFixed(0)} m altitude
              </p>
            )}
            {googleMapsUrl && (
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-ink hover:underline"
              >
                View on Google Maps
              </a>
            )}
          </div>
        ) : (
          <NoData />
        )}
      </MetaSection>

      <MetaSection
        icon={<Camera className="h-3.5 w-3.5" strokeWidth={1.5} />}
        label="Camera"
        present={!!exif.camera}
      >
        {exif.camera ? (
          <div className="space-y-0.5">
            {exif.camera.make && (
              <p className="text-xs text-grey">{exif.camera.make}</p>
            )}
            {exif.camera.model && (
              <p className="text-xs text-grey">{exif.camera.model}</p>
            )}
            {exif.camera.lensModel && (
              <p className="text-xs text-grey">{exif.camera.lensModel}</p>
            )}
          </div>
        ) : (
          <NoData />
        )}
      </MetaSection>

      <MetaSection
        icon={<Settings className="h-3.5 w-3.5" strokeWidth={1.5} />}
        label="Settings"
        present={!!exif.settings}
      >
        {exif.settings ? (
          <div className="flex flex-wrap gap-2">
            {exif.settings.iso !== undefined && (
              <MetaBadge label="ISO" value={String(exif.settings.iso)} />
            )}
            {exif.settings.fNumber !== undefined && (
              <MetaBadge label="f/" value={String(exif.settings.fNumber)} />
            )}
            {exif.settings.exposureTime !== undefined && (
              <MetaBadge
                label=""
                value={formatExposure(exif.settings.exposureTime)}
              />
            )}
            {exif.settings.focalLength !== undefined && (
              <MetaBadge label="" value={`${exif.settings.focalLength}mm`} />
            )}
          </div>
        ) : (
          <NoData />
        )}
      </MetaSection>

      <MetaSection
        icon={<Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />}
        label="Date"
        present={!!exif.date?.dateTimeOriginal}
      >
        {exif.date?.dateTimeOriginal ? (
          <p className="text-xs text-grey">
            {formatDate(exif.date.dateTimeOriginal)}
          </p>
        ) : (
          <NoData />
        )}
      </MetaSection>

      {exif.software?.software && (
        <MetaSection
          icon={<HardDrive className="h-3.5 w-3.5" strokeWidth={1.5} />}
          label="Software"
          present
        >
          <p className="text-xs text-grey">{exif.software.software}</p>
        </MetaSection>
      )}
    </div>
  );
};

// ── MetaSection ───────────────────────────────────────────────────────────────

interface MetaSectionProps {
  icon: React.ReactNode;
  label: string;
  present: boolean;
  warning?: boolean;
  children: React.ReactNode;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const MetaSection = ({
  icon,
  label,
  present: __present, // eslint-disable-line @typescript-eslint/no-unused-vars
  warning,
  children,
}: MetaSectionProps) => (
  <div className="p-3 border border-hair rounded-md bg-white">
    <div className="flex items-center gap-1.5 mb-2">
      <span className={warning ? "text-[#DC2626]" : "text-grey"}>
        {icon}
      </span>
      <span className="text-[11px] font-semibold text-grey uppercase tracking-wider">
        {label}
      </span>
      {warning && (
        <span className="text-[10px] font-medium bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] px-1.5 py-0.5 rounded ml-auto">
          Privacy risk
        </span>
      )}
    </div>
    {children}
  </div>
);

const NoData = () => <p className="text-xs text-grey/70">No data</p>;

interface MetaBadgeProps {
  label: string;
  value: string;
}

const MetaBadge = ({ label, value }: MetaBadgeProps) => (
  <span className="text-[11px] font-medium bg-paper border border-hair text-grey px-2 py-0.5 rounded">
    {label}
    {value}
  </span>
);
