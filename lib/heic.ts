"use client";

// HEIC/HEIF → JPEG in the browser (nothing is uploaded), so tools that only
// understand JPEG/PNG/WebP can take iPhone photos. Same libraries as the
// HEIC Converter tool: native decode (Safari) → heic-to (WASM) → heic2any.

export function isHeicFile(file: File): boolean {
  return /^image\/hei[cf]$/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);
}

async function decodeToJpegBlob(file: File, quality: number): Promise<Blob> {
  try {
    const bitmap = await withTimeout(createImageBitmap(file), 15000);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/jpeg", quality)
    );
  } catch {
    // Not decodable natively (Chrome, Firefox) — fall through to WASM.
  }
  try {
    const { heicTo } = await import("heic-to");
    return await withTimeout(heicTo({ blob: file, type: "image/jpeg", quality }), 30000);
  } catch {
    // fall through
  }
  const heic2any = (await import("heic2any")).default;
  const result = await withTimeout(heic2any({ blob: file, toType: "image/jpeg", quality }), 30000);
  return Array.isArray(result) ? result[0] : result;
}

/** Converts a HEIC/HEIF file to a high-quality JPEG File (same name, .jpg). */
export async function heicToJpegFile(file: File, quality = 0.95): Promise<File> {
  const blob = await decodeToJpegBlob(file, quality);
  const name = file.name.replace(/\.(heic|heif)$/i, "") + ".jpg";
  return new File([blob], name, { type: "image/jpeg", lastModified: file.lastModified });
}
