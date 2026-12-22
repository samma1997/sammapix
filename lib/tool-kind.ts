// Che tipo di file tratta ogni tool: decide l'icona pixel e la voce nel percorso (TOOLS / ARCHIVES / ...).
// Stesse liste della Home (components/home/HomeTools.tsx).
import type { PixelKind } from "@/components/brand/PixelIcon";

export type ToolKind = Extract<PixelKind, "arch" | "img" | "pdf" | "vid" | "app">;

const ARCH = ["unrar", "open-7z", "zip-creator", "tar-gz", "rar-to-zip", "7z-to-zip", "tar-to-zip", "extract-jar", "open-gz", "open-xz", "open-cab"];
const VID = ["compress-video", "convert-video", "video-to-gif", "mute-video", "resize-video", "trim-video", "extract-audio", "gif-to-mp4", "ai-label-video", "transcribe"];
const APP = ["apk-extractor", "ipa-extractor", "iso-extractor", "minecraft-extractor", "3d-viewer", "qr-code-generator", "qr-code-reader", "barcode-generator", "barcode-reader", "hash-generator", "url-encode-decode", "password-generator", "json-formatter"];

export function toolKind(id: string): ToolKind {
  if (ARCH.includes(id)) return "arch";
  if (VID.includes(id)) return "vid";
  if (APP.includes(id)) return "app";
  if (id.includes("pdf") || id === "extract-document") return "pdf";
  return "img";
}

export const KIND_LABEL: Record<ToolKind, string> = { arch: "ARCHIVES", img: "IMAGES", pdf: "PDF", vid: "VIDEO", app: "APPS & DISKS" };
