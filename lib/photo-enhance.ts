"use client";

/**
 * Browser-based photo enhancement. Three engines, fastest first:
 *  1. gpu   Swin2SR light on WebGPU, in a Web Worker (a few seconds per photo)
 *  2. webgl ESRGAN on WebGL, the same engine as /tools/upscale (phones and older browsers)
 *  3. cpu   Swin2SR light on WASM, slow, only when there is no graphics support at all
 * Phones try 2 before 1. An engine that fails or takes too long is dropped for the rest of the visit.
 */

export type EnhanceEngine = "gpu" | "webgl" | "cpu";

export interface PhotoEnhanceResult {
  blob: Blob;
  originalSize: number;
  outputSize: number;
  originalWidth: number;
  originalHeight: number;
  enhancedWidth: number;
  enhancedHeight: number;
  engine: EnhanceEngine;
}

// Longest side given to the AI, so the result is up to 2048px (1536px on the slow CPU engine).
const MAX_INPUT_DIM = 1024;
const MAX_INPUT_DIM_CPU = 768;

// Longest silence we accept from the GPU worker: first the model download, then each tile.
const GPU_LOAD_MS = 60_000;
const GPU_TILE_MS = 2_500;
const WEBGL_MS = 120_000;

let cachedWorker: Worker | null = null;
let engines: EnhanceEngine[] | null = null;

async function getEngines(): Promise<EnhanceEngine[]> {
  if (engines) return engines;
  const list: EnhanceEngine[] = [];
  try {
    const gpu = (navigator as Navigator & { gpu?: { requestAdapter: () => Promise<unknown> } }).gpu;
    if (gpu && (await gpu.requestAdapter())) list.push("gpu");
  } catch {
    // no WebGPU
  }
  if (document.createElement("canvas").getContext("webgl2")) list.push("webgl");
  // Phones start from the lighter engine: their graphics chip is slow on Swin2SR.
  if (/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)) list.reverse();
  list.push("cpu");
  engines = list;
  return list;
}

function dropWorker() {
  cachedWorker?.terminate();
  cachedWorker = null;
}

type Output = { blob: Blob; width: number; height: number };

function runWorker(bitmap: ImageBitmap, device: "webgpu" | "wasm", onProgress?: (p: number) => void): Promise<Output> {
  const worker = (cachedWorker ??= new Worker(new URL("./photo-enhance.worker.ts", import.meta.url), { type: "module" }));

  return new Promise<Output>((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      clearTimeout(timer);
      worker.removeEventListener("message", onMessage);
      worker.removeEventListener("error", onError);
    };
    const fail = (message: string) => {
      finish();
      dropWorker();
      reject(new Error(message));
    };
    const watch = (ms: number) => {
      if (device !== "webgpu") return;
      clearTimeout(timer);
      timer = setTimeout(() => fail("The graphics chip took too long."), ms);
    };
    const onError = () => fail("Enhancement failed.");
    const onMessage = async (e: MessageEvent) => {
      const data = e.data;
      if (!data || typeof data !== "object") return;
      if (data.type === "progress") {
        // The first tile also compiles the shaders, so it gets more time.
        watch(data.value < 35 ? GPU_LOAD_MS : data.value <= 45 ? 20_000 : GPU_TILE_MS);
        onProgress?.(data.value);
      } else if (data.type === "error") {
        fail(data.message || "Enhancement failed.");
      } else if (data.type === "done") {
        finish();
        try {
          const { imageData, width, height } = data as { imageData: ImageData; width: number; height: number };
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d")!.putImageData(imageData, 0, 0);
          resolve({ blob: await toPng(canvas), width, height });
        } catch (err) {
          reject(err instanceof Error ? err : new Error(String(err)));
        }
      }
    };
    worker.addEventListener("message", onMessage);
    worker.addEventListener("error", onError);
    watch(GPU_LOAD_MS);
    worker.postMessage({ type: "enhance", imageBitmap: bitmap, maxInputDim: device === "wasm" ? MAX_INPUT_DIM_CPU : MAX_INPUT_DIM, device }, [bitmap]);
  });
}

function toPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not save the photo."))), "image/png")
  );
}

async function runWebgl(bitmap: ImageBitmap, onProgress?: (p: number) => void): Promise<Output> {
  const scale = Math.min(1, MAX_INPUT_DIM / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const url = URL.createObjectURL(await toPng(canvas));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const { aiUpscale } = await import("@/components/tools/AiUpscaleEngine");
    const out = await Promise.race([
      aiUpscale(img, { scale: 2, onProgress }),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("The graphics chip took too long.")), WEBGL_MS)),
    ]);
    return { blob: out.blob, width: out.newWidth, height: out.newHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function enhancePhoto(file: File, onProgress?: (progress: number) => void): Promise<PhotoEnhanceResult> {
  onProgress?.(2);
  let lastError: unknown;
  for (const engine of [...(await getEngines())]) {
    const bitmap = await createImageBitmap(file); // each engine consumes its own copy
    const { width: originalWidth, height: originalHeight } = bitmap;
    try {
      const out = engine === "webgl" ? await runWebgl(bitmap, onProgress) : await runWorker(bitmap, engine === "gpu" ? "webgpu" : "wasm", onProgress);
      onProgress?.(100);
      return {
        blob: out.blob,
        originalSize: file.size,
        outputSize: out.blob.size,
        originalWidth,
        originalHeight,
        enhancedWidth: out.width,
        enhancedHeight: out.height,
        engine,
      };
    } catch (err) {
      lastError = err;
      if (engines && engines.length > 1) engines = engines.filter((x) => x !== engine);
      onProgress?.(2);
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Enhancement failed.");
}
