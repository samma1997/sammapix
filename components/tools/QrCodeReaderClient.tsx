"use client";

import React, { useState, useCallback, useRef } from "react";
import {
  Copy,
  CheckCircle2,
  AlertCircle,
  FileImage,
  RotateCcw,
  ExternalLink,
  ScanLine,
  Camera,
  CameraOff,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

// ── Constants ─────────────────────────────────────────────────────────────────

const ACCEPT = "image/png,image/jpeg,image/webp,image/gif,image/bmp,image/*";
const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

type UIState = "idle" | "decoding" | "done" | "error";
type Tab = "upload" | "camera";

// ── Helpers ───────────────────────────────────────────────────────────────────

function isValidUrl(str: string): boolean {
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function classifyContent(data: string): string {
  if (isValidUrl(data)) return "URL";
  if (data.startsWith("WIFI:")) return "Wi-Fi";
  if (data.startsWith("mailto:")) return "Email";
  if (data.startsWith("BEGIN:VCARD")) return "Contact";
  if (data.startsWith("BEGIN:VEVENT")) return "Event";
  if (data.startsWith("tel:")) return "Phone";
  if (data.startsWith("sms:")) return "SMS";
  if (data.startsWith("geo:")) return "Location";
  return "Text";
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function QrCodeReaderClient() {
  const [tab, setTab] = useState<Tab>("upload");

  // Upload state
  const [uiState, setUiState] = useState<UIState>("idle");
  const [result, setResult] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [copied, setCopied] = useState(false);

  // Camera state
  const [cameraState, setCameraState] = useState<"idle" | "active" | "denied" | "scanning">("idle");
  const [cameraResult, setCameraResult] = useState<string>("");
  const [cameraCopied, setCameraCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // ── Decode via canvas + jsQR ───────────────────────────────────────────────

  const decodeFromFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/") && !file.name.match(/\.(png|jpe?g|webp|gif|bmp)$/i)) {
      setUiState("error");
      setErrorMsg("Please upload a valid image file (PNG, JPG, WebP, GIF, BMP).");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setUiState("error");
      setErrorMsg("File too large. Maximum size is 20 MB.");
      return;
    }

    setFileName(file.name);
    setUiState("decoding");
    setResult("");
    setErrorMsg("");

    trackEvent("tool_used", { tool_name: "qr-code-reader" });

    const objectUrl = URL.createObjectURL(file);

    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Could not load image."));
        img.src = objectUrl;
      });

      // Offscreen canvas (robust: avoids display:none getImageData quirks)
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas context not available.");
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const jsQR = (await import("jsqr")).default;
      const qrResult = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "attemptBoth",
      });

      if (qrResult) {
        setResult(qrResult.data);
        setUiState("done");
      } else {
        setUiState("error");
        setErrorMsg("No QR code found in this image. Make sure the QR is clear and well-lit.");
      }
    } catch (err) {
      setUiState("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to decode image.");
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }, []);

  // ── File input handlers ───────────────────────────────────────────────────

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) decodeFromFile(file);
    e.target.value = "";
  };

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) decodeFromFile(file);
    },
    [decodeFromFile]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  const handleDragLeave = () => setIsDragOver(false);

  // ── Copy result ───────────────────────────────────────────────────────────

  const copyResult = async (text: string, setCopiedFn: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedFn(true);
    setTimeout(() => setCopiedFn(false), 2000);
    trackEvent("qr_result_copied", { tool_name: "qr-code-reader" });
  };

  // ── Reset ────────────────────────────────────────────────────────────────

  const reset = () => {
    setUiState("idle");
    setResult("");
    setErrorMsg("");
    setFileName("");
    setCopied(false);
  };

  // ── Camera scan ───────────────────────────────────────────────────────────

  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraState("idle");
  }, []);

  const startCamera = useCallback(async () => {
    setCameraResult("");
    setCameraState("active");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) { stopCamera(); return; }
      video.srcObject = stream;
      await video.play();

      setCameraState("scanning");
      trackEvent("tool_used", { tool_name: "qr-code-reader", mode: "camera" });

      const scanCanvas = document.createElement("canvas");
      const scanFrame = async () => {
        if (!video || video.paused || video.ended) return;
        if (!video.videoWidth || !video.videoHeight) {
          rafRef.current = requestAnimationFrame(scanFrame);
          return;
        }
        scanCanvas.width = video.videoWidth;
        scanCanvas.height = video.videoHeight;
        const ctx = scanCanvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(video, 0, 0);
        const imageData = ctx.getImageData(0, 0, scanCanvas.width, scanCanvas.height);
        const jsQR = (await import("jsqr")).default;
        const found = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "attemptBoth",
        });
        if (found) {
          setCameraResult(found.data);
          stopCamera();
          return;
        }
        rafRef.current = requestAnimationFrame(scanFrame);
      };
      rafRef.current = requestAnimationFrame(scanFrame);
    } catch (err) {
      const isDenied =
        err instanceof DOMException &&
        (err.name === "NotAllowedError" || err.name === "PermissionDeniedError");
      setCameraState(isDenied ? "denied" : "idle");
      streamRef.current = null;
    }
  }, [stopCamera]);

  // ── Render ────────────────────────────────────────────────────────────────

  const contentType = result ? classifyContent(result) : "";

  return (
    <section className="pt-6 pb-4 px-4 sm:px-6">

      <div className="max-w-2xl mx-auto">

        {/* Tab bar */}
        <div className="flex gap-1 p-1 bg-paper rounded-lg mb-6 w-full sm:w-auto sm:inline-flex">
          <button
            type="button"
            onClick={() => { setTab("upload"); stopCamera(); }}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              tab === "upload"
                ? "bg-white text-ink shadow-sm"
                : "text-grey hover:text-ink"
            }`}
          >
            <FileImage className="h-3.5 w-3.5" strokeWidth={1.5} />
            Upload Image
          </button>
          <button
            type="button"
            onClick={() => { setTab("camera"); reset(); }}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              tab === "camera"
                ? "bg-white text-ink shadow-sm"
                : "text-grey hover:text-ink"
            }`}
          >
            <Camera className="h-3.5 w-3.5" strokeWidth={1.5} />
            Scan with Camera
          </button>
        </div>

        {/* ─────────────── UPLOAD TAB ─────────────── */}
        {tab === "upload" && (
          <div className="space-y-4">

            {/* Drop zone */}
            {uiState === "idle" && (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
                  isDragOver
                    ? "border-ink bg-lime/50"
                    : "border-hair bg-white hover:border-ink"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={ACCEPT}
                  onChange={handleFilePick}
                  className="hidden"
                />
                <ScanLine
                  className="mx-auto h-10 w-10 text-grey/70 mb-3"
                  strokeWidth={1.5}
                />
                <p className="text-sm font-medium text-ink mb-1">
                  Drop a QR code image here or click to browse
                </p>
                <p className="text-xs text-grey">
                  PNG, JPG, WebP, GIF, BMP &middot; Up to 20 MB &middot; No upload, 100% in-browser
                </p>
              </div>
            )}

            {/* Decoding spinner */}
            {uiState === "decoding" && (
              <div className="flex items-center justify-center gap-3 py-16">
                <div className="w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-grey">Scanning for QR code…</p>
              </div>
            )}

            {/* Result */}
            {uiState === "done" && result && (
              <div className="space-y-4">
                {/* File row */}
                <div className="flex items-center gap-3 px-3 py-2.5 bg-white border border-hair rounded-xl">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" strokeWidth={2} />
                  <span className="flex-1 text-xs text-ink truncate font-medium">
                    {fileName}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-lime/50 text-ink shrink-0">
                    {contentType}
                  </span>
                </div>

                {/* Result box */}
                <div className="bg-white border border-hair rounded-xl p-4 space-y-3">
                  <p className="text-xs font-semibold text-grey uppercase tracking-wide">
                    Decoded content
                  </p>
                  <div className="bg-paper rounded-lg p-3">
                    <p className="text-sm text-ink break-all leading-relaxed font-mono">
                      {result}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyResult(result, setCopied)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      copied
                        ? "bg-emerald-500 text-white"
                        : "bg-ink text-white hover:bg-ink/85"
                    }`}
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.5} />
                        Copy content
                      </>
                    )}
                  </button>

                  {isValidUrl(result) && (
                    <a
                      href={result}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-ink text-ink hover:bg-lime/50 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                      Open URL
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={reset}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-grey hover:text-ink border border-hair hover:border-ink transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Scan another
                  </button>
                </div>

                <p className="text-[11px] text-grey/70 border-t border-[#F0F0F0] pt-3">
                  Your image was decoded entirely in your browser — nothing was sent to any server.
                </p>
              </div>
            )}

            {/* Error */}
            {uiState === "error" && (
              <div className="space-y-4">
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                  <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" strokeWidth={2} />
                  <div>
                    <p className="text-sm font-medium text-red-700">
                      {errorMsg}
                    </p>
                    {errorMsg.includes("No QR code") && (
                      <p className="text-xs text-red-600/80 mt-1">
                        Tip: screenshots work great — try cropping closer to the QR code.
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="flex items-center gap-1.5 text-sm text-grey hover:text-ink transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Try a different image
                </button>
              </div>
            )}
          </div>
        )}

        {/* ─────────────── CAMERA TAB ─────────────── */}
        {tab === "camera" && (
          <div className="space-y-4">

            {/* Camera idle */}
            {(cameraState === "idle" || cameraState === "denied") && !cameraResult && (
              <div className="text-center space-y-4">
                <div className="border-2 border-dashed border-hair rounded-xl p-12 bg-white">
                  {cameraState === "denied" ? (
                    <>
                      <CameraOff className="mx-auto h-10 w-10 text-red-400 mb-3" strokeWidth={1.5} />
                      <p className="text-sm font-medium text-ink mb-1">
                        Camera access denied
                      </p>
                      <p className="text-xs text-grey">
                        Please allow camera access in your browser settings, then try again.
                      </p>
                    </>
                  ) : (
                    <>
                      <Camera className="mx-auto h-10 w-10 text-grey/70 mb-3" strokeWidth={1.5} />
                      <p className="text-sm font-medium text-ink mb-1">
                        Point your camera at a QR code
                      </p>
                      <p className="text-xs text-grey">
                        Your browser will ask for camera permission. No video is ever sent to our servers.
                      </p>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={startCamera}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-ink hover:bg-ink/85 text-white font-semibold text-sm transition-colors"
                >
                  <Camera className="h-4 w-4" strokeWidth={2} />
                  {cameraState === "denied" ? "Try again" : "Start camera"}
                </button>
              </div>
            )}

            {/* Camera scanning */}
            {(cameraState === "active" || cameraState === "scanning") && (
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl bg-black aspect-video">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                    aria-label="Camera feed for QR scanning"
                  />
                  {/* Scanner crosshair overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-48 h-48 relative">
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-ink rounded-tl-sm" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ink rounded-tr-sm" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-ink rounded-bl-sm" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-ink rounded-br-sm" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-grey flex items-center gap-1.5">
                    <span className="inline-block w-2 h-2 rounded-full bg-ink animate-pulse" />
                    Scanning…
                  </p>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="text-xs text-grey hover:text-red-500 transition-colors flex items-center gap-1"
                  >
                    <CameraOff className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Stop
                  </button>
                </div>
              </div>
            )}

            {/* Camera result */}
            {cameraResult && cameraState === "idle" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 px-3 py-2.5 bg-white border border-hair rounded-xl">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" strokeWidth={2} />
                  <span className="text-xs text-ink font-medium flex-1">
                    QR code detected
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-lime/50 text-ink shrink-0">
                    {classifyContent(cameraResult)}
                  </span>
                </div>

                <div className="bg-white border border-hair rounded-xl p-4 space-y-3">
                  <p className="text-xs font-semibold text-grey uppercase tracking-wide">
                    Decoded content
                  </p>
                  <div className="bg-paper rounded-lg p-3">
                    <p className="text-sm text-ink break-all leading-relaxed font-mono">
                      {cameraResult}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyResult(cameraResult, setCameraCopied)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      cameraCopied
                        ? "bg-emerald-500 text-white"
                        : "bg-ink text-white hover:bg-ink/85"
                    }`}
                  >
                    {cameraCopied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.5} />
                        Copy content
                      </>
                    )}
                  </button>

                  {isValidUrl(cameraResult) && (
                    <a
                      href={cameraResult}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-ink text-ink hover:bg-lime/50 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                      Open URL
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => { setCameraResult(""); startCamera(); }}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-grey hover:text-ink border border-hair hover:border-ink transition-colors flex items-center gap-1.5"
                  >
                    <Camera className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Scan again
                  </button>
                </div>

                <p className="text-[11px] text-grey/70 border-t border-[#F0F0F0] pt-3">
                  Camera feed is processed locally — no video frames are ever uploaded.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
