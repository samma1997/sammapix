"use client";

import React, { useState, useCallback, useRef } from "react";
import {
  FolderArchive,
  Download,
  FileText,
  Lock,
  AlertCircle,
  RotateCcw,
  Loader2,
  CheckCircle2,
  ChevronRight,
  Folder,
} from "lucide-react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useSession } from "next-auth/react";
import { trackEvent } from "@/lib/analytics";
import {
  incrementDownloadCount,
  shouldShowSuccessUpsell,
  markSuccessUpsellShown,
} from "@/lib/success-upsell";
import FreeSignupAdBar from "@/components/ads/FreeSignupAdBar";
import ProUpsellModal from "@/components/ui/ProUpsellModal";
import Link from "next/link";

// ── Constants ─────────────────────────────────────────────────────────────────

const ACCEPT = ".ipa,application/octet-stream,application/zip,application/x-zip-compressed";

// ── Types ─────────────────────────────────────────────────────────────────────

interface PackEntry {
  name: string;
  size: number;
  isDir: boolean;
  blob?: Blob;
}

type UIState = "idle" | "loading" | "results" | "error";

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function basename(path: string): string {
  return path.replace(/\\/g, "/").split("/").pop() ?? path;
}

function isDirectory(name: string): boolean {
  return name.endsWith("/");
}

/** True if the file is an IPA archive we can open */
function isIpaLike(file: File): boolean {
  return file.name.toLowerCase().endsWith(".ipa");
}

/** Try to extract app name and bundle id from Info.plist if it is plain-text XML.
 *  Returns null if the plist is binary (bplist) or parsing fails. */
function parseInfoPlist(content: string): { appName: string; bundleId: string } | null {
  try {
    // Binary plists start with "bplist" — bail out immediately
    if (content.startsWith("bplist")) return null;
    const getName = (key: string): string | null => {
      const re = new RegExp(`<key>${key}</key>\\s*<string>([^<]+)</string>`, "i");
      const m = content.match(re);
      return m ? m[1] : null;
    };
    const appName = getName("CFBundleDisplayName") ?? getName("CFBundleName");
    const bundleId = getName("CFBundleIdentifier");
    if (!appName && !bundleId) return null;
    return { appName: appName ?? "", bundleId: bundleId ?? "" };
  } catch {
    return null;
  }
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function IpaExtractorClient() {
  const { data: session } = useSession();
  const isPro =
    (session?.user as { plan?: string } | undefined)?.plan === "pro";

  const [uiState, setUiState] = useState<UIState>("idle");
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [entries, setEntries] = useState<PackEntry[]>([]);
  const [appInfo, setAppInfo] = useState<{ appName: string; bundleId: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [zipBuilding, setZipBuilding] = useState(false);
  const [zipUpsellOpen, setZipUpsellOpen] = useState(false);
  const [successUpsellOpen, setSuccessUpsellOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Success-upsell helper ─────────────────────────────────────────────────

  const handleDownloadSuccess = useCallback(() => {
    const dlCount = incrementDownloadCount();
    if (shouldShowSuccessUpsell(isPro, dlCount)) {
      markSuccessUpsellShown();
      setSuccessUpsellOpen(true);
    }
  }, [isPro]);

  // ── Core: parse with JSZip ────────────────────────────────────────────────

  const parseFile = useCallback(async (file: File) => {
    setUiState("loading");
    setEntries([]);
    setAppInfo(null);
    setErrorMsg("");
    setSourceFile(file);

    try {
      const buffer = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(buffer);

      const parsed: PackEntry[] = [];

      const promises = Object.entries(zip.files).map(async ([name, zipObj]) => {
        if (isDirectory(name)) {
          parsed.push({ name, size: 0, isDir: true });
        } else {
          const blob = await zipObj.async("blob");
          parsed.push({ name, size: blob.size, isDir: false, blob });
        }
      });

      await Promise.all(promises);

      // Sort: directories first, then by name
      parsed.sort((a, b) => {
        if (a.isDir !== b.isDir) return a.isDir ? -1 : 1;
        return a.name.localeCompare(b.name);
      });

      setEntries(parsed);

      // Try to parse Info.plist if it is an XML plist (many are binary — skip those)
      const plistEntry = parsed.find(
        (e) =>
          !e.isDir &&
          /^Payload\/[^/]+\.app\/Info\.plist$/.test(e.name)
      );
      if (plistEntry?.blob) {
        try {
          const text = await plistEntry.blob.text();
          const info = parseInfoPlist(text);
          if (info) setAppInfo(info);
        } catch {
          // silently ignore
        }
      }

      setUiState("results");
      trackEvent("tool_used", { tool_name: "ipa-extractor", files_count: parsed.filter((e) => !e.isDir).length });
      trackEvent("ipa_extractor_opened", {
        files: parsed.filter((e) => !e.isDir).length,
      });
    } catch {
      setErrorMsg(
        "This file could not be opened as an IPA/ZIP archive. Make sure it is a valid .ipa and is not corrupted."
      );
      setUiState("error");
    }
  }, []);

  // ── File selection ────────────────────────────────────────────────────────

  const handleFile = useCallback(
    (file: File) => {
      if (!isIpaLike(file)) {
        setErrorMsg(
          `"${file.name}" is not a supported file type. Accepted: .ipa`
        );
        setSourceFile(null);
        setUiState("error");
        return;
      }
      parseFile(file);
    },
    [parseFile]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      e.target.value = "";
    },
    [handleFile]
  );

  // ── Download single file ──────────────────────────────────────────────────

  const downloadSingle = useCallback(
    (entry: PackEntry) => {
      if (!entry.blob) return;
      saveAs(entry.blob, basename(entry.name));
      trackEvent("ipa_extractor_download_single", { name: entry.name });
      handleDownloadSuccess();
    },
    [handleDownloadSuccess]
  );

  // ── Download all as ZIP ───────────────────────────────────────────────────

  const downloadAllZip = useCallback(async () => {
    const files = entries.filter((e) => !e.isDir && e.blob);
    if (files.length === 0) return;

    if (!isPro) {
      trackEvent("ipa_extractor_zip_gate", { files: files.length });
      setZipUpsellOpen(true);
      return;
    }

    setZipBuilding(true);
    try {
      const zip = new JSZip();
      for (const entry of files) {
        zip.file(entry.name, entry.blob!);
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const name = sourceFile
        ? sourceFile.name.replace(/\.ipa$/i, "-extracted.zip")
        : "ipa-extracted.zip";
      saveAs(blob, name);
      trackEvent("ipa_extractor_download_zip", { files: files.length });
      handleDownloadSuccess();
    } catch {
      setErrorMsg("Failed to build ZIP.");
    } finally {
      setZipBuilding(false);
    }
  }, [entries, sourceFile, isPro, handleDownloadSuccess]);

  // ── Reset ─────────────────────────────────────────────────────────────────

  const handleReset = useCallback(() => {
    setUiState("idle");
    setSourceFile(null);
    setEntries([]);
    setAppInfo(null);
    setErrorMsg("");
  }, []);

  // ── Derived ───────────────────────────────────────────────────────────────

  const fileEntries = entries.filter((e) => !e.isDir);
  const dirEntries = entries.filter((e) => e.isDir);
  const totalSize = fileEntries.reduce((s, e) => s + e.size, 0);

  // ── JSX ───────────────────────────────────────────────────────────────────

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-16">
      {/* ── IDLE: dropzone ── */}
      {uiState === "idle" && (
        <div
          className={[
            "border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-colors",
            dragOver
              ? "border-ink bg-lime/50 "
              : "border-hair hover:border-ink hover:bg-lime/50 ",
          ].join(" ")}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          aria-label="Drop an IPA file or click to select"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPT}
            className="hidden"
            onChange={onInputChange}
          />
          <FolderArchive
            className="mx-auto mb-4 text-ink"
            size={40}
            strokeWidth={1.5}
          />
          <p className="text-base font-medium text-ink mb-1">
            Drop an IPA file here
          </p>
          <p className="text-sm text-grey mb-4">
            .ipa — click to select
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-grey ">
            <Lock size={11} />
            Files never leave your device. 100% in-browser.
          </span>
          <p className="text-xs text-grey mt-1">
            No iOS device, Xcode or iTunes required.
          </p>
        </div>
      )}

      {/* ── LOADING ── */}
      {uiState === "loading" && (
        <div className="border border-hair rounded-2xl p-8 text-center">
          <Loader2
            className="mx-auto mb-4 text-ink animate-spin"
            size={36}
            strokeWidth={1.5}
          />
          <p className="text-sm font-medium text-ink ">
            Opening IPA&hellip;
          </p>
        </div>
      )}

      {/* ── ERROR ── */}
      {uiState === "error" && (
        <div className="border border-[#B42318] bg-white rounded-2xl p-6 flex flex-col items-center text-center gap-3">
          <AlertCircle size={28} className="text-[#B42318]" strokeWidth={1.5} />
          <p className="text-sm font-medium text-ink ">
            {errorMsg || "Could not open this file."}
          </p>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-ink text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <RotateCcw size={14} strokeWidth={1.5} />
            Try another file
          </button>
        </div>
      )}

      {/* ── RESULTS ── */}
      {uiState === "results" && sourceFile && (
        <div className="space-y-4">
          {/* Summary bar */}
          <div className="flex items-center gap-2.5 px-4 py-3 bg-lime/50 border border-ink rounded-xl">
            <CheckCircle2
              size={16}
              className="text-ink shrink-0"
              strokeWidth={1.5}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-ink ">
                <span className="font-semibold">
                  {fileEntries.length} file{fileEntries.length !== 1 ? "s" : ""}
                  {dirEntries.length > 0 &&
                    `, ${dirEntries.length} folder${dirEntries.length !== 1 ? "s" : ""}`}
                </span>
                {" "}inside{" "}
                <span className="font-medium">{sourceFile.name}</span>
                {" "}({formatBytes(totalSize)} total)
              </p>
              <p className="text-xs text-ink mt-0.5">
                .ipa (iOS App Package)
              </p>
            </div>
          </div>

          {/* App info banner (only when Info.plist is XML-readable) */}
          {appInfo && (appInfo.appName || appInfo.bundleId) && (
            <div className="flex items-center gap-2.5 px-4 py-3 bg-lime/50 border border-ink rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-lime/50 flex items-center justify-center shrink-0">
                <span className="text-[10px] font-bold text-ink">APP</span>
              </div>
              <div className="flex-1 min-w-0">
                {appInfo.appName && (
                  <p className="text-sm font-semibold text-ink truncate">
                    {appInfo.appName}
                  </p>
                )}
                {appInfo.bundleId && (
                  <p className="text-xs text-ink font-mono truncate">
                    {appInfo.bundleId}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Header actions */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-grey ">
              Click any file to download it individually.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-grey hover:text-ink border border-hair rounded-lg transition-colors"
              >
                <RotateCcw size={11} strokeWidth={1.5} />
                New file
              </button>
            </div>
          </div>

          {/* Privacy note */}
          <div className="flex items-center gap-2 px-3 py-2 bg-paper rounded-lg">
            <Lock size={13} className="text-ink shrink-0" strokeWidth={1.5} />
            <p className="text-xs text-grey ">
              Files were opened locally in your browser and are never uploaded.
            </p>
          </div>

          {/* Disclaimer: inspection only, no install */}
          <div className="flex items-start gap-2 px-3 py-2.5 bg-paper border border-ink rounded-lg">
            <AlertCircle size={13} className="text-ink shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-xs text-ink ">
              This tool extracts and inspects the IPA&apos;s raw files. It cannot install the app on a device — IPA files require a valid provisioning profile and a trusted device or Xcode to install.
            </p>
          </div>

          {/* Download all as ZIP */}
          {fileEntries.length > 1 && (
            <div className="flex items-center gap-3 px-4 py-3.5 bg-white border border-hair rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-lime/50 flex items-center justify-center shrink-0">
                <FolderArchive size={17} className="text-ink" strokeWidth={1.75} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink ">
                  Save all {fileEntries.length} files at once
                </p>
                <p className="text-xs text-grey ">
                  {isPro
                    ? "Bundle everything into one .zip — folder structure preserved."
                    : "Skip saving them one by one. One .zip with a Day Pass or Pro."}
                </p>
              </div>
              <button
                onClick={downloadAllZip}
                disabled={zipBuilding}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-ink text-white rounded-lg hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 shrink-0"
              >
                {zipBuilding ? (
                  <Loader2 size={13} strokeWidth={1.75} className="animate-spin" />
                ) : (
                  <Download size={13} strokeWidth={1.75} />
                )}
                {isPro ? "Download .zip" : "Get the ZIP"}
              </button>
            </div>
          )}

          {/* File list */}
          <div className="border border-hair rounded-xl overflow-hidden divide-y divide-hair ">
            {entries.map((entry) => (
              <div
                key={entry.name}
                className={[
                  "flex items-center gap-3 px-4 py-3 bg-white transition-colors group",
                  !entry.isDir ? "hover:bg-paper " : "",
                ].join(" ")}
              >
                {entry.isDir ? (
                  <Folder
                    size={16}
                    className="text-ink shrink-0"
                    strokeWidth={1.5}
                  />
                ) : (
                  <FileText
                    size={16}
                    className="text-grey shrink-0"
                    strokeWidth={1.5}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink truncate">
                    {entry.name}
                  </p>
                  {!entry.isDir && (
                    <p className="text-xs text-grey ">
                      {formatBytes(entry.size)}
                    </p>
                  )}
                </div>
                {!entry.isDir && entry.blob && (
                  <button
                    onClick={() => downloadSingle(entry)}
                    className="opacity-0 group-hover:opacity-100 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-ink border border-ink rounded-md hover:bg-lime/50 transition-all"
                    aria-label={`Download ${basename(entry.name)}`}
                  >
                    <Download size={11} strokeWidth={1.5} />
                    Download
                  </button>
                )}
              </div>
            ))}
          </div>

          <p className="text-xs text-grey text-center">
            Folder structure is preserved exactly as inside the IPA.
          </p>
        </div>
      )}

      {/* CTA links (idle / error) */}
      {(uiState === "idle" || uiState === "error") && (
        <div className="mt-6 flex flex-wrap gap-3 justify-center text-xs text-grey ">
          <span className="flex items-center gap-1">
            Need to open an Android APK?{" "}
            <Link
              href="/tools/apk-extractor"
              className="text-ink hover:underline inline-flex items-center gap-0.5"
            >
              APK Extractor <ChevronRight size={10} />
            </Link>
          </span>
          <span className="flex items-center gap-1">
            Need to open a RAR archive?{" "}
            <Link
              href="/tools/unrar"
              className="text-ink hover:underline inline-flex items-center gap-0.5"
            >
              Open RAR Online <ChevronRight size={10} />
            </Link>
          </span>
          <span className="flex items-center gap-1">
            Need to open a .7z file?{" "}
            <Link
              href="/tools/open-7z"
              className="text-ink hover:underline inline-flex items-center gap-0.5"
            >
              Open 7z Online <ChevronRight size={10} />
            </Link>
          </span>
        </div>
      )}

      <FreeSignupAdBar tool="ipa-extractor" />

      {/* Bulk ZIP download is Pro */}
      <ProUpsellModal
        open={zipUpsellOpen}
        onClose={() => setZipUpsellOpen(false)}
        trigger="zip"
      />

      {/* Moment-of-value upsell */}
      <ProUpsellModal
        open={successUpsellOpen}
        onClose={() => setSuccessUpsellOpen(false)}
        trigger="success"
      />
    </div>
  );
}
