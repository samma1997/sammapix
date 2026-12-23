"use client";

import React, { createContext, useContext, useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Handle,
  NodeToolbar,
  Position,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { Upload, Download, Loader2, X, Lock } from "lucide-react";
import JSZip from "jszip";
import { useSession } from "next-auth/react";
import ProUpsellModal from "@/components/ui/ProUpsellModal";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import { NODE_SPECS, isProcessingKind, type NodeKind, type StudioImage } from "@/lib/studio/nodes";

// ── Types ─────────────────────────────────────────────────────────────────────

export type NodeStatus = "idle" | "running" | "done" | "error";

export interface StudioNodeData extends Record<string, unknown> {
  kind: NodeKind;
  config: Record<string, unknown>;
  status?: NodeStatus;
  errorMsg?: string;
  /** Only for "input" nodes */
  files?: File[];
  /** Only for "output" nodes */
  results?: StudioImage[];
  /** First output image of this node after a run — shown as a live per-step preview */
  previewBlob?: Blob;
  /**
   * Count of outputs produced by this node (for "1 of N" badge).
   * For input nodes this is files.length; for processing nodes it is outputs.length.
   */
  previewCount?: number;
  /**
   * When true the preview was produced by a previous run and the graph has
   * changed since then. The preview is shown with reduced opacity.
   */
  outdated?: boolean;
  /** Callbacks injected by StudioCanvas */
  onConfigChange?: (id: string, patch: Record<string, unknown>) => void;
  onFilesChange?: (id: string, files: File[]) => void;
}

/** Full ReactFlow Node type parameterised with our data shape */
export type StudioFlowNode = Node<StudioNodeData>;

/**
 * Callbacks passed via context (NOT via node.data) so the `nodes` array handed to
 * ReactFlow stays referentially stable. Re-deriving nodes every render broke
 * dragging, because ReactFlow re-synced its store mid-gesture.
 */
export interface StudioCallbacks {
  onConfigChange: (id: string, patch: Record<string, unknown>) => void;
  onFilesChange: (id: string, files: File[]) => void;
  onDelete: (id: string) => void;
}

export const StudioCallbacksContext = createContext<StudioCallbacks | null>(null);

/**
 * The first image uploaded in the Input node, shared so Crop nodes can show a
 * live, draggable crop preview before the pipeline even runs.
 */
export const StudioSourceContext = createContext<File | null>(null);

/** Come si mostrano i blocchi: impostazioni nel pannello della pagina, o in un riquadro sopra il blocco. */
export interface StudioView {
  popover: boolean;
  selectedId: string | null;
  /** blocco appena aggiunto: si evidenzia per un attimo */
  addedId: string | null;
  /** id del blocco → numero del passo */
  steps: Map<string, number>;
}
export const StudioViewContext = createContext<StudioView>({ popover: false, selectedId: null, addedId: null, steps: new Map() });

const PORT_STYLE: React.CSSProperties = {
  background: "#0A0A0A",
  width: 12,
  height: 12,
  borderRadius: 0,
  border: "2px solid #FFFFFF",
  cursor: "crosshair",
};

const EASE = "ease-[cubic-bezier(.32,.72,0,1)]";

// ── Config controls ───────────────────────────────────────────────────────────

function ResizeConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const current = typeof config.maxPx === "number" ? config.maxPx : 1080;
  const options = [720, 1080, 1440, 1920, 2048];

  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Max side
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((px) => (
          <button
            key={px}
            onClick={() => onChange({ maxPx: px })}
            className={[
              "nodrag rounded-lg px-2.5 py-1.5 text-[13px] font-bold transition-colors shadow-[inset_0_0_0_1.5px_#0A0A0A]",
              current === px
                ? "bg-ink text-lime"
                : "bg-white text-ink hover:bg-lime",
            ].join(" ")}
          >
            {px}px
          </button>
        ))}
      </div>
    </div>
  );
}

function CompressConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const quality = typeof config.quality === "number" ? config.quality : 80;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
          Quality
        </p>
        <span className="text-sm font-bold text-ink">{quality}</span>
      </div>
      <input
        type="range"
        min={10}
        max={100}
        value={quality}
        onChange={(e) => onChange({ quality: Number(e.target.value) })}
        className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
      />
      <div className="flex justify-between text-[11px] text-grey">
        <span>10</span>
        <span>100</span>
      </div>
    </div>
  );
}

function WebPConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const quality = typeof config.quality === "number" ? config.quality : 85;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
          Quality
        </p>
        <span className="text-sm font-bold text-ink">{quality}</span>
      </div>
      <input
        type="range"
        min={50}
        max={100}
        value={quality}
        onChange={(e) => onChange({ quality: Number(e.target.value) })}
        className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
      />
    </div>
  );
}

function RotateConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const current = typeof config.degrees === "number" ? config.degrees : 90;

  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Degrees
      </p>
      <div className="flex gap-1.5">
        {[90, 180, 270].map((deg) => (
          <button
            key={deg}
            onClick={() => onChange({ degrees: deg })}
            className={[
              "nodrag flex-1 rounded-lg py-1.5 text-[13px] font-bold transition-colors shadow-[inset_0_0_0_1.5px_#0A0A0A]",
              current === deg
                ? "bg-ink text-lime"
                : "bg-white text-ink hover:bg-lime",
            ].join(" ")}
          >
            {deg}°
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Shared pill button helper ──────────────────────────────────────────────────

function PillBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "nodrag rounded-lg px-2.5 py-1.5 text-[13px] font-bold transition-colors shadow-[inset_0_0_0_1.5px_#0A0A0A]",
        active
          ? "bg-ink text-lime"
          : "bg-white text-ink hover:bg-lime",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

// ── Flip config ────────────────────────────────────────────────────────────────

function FlipConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const direction =
    config.direction === "vertical" ? "vertical" : "horizontal";
  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Direction
      </p>
      <div className="flex gap-1.5">
        {(["horizontal", "vertical"] as const).map((d) => (
          <PillBtn key={d} active={direction === d} onClick={() => onChange({ direction: d })}>
            {d === "horizontal" ? "Horizontal" : "Vertical"}
          </PillBtn>
        ))}
      </div>
    </div>
  );
}

// ── Crop config ────────────────────────────────────────────────────────────────

function CropConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const current = typeof config.ratio === "string" ? config.ratio : "1:1";
  const options = ["1:1", "4:5", "9:16", "16:9", "3:4", "4:3", "2:3", "3:2", "3:1", "4:1", "2:1", "original"];
  const offsetX = typeof config.offsetX === "number" ? config.offsetX : 0.5;
  const offsetY = typeof config.offsetY === "number" ? config.offsetY : 0.5;
  const scale = typeof config.scale === "number" ? config.scale : 1;
  const source = useContext(StudioSourceContext);
  // 3×3 position pad → each cell maps to an (x, y) offset in {0, 0.5, 1}
  const cells = [0, 0.5, 1];
  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Ratio
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((r) => (
          <PillBtn key={r} active={current === r} onClick={() => onChange({ ratio: r })}>
            {r}
          </PillBtn>
        ))}
      </div>
      {current !== "original" && source && (
        <CropPreview
          src={source}
          ratio={current}
          offsetX={offsetX}
          offsetY={offsetY}
          scale={scale}
          onChange={onChange}
        />
      )}
      {current !== "original" && !source && (
        <div className="flex items-center gap-2 pt-1">
          <div className="grid grid-cols-3 gap-0.5 p-0.5 rounded-md bg-paper">
            {cells.map((y) =>
              cells.map((x) => {
                const active = Math.abs(offsetX - x) < 0.01 && Math.abs(offsetY - y) < 0.01;
                return (
                  <button
                    key={`${x}-${y}`}
                    type="button"
                    aria-label={`Crop position ${x},${y}`}
                    onClick={() => onChange({ offsetX: x, offsetY: y })}
                    className={[
                      "h-4 w-4 rounded-sm transition-colors",
                      active
                        ? "bg-ink"
                        : "bg-white hover:bg-lime/50",
                    ].join(" ")}
                  />
                );
              })
            )}
          </div>
          <p className="text-xs text-grey leading-snug">Crop position</p>
        </div>
      )}
    </div>
  );
}

// ── Draggable crop preview ──────────────────────────────────────────────────
//
// Shows the source image with a crop frame sized to the ratio. The user drags
// the frame along its free axis; the position is stored as a continuous
// offsetX/offsetY (0..1) that the executor reads. Only one axis is ever free
// (the crop fills the other dimension), so single-axis drag is complete.

function CropPreview({
  src,
  ratio,
  offsetX,
  offsetY,
  scale,
  onChange,
}: {
  src: File;
  ratio: string;
  offsetX: number;
  offsetY: number;
  scale: number;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const [url, setUrl] = useState("");
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const mode = useRef<"none" | "move" | "resize">("none");

  React.useEffect(() => {
    const u = URL.createObjectURL(src);
    setUrl(u);
    const img = new Image();
    img.onload = () => setDims({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = u;
    return () => URL.revokeObjectURL(u);
  }, [src]);

  if (!url || !dims) return null;

  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const [rw, rh] = ratio.split(":").map(Number);
  const targetRatio = rw / rh;
  const sourceRatio = dims.w / dims.h;
  const s = Math.max(0.15, Math.min(1, scale));

  // Base crop (scale 1) as a fraction of each display axis, then shrink by scale.
  let baseWfrac = 1;
  let baseHfrac = 1;
  if (sourceRatio > targetRatio) baseWfrac = targetRatio / sourceRatio;
  else baseHfrac = sourceRatio / targetRatio;

  const cropWpct = baseWfrac * s * 100;
  const cropHpct = baseHfrac * s * 100;
  const leftPct = (100 - cropWpct) * clamp(offsetX);
  const topPct = (100 - cropHpct) * clamp(offsetY);

  const moveTo = (clientX: number, clientY: number) => {
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const cropW = (cropWpct / 100) * r.width;
    const cropH = (cropHpct / 100) * r.height;
    const availX = r.width - cropW;
    const availY = r.height - cropH;
    const patch: Record<string, unknown> = {};
    if (availX > 0.5) patch.offsetX = clamp((clientX - r.left - cropW / 2) / availX);
    if (availY > 0.5) patch.offsetY = clamp((clientY - r.top - cropH / 2) / availY);
    if (Object.keys(patch).length) onChange(patch);
  };

  const resizeTo = (clientX: number, clientY: number) => {
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    // Frame's top-left anchor in px; grow so the bottom-right corner follows the pointer.
    const anchorX = (leftPct / 100) * r.width;
    const anchorY = (topPct / 100) * r.height;
    const baseWpx = baseWfrac * r.width;
    const baseHpx = baseHfrac * r.height;
    const sByW = (clientX - r.left - anchorX) / baseWpx;
    const sByH = (clientY - r.top - anchorY) / baseHpx;
    const next = Math.max(0.15, Math.min(1, Math.max(sByW, sByH)));
    onChange({ scale: next });
  };

  return (
    <div className="space-y-1 pt-1">
      <div
        ref={boxRef}
        className="nodrag relative w-full rounded-md overflow-hidden border border-hair select-none"
        style={{ aspectRatio: `${dims.w} / ${dims.h}`, cursor: "move", touchAction: "none" }}
        onPointerDown={(e) => {
          mode.current = "move";
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          moveTo(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (mode.current === "move") moveTo(e.clientX, e.clientY);
          else if (mode.current === "resize") resizeTo(e.clientX, e.clientY);
        }}
        onPointerUp={() => (mode.current = "none")}
        onPointerCancel={() => (mode.current = "none")}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="crop source" className="absolute inset-0 w-full h-full object-fill pointer-events-none" draggable={false} />
        {/* Crop frame — clear window, everything outside dimmed via a huge spread shadow */}
        <div
          className="absolute border-2 border-white"
          style={{
            left: `${leftPct}%`,
            top: `${topPct}%`,
            width: `${cropWpct}%`,
            height: `${cropHpct}%`,
            boxShadow: "0 0 0 9999px rgba(0,0,0,0.5)",
          }}
        >
          {/* Resize handle (bottom-right corner) */}
          <span
            role="slider"
            aria-label="Resize crop"
            aria-valuenow={Math.round(s * 100)}
            tabIndex={0}
            onPointerDown={(e) => {
              e.stopPropagation();
              mode.current = "resize";
              (e.currentTarget.parentElement?.parentElement as HTMLElement)?.setPointerCapture?.(e.pointerId);
            }}
            className="absolute right-0.5 bottom-0.5 h-3 w-3 rounded-full bg-white border-2 border-ink cursor-nwse-resize shadow"
            style={{ touchAction: "none" }}
          />
        </div>
      </div>
      <p className="text-[11px] text-grey leading-snug">
        Drag to move · drag the corner dot to zoom
      </p>
    </div>
  );
}

// ── Border config ──────────────────────────────────────────────────────────────

function BorderConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const color = typeof config.color === "string" ? config.color : "#FFFFFF";
  const width = typeof config.width === "number" ? config.width : 20;
  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Color
      </p>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={color}
          onChange={(e) => onChange({ color: e.target.value })}
          className="h-9 w-14 cursor-pointer rounded-lg border-[1.5px] border-ink bg-white p-1"
        />
        <span className="font-mono text-[13px] font-bold text-ink">
          {color.toUpperCase()}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
          Width
        </p>
        <span className="text-sm font-bold text-ink">{width}px</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={width}
        onChange={(e) => onChange({ width: Number(e.target.value) })}
        className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
      />
      <div className="flex justify-between text-[11px] text-grey">
        <span>0</span>
        <span>100</span>
      </div>
    </div>
  );
}

// ── Round corners config ───────────────────────────────────────────────────────

function RoundConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const mode = config.mode === "circle" ? "circle" : "corners";
  const radius = typeof config.radius === "number" ? config.radius : 40;
  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Mode
      </p>
      <div className="flex gap-1.5">
        {(["corners", "circle"] as const).map((m) => (
          <PillBtn key={m} active={mode === m} onClick={() => onChange({ mode: m })}>
            {m === "corners" ? "Corners" : "Circle"}
          </PillBtn>
        ))}
      </div>
      {mode === "corners" && (
        <>
          <div className="flex justify-between items-center">
            <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
              Radius
            </p>
            <span className="text-sm font-bold text-ink">{radius}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={200}
            value={radius}
            onChange={(e) => onChange({ radius: Number(e.target.value) })}
            className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-grey">
            <span>0</span>
            <span>200</span>
          </div>
        </>
      )}
    </div>
  );
}

// ── Filter config ──────────────────────────────────────────────────────────────

function FilterConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const preset = typeof config.preset === "string" ? config.preset : "grayscale";
  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Preset
      </p>
      <div className="flex flex-wrap gap-1.5">
        {(["grayscale", "sepia", "invert"] as const).map((p) => (
          <PillBtn key={p} active={preset === p} onClick={() => onChange({ preset: p })}>
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </PillBtn>
        ))}
      </div>
    </div>
  );
}

// ── Blur config ────────────────────────────────────────────────────────────────

function BlurConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const amount = typeof config.amount === "number" ? config.amount : 8;
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Blur</p>
        <span className="text-sm font-bold text-ink">{amount}px</span>
      </div>
      <input
        type="range" min={1} max={40} value={amount}
        onChange={(e) => onChange({ amount: Number(e.target.value) })}
        className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
      />
    </div>
  );
}

// ── Pixelate config ──────────────────────────────────────────────────────────────

function PixelateConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const size = typeof config.size === "number" ? config.size : 12;
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Block size</p>
        <span className="text-sm font-bold text-ink">{size}px</span>
      </div>
      <input
        type="range" min={2} max={60} value={size}
        onChange={(e) => onChange({ size: Number(e.target.value) })}
        className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
      />
    </div>
  );
}

// ── Watermark config ───────────────────────────────────────────────────────────

function WatermarkConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const text = typeof config.text === "string" ? config.text : "SammaPix";
  const position =
    typeof config.position === "string" ? config.position : "bottom-right";
  const opacity = typeof config.opacity === "number" ? config.opacity : 60;

  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Text
      </p>
      <input
        type="text"
        value={text}
        onChange={(e) => onChange({ text: e.target.value })}
        placeholder="SammaPix"
        className="w-full h-10 rounded-[10px] bg-white px-3 text-[15px] text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] outline-none focus:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_3px_#CCFF4D]"
      />
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Position
      </p>
      <div className="flex flex-wrap gap-1.5">
        {(["top-left", "center", "bottom-right"] as const).map((pos) => (
          <PillBtn key={pos} active={position === pos} onClick={() => onChange({ position: pos })}>
            {pos === "top-left" ? "Top left" : pos === "center" ? "Center" : "Bottom right"}
          </PillBtn>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
          Opacity
        </p>
        <span className="text-sm font-bold text-ink">{opacity}%</span>
      </div>
      <input
        type="range"
        min={10}
        max={100}
        value={opacity}
        onChange={(e) => onChange({ opacity: Number(e.target.value) })}
        className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
      />
      <div className="flex justify-between text-[11px] text-grey">
        <span>10</span>
        <span>100</span>
      </div>
    </div>
  );
}

// ── Adjust config ──────────────────────────────────────────────────────────────

function AdjustConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const brightness = typeof config.brightness === "number" ? config.brightness : 100;
  const contrast = typeof config.contrast === "number" ? config.contrast : 100;
  const saturation = typeof config.saturation === "number" ? config.saturation : 100;

  return (
    <div className="space-y-3">
      {(
        [
          { key: "brightness", label: "Brightness", value: brightness },
          { key: "contrast", label: "Contrast", value: contrast },
          { key: "saturation", label: "Saturation", value: saturation },
        ] as const
      ).map(({ key, label, value }) => (
        <div key={key} className="space-y-1">
          <div className="flex justify-between items-center">
            <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
              {label}
            </p>
            <span className="text-sm font-bold text-ink">{value}</span>
          </div>
          <input
            type="range"
            min={0}
            max={200}
            value={value}
            onChange={(e) => onChange({ [key]: Number(e.target.value) })}
            className="w-full h-1.5 accent-[#0A0A0A] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-grey">
            <span>0</span>
            <span>100</span>
            <span>200</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Convert format config ──────────────────────────────────────────────────────

function ConvertConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const format = (["jpg", "png", "webp"] as const).includes(
    config.format as "jpg" | "png" | "webp"
  )
    ? (config.format as "jpg" | "png" | "webp")
    : "jpg";

  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Format
      </p>
      <div className="flex gap-1.5">
        {(["jpg", "png", "webp"] as const).map((f) => (
          <PillBtn key={f} active={format === f} onClick={() => onChange({ format: f })}>
            {f.toUpperCase()}
          </PillBtn>
        ))}
      </div>
      {format === "jpg" && (
        <p className="text-xs text-grey leading-snug">
          Transparency flattened to white.
        </p>
      )}
    </div>
  );
}

// ── Background config ──────────────────────────────────────────────────────────

function BackgroundConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const color = typeof config.color === "string" ? config.color : "#FFFFFF";

  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Color
      </p>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={color}
          onChange={(e) => onChange({ color: e.target.value })}
          className="h-9 w-14 cursor-pointer rounded-lg border-[1.5px] border-ink bg-white p-1"
        />
        <span className="font-mono text-[13px] font-bold text-ink">
          {color.toUpperCase()}
        </span>
      </div>
      <p className="text-xs text-grey leading-snug">
        Flattens transparency. Useful after Round Corners.
      </p>
    </div>
  );
}

// ── AI Rename config ───────────────────────────────────────────────────────────

function AiRenameConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>;
  onChange: (patch: Record<string, unknown>) => void;
}) {
  const locale = config.locale === "it" ? "it" : "en";
  return (
    <div className="space-y-2">
      <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        Language
      </p>
      <div className="flex gap-1.5">
        {(["en", "it"] as const).map((l) => (
          <PillBtn key={l} active={locale === l} onClick={() => onChange({ locale: l })}>
            {l === "en" ? "English" : "Italian"}
          </PillBtn>
        ))}
      </div>
      <p className="text-xs text-grey leading-snug">
        Uses 1 AI credit per photo. A small copy of each photo goes to Google Gemini to read it. You need an account.
      </p>
    </div>
  );
}

// ── Input dropzone ─────────────────────────────────────────────────────────────

/** Scelta delle foto, usata dal blocco Input (lavagna, pannello e telefono). */
export function InputPicker({
  files,
  nodeId,
  listen = false,
}: {
  files?: File[];
  nodeId: string;
  /** Solo un InputPicker per volta ascolta "studio:open-picker". */
  listen?: boolean;
}) {
  const cbs = useContext(StudioCallbacksContext);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = useCallback(
    (incoming: FileList | null) => {
      if (!incoming || !cbs) return;
      const arr = Array.from(incoming).filter((f) => f.type.startsWith("image/"));
      if (arr.length > 0) cbs.onFilesChange(nodeId, arr);
    },
    [nodeId, cbs]
  );

  // Il pannello iniziale carica un modello e poi apre la scelta delle foto.
  React.useEffect(() => {
    if (!listen) return;
    function onOpenPicker(e: Event) {
      const detail = (e as CustomEvent<{ nodeId: string }>).detail;
      if (detail?.nodeId === nodeId) inputRef.current?.click();
    }
    window.addEventListener("studio:open-picker", onOpenPicker);
    return () => window.removeEventListener("studio:open-picker", onOpenPicker);
  }, [nodeId, listen]);

  const n = files?.length ?? 0;
  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => { handleFiles(e.target.files); e.target.value = ""; }}
      />
      <button
        type="button"
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
        className={`nodrag flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-dashed border-ink px-3 py-3 text-[13px] font-bold text-ink transition-colors duration-200 ${EASE} ${dragging ? "bg-lime" : "bg-white hover:bg-lime"}`}
      >
        <Upload className="h-4 w-4" strokeWidth={2} />
        {n > 0 ? `${n} photo${n !== 1 ? "s" : ""} · change` : "Choose or drop photos"}
      </button>
    </>
  );
}

// ── Size formatting helper ─────────────────────────────────────────────────────

function fmtMB(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// ── Output download ────────────────────────────────────────────────────────────

export function OutputDisplay({ results, outdated }: { results?: StudioImage[]; outdated?: boolean }) {
  const [downloading, setDownloading] = useState(false);
  const [zipUpsellOpen, setZipUpsellOpen] = useState(false);

  // Day Pass gate: single file downloads free; the batch ZIP (the convenience)
  // needs Pro / Day Pass. The Day Pass "pro" plan is set on the session.
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string } | undefined)?.plan === "pro";

  const [previews, setPreviews] = useState<{ url: string; name: string }[]>([]);
  React.useEffect(() => {
    if (!results || results.length === 0) {
      setPreviews([]);
      return;
    }
    // Tutte le foto si possono salvare gratis una per una, quindi si vedono tutte.
    const made = results.map((img) => ({ url: URL.createObjectURL(img.blob), name: img.name }));
    setPreviews(made);
    return () => made.forEach((p) => URL.revokeObjectURL(p.url));
  }, [results]);

  // Download one image directly (always free — preserves the free value prop).
  const downloadOne = (img: StudioImage) => {
    const url = URL.createObjectURL(img.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = img.name || "sammapix-image.jpg";
    a.click();
    URL.revokeObjectURL(url);
    try { window.dispatchEvent(new CustomEvent("sx:file-downloaded")); } catch {}
  };

  const handleDownload = async () => {
    if (!results || results.length === 0) return;
    // Single image = free. Batch ZIP = Pro / Day Pass.
    if (results.length === 1) {
      downloadOne(results[0]);
      return;
    }
    if (!isPro) {
      setZipUpsellOpen(true);
      return;
    }
    setDownloading(true);
    try {
      const zip = new JSZip();
      results.forEach((img, i) => {
        const safeName = img.name || `image-${i + 1}.${img.blob.type.split("/")[1] || "jpg"}`;
        zip.file(safeName, img.blob);
      });
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sammapix-output.zip";
      a.click();
      URL.revokeObjectURL(url);
      try { window.dispatchEvent(new CustomEvent("sx:file-downloaded")); } catch {}
    } finally {
      setDownloading(false);
    }
  };

  const count = results?.length ?? 0;
  if (!results || count === 0) {
    return <p className="m-0 text-sm leading-normal text-grey">Press Run to see the finished photos here.</p>;
  }

  const before = results.reduce((acc, img) => acc + (img.originalSize ?? 0), 0);
  const after = results.reduce((acc, img) => acc + img.blob.size, 0);
  const savedPct = before > after && after > 0 ? Math.round(((before - after) / before) * 100) : null;

  return (
    <div className="flex flex-col gap-3">
      {outdated ? (
        <p className="m-0 rounded-[10px] bg-paper px-3 py-2 text-[13px] font-bold text-ink">You changed something. Press Run to update.</p>
      ) : before > 0 && (
        <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-[10px] bg-lime px-3 py-2 text-[13px] font-bold text-ink">
          <span>{count} {count === 1 ? "photo" : "photos"} · {fmtMB(before)} → {fmtMB(after)}</span>
          {savedPct !== null && <span className="font-mono text-xs">−{savedPct}%</span>}
        </p>
      )}
      <div className={`nowheel grid max-h-[260px] ${count === 1 ? "grid-cols-1" : "grid-cols-3"} gap-1.5 overflow-y-auto transition-opacity duration-300 ${EASE} ${outdated ? "opacity-40" : ""}`}>
        {previews.map((p, i) => (
          <button
            key={p.url}
            type="button"
            onClick={() => results[i] && downloadOne(results[i])}
            title={`Download ${p.name}`}
            aria-label={`Download ${p.name}`}
            className={`nodrag group relative overflow-hidden rounded-lg border border-ink bg-paper ${count === 1 ? "h-40" : "aspect-square"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.url} alt="" loading="lazy" className={`h-full w-full ${count === 1 ? "object-contain" : "object-cover"}`} />
            <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-md bg-ink text-lime">
              <Download className="h-3.5 w-3.5" strokeWidth={2.25} />
            </span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className={`nodrag inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink px-3 text-[15px] font-bold text-lime transition-[transform,background-color,color] duration-200 ${EASE} hover:bg-lime hover:text-ink hover:shadow-[inset_0_0_0_2px_#0A0A0A] active:scale-[.97] disabled:opacity-60`}
      >
        {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : count > 1 && !isPro ? <Lock className="h-4 w-4" strokeWidth={2.25} /> : <Download className="h-4 w-4" strokeWidth={2.25} />}
        {downloading ? "Zipping…" : count > 1 ? `Download ZIP (${count})` : "Download"}
      </button>
      {count > 1 && !isPro && (
        <p className="m-0 text-[13px] leading-snug text-grey">Saving one photo at a time is free. One ZIP with all {count} needs a Day Pass or Pro.</p>
      )}
      {/* Fuori dal riquadro, che altrimenti la taglierebbe. */}
      {zipUpsellOpen && createPortal(<ProUpsellModal open={zipUpsellOpen} onClose={() => setZipUpsellOpen(false)} trigger="zip" />, document.body)}
    </div>
  );
}

// ── Per-step preview ──────────────────────────────────────────────────────────

function useBlobUrl(blob?: Blob): string {
  const [url, setUrl] = useState("");
  React.useEffect(() => {
    if (!blob) { setUrl(""); return; }
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  return url;
}

function NodePreview({ blob, label, count, outdated }: { blob: Blob; label: string; count?: number; outdated?: boolean }) {
  const url = useBlobUrl(blob);
  if (!url) return null;
  return (
    <button
      type="button"
      onClick={() => window.open(url, "_blank")}
      className={`nodrag relative w-full overflow-hidden rounded-[10px] border border-ink bg-paper transition-opacity duration-300 ${EASE} ${outdated ? "opacity-45" : ""}`}
      title="Open full size"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={label} className="h-40 w-full object-contain" />
      <span className="absolute bottom-1.5 left-1.5 rounded-md bg-ink px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-lime">
        {outdated ? "Old result" : label}{count && count > 1 ? ` · 1 of ${count}` : ""}
      </span>
    </button>
  );
}

// ── Icona e riassunto del blocco ──────────────────────────────────────────────

export const KIND_ICON: Record<NodeKind, PixelKind> = {
  input: "img", resize: "resize", crop: "crop", rotate: "convert", flip: "scale", round: "app",
  filter: "img", adjust: "list", blur: "img", pixelate: "arch", border: "big", background: "img", watermark: "watermark",
  compress: "compress", webp: "convert", convert: "convert", "exif-strip": "exif", "ai-rename": "ai", output: "dl",
};

export function summary(kind: NodeKind, c: Record<string, unknown>): string {
  switch (kind) {
    case "resize": return `${c.maxPx ?? 1080} px`;
    case "crop": return String(c.ratio ?? "1:1");
    case "rotate": return `${c.degrees ?? 90}°`;
    case "flip": return String(c.direction ?? "horizontal");
    case "round": return c.mode === "circle" ? "circle" : `${c.radius ?? 40} px`;
    case "filter": return String(c.preset ?? "grayscale");
    case "adjust": return [c.brightness ?? 100, c.contrast ?? 100, c.saturation ?? 100].join(" · ");
    case "blur": return `${c.amount ?? 8} px`;
    case "pixelate": return `blocks ${c.size ?? 12}`;
    case "border": return `${c.width ?? 20} px ${String(c.color ?? "#FFFFFF").toUpperCase()}`;
    case "background": return String(c.color ?? "#FFFFFF").toUpperCase();
    case "watermark": return String(c.position ?? "bottom-right").replace("-", " ");
    case "compress": return `quality ${c.quality ?? 80}`;
    case "webp": return `quality ${c.quality ?? 85}`;
    case "convert": return String(c.format ?? "jpg").toUpperCase();
    case "exif-strip": return "all metadata";
    case "ai-rename": return c.locale === "it" ? "Italian" : "English";
    default: return "";
  }
}

// ── Impostazioni del blocco ───────────────────────────────────────────────────

const CONFIGS: Partial<Record<NodeKind, React.ComponentType<{ config: Record<string, unknown>; onChange: (patch: Record<string, unknown>) => void }>>> = {
  resize: ResizeConfig, compress: CompressConfig, webp: WebPConfig, rotate: RotateConfig, flip: FlipConfig, crop: CropConfig,
  border: BorderConfig, round: RoundConfig, filter: FilterConfig, blur: BlurConfig, pixelate: PixelateConfig,
  watermark: WatermarkConfig, adjust: AdjustConfig, convert: ConvertConfig, background: BackgroundConfig, "ai-rename": AiRenameConfig,
};

/** Impostazioni, anteprima ed errore di un blocco. Vive nel blocco (pagine combo) o nel pannello a lato. */
export function NodeSettings({ id, data, listen }: { id: string; data: StudioNodeData; listen?: boolean }) {
  const cbs = useContext(StudioCallbacksContext);
  const onChange = useCallback((patch: Record<string, unknown>) => cbs?.onConfigChange(id, patch), [id, cbs]);
  const { kind, config, status, errorMsg, files, results, previewBlob, previewCount, outdated } = data;
  const Config = CONFIGS[kind];
  return (
    <div className="flex flex-col gap-3">
      {kind === "input" && <InputPicker files={files} nodeId={id} listen={listen} />}
      {Config && <Config config={config} onChange={onChange} />}
      {kind === "exif-strip" && <p className="m-0 text-[13px] leading-normal text-grey">Removes GPS, camera and date from every photo. Nothing to set.</p>}
      {kind === "output" && <OutputDisplay results={results} outdated={outdated} />}
      {kind === "input" && files?.[0] && <NodePreview blob={files[0]} label="Original" count={files.length} />}
      {kind !== "input" && kind !== "output" && previewBlob && (
        <NodePreview blob={previewBlob} label="After this step" count={previewCount} outdated={outdated} />
      )}
      {status === "error" && errorMsg && <p className="m-0 text-[13px] font-semibold leading-snug text-[#B42318]">{errorMsg}</p>}
    </div>
  );
}

/** Icona, "STEP 1", nome e valore: la faccia del blocco, uguale su lavagna e telefono. */
export function NodeFace({ data, step, row = false }: { data: StudioNodeData; step?: number; row?: boolean }) {
  const { kind, config, status, files, previewBlob, results, outdated } = data;
  const thumb = useBlobUrl(kind === "input" ? files?.[0] : kind === "output" ? results?.[0]?.blob : previewBlob);
  const out = kind === "output";
  const n = kind === "input" ? files?.length ?? 0 : results?.length ?? 0;
  const eyebrow = status === "running" ? "Working…" : status === "error" ? "Error" : kind === "input" ? "Input" : out ? "Output" : step ? `Step ${step}` : "Not connected";
  const title = kind === "input" ? (n ? `${n} photo${n === 1 ? "" : "s"}` : "Your photos") : out ? (n > 1 ? "Download ZIP" : "Download") : NODE_SPECS[kind].label;
  const value = out ? (n ? (outdated ? "run again" : `${n} ready`) : "") : kind === "input" ? "" : summary(kind, config);
  return (
    <span className={row ? "flex min-w-0 items-center gap-3" : "flex flex-col gap-2.5"}>
      <span className="flex shrink-0 items-center gap-2">
        <span className={out ? "bg-white p-1" : ""}><PixelIcon kind={KIND_ICON[kind]} size={out ? 20 : 27} /></span>
        {thumb && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumb} alt="" className={`h-9 w-9 border border-ink object-cover ${outdated ? "opacity-45" : ""}`} />
        )}
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.06em] ${out ? "text-lime" : status === "error" ? "text-[#B42318]" : "text-grey"}`}>{eyebrow}</span>
        <span className={`truncate font-display font-bold leading-tight ${row ? "text-base" : "text-lg"}`}>{title}</span>
        {value && <span className={`truncate font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${out ? "text-white/75" : "text-ink"}`}>{value}</span>}
      </span>
    </span>
  );
}

// ── Main node component ───────────────────────────────────────────────────────

function StudioNodeInner({ id, data }: NodeProps<StudioFlowNode>) {
  const { kind, status } = data;
  const spec = NODE_SPECS[kind];
  const cbs = useContext(StudioCallbacksContext);
  const { popover, selectedId, addedId, steps } = useContext(StudioViewContext);
  const out = kind === "output";
  const on = selectedId === id;

  return (
    <div
      className={[
        `group relative text-ink transition-[background-color,box-shadow] duration-200 ${EASE}`,
        "w-[168px] cursor-pointer p-4",
        out ? "bg-ink text-white" : on ? "bg-lime" : "bg-white",
        status === "error" ? "shadow-[0_0_0_2px_#B42318]" : status === "running" || addedId === id || (on && out) ? "shadow-[0_0_0_2px_#0A0A0A,0_0_0_6px_#CCFF4D]" : "shadow-[0_0_0_2px_#0A0A0A]",
      ].join(" ")}
    >
      {spec.inputs.length > 0 && <Handle type="target" position={Position.Left} className="studio-handle" style={PORT_STYLE} />}

      <NodeFace data={data} step={steps.get(id)} />

      {popover && (
        <NodeToolbar isVisible={on} position={Position.Top} offset={18} align={kind === "input" ? "start" : out ? "end" : "center"}>
          <div className="nowheel nopan max-h-[350px] w-[300px] overflow-y-auto overscroll-contain bg-white p-4 text-left text-ink shadow-[0_0_0_2px_#0A0A0A,0_0_0_6px_#CCFF4D]">
            <p className="m-0 mb-3 flex items-center gap-2 font-display text-lg font-bold leading-none tracking-[-0.02em]">
              <PixelIcon kind={KIND_ICON[kind]} size={20} />{out ? "Your result" : kind === "input" ? "Your photos" : spec.label}
            </p>
            <NodeSettings id={id} data={data} />
          </div>
        </NodeToolbar>
      )}

      {isProcessingKind(kind) && (
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); cbs?.onDelete(id); }}
          className="nodrag absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-md text-grey transition-colors hover:bg-ink hover:text-lime"
          aria-label={`Remove ${spec.label}`}
        >
          <X className="h-4 w-4" strokeWidth={2.25} />
        </button>
      )}

      {spec.outputs.length > 0 && <Handle type="source" position={Position.Right} className="studio-handle" style={PORT_STYLE} />}
    </div>
  );
}

export const StudioNode = React.memo(StudioNodeInner);

export const studioNodeTypes = {
  studioNode: StudioNode,
};
