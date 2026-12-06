"use client";

/**
 * OpenAiClient — view & convert Adobe Illustrator .ai files in the browser.
 *
 * Modern .ai files embed a PDF-compatible stream, so we render them with
 * pdf.js (loaded from /public as a native ESM build, webpackIgnore'd). The
 * first artboard is rasterised to a canvas and downloadable as PNG or JPG.
 * Files never leave the device.
 *
 * Per-file downloads are free. Bulk "Download all as ZIP" is the Pro / Day Pass
 * moment (same proven gate as the archive tools).
 */

import React, { useState, useCallback, useEffect, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Download, Trash2, Loader2, CheckCircle2, AlertCircle, X, FileImage } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { useSession } from "next-auth/react";
import ProUpsellModal, { type UpsellTrigger } from "@/components/ui/ProUpsellModal";
import { resolveFileLimit } from "@/lib/constants";

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const MAX_FILES_FREE = 50;
const MAX_FILES_PRO = 300;

type Status = "idle" | "processing" | "done" | "error";

interface AiFile {
  id: string;
  file: File;
  status: Status;
  pngBlob?: Blob;
  pngUrl?: string;
  width?: number;
  height?: number;
  pages?: number;
  error?: string;
}

let _c = 0;
const uid = () => `ai_${Date.now()}_${++_c}`;

function formatBytes(b: number): string {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(1)} MB`;
}

export default function OpenAiClient() {
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string })?.plan === "pro";
  const isAuthenticated = Boolean(session?.user);
  const maxFiles = resolveFileLimit({ isPro, isAuthenticated, freeCap: MAX_FILES_FREE, proCap: MAX_FILES_PRO });

  const [files, setFiles] = useState<AiFile[]>([]);
  const filesRef = useRef<AiFile[]>([]);
  useEffect(() => { filesRef.current = files; }, [files]);

  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellTrigger, setUpsellTrigger] = useState<UpsellTrigger>("zip");

  useEffect(() => {
    return () => { filesRef.current.forEach((f) => { if (f.pngUrl) URL.revokeObjectURL(f.pngUrl); }); };
  }, []);

  const renderAi = useCallback(async (af: AiFile) => {
    setFiles((prev) => prev.map((f) => (f.id === af.id ? { ...f, status: "processing" } : f)));
    try {
      const buf = await af.file.arrayBuffer();
      // pdfjs-dist v5 native ESM build from /public (webpackIgnore) — same as PdfToImage.
      const pdfjsUrl = "/pdf.min.mjs";
      const pdfjsLib = (await import(/* webpackIgnore: true */ pdfjsUrl)) as unknown as typeof import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      let pdfDoc;
      try {
        pdfDoc = await pdfjsLib.getDocument({ data: buf }).promise;
      } catch {
        throw new Error("This .ai file isn't PDF-compatible. Re-save it from Illustrator with 'Create PDF Compatible File' on.");
      }
      const page = await pdfDoc.getPage(1);
      const base = page.getViewport({ scale: 1 });
      const scale = Math.min(1600 / base.width, 1600 / base.height, 3);
      const viewport = page.getViewport({ scale: scale > 0 ? scale : 1 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable.");
      // White background (AI artboards can be transparent).
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, canvas, viewport }).promise;

      const blob: Blob = await new Promise((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Render failed"))), "image/png")
      );
      const url = URL.createObjectURL(blob);
      setFiles((prev) => prev.map((f) => (f.id === af.id
        ? { ...f, status: "done", pngBlob: blob, pngUrl: url, width: canvas.width, height: canvas.height, pages: pdfDoc.numPages }
        : f)));
      trackEvent("open_ai_rendered", { pages: pdfDoc.numPages });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Could not read this .ai file.";
      setFiles((prev) => prev.map((f) => (f.id === af.id ? { ...f, status: "error", error: msg } : f)));
      trackEvent("open_ai_error");
    }
  }, []);

  const onDrop = useCallback((accepted: File[]) => {
    const available = maxFiles - filesRef.current.length;
    const toAdd = accepted
      .filter((f) => /\.ai$/i.test(f.name) && f.size <= MAX_FILE_SIZE)
      .slice(0, Math.max(0, available));
    if (toAdd.length === 0) return;
    const newFiles: AiFile[] = toAdd.map((f) => ({ id: uid(), file: f, status: "idle" as const }));
    setFiles((prev) => [...prev, ...newFiles]);
    trackEvent("open_ai_added", { count: newFiles.length });
    newFiles.forEach((af) => renderAi(af));
  }, [maxFiles, renderAi]);

  const dz = useDropzone({
    onDrop,
    accept: { "application/illustrator": [".ai"], "application/postscript": [".ai"], "application/octet-stream": [".ai"] },
    multiple: true,
  });

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => {
      const f = prev.find((x) => x.id === id);
      if (f?.pngUrl) URL.revokeObjectURL(f.pngUrl);
      return prev.filter((x) => x.id !== id);
    });
  }, []);

  const clearAll = useCallback(() => {
    filesRef.current.forEach((f) => { if (f.pngUrl) URL.revokeObjectURL(f.pngUrl); });
    setFiles([]);
  }, []);

  const downloadOne = useCallback((af: AiFile, type: "png" | "jpg") => {
    if (!af.pngBlob) return;
    const base = af.file.name.replace(/\.ai$/i, "");
    if (type === "png") {
      const a = document.createElement("a");
      a.href = af.pngUrl!;
      a.download = `${base}.png`;
      a.click();
      trackEvent("open_ai_download_single", { type: "png" });
      return;
    }
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = af.width || img.width;
      c.height = af.height || img.height;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0);
      c.toBlob((b) => {
        if (!b) return;
        const u = URL.createObjectURL(b);
        const a = document.createElement("a");
        a.href = u;
        a.download = `${base}.jpg`;
        a.click();
        URL.revokeObjectURL(u);
        trackEvent("open_ai_download_single", { type: "jpg" });
      }, "image/jpeg", 0.92);
    };
    img.src = af.pngUrl!;
  }, []);

  const downloadZip = useCallback(async () => {
    const done = files.filter((f) => f.status === "done" && f.pngBlob);
    if (done.length === 0) return;
    if (!isPro) {
      trackEvent("open_ai_zip_gate", { count: done.length });
      setUpsellTrigger("zip");
      setShowUpsell(true);
      return;
    }
    const JSZip = (await import("jszip")).default;
    const { saveAs } = await import("file-saver");
    const zip = new JSZip();
    for (const f of done) zip.file(`${f.file.name.replace(/\.ai$/i, "")}.png`, f.pngBlob!);
    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, `sammapix-ai-${Date.now()}.zip`);
    trackEvent("open_ai_zip_downloaded", { count: done.length });
  }, [files, isPro]);

  const doneCount = files.filter((f) => f.status === "done").length;

  return (
    <>
      <ProUpsellModal open={showUpsell} onClose={() => setShowUpsell(false)} trigger={upsellTrigger} />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-8 sm:pb-10">
        <div
          {...dz.getRootProps()}
          className={cn(
            "border border-dashed rounded-xl text-center transition-colors cursor-pointer flex items-center justify-center",
            "border-[#E5E5E5] dark:border-[#333] bg-[#FAFAFA] dark:bg-[#1E1E1E] hover:border-[#6366F1] hover:bg-[#EEF2FF] dark:hover:bg-[#312E81]",
            dz.isDragActive && "border-[#6366F1] bg-[#EEF2FF] dark:bg-[#312E81]",
            files.length === 0 ? "min-h-[200px]" : "min-h-[90px]"
          )}
        >
          <input {...dz.getInputProps()} />
          <div className="flex flex-col items-center gap-2 py-6">
            <Upload className="h-6 w-6 text-[#6366F1]" strokeWidth={1.5} />
            <p className="text-sm font-medium text-[#171717] dark:text-[#E5E5E5]">
              {files.length === 0 ? "Drop .ai files here or click to choose" : `Add more (${maxFiles - files.length} left)`}
            </p>
            <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
              Illustrator files · up to {formatBytes(MAX_FILE_SIZE)} each · nothing is uploaded
            </p>
          </div>
        </div>

        {files.length > 0 && (
          <div className="flex items-center justify-between gap-3 mt-4 flex-wrap">
            <p className="text-sm text-[#171717] dark:text-[#E5E5E5]">
              {files.length} file{files.length > 1 ? "s" : ""}
              {doneCount > 0 && <span className="text-[#16A34A]"> · {doneCount} ready</span>}
            </p>
            <div className="flex items-center gap-2">
              {doneCount > 0 && (
                <button onClick={downloadZip} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
                  <Download className="h-4 w-4" strokeWidth={1.5} /> Download all ({doneCount}) ZIP
                </button>
              )}
              <button onClick={clearAll} className="inline-flex items-center gap-1.5 text-xs text-[#737373] dark:text-[#A3A3A3] hover:text-[#DC2626]">
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} /> Clear
              </button>
            </div>
          </div>
        )}

        {files.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {files.map((f) => (
              <div key={f.id} className="border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-xl overflow-hidden bg-white dark:bg-[#191919]">
                <div className="relative aspect-video bg-[#FAFAFA] dark:bg-[#1E1E1E] flex items-center justify-center">
                  {f.status === "done" && f.pngUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={f.pngUrl} alt={f.file.name} className="w-full h-full object-contain" />
                  ) : f.status === "error" ? (
                    <div className="flex flex-col items-center gap-1 px-4 text-center">
                      <AlertCircle className="h-5 w-5 text-[#DC2626]" strokeWidth={1.5} />
                      <p className="text-[11px] text-[#DC2626] leading-tight">{f.error}</p>
                    </div>
                  ) : (
                    <Loader2 className="h-5 w-5 animate-spin text-[#6366F1]" strokeWidth={1.5} />
                  )}
                  <button onClick={() => removeFile(f.id)} className="absolute top-1.5 right-1.5 bg-black/60 hover:bg-black/80 text-white rounded-full p-1" title="Remove">
                    <X className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#171717] dark:text-[#E5E5E5] truncate">{f.file.name}</p>
                    <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                      {f.status === "done"
                        ? `${f.width}×${f.height}${f.pages && f.pages > 1 ? ` · ${f.pages} artboards` : ""} · ${formatBytes(f.file.size)}`
                        : formatBytes(f.file.size)}
                    </p>
                  </div>
                  {f.status === "done" && (
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button onClick={() => downloadOne(f, "png")} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium bg-[#171717] text-white dark:bg-[#E5E5E5] dark:text-[#171717] hover:opacity-90">
                        <Download className="h-3 w-3" strokeWidth={2} /> PNG
                      </button>
                      <button onClick={() => downloadOne(f, "jpg")} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#171717] dark:text-[#E5E5E5] hover:border-[#6366F1]">
                        <Download className="h-3 w-3" strokeWidth={2} /> JPG
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {files.length === 0 && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { Icon: FileImage, title: "Drop a .ai", desc: "Any PDF-compatible Illustrator file. Renders instantly in your browser." },
              { Icon: CheckCircle2, title: "See the artwork", desc: "View the first artboard at high resolution, no Illustrator needed." },
              { Icon: Download, title: "Download PNG/JPG", desc: "Export the artwork. Everything stays on your device." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="p-4 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg">
                <Icon className="h-4 w-4 text-[#6366F1] mb-2" strokeWidth={1.5} />
                <p className="text-xs font-medium text-[#171717] dark:text-[#E5E5E5] mb-0.5">{title}</p>
                <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
