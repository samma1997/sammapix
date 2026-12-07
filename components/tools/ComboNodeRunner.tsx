"use client";

/**
 * ComboNodeRunner — the combo page's working area, styled as a Node-Studio-like
 * pipeline. You drop images into the Input node; they flow through the preset
 * step nodes (which light up as they run) and come out of the Output node ready
 * to download. Uses the same pipeline-engine as ComboClient/weblift.
 *
 * Per-file downloads are free; bulk ZIP + large batches hit the Pro / Day Pass gate.
 */

import React, { useState, useCallback, useEffect, useRef } from "react";
import { useDropzone } from "react-dropzone";
import {
  Upload, Download, Loader2, CheckCircle2, Trash2, Play, Plus, Lock,
  Image as ImageIcon, Scaling, Minimize2, FileImage, ShieldOff, Sparkles, ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { useSession } from "next-auth/react";
import ProUpsellModal, { type UpsellTrigger } from "@/components/ui/ProUpsellModal";
import { resolveFileLimit } from "@/lib/constants";
import type { PipelineStep as EnginePipelineStep, PipelineStepId } from "@/lib/pipeline-engine";

type IconKey = "resize" | "compress" | "webp" | "exif" | "rename";
const NODE_ICONS: Record<IconKey, typeof Scaling> = {
  resize: Scaling, compress: Minimize2, webp: FileImage, exif: ShieldOff, rename: Sparkles,
};

export interface ComboNode {
  id: PipelineStepId;
  label: string;
  icon: IconKey;
  settings?: Record<string, unknown>;
}

interface ComboNodeRunnerProps {
  toolName: string;
  nodes: ComboNode[];
  accept?: string;
}

const MAX_FILES_FREE = 20;
const MAX_FILES_PRO = 500;
const MAX_FILE_SIZE = 50 * 1024 * 1024;

type Status = "idle" | "processing" | "done" | "error";
interface RunFile {
  id: string;
  file: File;
  status: Status;
  resultBlob?: Blob;
  resultUrl?: string;
  resultName?: string;
}

let _c = 0;
const uid = () => `cn_${Date.now()}_${++_c}`;
function formatBytes(b: number): string {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ComboNodeRunner({ toolName, nodes, accept }: ComboNodeRunnerProps) {
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string })?.plan === "pro";
  const isAuthenticated = Boolean(session?.user);
  const maxFiles = resolveFileLimit({ isPro, isAuthenticated, freeCap: MAX_FILES_FREE, proCap: MAX_FILES_PRO });

  const [files, setFiles] = useState<RunFile[]>([]);
  const filesRef = useRef<RunFile[]>([]);
  useEffect(() => { filesRef.current = files; }, [files]);
  const [running, setRunning] = useState(false);
  const [activeNode, setActiveNode] = useState(-1); // which step node is lit
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellTrigger, setUpsellTrigger] = useState<UpsellTrigger>("batch");

  useEffect(() => () => { filesRef.current.forEach((f) => f.resultUrl && URL.revokeObjectURL(f.resultUrl)); }, []);

  const onDrop = useCallback((accepted: File[]) => {
    const available = maxFiles - filesRef.current.length;
    if (accepted.length > available && !isPro) {
      trackEvent("combo_node_file_gate", { dropped: accepted.length });
      setUpsellTrigger("batch");
      setShowUpsell(true);
    }
    const toAdd = accepted.filter((f) => f.size <= MAX_FILE_SIZE).slice(0, Math.max(0, available));
    if (toAdd.length === 0) return;
    setFiles((prev) => [...prev, ...toAdd.map((f) => ({ id: uid(), file: f, status: "idle" as const }))]);
    trackEvent("combo_node_added", { count: toAdd.length });
  }, [maxFiles, isPro]);

  const dz = useDropzone({ onDrop, accept: accept ? undefined : { "image/*": [] }, multiple: true });

  const clearAll = useCallback(() => {
    filesRef.current.forEach((f) => f.resultUrl && URL.revokeObjectURL(f.resultUrl));
    setFiles([]);
    setActiveNode(-1);
  }, []);

  const run = useCallback(async () => {
    const todo = filesRef.current.filter((f) => f.status === "idle" || f.status === "error");
    if (todo.length === 0 || running) return;
    setRunning(true);
    const { runPipeline } = await import("@/lib/pipeline-engine");
    const engineSteps: EnginePipelineStep[] = nodes.map((n) => ({
      id: n.id,
      enabled: true,
      settings: (n.settings ?? {}) as EnginePipelineStep["settings"],
    }));

    for (const pf of todo) {
      setFiles((prev) => prev.map((f) => (f.id === pf.id ? { ...f, status: "processing" } : f)));
      // Light up each node in sequence for the visual flow
      for (let i = 0; i < nodes.length; i++) {
        setActiveNode(i);
        await new Promise((r) => setTimeout(r, 180));
      }
      try {
        let out: { blob: Blob; name: string } = { blob: pf.file, name: pf.file.name };
        await runPipeline({
          steps: engineSteps,
          files: [pf.file],
          onFileProgress: () => {},
          onFileComplete: (_i, r) => { out = { blob: r.blob, name: r.name }; },
          onFileError: (_i, err) => { throw new Error(err); },
        });
        const url = URL.createObjectURL(out.blob);
        setFiles((prev) => prev.map((f) => (f.id === pf.id ? { ...f, status: "done", resultBlob: out.blob, resultUrl: url, resultName: out.name } : f)));
      } catch {
        setFiles((prev) => prev.map((f) => (f.id === pf.id ? { ...f, status: "error" } : f)));
      }
    }
    setActiveNode(-1);
    setRunning(false);
    trackEvent("combo_node_run", { count: todo.length });
  }, [nodes, running]);

  const downloadOne = useCallback((f: RunFile) => {
    if (!f.resultUrl) return;
    const a = document.createElement("a");
    a.href = f.resultUrl;
    a.download = f.resultName || f.file.name;
    a.click();
    trackEvent("combo_node_download_single");
  }, []);

  const downloadZip = useCallback(async () => {
    const done = files.filter((f) => f.status === "done" && f.resultBlob);
    if (done.length === 0) return;
    if (!isPro) {
      trackEvent("combo_node_zip_gate", { count: done.length });
      setUpsellTrigger("zip");
      setShowUpsell(true);
      return;
    }
    const JSZip = (await import("jszip")).default;
    const { saveAs } = await import("file-saver");
    const zip = new JSZip();
    for (const f of done) zip.file(f.resultName || f.file.name, f.resultBlob!);
    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, `sammapix-${toolName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}.zip`);
    trackEvent("combo_node_zip_downloaded", { count: done.length });
  }, [files, isPro, toolName]);

  const doneCount = files.filter((f) => f.status === "done").length;
  const canRun = files.some((f) => f.status === "idle" || f.status === "error") && !running;

  const pending = files.filter((f) => f.status !== "done").length;

  return (
    <>
      <ProUpsellModal open={showUpsell} onClose={() => setShowUpsell(false)} trigger={upsellTrigger} />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-6">
        <div className="rounded-xl overflow-hidden border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#171717] shadow-sm">
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-3 py-2 border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F5] dark:bg-[#1E1E1E]">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            </div>
            <span className="text-[11px] font-medium text-[#737373] ml-1">Combo pipeline</span>
            <div className="ml-auto flex items-center gap-2">
              {files.length > 0 && !running && (
                <button onClick={clearAll} className="text-[11px] text-[#A3A3A3] hover:text-[#DC2626] transition-colors">Clear</button>
              )}
              {running ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6366F1]">
                  <Loader2 className="h-3 w-3 animate-spin" strokeWidth={2.5} /> Running…
                </span>
              ) : canRun ? (
                <button onClick={run} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors">
                  <Play className="h-3 w-3" strokeWidth={2} /> Run ({pending})
                </button>
              ) : doneCount > 0 ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A]"><CheckCircle2 className="h-3 w-3" strokeWidth={2.5} /> Done</span>
              ) : (
                <span className="text-[11px] font-semibold text-[#6366F1]">1 click</span>
              )}
            </div>
          </div>

          {/* Canvas */}
          <div
            className="relative px-4 py-6 sm:px-6 overflow-x-auto"
            style={{ backgroundImage: "radial-gradient(rgba(140,140,160,0.22) 0.7px, transparent 0.7px)", backgroundSize: "16px 16px" }}
          >
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-max">
              {/* Input node */}
              <div className="shrink-0 w-[150px]">
                <div
                  {...dz.getRootProps()}
                  className={cn(
                    "rounded-xl border overflow-hidden cursor-pointer transition-colors",
                    "border-[#6366F1]/40 bg-white dark:bg-[#1E1E1E] hover:border-[#6366F1]",
                    dz.isDragActive && "border-[#6366F1] ring-2 ring-[#6366F1]/30"
                  )}
                >
                  <input {...dz.getInputProps()} />
                  <div className="px-2.5 py-1.5 flex items-center gap-1.5 border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
                    <ImageIcon className="h-3 w-3 text-[#6366F1]" strokeWidth={2} />
                    <span className="text-[10px] font-semibold text-[#171717] dark:text-[#E5E5E5]">Input</span>
                    {files.length > 0 && <span className="text-[9px] text-[#737373] ml-auto">{files.length}/{maxFiles}</span>}
                  </div>
                  <div className="p-2.5 min-h-[120px] flex items-center justify-center">
                    {files.length === 0 ? (
                      <div className="flex flex-col items-center text-center">
                        <Upload className="h-5 w-5 text-[#6366F1] mb-1" strokeWidth={1.5} />
                        <p className="text-[10px] font-medium text-[#171717] dark:text-[#E5E5E5]">Drop images</p>
                        <p className="text-[9px] text-[#737373] dark:text-[#A3A3A3]">or click</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-1 w-full">
                        {files.slice(0, 6).map((f) => (
                          <div key={f.id} className="relative aspect-square rounded overflow-hidden border border-[#E5E5E5] dark:border-[#2A2A2A]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={f.resultUrl || URL.createObjectURL(f.file)} alt="" className="w-full h-full object-cover" />
                          </div>
                        ))}
                        {files.length > 6 && <div className="aspect-square rounded bg-[#F5F5F5] dark:bg-[#252525] flex items-center justify-center text-[9px] text-[#737373]">+{files.length - 6}</div>}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Step nodes */}
              {nodes.map((n, i) => {
                const NodeIcon = NODE_ICONS[n.icon];
                const lit = running && activeNode === i;
                const passed = running && activeNode > i;
                return (
                  <div key={i} className="shrink-0 flex items-center gap-2 sm:gap-2.5">
                    <ArrowRight className={cn("h-4 w-4 transition-colors shrink-0", lit || passed ? "text-[#6366F1]" : "text-[#6366F1]/40")} strokeWidth={2.5} />
                    <div className={cn(
                      "w-[110px] rounded-xl border bg-white dark:bg-[#1E1E1E] overflow-hidden transition-all",
                      lit ? "border-[#6366F1] ring-2 ring-[#6366F1]/30 shadow-[0_2px_14px_rgba(99,102,241,0.2)]" : "border-[#E5E5E5] dark:border-[#2A2A2A]"
                    )}>
                      <div className="px-2.5 py-1.5 flex items-center gap-1.5 border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
                        <span className="text-[10px] font-semibold text-[#171717] dark:text-[#E5E5E5]">{n.label}</span>
                      </div>
                      <div className="p-2.5 min-h-[120px] flex flex-col items-center justify-center gap-2">
                        <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg transition-colors", lit ? "bg-[#6366F1]/20" : "bg-[#6366F1]/10")}>
                          {lit ? <Loader2 className="h-4 w-4 text-[#6366F1] animate-spin" strokeWidth={2} /> : <NodeIcon className="h-4 w-4 text-[#6366F1]" strokeWidth={1.8} />}
                        </span>
                        <span className="text-[9px] text-[#737373] dark:text-[#A3A3A3] text-center leading-tight">{n.id === "resize" ? "max 1920px" : n.id === "compress" ? "80% quality" : ""}</span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Output node */}
              <div className="shrink-0 flex items-center gap-2 sm:gap-2.5">
                <ArrowRight className={cn("h-4 w-4 shrink-0", doneCount > 0 ? "text-[#16A34A]" : "text-[#6366F1]/40")} strokeWidth={2.5} />
                <div className="w-[150px] rounded-xl border border-[#16A34A]/40 bg-[#16A34A]/[0.05] overflow-hidden">
                  <div className="px-2.5 py-1.5 flex items-center gap-1.5 border-b border-[#16A34A]/20">
                    <Download className="h-3 w-3 text-[#16A34A]" strokeWidth={2} />
                    <span className="text-[10px] font-semibold text-[#171717] dark:text-[#E5E5E5]">Output</span>
                    {doneCount > 0 && <span className="text-[9px] text-[#16A34A] ml-auto">{doneCount} ready</span>}
                  </div>
                  <div className="p-2.5 min-h-[120px] flex flex-col">
                    {doneCount === 0 ? (
                      <div className="flex-1 flex items-center justify-center text-center">
                        <p className="text-[9px] text-[#737373] dark:text-[#A3A3A3]">Results appear here</p>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-3 gap-1 mb-2">
                          {files.filter((f) => f.status === "done").slice(0, 6).map((f) => (
                            <button key={f.id} onClick={() => downloadOne(f)} title="Download" className="relative aspect-square rounded overflow-hidden border border-[#16A34A]/40 group">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={f.resultUrl} alt="" className="w-full h-full object-cover" />
                              <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><Download className="h-3 w-3 text-white" strokeWidth={2} /></span>
                            </button>
                          ))}
                        </div>
                        <button onClick={downloadZip} className="mt-auto w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-[10px] font-semibold bg-[#171717] text-white dark:bg-[#E5E5E5] dark:text-[#171717] hover:opacity-90">
                          <Download className="h-3 w-3" strokeWidth={2} /> ZIP ({doneCount})
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Ghost "add node" — upgrade ladder */}
              <div className="shrink-0 flex items-center gap-2 sm:gap-2.5">
                <ArrowRight className="h-4 w-4 text-[#A3A3A3]/40 shrink-0" strokeWidth={2.5} />
                <a href="/dashboard/studio" className="w-[88px] rounded-xl border border-dashed border-[#A3A3A3]/50 hover:border-[#6366F1] min-h-[150px] flex flex-col items-center justify-center gap-1.5 transition-colors group" title="Add your own nodes in Node Studio">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F5F5] dark:bg-[#252525] group-hover:bg-[#6366F1]/10">
                    <Plus className="h-4 w-4 text-[#A3A3A3] group-hover:text-[#6366F1]" strokeWidth={2.5} />
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[9px] font-medium text-[#A3A3A3] group-hover:text-[#6366F1]">
                    <Lock className="h-2.5 w-2.5" strokeWidth={2.5} /> add node
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#A3A3A3] mt-2 text-center">
          Preset combo · drop, run, download · Free {MAX_FILES_FREE} files · build your own pipeline with an account / Pro
        </p>
      </section>
    </>
  );
}
