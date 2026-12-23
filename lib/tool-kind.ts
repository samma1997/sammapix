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

// ── Testi del riquadro "passo 1" (ToolStage) per le pagine fatte in automatico ──
// Solo cose vere: la riga sotto il bottone dice se il file resta sul dispositivo
// o se una copia va al nostro server (controllato nel codice di ogni tool).
import type { StageText } from "@/components/tool-ui/ToolStage";

// Mandano sempre una copia del file al nostro server (API /api/ai/*, /api/heic-convert).
const SERVER = ["alt-text", "ai-rename", "image-to-text", "transcribe", "extract-document", "smartsort", "ai-organize", "heic"];
// Lavorano nel browser, ma le foto HEIC che il browser non sa leggere vanno al server (/api/heic-preview).
const HEIC_FALLBACK = ["weblift", "blogdrop", "cull", "exif", "filmlab", "travelmap", "twinhunt"];

// Si comincia scrivendo o incollando, non da un file: il tool si vede subito, senza il passo 1.
const DIRECT = ["password-generator", "url-encode-decode", "aspect-ratio", "qr-code-generator", "barcode-generator", "hash-generator", "json-formatter", "image-to-base64"];

const NOUN: Record<ToolKind, string> = { img: "photos", pdf: "PDF", vid: "video", arch: "archive", app: "file" };
const NOUN_BY_ID: Record<string, string> = {
  "word-to-pdf": "Word file", "txt-to-pdf": "text file", "jpg-to-pdf": "photos", "heic": "HEIC photos",
  "png-to-jpg": "PNG files", "webp-to-jpg": "WebP files", "webp-to-png": "WebP files", "avif-to-jpg": "AVIF files",
  "svg-to-png": "SVG files", "open-psd": "PSD file", "open-tiff": "TIFF file", "raw-converter": "RAW photos",
  "jxl": "images", "transcribe": "audio or video", "extract-audio": "video", "gif-to-mp4": "GIF",
  "apk-extractor": ".apk file", "ipa-extractor": ".ipa file", "iso-extractor": ".iso file",
  "minecraft-extractor": "Minecraft file", "3d-viewer": "3D model", "qr-code-reader": "QR image",
  "barcode-reader": "barcode image", "hash-generator": "file", "extract-document": "document",
};

export function stageText(id: string): StageText {
  const kind = toolKind(id);
  const noun = NOUN_BY_ID[id] ?? NOUN[kind];
  const note = id === "heic"
    ? "Photos up to 4.4 MB are converted on our server, bigger ones in your browser"
    : SERVER.includes(id)
    ? "A copy is sent to our server to do the work"
    : HEIC_FALLBACK.includes(id)
      ? "Works in your browser · HEIC photos it can’t read go to our server"
      : "Works in your browser · nothing is uploaded";
  return {
    direct: DIRECT.includes(id),
    steps: [`Choose your ${noun}`, "Set it up", "Download"],
    noun,
    button: `Choose ${noun}`,
    note,
    ghost: "Your files will show up here",
    ghostText: "Then pick the settings and download the result.",
  };
}

// ── Versione italiana (pagine /it) ──
export const KIND_LABEL_IT: Record<ToolKind, string> = { arch: "ARCHIVI", img: "IMMAGINI", pdf: "PDF", vid: "VIDEO", app: "APP E DISCHI" };
const NOUN_IT: Record<ToolKind, string> = { img: "foto", pdf: "PDF", vid: "video", arch: "archivio", app: "file" };
export function stageTextIt(id: string, noun?: string): StageText {
  const kind = toolKind(id);
  const n = noun ?? NOUN_IT[kind];
  const note = id === "heic"
    ? "Le foto fino a 4,4 MB vengono convertite sul nostro server, quelle più grandi nel tuo browser"
    : SERVER.includes(id)
    ? "Una copia va al nostro server per fare il lavoro"
    : HEIC_FALLBACK.includes(id)
      ? "Lavora nel tuo browser · le foto HEIC che non sa leggere vanno al nostro server"
      : "Lavora nel tuo browser · non carica niente";
  return {
    direct: DIRECT.includes(id),
    steps: [`Scegli le ${n}`, "Imposta", "Scarica"],
    noun: n,
    button: `Scegli le ${n}`,
    note,
    ghost: "I file compariranno qui",
    ghostText: "Poi scegli le impostazioni e scarica il risultato.",
    labels: { start: "PASSO 1 · INIZIA QUI", pick: "Scegli le", drop: "Trascina qui le", letGo: "Lascia andare, si apre subito", or: "oppure", step2: "Passo 2" },
  };
}
