"use client";

// browser-image-compression is imported dynamically inside compressImage to
// keep it out of the initial bundle. It is only fetched when the user actually
// uploads a JPEG — the Canvas path (WebP / PNG / GIF) never needs it.
import { CompressionResult, ImageFormat } from "@/types/image";
import { calculateSavings } from "./utils";

export interface CompressConfig {
  quality: number; // 1-100
  convertToWebP: boolean;
  maxWidthOrHeight?: number;
  removeExif?: boolean;
}

function qualityToDecimal(quality: number): number {
  return Math.max(0.01, Math.min(1, quality / 100));
}

export async function compressImage(
  file: File,
  config: CompressConfig,
  onProgress?: (progress: number) => void
): Promise<CompressionResult> {
  const originalSize = file.size;
  onProgress?.(10);

  let resultBlob: Blob;
  let outputFormat: ImageFormat;

  const hasAlphaChannel = /\/(png|webp|gif)$/i.test(file.type);
  const isJpeg = /\/jpe?g$/i.test(file.type);
  const mozBlob =
    !config.convertToWebP && isJpeg ? await encodeWithMozJpeg(file, config) : null;

  if (config.convertToWebP) {
    // Only downscale above SAFE_MAX_DIMENSION (or a size the user picked)
    const maxDim = config.maxWidthOrHeight ?? SAFE_MAX_DIMENSION;
    resultBlob = await convertToWebPCanvas(file, qualityToDecimal(config.quality), maxDim);
    outputFormat = "webp";
    onProgress?.(80);
  } else if (hasAlphaChannel) {
    // For PNG/WebP/GIF with transparency: compress using canvas re-encode
    // in the ORIGINAL format. Never silently convert to a different format.
    const maxDim = config.maxWidthOrHeight ?? SAFE_MAX_DIMENSION;
    const qualityDec = qualityToDecimal(config.quality);

    const canvasBlob = await compressWithCanvas(file, qualityDec, maxDim);
    if (canvasBlob.size < originalSize) {
      resultBlob = canvasBlob;
      outputFormat = getMimeOutputFormat(file.type);
    } else {
      // Canvas re-encode didn't help — keep original, never increase file size
      resultBlob = file;
      outputFormat = getMimeOutputFormat(file.type);
    }
    onProgress?.(80);
  } else if (mozBlob) {
    // JPEG: MozJPEG (WASM, runs in the browser — nothing is uploaded).
    // Matches server-side compressors on size/quality on our benchmark photo.
    resultBlob = mozBlob.size < originalSize ? mozBlob : file;
    outputFormat = getMimeOutputFormat(file.type);
    onProgress?.(80);
  } else {
    // Use browser-image-compression for JPEG and other opaque formats.
    // (Also the fallback if the MozJPEG encoder fails to load.)
    // Dynamic import so this ~30 kB library is code-split and only fetched
    // when the user uploads their first JPEG — never on page load.
    const { default: imageCompression } = await import("browser-image-compression");
    const targetMB = Math.max(0.3, (config.quality / 100) * 2);
    const options = {
      maxSizeMB: targetMB,
      useWebWorker: true,
      initialQuality: qualityToDecimal(config.quality),
      maxWidthOrHeight: config.maxWidthOrHeight ?? SAFE_MAX_DIMENSION,
      exifOrientation: config.removeExif ? -1 : undefined,
      onProgress: (p: number) => {
        onProgress?.(10 + (p * 0.7));
      },
    };

    const compressed = await imageCompression(file, options);

    // Guard: if compression made the file larger (e.g. already-optimized JPEGs),
    // return the original file unchanged- never increase file size
    if (compressed.size >= originalSize) {
      resultBlob = file;
    } else {
      resultBlob = compressed;
    }

    outputFormat = getMimeOutputFormat(file.type);
  }

  onProgress?.(90);

  // For WebP: guard against size increase (rare but possible for tiny/already-optimized images)
  // If the WebP output is larger, return the original file to avoid inflating the download
  if (config.convertToWebP && resultBlob.size >= originalSize) {
    resultBlob = file;
    outputFormat = getMimeOutputFormat(file.type);
  }

  const { savedBytes, savedPercent } = calculateSavings(originalSize, resultBlob.size);

  onProgress?.(100);

  return {
    blob: resultBlob,
    originalSize,
    compressedSize: resultBlob.size,
    savedBytes,
    savedPercent,
    format: outputFormat,
  };
}

// Canvas hard limit is ~16k px a side and memory grows with w*h, so we only
// downscale above this — never silently to 2560 as before.
const SAFE_MAX_DIMENSION = 8192;

/**
 * Encode a JPEG with MozJPEG (@jsquash/jpeg, WASM). The UI quality scale is
 * shifted by 10 because MozJPEG's trellis quantisation looks as good at q70
 * as the browser encoder does at q80 (benchmark 22/12/2026: 1706×2560 photo,
 * browser q80 383 KB / 43.4 dB PSNR, MozJPEG q70 219 KB / 41.2 dB, no visible
 * difference at 1:1). Returns null on any failure so the caller falls back.
 */
async function encodeWithMozJpeg(file: File, config: CompressConfig): Promise<Blob | null> {
  try {
    const bitmap = await createImageBitmap(file); // applies EXIF orientation
    let w = bitmap.width;
    let h = bitmap.height;
    const maxDim = config.maxWidthOrHeight ?? SAFE_MAX_DIMENSION;
    if (w > maxDim || h > maxDim) {
      const ratio = Math.min(maxDim / w, maxDim / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    const imageData = ctx.getImageData(0, 0, w, h);
    const { encode } = await import("@jsquash/jpeg");
    const quality = Math.max(1, Math.min(95, Math.round(config.quality) - 10));
    const buffer = await encode(imageData, { quality });
    return new Blob([buffer], { type: "image/jpeg" });
  } catch {
    return null;
  }
}

export async function convertToWebPCanvas(
  file: File,
  quality: number = 0.8,
  maxDimension: number = 2560
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      // Resize if image exceeds maxDimension
      let { naturalWidth: w, naturalHeight: h } = img;
      if (w > maxDimension || h > maxDimension) {
        const ratio = Math.min(maxDimension / w, maxDimension / h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas context not available"));
        return;
      }

      // Only add white background for formats without alpha (JPEG).
      // PNG, WebP, GIF support transparency- preserve it.
      const hasAlpha = /\/(png|webp|gif)$/i.test(file.type);
      if (!hasAlpha) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, w, h);

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("Failed to convert to WebP"));
          }
        },
        "image/webp",
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };

    img.src = url;
  });
}

/**
 * Canvas-based compression that preserves transparency for PNG/WebP/GIF.
 * Redraws at the same format (no JPEG conversion), optionally downsizing.
 */
async function compressWithCanvas(
  file: File,
  quality: number,
  maxDimension: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      let { naturalWidth: w, naturalHeight: h } = img;
      if (w > maxDimension || h > maxDimension) {
        const ratio = Math.min(maxDimension / w, maxDimension / h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas context not available"));
        return;
      }

      // No white fill- preserve transparency
      ctx.drawImage(img, 0, 0, w, h);

      // Output in the same format as input to keep alpha channel
      const outputMime = file.type || "image/png";
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("Canvas compression failed"));
          }
        },
        outputMime,
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };

    img.src = url;
  });
}

function getMimeOutputFormat(mimeType: string): ImageFormat {
  const map: Record<string, ImageFormat> = {
    "image/jpeg": "jpeg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/avif": "avif",
  };
  return map[mimeType] || "jpeg";
}

export function getOutputFilename(
  originalName: string,
  format: ImageFormat,
  aiName?: string
): string {
  const base = aiName
    ? aiName
    : originalName.replace(/\.[^.]+$/, "");

  const ext = format === "jpeg" ? "jpg" : format;
  return `${base}.${ext}`;
}

export function createObjectURL(blob: Blob): string {
  return URL.createObjectURL(blob);
}

export function revokeObjectURL(url: string): void {
  URL.revokeObjectURL(url);
}
