/// <reference lib="webworker" />

/**
 * Web Worker for AI photo enhancement.
 *
 * Runs Swin2SR super-resolution off the main thread so the page stays
 * responsive while the model processes the image.
 *
 * Protocol:
 *   main → worker: { type: "enhance", imageBitmap, maxInputDim, device }
 *   worker → main: { type: "progress", value: number }
 *                | { type: "done", imageData, width, height }
 *                | { type: "error", message: string }
 */

import { pipeline, env, RawImage } from "@huggingface/transformers";

declare const self: DedicatedWorkerGlobalScope;

env.allowLocalModels = false;

export type EnhanceDevice = "webgpu" | "wasm";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedPipeline: any = null;

// The light Swin2SR (about 8 MB). The "classical" one took about 30 s per tile on the CPU:
// minutes per photo on a computer, and almost nobody finished on a phone.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getPipeline(device: EnhanceDevice): Promise<any> {
  if (cachedPipeline) return cachedPipeline;
  cachedPipeline = await pipeline("image-to-image", "Xenova/swin2SR-lightweight-x2-64", {
    device,
    dtype: device === "webgpu" ? "fp32" : "q8", // fp16 fails on this model
  });
  return cachedPipeline;
}

interface EnhanceMessage {
  type: "enhance";
  imageBitmap: ImageBitmap;
  maxInputDim: number;
  device: EnhanceDevice;
}

self.addEventListener("message", async (e: MessageEvent<EnhanceMessage>) => {
  if (e.data?.type !== "enhance") return;
  const { imageBitmap, maxInputDim, device } = e.data;

  try {
    self.postMessage({ type: "progress", value: 5 });
    const upscaler = await getPipeline(device);
    self.postMessage({ type: "progress", value: 35 });

    // Downscale very large inputs to keep memory + inference under control.
    let workWidth = imageBitmap.width;
    let workHeight = imageBitmap.height;
    if (Math.max(workWidth, workHeight) > maxInputDim) {
      const scale = maxInputDim / Math.max(workWidth, workHeight);
      workWidth = Math.round(workWidth * scale);
      workHeight = Math.round(workHeight * scale);
    }

    const workCanvas = new OffscreenCanvas(workWidth, workHeight);
    const workCtx = workCanvas.getContext("2d")!;
    workCtx.imageSmoothingQuality = "high";
    workCtx.drawImage(imageBitmap, 0, 0, workWidth, workHeight);
    imageBitmap.close();
    // Run inference tile by tile: the whole image at once runs out of WASM
    // memory (std::bad_alloc) even at 768px. Each tile gets a small overlap
    // that is cut away when stitching, so no seams show.
    const full = workCtx.getImageData(0, 0, workWidth, workHeight).data;
    const TILE = 192;
    const PAD = 12;
    const SCALE = 2;
    const outW = workWidth * SCALE;
    const outH = workHeight * SCALE;
    const rgba = new Uint8ClampedArray(outW * outH * 4);
    const tilesX = Math.ceil(workWidth / TILE);
    const tilesY = Math.ceil(workHeight / TILE);
    const totalTiles = tilesX * tilesY;
    let doneTiles = 0;
    self.postMessage({ type: "progress", value: 45 });

    for (let ty = 0; ty < tilesY; ty++) {
      for (let tx = 0; tx < tilesX; tx++) {
        const x0 = tx * TILE;
        const y0 = ty * TILE;
        const w = Math.min(TILE, workWidth - x0);
        const h = Math.min(TILE, workHeight - y0);
        const px0 = Math.max(0, x0 - PAD);
        const py0 = Math.max(0, y0 - PAD);
        const px1 = Math.min(workWidth, x0 + w + PAD);
        const py1 = Math.min(workHeight, y0 + h + PAD);
        const pw = px1 - px0;
        const ph = py1 - py0;

        const rgb = new Uint8ClampedArray(pw * ph * 3);
        for (let y = 0; y < ph; y++) {
          for (let x = 0; x < pw; x++) {
            const si = ((py0 + y) * workWidth + (px0 + x)) * 4;
            const di = (y * pw + x) * 3;
            rgb[di] = full[si];
            rgb[di + 1] = full[si + 1];
            rgb[di + 2] = full[si + 2];
          }
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const output: any = await upscaler(new RawImage(rgb, pw, ph, 3));
        const raw = Array.isArray(output) ? output[0] : output;
        const rw: number = raw.width;
        const ch: number = raw.channels;
        const src: Uint8Array = raw.data;

        // Copy the tile's own area (without the overlap) into the result.
        const offX = (x0 - px0) * SCALE;
        const offY = (y0 - py0) * SCALE;
        for (let y = 0; y < h * SCALE; y++) {
          for (let x = 0; x < w * SCALE; x++) {
            const si = ((offY + y) * rw + (offX + x)) * ch;
            const di = ((y0 * SCALE + y) * outW + (x0 * SCALE + x)) * 4;
            if (ch >= 3) {
              rgba[di] = src[si];
              rgba[di + 1] = src[si + 1];
              rgba[di + 2] = src[si + 2];
            } else {
              rgba[di] = rgba[di + 1] = rgba[di + 2] = src[si];
            }
            rgba[di + 3] = 255;
          }
        }

        doneTiles++;
        self.postMessage({ type: "progress", value: 45 + Math.round((doneTiles / totalTiles) * 45) });
      }
    }

    const imageData = new ImageData(rgba, outW, outH);
    self.postMessage({ type: "progress", value: 95 });
    self.postMessage(
      { type: "done", imageData, width: outW, height: outH },
      // Transfer ownership to avoid copying the pixel buffer.
      [imageData.data.buffer]
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    self.postMessage({ type: "error", message });
  }
});

export {};
