"use client";

import "@xyflow/react/dist/style.css";

import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
  type Edge,
  type Connection,
  type OnConnect,
  type IsValidConnection,
  type OnNodesChange,
  type OnEdgesChange,
  type ReactFlowInstance,
  MarkerType,
} from "@xyflow/react";
import Link from "next/link";
import { Play, Loader2, ChevronDown, X as XIcon } from "lucide-react";
import { useSession } from "next-auth/react";

import { NODE_SPECS, isProcessingKind, type NodeKind } from "@/lib/studio/nodes";
import { runGraph, type StudioGraph } from "@/lib/studio/executor";
import { STUDIO_TEMPLATES, expandTemplate } from "@/lib/studio/templates";
import {
  studioNodeTypes,
  InputPicker,
  KIND_ICON,
  NodeFace,
  NodeSettings,
  StudioCallbacksContext,
  StudioViewContext,
  StudioSourceContext,
  type StudioCallbacks,
  type StudioNodeData,
  type StudioFlowNode,
  type NodeStatus,
} from "./StudioNode";
import PixelIcon from "@/components/brand/PixelIcon";
import { BTN_LIME, BTN_ON_INK, EASE, MONO } from "@/components/dashboard/shell/dash-css";
import { PRICE_PRO_MONTHLY } from "@/lib/constants";

// ── Constants ──────────────────────────────────────────────────────────────────

/** Max processing nodes (non-input, non-output) allowed on the free plan. */
const FREE_MAX_STEPS = 3;

// Fili neri tra i blocchi
const EDGE_STYLE = {
  stroke: "#0A0A0A",
  strokeWidth: 2,
};

const DEFAULT_EDGE_OPTIONS = {
  style: EDGE_STYLE,
  markerEnd: { type: MarkerType.ArrowClosed, color: "#0A0A0A" },
};

// ── ID generator ───────────────────────────────────────────────────────────────

let _nodeIdCounter = 10;
function nextNodeId(): string {
  return `n${++_nodeIdCounter}`;
}

// ── Combo graph builder ─────────────────────────────────────────────────────
//
// Builds a linear Input -> ...steps... -> Output graph from a list of node
// kinds, laid out horizontally. Used by the public combo landing pages so they
// render the exact same Node Studio engine with a preset pipeline.

export function buildComboGraph(
  steps: { kind: NodeKind; config?: Record<string, unknown> }[]
): { nodes: StudioFlowNode[]; edges: Edge[] } {
  const y = 160;
  const gap = 280;
  let x = 40;

  const nodes: StudioFlowNode[] = [];
  const edges: Edge[] = [];

  const inputId = "n1";
  nodes.push({
    id: inputId,
    type: "studioNode",
    position: { x, y },
    data: { kind: "input", config: {}, status: "idle", files: [] },
  });
  let prevId = inputId;
  x += gap;

  steps.forEach((s, i) => {
    const id = `s${i + 1}`;
    nodes.push({
      id,
      type: "studioNode",
      position: { x, y },
      data: {
        kind: s.kind,
        config: s.config ?? { ...NODE_SPECS[s.kind].defaultConfig },
        status: "idle",
      },
    });
    edges.push({ id: `e-${prevId}-${id}`, source: prevId, target: id, ...DEFAULT_EDGE_OPTIONS });
    prevId = id;
    x += gap;
  });

  const outputId = "nout";
  nodes.push({
    id: outputId,
    type: "studioNode",
    position: { x, y },
    data: { kind: "output", config: {}, status: "idle", results: [] },
  });
  edges.push({ id: `e-${prevId}-${outputId}`, source: prevId, target: outputId, ...DEFAULT_EDGE_OPTIONS });

  return { nodes, edges };
}

// ── Initial graph (Input -> Resize -> Compress -> Output) ──────────────────────

function buildInitialGraph() {
  const inputId = "n1";
  const resizeId = "n2";
  const compressId = "n3";
  const outputId = "n4";

  const nodes: StudioFlowNode[] = [
    {
      id: inputId,
      type: "studioNode",
      position: { x: 40, y: 200 },
      data: { kind: "input", config: {}, status: "idle", files: [] },
    },
    {
      id: resizeId,
      type: "studioNode",
      position: { x: 320, y: 200 },
      data: { kind: "resize", config: { maxPx: 1080 }, status: "idle" },
    },
    {
      id: compressId,
      type: "studioNode",
      position: { x: 600, y: 200 },
      data: { kind: "compress", config: { quality: 80 }, status: "idle" },
    },
    {
      id: outputId,
      type: "studioNode",
      position: { x: 880, y: 200 },
      data: { kind: "output", config: {}, status: "idle", results: [] },
    },
  ];

  const edges: Edge[] = [
    {
      id: "e1-2",
      source: inputId,
      target: resizeId,
      ...DEFAULT_EDGE_OPTIONS,
    },
    {
      id: "e2-3",
      source: resizeId,
      target: compressId,
      ...DEFAULT_EDGE_OPTIONS,
    },
    {
      id: "e3-4",
      source: compressId,
      target: outputId,
      ...DEFAULT_EDGE_OPTIONS,
    },
  ];

  return { nodes, edges };
}

// ── Cycle detection (DFS) for connection validation ────────────────────────────

function wouldCreateCycle(
  sourceId: string,
  targetId: string,
  edges: Edge[]
): boolean {
  const adj = new Map<string, string[]>();
  for (const e of edges) {
    if (!adj.has(e.source)) adj.set(e.source, []);
    adj.get(e.source)!.push(e.target);
  }
  if (!adj.has(sourceId)) adj.set(sourceId, []);
  adj.get(sourceId)!.push(targetId);

  const visited = new Set<string>();
  const stack = [targetId];
  while (stack.length > 0) {
    const cur = stack.pop()!;
    if (cur === sourceId) return true;
    if (visited.has(cur)) continue;
    visited.add(cur);
    for (const nbr of adj.get(cur) ?? []) {
      stack.push(nbr);
    }
  }
  return false;
}

// ── Catena lineare ────────────────────────────────────────────────────────────

/** Ordine Input → … → Output se il grafo è una catena unica, altrimenti null. */
function chainOf(nodes: StudioFlowNode[], edges: Edge[]): StudioFlowNode[] | null {
  const start = nodes.filter((n) => n.data.kind === "input");
  if (start.length !== 1 || edges.length !== nodes.length - 1) return null;
  const out: StudioFlowNode[] = [start[0]];
  while (out.length < nodes.length) {
    const next = edges.filter((e) => e.source === out[out.length - 1].id);
    const node = next.length === 1 ? nodes.find((n) => n.id === next[0].target) : undefined;
    if (!node || out.includes(node)) return null;
    out.push(node);
  }
  return out[out.length - 1].data.kind === "output" ? out : null;
}

/** Rimette in fila i blocchi della catena, alla stessa distanza. */
function lineUp(nodes: StudioFlowNode[], edges: Edge[], gap: number): StudioFlowNode[] {
  const chain = chainOf(nodes, edges);
  if (!chain) return nodes;
  return nodes.map((n) => ({ ...n, position: { x: 40 + chain.indexOf(n) * gap, y: 200 } }));
}

const wire = (source: string, target: string): Edge => ({ id: `e-${source}-${target}`, source, target, ...DEFAULT_EDGE_OPTIONS });

function useNarrow(max: number): boolean {
  const [phone, setPhone] = useState(false);
  React.useEffect(() => {
    const q = window.matchMedia(`(max-width: ${max}px)`);
    const on = () => setPhone(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, [max]);
  return phone;
}

// ── Blocchi da aggiungere ─────────────────────────────────────────────────────

const GROUPS: { label: string; kinds: NodeKind[] }[] = [
  { label: "Size & shape", kinds: ["resize", "crop", "rotate", "flip", "round"] },
  { label: "Look", kinds: ["filter", "adjust", "blur", "pixelate", "border", "background", "watermark"] },
  { label: "File", kinds: ["compress", "webp", "convert", "exif-strip"] },
  { label: "AI", kinds: ["ai-rename"] },
];

/** Tipo dei dati quando si trascina un blocco dalla colonna alla lavagna. */
const BLOCK_MIME = "application/x-sammapix-block";

function Palette({ onAdd, wrap = false }: { onAdd: (kind: NodeKind) => void; wrap?: boolean }) {
  return (
    <div className="flex flex-col gap-5">
      <span className={`${MONO} text-ink`}>{wrap ? "Add a block" : "Click or drag to add"}</span>
      {GROUPS.map((g) => (
        <div key={g.label} className="flex flex-col gap-2">
          <span className={`${MONO} text-grey`}>{g.label}</span>
          <div className={wrap ? "flex flex-wrap gap-1.5" : "flex flex-col gap-1.5"}>
            {g.kinds.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => onAdd(k)}
                draggable={!wrap}
                onDragStart={(e) => { e.dataTransfer.setData(BLOCK_MIME, k); e.dataTransfer.effectAllowed = "copy"; }}
                title={NODE_SPECS[k].description}
                className={`flex items-center gap-2.5 rounded-[10px] bg-white px-3 text-left font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-[transform,background-color] duration-200 ${EASE} hover:bg-lime active:scale-[.97] ${wrap ? "min-h-[44px] text-[13px]" : "py-2.5 text-sm"}`}
              >
                <PixelIcon kind={KIND_ICON[k]} size={18} />
                {NODE_SPECS[k].label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Modelli pronti ────────────────────────────────────────────────────────────

function TemplatesDropdown({ onSelect }: { onSelect: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ${EASE} ${open ? "bg-lime" : "bg-white hover:bg-lime"}`}
      >
        Templates <span className="font-mono text-xs">{STUDIO_TEMPLATES.length}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${EASE} ${open ? "rotate-180" : ""}`} strokeWidth={2.25} />
      </button>
      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-50 max-h-[420px] w-[min(320px,calc(100vw-36px))] overflow-y-auto overscroll-contain rounded-2xl bg-white py-1 shadow-[0_0_0_2px_#0A0A0A,0_18px_40px_rgba(0,0,0,0.12)]">
          {STUDIO_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => { onSelect(tpl.id); setOpen(false); }}
              className="flex w-full flex-col gap-0.5 px-4 py-2.5 text-left hover:bg-lime focus-visible:bg-lime focus-visible:outline-none"
            >
              <span className="text-sm font-bold text-ink">{tpl.label}</span>
              <span className="text-[13px] leading-snug text-grey">{tpl.description}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const HANDLE_CSS = `
.studio-handle { transition: background-color .15s, box-shadow .15s; }
.studio-handle:hover { background: #CCFF4D !important; box-shadow: 0 0 0 2px #0A0A0A; }
.studio-flow .react-flow__controls { box-shadow: 0 0 0 1.5px #0A0A0A; border-radius: 10px; overflow: hidden; }
.studio-flow .react-flow__controls-button { width: 32px; height: 32px; border-bottom: 1px solid #0A0A0A; }
.studio-flow .react-flow__controls-button:hover { background: #CCFF4D; }
.studio-flow .react-flow__edge.animated path { stroke-dasharray: 6; }
`;

// ── Main canvas ────────────────────────────────────────────────────────────────

export interface StudioCanvasProps {
  /** Preset graph to start with (e.g. a combo pipeline). Defaults to Input→Resize→Compress→Output. */
  initialGraph?: { nodes: StudioFlowNode[]; edges: Edge[] };
  /** Dashboard: blocchi con cui partire (consigli) e foto già scelte. */
  startSteps?: { kind: NodeKind; config?: Record<string, unknown> }[];
  startFiles?: File[];
  /** When true, skip the first-visit onboarding overlay (used on combo landing pages). */
  disableOnboarding?: boolean;
}

export default function StudioCanvas({ initialGraph, startSteps, startFiles, disableOnboarding }: StudioCanvasProps = {}) {
  // Nella dashboard le impostazioni stanno nel pannello a destra. Nelle pagine combo si aprono sopra il blocco.
  const dash = !initialGraph;
  const phone = useNarrow(767);
  const gap = 224;
  // Sopra la fila resta lo spazio per il riquadro del blocco scelto.
  const frame = useMemo(
    () => ({ padding: dash ? 0.14 : ({ top: "384px", bottom: "64px", left: "28px", right: "28px" } as const), maxZoom: 1 }),
    [dash]
  );
  const flow = useRef<ReactFlowInstance<StudioFlowNode, Edge> | null>(null);
  const { data: session, status: sessionStatus } = useSession();
  const user = session?.user as { plan?: string } | undefined;
  const isPro = user?.plan === "pro";
  const isAuthenticated = sessionStatus === "authenticated";

  const [{ nodes: initNodes, edges: initEdges }] = useState(() => {
    const g = initialGraph ?? (startSteps?.length ? buildComboGraph(startSteps) : buildInitialGraph());
    if (startFiles?.length) g.nodes.forEach((n) => { if (n.data.kind === "input") n.data = { ...n.data, files: startFiles }; });
    return { nodes: lineUp(g.nodes, g.edges, gap), edges: g.edges };
  });
  const [nodes, setNodes, onNodesChangeRaw] = useNodesState<StudioFlowNode>(initNodes);
  const [edges, setEdges, onEdgesChangeRaw] = useEdgesState(initEdges);

  const [running, setRunning] = useState(false);
  const [showUpsell, setShowUpsell] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null); // blocco appena entrato: lampeggia e si fa vedere
  const [over, setOver] = useState(false); // un blocco trascinato è sopra la lavagna
  const [selectedId, setSelectedId] = useState<string | null>(() => initNodes.find((n) => isProcessingKind(n.data.kind))?.id ?? null);

  // Dopo ogni cambio di blocchi, riporta tutta la catena nella vista.
  const refit = useCallback(() => {
    setTimeout(() => flow.current?.fitView({ ...frame, duration: 320 }), 60);
  }, [frame]);

  // Pagine combo: passando sopra un blocco si apre il suo riquadro, senza cliccare.
  const hover = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const peek = useCallback((e: React.MouseEvent, id: string) => {
    clearTimeout(hover.current);
    if (e.buttons === 0) hover.current = setTimeout(() => setSelectedId(id), 160);
  }, []);
  React.useEffect(() => () => clearTimeout(hover.current), []);

  // Il blocco aggiunto lampeggia. Sul telefono la catena sta sopra: la pagina ci torna da sola.
  React.useEffect(() => {
    if (!addedId) return;
    if (phone) document.getElementById(`studio-${addedId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    const t = setTimeout(() => setAddedId(null), 1400);
    return () => clearTimeout(t);
  }, [addedId, phone]);

  // ── Dirty state ───────────────────────────────────────────────────────────────
  // `hasRun` tracks whether at least one run has produced results.
  // `dirty` becomes true only after a run when structural/config changes happen.
  const [hasRun, setHasRun] = useState(false);
  const [dirty, setDirty] = useState(false);

  // ── AI Rename auth warning ─────────────────────────────────────────────────
  const [showAiRenameWarning, setShowAiRenameWarning] = useState(false);

  // ── Onboarding overlay (FIX 5) ────────────────────────────────────────────────
  // Show only on the very first visit; localStorage key guards it.
  const ONBOARDING_KEY = "sammapix-studio-welcomed";
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    if (disableOnboarding || startSteps?.length) return false;
    if (typeof window === "undefined") return false;
    return !localStorage.getItem(ONBOARDING_KEY);
  });

  // When set to a node id, the InputConfig component for that node will
  // programmatically click its hidden file input via a custom DOM event.
  const [triggerPickerForNode, setTriggerPickerForNode] = useState<string | null>(null);

  const dismissOnboarding = useCallback(() => {
    localStorage.setItem(ONBOARDING_KEY, "1");
    setShowOnboarding(false);
  }, []);

  // Load a template from the onboarding overlay and open the file picker.
  const loadTemplateAndPick = useCallback(
    (templateId: string) => {
      const tpl = STUDIO_TEMPLATES.find((t) => t.id === templateId);
      if (!tpl) return;
      const { nodes: tplNodes, edges: tplEdges } = expandTemplate(tpl);
      setNodes(lineUp(tplNodes, tplEdges, gap));
      setEdges(tplEdges);
      setSelectedId(tplNodes.find((n) => isProcessingKind(n.data.kind))?.id ?? null);
      setNotice(null);
      refit();
      setHasRun(false);
      setDirty(false);
      setShowAiRenameWarning(false);
      if (!isPro) {
        const tplSteps = tplNodes.filter((n) => isProcessingKind(n.data.kind)).length;
        if (tplSteps > FREE_MAX_STEPS) setShowUpsell(true);
      }
      dismissOnboarding();
      // Find the input node id so we can open its file picker.
      const inputNode = tplNodes.find((n) => n.data.kind === "input");
      if (inputNode) {
        setTriggerPickerForNode(inputNode.id);
      }
    },
    [setNodes, setEdges, isPro, dismissOnboarding, gap, refit]
  );

  // ── Auto-run (FIX 5) ──────────────────────────────────────────────────────────
  // True once the first auto-run has fired so we never repeat it.
  const autoRunFiredRef = useRef(false);

  // Ref to always read the latest node/edge snapshot in async callbacks
  const nodesRef = useRef(nodes);
  nodesRef.current = nodes;

  // ── Structural change wrappers (mark dirty after a run) ───────────────────────
  //
  // We intercept add/remove/connect/disconnect here.
  // Drag-position changes come through onNodesChange as "position" type events,
  // which we do NOT mark dirty.

  const onNodesChange: OnNodesChange<StudioFlowNode> = useCallback(
    (changes) => {
      onNodesChangeRaw(changes);
      if (!hasRun) return;
      // Only add/remove events mark dirty (not "position", "select", "dimensions")
      const structural = changes.some(
        (c) => c.type === "add" || c.type === "remove"
      );
      if (structural) setDirty(true);
    },
    [onNodesChangeRaw, hasRun]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      onEdgesChangeRaw(changes);
      if (!hasRun) return;
      // Edge add/remove = structural
      const structural = changes.some(
        (c) => c.type === "add" || c.type === "remove"
      );
      if (structural) setDirty(true);
    },
    [onEdgesChangeRaw, hasRun]
  );

  // ── Node data updater ────────────────────────────────────────────────────────

  const patchNodeData = useCallback(
    (id: string, patch: Partial<StudioNodeData>) => {
      setNodes((prev) =>
        prev.map((n) =>
          n.id === id
            ? { ...n, data: { ...n.data, ...patch } }
            : n
        )
      );
    },
    [setNodes]
  );

  // ── Config change handler ────────────────────────────────────────────────────

  const handleConfigChange = useCallback(
    (nodeId: string, configPatch: Record<string, unknown>) => {
      setNodes((prev) =>
        prev.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                data: {
                  ...n.data,
                  config: {
                    ...n.data.config,
                    ...configPatch,
                  },
                },
              }
            : n
        )
      );
      // Config change marks dirty after a run
      if (hasRun) setDirty(true);
    },
    [setNodes, hasRun]
  );

  // ── Files change handler ──────────────────────────────────────────────────────

  // handleRun is defined below; we need a stable ref to call it from handleFilesChange
  // without a circular dependency. The ref is updated every render.
  const handleRunRef = useRef<() => void>(() => {});

  const handleFilesChange = useCallback(
    (nodeId: string, files: File[]) => {
      patchNodeData(nodeId, { files });
      setNotice(null);
      // New file upload: only structural if we already ran (triggers re-run hint)
      if (hasRun) setDirty(true);

      // Auto-run: fire once on the first file upload if the graph has a valid path.
      // We check via a timeout so the state update for `files` has been flushed.
      if (!autoRunFiredRef.current && !hasRun) {
        autoRunFiredRef.current = true;
        // Defer to next tick to let React flush the files state update.
        setTimeout(() => {
          handleRunRef.current();
        }, 0);
      }
    },
    [patchNodeData, hasRun]
  );

  // Toglie un blocco e ricuce la catena: quello prima si attacca a quello dopo.
  const handleDelete = useCallback(
    (nodeId: string) => {
      const target = nodes.find((n) => n.id === nodeId);
      if (!target || !isProcessingKind(target.data.kind)) return;
      const into = edges.filter((e) => e.target === nodeId);
      const from = edges.filter((e) => e.source === nodeId);
      const nextNodes = nodes.filter((n) => n.id !== nodeId);
      const nextEdges = edges.filter((e) => e.source !== nodeId && e.target !== nodeId);
      if (into.length === 1 && from.length === 1) nextEdges.push(wire(into[0].source, from[0].target));
      setNodes(lineUp(nextNodes, nextEdges, gap));
      setEdges(nextEdges);
      setSelectedId((cur) => (cur === nodeId ? null : cur));
      setShowUpsell(false);
      if (hasRun) setDirty(true);
      refit();
    },
    [nodes, edges, setNodes, setEdges, hasRun, gap, refit]
  );

  const callbacks = useMemo<StudioCallbacks>(
    () => ({
      onConfigChange: handleConfigChange,
      onFilesChange: handleFilesChange,
      onDelete: handleDelete,
    }),
    [handleConfigChange, handleFilesChange, handleDelete]
  );

  // First uploaded image — shared with Crop nodes for a live draggable preview.
  const firstInputFile = useMemo<File | null>(() => {
    const input = nodes.find((n) => n.data.kind === "input");
    return input?.data.files?.[0] ?? null;
  }, [nodes]);

  // Set the flowing-green animation on edges entering a node.
  const animateEdgesInto = useCallback(
    (nodeId: string, animated: boolean) => {
      setEdges((prev) =>
        prev.map((e) =>
          e.target === nodeId
            ? {
                ...e,
                animated,
                style: {
                  ...EDGE_STYLE,
                  strokeWidth: animated ? 3 : 2,
                },
              }
            : e
        )
      );
    },
    [setEdges]
  );

  // Reset all edges to the idle green style.
  const resetEdges = useCallback(() => {
    setEdges((prev) =>
      prev.map((e) => ({ ...e, animated: false, style: { ...EDGE_STYLE } }))
    );
  }, [setEdges]);

  // ── Connection validation ────────────────────────────────────────────────────

  const isValidConnection = useCallback<IsValidConnection>(
    (connection) => {
      const source: string = connection.source;
      const target: string = connection.target;
      if (!source || !target) return false;
      if (source === target) return false;
      if (wouldCreateCycle(source, target, edges)) return false;
      return true;
    },
    [edges]
  );

  const onConnect: OnConnect = useCallback(
    (connection) => {
      setEdges((prev) =>
        addEdge(
          { ...connection, ...DEFAULT_EDGE_OPTIONS },
          prev
        )
      );
      if (hasRun) setDirty(true);
    },
    [setEdges, hasRun]
  );

  // ── Add node ─────────────────────────────────────────────────────────────────

  const addNode = useCallback(
    (kind: NodeKind, dropX?: number) => {
      // Gate: only processing nodes (non-input, non-output) count toward the free limit.
      if (!isPro && isProcessingKind(kind)) {
        const currentSteps = nodes.filter((n) => isProcessingKind(n.data.kind)).length;
        if (currentSteps >= FREE_MAX_STEPS) {
          setShowUpsell(true);
          if (phone) setTimeout(() => document.getElementById("studio-limit")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
          return;
        }
      }
      const id = nextNodeId();
      const newNode: StudioFlowNode = {
        id,
        type: "studioNode",
        position: { x: 120 + Math.random() * 160, y: 360 },
        data: { kind, config: { ...NODE_SPECS[kind].defaultConfig }, status: "idle" },
      };
      // Con un clic entra prima dell'uscita. Trascinato, entra tra i due blocchi dove lo lasci.
      // Se la catena è stata smontata a mano, resta libero.
      const output = nodes.find((n) => n.data.kind === "output");
      const line = chainOf(nodes, edges);
      let link = output ? edges.filter((e) => e.target === output.id) : [];
      if (line && dropX !== undefined) {
        const before = line.filter((n) => n.position.x + (gap - 56) / 2 < dropX).length;
        const at = Math.min(Math.max(before, 1), line.length - 1);
        link = edges.filter((e) => e.source === line[at - 1].id && e.target === line[at].id);
      }
      let nextEdges = edges;
      if (link.length === 1) {
        nextEdges = [...edges.filter((e) => e !== link[0]), wire(link[0].source, id), wire(id, link[0].target)];
      }
      const nextNodes = [...nodes, newNode];
      setNodes(lineUp(nextNodes, nextEdges, gap));
      setEdges(nextEdges);
      setSelectedId(id);
      setAddedId(id);
      setShowUpsell(false);
      if (hasRun) setDirty(true);
      refit();
    },
    [nodes, edges, isPro, setNodes, setEdges, hasRun, gap, refit, phone]
  );

  // ── Load template ─────────────────────────────────────────────────────────────

  const loadTemplate = useCallback(
    (templateId: string) => {
      const tpl = STUDIO_TEMPLATES.find((t) => t.id === templateId);
      if (!tpl) return;
      const { nodes: tplNodes, edges: tplEdges } = expandTemplate(tpl);
      // Le foto già scelte restano al loro posto.
      const kept = nodesRef.current.find((n) => n.data.kind === "input")?.data.files ?? [];
      tplNodes.forEach((n) => { if (n.data.kind === "input") n.data = { ...n.data, files: kept }; });
      setNodes(lineUp(tplNodes, tplEdges, gap));
      setEdges(tplEdges);
      setSelectedId(tplNodes.find((n) => isProcessingKind(n.data.kind))?.id ?? null);
      setNotice(null);
      refit();
      // Reset all run-state when a template loads
      setHasRun(false);
      setDirty(false);
      setShowAiRenameWarning(false);
      // Warn free users if the template contains more than FREE_MAX_STEPS processing nodes.
      if (!isPro) {
        const tplSteps = tplNodes.filter((n) => isProcessingKind(n.data.kind)).length;
        if (tplSteps > FREE_MAX_STEPS) {
          setShowUpsell(true);
        }
      }
    },
    [setNodes, setEdges, isPro, gap, refit]
  );

  // ── Run pipeline ─────────────────────────────────────────────────────────────

  const handleRun = useCallback(async (opts?: { silent?: boolean }) => {
    const currentNodes = nodesRef.current;

    // Check if any ai-rename node is in the graph and user is not authenticated
    const hasAiRename = currentNodes.some((n) => n.data.kind === "ai-rename");
    if (hasAiRename && !isAuthenticated) {
      if (!opts?.silent) setShowAiRenameWarning(true);
      return;
    }
    setShowAiRenameWarning(false);

    const uploaded: File[] = currentNodes
      .filter((n) => n.data.kind === "input")
      .flatMap((n) => n.data.files ?? []);

    if (uploaded.length === 0) {
      // Silent auto-run with no files: do nothing (no alert)
      if (!opts?.silent) setNotice("Choose your photos in the Input block first.");
      return;
    }

    // Reset all node statuses + clear stale previews
    setNodes((prev) =>
      prev.map((n) => ({
        ...n,
        data: {
          ...n.data,
          status: "idle" as NodeStatus,
          errorMsg: undefined,
          previewBlob: undefined,
          previewCount: undefined,
          outdated: false,
          results: n.data.kind === "output" ? [] : n.data.results,
        },
      }))
    );

    setNotice(null);
    setRunning(true);
    setDirty(false);
    resetEdges();

    const graph: StudioGraph = {
      nodes: currentNodes.map((n) => ({
        id: n.id,
        kind: n.data.kind,
        config: n.data.config,
      })),
      edges: edges.map((e) => ({ source: e.source, target: e.target })),
    };

    try {
      await runGraph(graph, uploaded, {
        onNodeStart: (nodeId) => {
          patchNodeData(nodeId, { status: "running" });
          animateEdgesInto(nodeId, true);
        },
        onNodeDone: (nodeId, outputs) => {
          const node = nodesRef.current.find((n) => n.id === nodeId);
          const isOutput = node?.data.kind === "output";
          patchNodeData(nodeId, {
            status: "done",
            previewBlob: outputs[0]?.blob,
            previewCount: outputs.length,
            outdated: false,
            ...(isOutput ? { results: outputs } : {}),
          });
          animateEdgesInto(nodeId, false);
        },
        onNodeError: (nodeId, error) => {
          patchNodeData(nodeId, {
            status: "error",
            errorMsg: error.message,
          });
          animateEdgesInto(nodeId, false);
        },
      });
      setHasRun(true);
      const done = currentNodes.find((n) => n.data.kind === "output");
      if (done) setSelectedId(done.id);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice(`Something stopped the chain: ${msg}`);
    } finally {
      setRunning(false);
    }
  }, [edges, setNodes, patchNodeData, animateEdgesInto, resetEdges, isAuthenticated]);

  // Keep the ref pointing to the latest handleRun so handleFilesChange can call it
  // without creating a circular dependency or stale closure.
  React.useEffect(() => {
    handleRunRef.current = () => handleRun({ silent: true });
  });

  // Emit custom event when a picker should open for a specific input node.
  React.useEffect(() => {
    if (!triggerPickerForNode) return;
    window.dispatchEvent(
      new CustomEvent("studio:open-picker", { detail: { nodeId: triggerPickerForNode } })
    );
    setTriggerPickerForNode(null);
  }, [triggerPickerForNode]);

  // When dirty becomes true, mark all nodes with existing previews as outdated
  const prevDirty = useRef(false);
  React.useEffect(() => {
    if (dirty && !prevDirty.current) {
      setNodes((prev) =>
        prev.map((n) =>
          n.data.previewBlob || (n.data.kind === "output" && (n.data.results?.length ?? 0) > 0)
            ? { ...n, data: { ...n.data, outdated: true } }
            : n
        )
      );
    }
    prevDirty.current = dirty;
  }, [dirty, setNodes]);

  // Nelle pagine tool la lavagna nasce nascosta: appena ha una misura vera, si inquadra la catena.
  const watchSize = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    let width = 0;
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      if (w > 0 && w !== width) refit();
      width = w;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [refit]);

  // ── Render ────────────────────────────────────────────────────────────────────

  const chain = useMemo(() => chainOf(nodes, edges), [nodes, edges]);
  const stepIds = (chain ?? nodes).filter((n) => isProcessingKind(n.data.kind) && (chain || edges.some((e) => e.target === n.id))).map((n) => n.id).join(",");
  const view = useMemo(
    () => ({ popover: !dash && !phone, selectedId, addedId, steps: new Map(stepIds.split(",").filter(Boolean).map((id, i) => [id, i + 1])) }),
    [dash, phone, selectedId, addedId, stepIds]
  );
  const stepCount = nodes.filter((n) => isProcessingKind(n.data.kind)).length;
  const selected = nodes.find((n) => n.id === selectedId);

  const counter = (
    <span className="inline-flex items-center gap-2.5">
      <span className={`whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.06em] ${!isPro && stepCount > FREE_MAX_STEPS ? "text-[#B42318]" : "text-ink"}`}>
        {isPro ? `${stepCount} ${stepCount === 1 ? "step" : "steps"} · no limit` : `${stepCount} / ${FREE_MAX_STEPS} steps`}
      </span>
      {!isPro && (
        <span aria-hidden="true" className="inline-flex gap-[3px]">
          {Array.from({ length: FREE_MAX_STEPS }, (_, i) => (
            <span key={i} className={`h-2 w-[18px] shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ${EASE} ${i < stepCount ? "bg-lime" : "bg-white"}`} />
          ))}
        </span>
      )}
    </span>
  );

  const runButton = (
    <button type="button" onClick={() => handleRun()} disabled={running} className={`${BTN_LIME} h-12 md:h-11`}>
      {running ? <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.5} /> : <Play className="h-3.5 w-3.5 fill-current" strokeWidth={2.5} />}
      {running ? "Running…" : dirty ? "Run again" : "Run"}
    </button>
  );

  const strips = (
    <>
      {showUpsell && (
        <div id="studio-limit" role="status" className="flex flex-col items-start gap-3 rounded-xl bg-ink px-4 py-3.5 text-white sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm leading-normal">{stepCount >= FREE_MAX_STEPS ? <><b>You already use {stepCount} blocks.</b> Free allows {FREE_MAX_STEPS}. Remove one with the × to swap it.</> : <b>Free: {FREE_MAX_STEPS} steps per chain.</b>}</span>
          <span className="flex items-center gap-2">
            <Link href="/dashboard/upgrade" className={`${BTN_ON_INK} h-10 !px-4 !text-sm`}>Go Pro · ${PRICE_PRO_MONTHLY} a month</Link>
            <button type="button" onClick={() => setShowUpsell(false)} aria-label="Close" className="flex h-10 w-8 items-center justify-center hover:text-lime"><XIcon className="h-4 w-4" strokeWidth={2.25} /></button>
          </span>
        </div>
      )}
      {showAiRenameWarning && (
        <div role="alert" className="flex items-center justify-between gap-3 rounded-xl bg-lime px-4 py-3 text-sm text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <span><b>AI Rename needs an account.</b> <Link href="/auth/signin" className="font-bold underline underline-offset-4">Sign in</Link> or remove that block.</span>
          <button type="button" onClick={() => setShowAiRenameWarning(false)} aria-label="Close" className="flex h-8 w-8 shrink-0 items-center justify-center"><XIcon className="h-4 w-4" strokeWidth={2.25} /></button>
        </div>
      )}
      {notice && (
        <div role="alert" className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm font-bold text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Close" className="flex h-8 w-8 shrink-0 items-center justify-center"><XIcon className="h-4 w-4" strokeWidth={2.25} /></button>
        </div>
      )}
    </>
  );

  const settings = (
    <div className="flex flex-col gap-3.5">
      <span className={`${MONO} text-grey`}>Selected block</span>
      {selected ? (
        <>
          <span className="flex items-center gap-3">
            <PixelIcon kind={KIND_ICON[selected.data.kind]} size={30} />
            <span className="font-display text-2xl font-bold tracking-[-0.03em]">{NODE_SPECS[selected.data.kind].label}</span>
          </span>
          <p className="m-0 text-sm leading-normal text-grey">{NODE_SPECS[selected.data.kind].description}</p>
          <NodeSettings key={selected.id} id={selected.id} data={selected.data} listen={selected.data.kind === "input"} />
        </>
      ) : (
        <p className="m-0 text-sm leading-normal text-grey">Click a block in the chain to see its settings.</p>
      )}
    </div>
  );

  const footNote = (
    <span className="inline-flex items-center gap-2 text-[13px] leading-snug text-grey">
      <PixelIcon kind="lock" size={16} />Every block runs in your browser, except AI Rename.
    </span>
  );

  const welcome = showOnboarding && (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-4" onClick={dismissOnboarding}>
      <div role="dialog" aria-modal="true" aria-labelledby="studio-welcome" onClick={(e) => e.stopPropagation()} className="relative w-full max-w-[520px] rounded-2xl bg-white p-6 text-ink shadow-[0_0_0_2px_#0A0A0A] md:p-8">
        <button type="button" autoFocus onClick={dismissOnboarding} aria-label="Close" className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-lg hover:bg-lime"><XIcon className="h-5 w-5" strokeWidth={2.25} /></button>
        <span className={`${MONO} text-grey`}>Node Studio</span>
        <h2 id="studio-welcome" className="m-0 mt-2 font-display text-[28px] font-bold leading-none tracking-[-0.04em] md:text-[34px]">Where do you start?</h2>
        <p className="m-0 mt-3 text-[15px] leading-normal text-grey">Put image tools in a row and run them on all your photos in one go.</p>
        <div className="mt-6 flex flex-col">
          {([
            ["Get photos ready for the web", "Resize, compress, WebP", "optimize-images"],
            ["Prepare an Instagram post", "Crop, resize, compress", "instagram-ready"],
          ] as const).map(([title, sub, id]) => (
            <button key={id} type="button" onClick={() => loadTemplateAndPick(id)} className="group flex items-center justify-between gap-4 border-t border-ink py-4 text-left hover:bg-lime">
              <span className="flex flex-col gap-0.5"><span className="font-display text-lg font-bold">{title}</span><span className="text-sm text-grey">{sub}</span></span>
              <span aria-hidden="true" className="pr-2 text-lg">→</span>
            </button>
          ))}
          <button type="button" onClick={dismissOnboarding} className="flex items-center justify-between gap-4 border-y border-ink py-4 text-left hover:bg-lime">
            <span className="flex flex-col gap-0.5"><span className="font-display text-lg font-bold">Build it myself</span><span className="text-sm text-grey">Start from Resize and Compress</span></span>
            <span aria-hidden="true" className="pr-2 text-lg">→</span>
          </button>
        </div>
      </div>
    </div>
  );

  const canvas = (
    <ReactFlow
      className="studio-flow"
      nodes={nodes}
      edges={edges}
      onInit={(i) => { flow.current = i; }}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={(_, n) => setSelectedId(n.id)}
      onNodeMouseEnter={dash ? undefined : (e, n) => peek(e, n.id)}
      onNodeMouseLeave={() => clearTimeout(hover.current)}
      onNodeDragStart={() => clearTimeout(hover.current)}
      onConnect={onConnect}
      isValidConnection={isValidConnection}
      onBeforeDelete={async ({ nodes: gone, edges: cut }) => {
        if (gone.length === 0) return cut.length > 0;
        gone.forEach((n) => handleDelete(n.id));
        return false;
      }}
      nodeTypes={studioNodeTypes}
      defaultEdgeOptions={DEFAULT_EDGE_OPTIONS}
      connectionRadius={45}
      fitView
      fitViewOptions={frame}
      minZoom={0.2}
      zoomOnScroll={false}
      preventScrolling={false}
      deleteKeyCode={["Delete", "Backspace"]}
      proOptions={{ hideAttribution: true }}
    >
      <Background variant={BackgroundVariant.Dots} gap={18} size={1.5} color="#C9C9C0" bgColor="#F6F6F1" />
      <Controls showInteractive={false} />
    </ReactFlow>
  );

  // Telefono: niente lavagna da trascinare, la catena è una lista dall'alto in basso.
  const list = (
    <div className="flex flex-col gap-5">
      <div className="bg-paper p-[18px] shadow-[inset_0_0_0_1px_#0A0A0A] [background-image:radial-gradient(#C9C9C0_1px,transparent_1px)] [background-size:16px_16px]">
        {(chain ?? nodes).map((n, i) => (
          <React.Fragment key={n.id}>
            {i > 0 && <span aria-hidden="true" className="ml-6 block h-3.5 w-0.5 bg-ink" />}
            <div id={`studio-${n.id}`} className={`relative transition-colors duration-200 ${EASE} ${n.data.kind === "output" ? "bg-ink text-white" : n.id === selectedId ? "bg-lime" : "bg-white"} ${n.data.status === "error" ? "shadow-[0_0_0_2px_#B42318]" : n.data.status === "running" || n.id === addedId ? "shadow-[0_0_0_2px_#0A0A0A,0_0_0_5px_#CCFF4D]" : "shadow-[0_0_0_2px_#0A0A0A]"}`}>
              <button type="button" onClick={() => setSelectedId(n.id)} aria-pressed={n.id === selectedId} className="flex w-full items-center p-3 pr-12 text-left">
                <NodeFace data={n.data} step={view.steps.get(n.id)} row />
              </button>
              {isProcessingKind(n.data.kind) && (
                <button type="button" onClick={() => handleDelete(n.id)} aria-label={`Remove ${NODE_SPECS[n.data.kind].label}`} className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-grey">
                  <XIcon className="h-4 w-4" strokeWidth={2.25} />
                </button>
              )}
              {n.id === selectedId && (
                <div className="border-t-2 border-ink bg-white p-3 text-ink"><NodeSettings id={n.id} data={n.data} listen={n.data.kind === "input"} /></div>
              )}
              {n.data.kind === "input" && n.id !== selectedId && <div className="px-3 pb-3"><InputPicker files={n.data.files} nodeId={n.id} listen /></div>}
            </div>
          </React.Fragment>
        ))}
      </div>
      {strips}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink pt-3.5">{counter}{runButton}</div>
      {dash && <div><TemplatesDropdown onSelect={loadTemplate} /></div>}
      <Palette onAdd={addNode} wrap />
      {footNote}
    </div>
  );

  return (
    <StudioCallbacksContext.Provider value={callbacks}>
      <StudioSourceContext.Provider value={firstInputFile}>
        <StudioViewContext.Provider value={view}>
          <style>{HANDLE_CSS}</style>
          {welcome}
          {phone ? (
            <div className={dash ? "px-[18px] pb-7 pt-5" : "p-3"}>{list}</div>
          ) : (
            <div className="flex h-full min-h-0 flex-col bg-white text-ink">
              {/* Pagine combo: la foto scelta al passo 1 entra da qui, qualunque blocco sia selezionato. */}
              {!dash && nodes.filter((n) => n.data.kind === "input").map((n) => (
                <div key={n.id} hidden><InputPicker files={n.data.files} nodeId={n.id} /></div>
              ))}
              <div className={`flex shrink-0 flex-wrap items-center justify-between gap-x-5 gap-y-3 ${dash ? "border-b border-ink px-8 pb-6 xl:px-11" : "border-b-[1.5px] border-ink px-4 py-3"}`}>
                <TemplatesDropdown onSelect={loadTemplate} />
                <div className="flex items-center gap-[18px]">{counter}{runButton}</div>
              </div>
              <div ref={watchSize} className={`flex min-h-0 flex-none ${dash ? "h-[720px]" : "h-[620px]"}`}>
                <aside className={`shrink-0 overflow-y-auto overscroll-contain border-r border-ink ${dash ? "w-[230px] px-[22px] py-6" : "w-[190px] p-4"}`}>
                  <Palette onAdd={addNode} />
                </aside>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div
                    className={`relative min-h-0 flex-1 ${over ? "shadow-[inset_0_0_0_4px_#CCFF4D]" : ""}`}
                    onDragOver={(e) => {
                      if (!e.dataTransfer.types.includes(BLOCK_MIME)) return;
                      e.preventDefault();
                      e.dataTransfer.dropEffect = "copy";
                      setOver(true);
                    }}
                    onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false); }}
                    onDrop={(e) => {
                      const kind = e.dataTransfer.getData(BLOCK_MIME) as NodeKind;
                      setOver(false);
                      if (!kind || !NODE_SPECS[kind]) return;
                      e.preventDefault();
                      e.stopPropagation();
                      addNode(kind, flow.current?.screenToFlowPosition({ x: e.clientX, y: e.clientY }).x);
                    }}
                  >
                    {canvas}
                    {!dash && !showUpsell && !notice && !showAiRenameWarning && (
                      <p className="pointer-events-none absolute bottom-4 right-5 m-0 pl-20 text-right text-[13px] leading-snug text-grey">Point at a block to see its result and change it.</p>
                    )}
                    <div className="absolute inset-x-5 bottom-5 z-10 flex flex-col gap-2 pl-10 empty:hidden">{strips}</div>
                  </div>
                  {dash && <div className="flex items-center justify-between gap-4 border-t border-ink px-6 py-3.5">{footNote}</div>}
                </div>
                {dash && <aside className="w-[300px] shrink-0 overflow-y-auto overscroll-contain border-l border-ink px-[22px] py-6">{settings}</aside>}
              </div>
              {dash && <div className="border-t border-ink" />}
            </div>
          )}
        </StudioViewContext.Provider>
      </StudioSourceContext.Provider>
    </StudioCallbacksContext.Provider>
  );
}
