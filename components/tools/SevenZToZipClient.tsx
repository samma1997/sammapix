"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  FolderArchive,
  Download,
  FileText,
  Lock,
  AlertCircle,
  RotateCcw,
  Loader2,
  CheckCircle2,
  Zap,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useSession } from "next-auth/react";
import { useQueryParams } from "@/lib/use-query-params";
import { trackEvent } from "@/lib/analytics";
import {
  incrementDownloadCount,
  shouldShowSuccessUpsell,
  markSuccessUpsellShown,
} from "@/lib/success-upsell";
import ProUpsellModal from "@/components/ui/ProUpsellModal";
import FreeSignupAdBar from "@/components/ads/FreeSignupAdBar";

// ── Constants ─────────────────────────────────────────────────────────────────

const MAX_BYTES_FREE = 200 * 1024 * 1024; // 200 MB
const ACCEPT = ".7z,application/x-7z-compressed";
const POLL_INTERVAL_MS = 3000;
const POLL_MAX_MS = 5 * 60 * 1000;

// ── Types ─────────────────────────────────────────────────────────────────────

interface SevenZEntry {
  name: string;
  size: number;
  buffer?: ArrayBuffer;
  status: "pending" | "ready" | "error";
}

type UIState =
  | "idle"
  | "loading"
  | "listing"
  | "filelist_gate"
  | "awaiting_payment"
  | "extracting"
  | "needs_password"
  | "building_zip"
  | "done"
  | "error";

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function basename(path: string): string {
  return path.replace(/\\/g, "/").split("/").pop() ?? path;
}

function totalBytes(entries: SevenZEntry[]): number {
  return entries.reduce((sum, e) => sum + e.size, 0);
}

// ── libarchive types (minimal, avoids bundling type issues) ──────────────────

interface LibArchiveFile {
  name: string;
  size: number;
  lastModified: number;
  extract(): Promise<File>;
}

interface LibArchiveObj {
  hasEncryptedData(): Promise<boolean>;
  usePassword(pwd: string): Promise<void>;
  getFilesArray(): Promise<Array<{ file: LibArchiveFile; path: string }>>;
  close(): Promise<void>;
}

// ── libarchive init (singleton, lazy) ────────────────────────────────────────

let archiveReady = false;

async function ensureArchiveInit(): Promise<void> {
  if (archiveReady) return;
  const { Archive } = await import("libarchive.js");
  Archive.init({ workerUrl: "/libarchive-worker.js" });
  archiveReady = true;
}

async function openArchive(file: File): Promise<LibArchiveObj> {
  await ensureArchiveInit();
  const { Archive } = await import("libarchive.js");
  return (await Archive.open(file)) as unknown as LibArchiveObj;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function SevenZToZipClient() {
  const { data: session } = useSession();
  const searchParams = useQueryParams();

  const isPro =
    (session?.user as { plan?: string } | undefined)?.plan === "pro";

  const [uiState, setUiState] = useState<UIState>("idle");
  const [archiveFile, setArchiveFile] = useState<File | null>(null);
  const [entries, setEntries] = useState<SevenZEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [password, setPassword] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipName, setZipName] = useState("archive.zip");
  const [pollTimedOut, setPollTimedOut] = useState(false);
  const [successUpsellOpen, setSuccessUpsellOpen] = useState(false);
  const [guestEmail, setGuestEmail] = useState<string>("");

  const cancelRef = useRef(false);
  const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollStartRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Cleanup ───────────────────────────────────────────────────────────────

  const stopPolling = useCallback(() => {
    if (pollTimerRef.current) {
      clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  const cancelExtraction = useCallback(() => {
    cancelRef.current = true;
  }, []);

  useEffect(() => {
    return () => {
      cancelExtraction();
      stopPolling();
    };
  }, [cancelExtraction, stopPolling]);

  // ── Handle ?daypass=active redirect fallback ─────────────────────────────

  useEffect(() => {
    if (searchParams?.get("daypass") === "active") {
      setUiState("idle");
      setErrorMsg("");
    }
  }, [searchParams]);

  const justUnlockedViaRedirect =
    searchParams?.get("daypass") === "active" && uiState === "idle";

  // ── Build ZIP from extracted entries ──────────────────────────────────────

  const buildZip = useCallback(
    async (extractedEntries: SevenZEntry[], sourceFile: File) => {
      setUiState("building_zip");
      try {
        const zip = new JSZip();
        for (const entry of extractedEntries) {
          if (entry.buffer) {
            zip.file(entry.name, entry.buffer);
          }
        }
        const blob = await zip.generateAsync({
          type: "blob",
          compression: "DEFLATE",
          compressionOptions: { level: 6 },
        });
        const name = sourceFile.name.replace(/\.7z$/i, ".zip");
        setZipBlob(blob);
        setZipName(name);
        setUiState("done");
        trackEvent("7z_to_zip_done", { files: extractedEntries.length });

        // Moment-of-value upsell
        const dlCount = incrementDownloadCount();
        if (shouldShowSuccessUpsell(isPro, dlCount)) {
          markSuccessUpsellShown();
          setSuccessUpsellOpen(true);
        }
      } catch {
        setErrorMsg("Failed to build ZIP archive. Please try again.");
        setUiState("error");
      }
    },
    [isPro]
  );

  // ── Full extraction via libarchive.js ────────────────────────────────────

  const startExtraction = useCallback(
    async (file: File, pwd?: string) => {
      cancelRef.current = false;
      setUiState("loading");
      setProgress(0);
      setEntries([]);
      setErrorMsg("");
      setZipBlob(null);

      let archive: LibArchiveObj | null = null;

      try {
        archive = await openArchive(file);

        const isEncrypted = await archive.hasEncryptedData();
        if (isEncrypted) {
          if (!pwd) {
            await archive.close();
            setUiState("needs_password");
            return;
          }
          await archive.usePassword(pwd);
        }

        setUiState("extracting");

        const filesArray = await archive.getFilesArray();

        if (cancelRef.current) {
          await archive.close();
          return;
        }

        const total = filesArray.length;
        if (total === 0) {
          await archive.close();
          setErrorMsg("No files found in the archive.");
          setUiState("error");
          return;
        }

        const entryName = (f: LibArchiveFile, path: string): string => {
          const dir = path && path !== "/" ? path : "";
          const base = f.name;
          if (dir && !dir.endsWith("/")) return `${dir}/${base}`;
          return `${dir}${base}`;
        };

        // Filter directories (size 0, name ends with /)
        const fileEntries = filesArray.filter(
          ({ file: f, path }) =>
            !(entryName(f, path).endsWith("/") && f.size === 0)
        );
        const filteredTotal = fileEntries.length;

        if (filteredTotal === 0) {
          await archive.close();
          setErrorMsg("No files found in the archive.");
          setUiState("error");
          return;
        }

        const initial: SevenZEntry[] = fileEntries.map(({ file: f, path }) => ({
          name: entryName(f, path),
          size: f.size,
          status: "pending",
        }));
        setEntries([...initial]);
        trackEvent("7z_to_zip_extracting", { files: filteredTotal });

        const extracted: SevenZEntry[] = [...initial];
        for (let i = 0; i < filteredTotal; i++) {
          if (cancelRef.current) {
            await archive.close();
            return;
          }
          const { file: libFile, path } = fileEntries[i];
          const name = entryName(libFile, path);
          try {
            const extractedFile: File = await libFile.extract();
            const buf = await extractedFile.arrayBuffer();
            extracted[i] = { name, size: buf.byteLength, buffer: buf, status: "ready" };
          } catch {
            extracted[i] = { ...extracted[i], status: "error" };
          }
          setEntries([...extracted]);
          setProgress(Math.round(((i + 1) / filteredTotal) * 100));
        }

        await archive.close();

        if (cancelRef.current) return;

        const ready = extracted.filter((e) => e.status === "ready" && e.buffer);
        buildZip(ready, file);
      } catch (err: unknown) {
        try { await archive?.close(); } catch { /* ignore */ }
        if (cancelRef.current) return;

        const msg = err instanceof Error ? err.message : "Extraction failed.";
        if (
          msg.toLowerCase().includes("password") ||
          msg.toLowerCase().includes("encrypted") ||
          msg.toLowerCase().includes("wrong")
        ) {
          setUiState("needs_password");
        } else {
          setErrorMsg(
            msg ||
              "This 7Z could not be extracted. It may be corrupted or use an unsupported compression method."
          );
          setUiState("error");
        }
      }
    },
    [buildZip]
  );

  // ── List-only pass (gate preview) ────────────────────────────────────────

  const startListOnly = useCallback(
    async (file: File, pwd?: string) => {
      cancelRef.current = false;
      setUiState("loading");
      setProgress(0);
      setEntries([]);
      setErrorMsg("");

      let archive: LibArchiveObj | null = null;

      try {
        archive = await openArchive(file);

        const isEncrypted = await archive.hasEncryptedData();
        if (isEncrypted) {
          if (!pwd) {
            await archive.close();
            setUiState("needs_password");
            return;
          }
          await archive.usePassword(pwd);
        }

        setUiState("listing");

        const filesArray = await archive.getFilesArray();
        await archive.close();

        if (cancelRef.current) return;

        const buildName = (f: LibArchiveFile, path: string): string => {
          const dir = path && path !== "/" ? path : "";
          if (dir && !dir.endsWith("/")) return `${dir}/${f.name}`;
          return `${dir}${f.name}`;
        };

        const list: SevenZEntry[] = filesArray
          .filter(({ file: f, path }) => {
            const n = buildName(f, path);
            return !(n.endsWith("/") && f.size === 0);
          })
          .map(({ file: f, path }) => ({
            name: buildName(f, path),
            size: f.size,
            status: "pending",
          }));

        setEntries(list);
        setUiState("filelist_gate");
      } catch (err: unknown) {
        try { await archive?.close(); } catch { /* ignore */ }
        if (cancelRef.current) return;
        const msg = err instanceof Error ? err.message : "Could not read archive.";
        if (
          msg.toLowerCase().includes("password") ||
          msg.toLowerCase().includes("encrypted")
        ) {
          setUiState("needs_password");
        } else {
          setErrorMsg(msg);
          setUiState("error");
        }
      }
    },
    []
  );

  // ── File selection ────────────────────────────────────────────────────────

  const handleFile = useCallback(
    (file: File) => {
      const lname = file.name.toLowerCase();

      if (/\.7z\.\d{3}$/.test(lname)) {
        setErrorMsg(
          "Multi-volume archives (.7z.001, .7z.002) are not supported in-browser. " +
            "Reassemble all parts and use 7-Zip on desktop."
        );
        setUiState("error");
        return;
      }

      if (!lname.endsWith(".7z")) {
        setErrorMsg("Please select a valid .7z file.");
        setUiState("error");
        return;
      }

      setArchiveFile(file);
      setPassword("");
      setPasswordInput("");
      setZipBlob(null);

      const testGate =
        typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).get("gate") === "test";
      const limitBytes = testGate ? 1024 * 1024 : MAX_BYTES_FREE;

      if (file.size > limitBytes && !isPro) {
        startListOnly(file);
        trackEvent("7z_to_zip_gate_shown", {
          size_mb: Math.round(file.size / 1024 / 1024),
        });
        return;
      }

      startExtraction(file);
    },
    [isPro, startExtraction, startListOnly]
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

  // ── Password retry ────────────────────────────────────────────────────────

  const handlePasswordSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!archiveFile || !passwordInput.trim()) return;
      const pwd = passwordInput.trim();
      setPassword(pwd);
      startExtraction(archiveFile, pwd);
    },
    [archiveFile, passwordInput, startExtraction]
  );

  // ── Day Pass polling ──────────────────────────────────────────────────────

  const startPolling = useCallback(
    (file: File, sessionId: string, pwd?: string) => {
      stopPolling();
      setPollTimedOut(false);
      pollStartRef.current = Date.now();

      pollTimerRef.current = setInterval(async () => {
        if (Date.now() - pollStartRef.current > POLL_MAX_MS) {
          stopPolling();
          setPollTimedOut(true);
          return;
        }

        try {
          const res = await fetch(
            `/api/day-pass/checkout-status?session_id=${encodeURIComponent(sessionId)}`
          );
          if (!res.ok) return;

          const data = (await res.json()) as { paid: boolean; email?: string };
          if (data.paid) {
            stopPolling();
            if (data.email) setGuestEmail(data.email);
            trackEvent("7z_to_zip_daypass_unlocked");
            startExtraction(file, pwd);
          }
        } catch {
          // network hiccup — keep polling
        }
      }, POLL_INTERVAL_MS);
    },
    [stopPolling, startExtraction]
  );

  const handleUnlockClick = useCallback(async () => {
    if (!archiveFile) return;
    trackEvent("7z_to_zip_daypass_checkout_start");

    try {
      const res = await fetch("/api/checkout/day-pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "/tools/7z-to-zip" }),
      });

      if (res.status === 409) {
        startExtraction(archiveFile, password || undefined);
        return;
      }

      if (!res.ok) {
        const body = (await res.json()) as { error?: string };
        setErrorMsg(body.error ?? "Could not start checkout. Please try again.");
        setUiState("error");
        return;
      }

      const { url, sessionId } = (await res.json()) as {
        url: string;
        sessionId: string;
      };

      const popup = window.open(url, "_blank", "width=520,height=720,noopener,noreferrer");
      if (popup) {
        setUiState("awaiting_payment");
        startPolling(archiveFile, sessionId, password || undefined);
      } else {
        window.location.href = url;
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setUiState("filelist_gate");
    }
  }, [archiveFile, password, startExtraction, startPolling]);

  // ── Download ──────────────────────────────────────────────────────────────

  const handleDownload = useCallback(() => {
    if (!zipBlob) return;
    saveAs(zipBlob, zipName);
    trackEvent("7z_to_zip_download", { name: zipName });
  }, [zipBlob, zipName]);

  // ── Reset ─────────────────────────────────────────────────────────────────

  const handleReset = useCallback(() => {
    cancelExtraction();
    stopPolling();
    setUiState("idle");
    setArchiveFile(null);
    setEntries([]);
    setProgress(0);
    setErrorMsg("");
    setPassword("");
    setPasswordInput("");
    setZipBlob(null);
    setPollTimedOut(false);
  }, [cancelExtraction, stopPolling]);

  // ── Render helpers ────────────────────────────────────────────────────────

  const readyEntries = entries.filter((e) => e.status === "ready");
  const fileSizeMB = archiveFile
    ? (archiveFile.size / 1024 / 1024).toFixed(0)
    : "0";
  const totalUnpackedMB = (totalBytes(entries) / 1024 / 1024).toFixed(1);

  // ── JSX ───────────────────────────────────────────────────────────────────

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-16">

      {/* Banner: popup-blocked redirect fallback */}
      {justUnlockedViaRedirect && (
        <div className="mb-4 flex items-start gap-3 px-4 py-3 bg-lime/50 border border-ink rounded-xl">
          <CheckCircle2
            size={18}
            className="text-ink shrink-0 mt-0.5"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-sm font-medium text-ink ">
              You are unlocked for 24 hours!
            </p>
            <p className="text-xs text-ink mt-0.5">
              Drop your .7z file again below to convert it.
            </p>
          </div>
        </div>
      )}

      {/* IDLE: dropzone */}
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
          aria-label="Drop a .7z file or click to select"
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
            Drop a .7z file here
          </p>
          <p className="text-sm text-grey mb-4">
            or click to select from your computer
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-grey ">
            <Lock size={11} />
            Files never leave your device. 100% in-browser
          </span>
          <p className="text-xs text-grey mt-1">
            7z archives, password-protected · Free up to 200 MB
          </p>
        </div>
      )}

      {/* LOADING / LISTING / EXTRACTING / BUILDING_ZIP */}
      {(uiState === "loading" ||
        uiState === "listing" ||
        uiState === "extracting" ||
        uiState === "building_zip") && (
        <div className="border border-hair rounded-2xl p-8 text-center">
          <Loader2
            className="mx-auto mb-4 text-ink animate-spin"
            size={36}
            strokeWidth={1.5}
          />
          <p className="text-sm font-medium text-ink mb-2">
            {uiState === "loading"
              ? "Reading file..."
              : uiState === "listing"
              ? "Scanning archive..."
              : uiState === "building_zip"
              ? "Building ZIP..."
              : `Extracting files ${progress}%`}
          </p>
          {uiState === "extracting" && (
            <>
              <div className="w-full bg-paper rounded-full h-1.5 overflow-hidden mt-4">
                <div
                  className="h-full bg-lime transition-all duration-200 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {entries.length > 0 && (
                <p className="text-xs text-grey mt-2">
                  {readyEntries.length} / {entries.length} files extracted
                </p>
              )}
            </>
          )}
        </div>
      )}

      {/* FILELIST GATE */}
      {uiState === "filelist_gate" && archiveFile && (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 px-4 py-3 bg-lime/50 border border-ink rounded-xl">
            <CheckCircle2
              size={16}
              className="text-ink shrink-0"
              strokeWidth={1.5}
            />
            <p className="text-sm text-ink ">
              <span className="font-semibold">
                Found {entries.length} file{entries.length !== 1 ? "s" : ""} inside
              </span>{" "}
              ({totalUnpackedMB} MB unpacked) — archive is intact
            </p>
          </div>

          <div className="border border-hair rounded-xl overflow-hidden divide-y divide-hair ">
            {entries.slice(0, 8).map((entry) => (
              <div
                key={entry.name}
                className="flex items-center gap-3 px-4 py-3 bg-white "
              >
                <FileText size={15} className="text-grey shrink-0" strokeWidth={1.5} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink truncate">
                    {basename(entry.name)}
                  </p>
                  <p className="text-xs text-grey ">
                    {formatBytes(entry.size)}
                  </p>
                </div>
              </div>
            ))}
            {entries.length > 8 && (
              <div className="px-4 py-2.5 bg-paper text-xs text-grey ">
                + {entries.length - 8} more file{entries.length - 8 !== 1 ? "s" : ""}
              </div>
            )}
          </div>

          <div className="border border-ink bg-lime/50 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-lime/50 flex items-center justify-center shrink-0">
                <FolderArchive size={16} className="text-ink" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-ink mb-0.5">
                  This archive is {fileSizeMB} MB, over the 200 MB free limit
                </p>
                <p className="text-xs text-grey mb-4">
                  Unlock extraction and ZIP conversion instantly. One pass, all tools, 24 hours.
                </p>
                <button
                  onClick={handleUnlockClick}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-ink hover:bg-ink/85 active:scale-[0.98] text-white rounded-xl transition-all shadow-sm"
                >
                  <Zap size={15} strokeWidth={2} />
                  Unlock &amp; convert for $2.99
                </button>
                <p className="text-xs text-grey mt-2">
                  24-hour Day Pass · No subscription · Instant unlock
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleReset}
              className="text-xs text-grey hover:text-grey transition-colors"
            >
              Choose a different file
            </button>
          </div>
        </div>
      )}

      {/* AWAITING PAYMENT */}
      {uiState === "awaiting_payment" && archiveFile && (
        <div className="border border-hair rounded-2xl p-8 text-center space-y-4">
          {pollTimedOut ? (
            <>
              <AlertCircle size={32} className="mx-auto text-ink" strokeWidth={1.5} />
              <p className="text-sm font-medium text-ink ">
                Payment window timed out
              </p>
              <p className="text-xs text-grey ">
                If you completed the payment, drop the file again. Your pass is active.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => {
                    setPollTimedOut(false);
                    handleReset();
                  }}
                  className="px-4 py-2 text-sm font-medium border border-hair text-ink rounded-lg hover:bg-paper transition-colors"
                >
                  Drop file again
                </button>
                <button
                  onClick={handleUnlockClick}
                  className="px-4 py-2 text-sm font-medium bg-ink hover:bg-ink/85 text-white rounded-lg transition-colors"
                >
                  Try again
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="relative mx-auto w-10 h-10">
                <Loader2
                  className="absolute inset-0 text-ink animate-spin"
                  size={40}
                  strokeWidth={1.5}
                />
              </div>
              <p className="text-sm font-medium text-ink ">
                Waiting for payment...
              </p>
              <p className="text-xs text-grey ">
                Complete the checkout in the popup. Your file will convert automatically the moment the payment goes through.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs text-grey ">
                <ExternalLink size={11} strokeWidth={1.5} />
                Popup not showing?{" "}
                <button
                  onClick={handleUnlockClick}
                  className="text-ink hover:underline"
                >
                  Open checkout again
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* PASSWORD PROMPT */}
      {uiState === "needs_password" && (
        <div className="border border-hair rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-4">
            <Lock size={18} className="text-ink" strokeWidth={1.5} />
            <p className="text-sm font-medium text-ink ">
              This 7Z archive is password-protected
            </p>
          </div>
          <form onSubmit={handlePasswordSubmit} className="flex gap-2">
            <input
              type="password"
              placeholder="Enter password..."
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              autoFocus
              className="flex-1 text-sm px-3 py-2 rounded-lg border border-ink bg-white text-ink placeholder:text-grey focus:outline-none focus:border-ink"
            />
            <button
              type="submit"
              disabled={!passwordInput.trim()}
              className="px-4 py-2 text-sm font-medium bg-ink hover:bg-ink/85 text-white rounded-lg transition-colors disabled:opacity-40"
            >
              Convert
            </button>
          </form>
          <button
            onClick={handleReset}
            className="mt-3 text-xs text-grey hover:text-grey transition-colors"
          >
            Cancel
          </button>
        </div>
      )}

      {/* ERROR */}
      {uiState === "error" && (
        <div className="border border-[#B42318] bg-white rounded-2xl p-6 flex flex-col items-center text-center gap-3">
          <AlertCircle size={28} className="text-[#B42318]" strokeWidth={1.5} />
          <p className="text-sm font-medium text-ink ">
            {errorMsg || "Conversion failed"}
          </p>
          <p className="text-xs text-grey ">
            Multi-volume archives (.7z.001, .7z.002) are not supported. For split archives, reassemble them first with 7-Zip on desktop.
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

      {/* DONE */}
      {uiState === "done" && archiveFile && (
        <div className="space-y-4">
          {/* Success header */}
          <div className="flex items-center gap-2.5 px-4 py-3 bg-lime/50 border border-ink rounded-xl">
            <CheckCircle2
              size={16}
              className="text-ink shrink-0"
              strokeWidth={1.5}
            />
            <p className="text-sm text-ink ">
              <span className="font-semibold">
                {entries.length} file{entries.length !== 1 ? "s" : ""} converted
              </span>{" "}
              from 7Z to ZIP — ready to download
            </p>
          </div>

          {/* Guest post-unlock note */}
          {guestEmail && !session?.user?.email && (
            <div className="flex items-start gap-2 px-3 py-2.5 bg-lime/50 border border-ink rounded-xl">
              <Zap size={13} className="text-ink shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="text-xs text-ink ">
                Your 24-hour pass is active.{" "}
                <a
                  href={`/auth/signin?callbackUrl=/tools/7z-to-zip`}
                  className="font-medium underline underline-offset-2 hover:opacity-80 transition-opacity"
                >
                  Sign in with {guestEmail}
                </a>{" "}
                to use it across all tools.
              </p>
            </div>
          )}

          {/* Privacy note */}
          <div className="flex items-center gap-2 px-3 py-2 bg-paper rounded-lg">
            <Lock size={13} className="text-ink shrink-0" strokeWidth={1.5} />
            <p className="text-xs text-grey ">
              Converted entirely in your browser. Files were never uploaded.
            </p>
          </div>

          {/* Primary download CTA */}
          <div className="flex items-center gap-3 px-4 py-4 bg-white border border-hair rounded-xl">
            <div className="w-10 h-10 rounded-lg bg-lime/50 flex items-center justify-center shrink-0">
              <FolderArchive size={18} className="text-ink" strokeWidth={1.75} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink truncate">
                {zipName}
              </p>
              <p className="text-xs text-grey ">
                {entries.length} file{entries.length !== 1 ? "s" : ""} inside &middot; opens natively on any OS
              </p>
            </div>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-ink hover:bg-ink/85 active:scale-[0.98] text-white rounded-xl transition-all shadow-sm shrink-0"
            >
              <Download size={14} strokeWidth={2} />
              Download ZIP
            </button>
          </div>

          {/* File list preview */}
          <div className="border border-hair rounded-xl overflow-hidden divide-y divide-hair ">
            {entries.slice(0, 10).map((entry) => (
              <div
                key={entry.name}
                className="flex items-center gap-3 px-4 py-2.5 bg-white "
              >
                <FileText size={14} className="text-grey shrink-0" strokeWidth={1.5} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-ink truncate">
                    {entry.name}
                  </p>
                </div>
                <span className="text-xs text-grey shrink-0">
                  {formatBytes(entry.size)}
                </span>
              </div>
            ))}
            {entries.length > 10 && (
              <div className="px-4 py-2 bg-paper text-xs text-grey ">
                + {entries.length - 10} more file{entries.length - 10 !== 1 ? "s" : ""}
              </div>
            )}
          </div>

          {/* Convert another */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-grey hover:text-ink border border-hair rounded-lg transition-colors"
            >
              <RotateCcw size={11} strokeWidth={1.5} />
              Convert another
            </button>
            <p className="text-xs text-grey ">
              Multi-volume archives (.7z.001) are not supported.
            </p>
          </div>
        </div>
      )}

      {/* CTA links (idle/error) */}
      {(uiState === "idle" || uiState === "error") && (
        <div className="mt-6 flex flex-wrap gap-3 justify-center text-xs text-grey ">
          <span className="flex items-center gap-1">
            Need to open 7Z and download files individually?{" "}
            <a
              href="/tools/open-7z"
              className="text-ink hover:underline inline-flex items-center gap-0.5"
            >
              Open 7Z Online <ChevronRight size={10} />
            </a>
          </span>
          <span className="flex items-center gap-1">
            Have a RAR archive instead?{" "}
            <a
              href="/tools/rar-to-zip"
              className="text-ink hover:underline inline-flex items-center gap-0.5"
            >
              RAR to ZIP <ChevronRight size={10} />
            </a>
          </span>
        </div>
      )}

      <FreeSignupAdBar tool="7z-to-zip" />

      {/* Moment-of-value upsell */}
      <ProUpsellModal
        open={successUpsellOpen}
        onClose={() => setSuccessUpsellOpen(false)}
        trigger="success"
      />
    </div>
  );
}
