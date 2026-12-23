// Elenco leggero dei tool per la dashboard: nome, gruppo e icona pixel.
// Nomi e gruppi vengono da lib/all-tools (la stessa lista di /tools).
import type { PixelKind } from "@/components/brand/PixelIcon";
import { ALL_TOOLS, type GroupKey } from "@/lib/all-tools";
import { toolKind } from "@/lib/tool-kind";
import type { Persona } from "@/types/persona";

export type DashTool = { slug: string; name: string; g: GroupKey; href: string };

export const DASH_TOOLS: DashTool[] = ALL_TOOLS.map((t) => ({
  slug: t.href.split("/").pop() || "",
  name: t.name,
  g: t.g,
  href: `/dashboard${t.href}`,
}));

const BY_SLUG = new Map(DASH_TOOLS.map((t) => [t.slug, t]));
export const dashTool = (slug: string) => BY_SLUG.get(slug);

/** Icona pixel più vicina a quello che fa il tool. */
export function toolIcon(slug: string): PixelKind {
  if (/pdf/.test(slug) || slug === "extract-document") return "pdf";
  const kind = toolKind(slug);
  if (kind !== "img") return kind;
  if (/(rename|alt-text|smartsort|ai-organize|cull|image-to-text|remove-bg|weblift|blogdrop)/.test(slug)) return "ai";
  if (/(upscale|enhance)/.test(slug)) return "big";
  if (/(resize|rotate|flip|aspect-ratio)/.test(slug)) return "resize";
  if (/(crop|passport|grid-splitter|profile|pfp|dp|banner|header|thumbnail|pin|instagram)/.test(slug)) return "crop";
  if (/(compress|optimize)/.test(slug)) return "compress";
  if (/(exif|geosort|travelmap)/.test(slug)) return "exif";
  if (/(stampit|watermark|ai-label|add-text)/.test(slug)) return "watermark";
  if (/(webp|heic|jxl|avif|-to-|raw|open-)/.test(slug)) return "convert";
  return "img";
}

export const PERSONA_KEY = "sammapix-persona";
export const PERSONAS: { id: Persona; label: string; plural: string; tools: string[] }[] = [
  { id: "photographer", label: "Photographer", plural: "photographers", tools: ["cull", "ai-rename", "exif", "filmlab", "raw-converter", "stampit", "geosort", "compress"] },
  { id: "blogger", label: "Blogger / Content Creator", plural: "bloggers", tools: ["compress", "ai-rename", "alt-text", "webp", "blogdrop", "resizepack", "batchname", "croproatio"] },
  { id: "ecommerce", label: "E-commerce Seller", plural: "online sellers", tools: ["compress", "remove-bg", "ai-rename", "resizepack", "stampit", "webp", "batchname", "alt-text"] },
  { id: "developer", label: "Developer", plural: "developers", tools: ["compress", "webp", "resizepack", "svg-to-png", "json-formatter", "image-to-base64", "ico-generator", "3d-viewer"] },
  { id: "social", label: "Social Media Manager", plural: "social media managers", tools: ["instagram-ready", "croproatio", "resizepack", "instagram-grid-splitter", "youtube-thumbnail", "stampit", "collage-maker", "compress"] },
];

// ── "Che cosa vuoi farci?": azioni per tipo di file ──────────────────────────
export type FileAction = { title: string; slug: string };
type FileType = { icon: PixelKind; label: string; actions: FileAction[] };

const IMG: FileAction[] = [
  { title: "Make it smaller", slug: "compress" },
  { title: "Resize it", slug: "resizepack" },
  { title: "Crop it", slug: "croproatio" },
  { title: "Get it ready for the web", slug: "optimize-images" },
  { title: "Remove location & EXIF", slug: "exif" },
  { title: "Rename it with AI", slug: "ai-rename" },
];
const TYPES: Record<string, FileType> = {
  // Solo gli strumenti che leggono davvero gli HEIC (provati uno a uno con un file vero).
  heic: { icon: "img", label: "iPhone photo", actions: [{ title: "Convert to JPG", slug: "heic" }, ...IMG.filter((a) => ["compress", "exif", "ai-rename"].includes(a.slug))] },
  raw: { icon: "img", label: "RAW photo", actions: [{ title: "Convert to JPG", slug: "raw-converter" }] },
  img: { icon: "img", label: "image", actions: IMG },
  svg: { icon: "img", label: "vector image", actions: [{ title: "Turn it into a PNG", slug: "svg-to-png" }] },
  gif: { icon: "vid", label: "GIF", actions: [{ title: "Turn it into an MP4", slug: "gif-to-mp4" }, { title: "Make it smaller", slug: "compress" }] },
  pdf: { icon: "pdf", label: "document", actions: [
    { title: "Make it smaller", slug: "pdf-compress" },
    { title: "Join with other PDFs", slug: "pdf-merge" },
    { title: "Split the pages", slug: "pdf-split" },
    { title: "Turn pages into images", slug: "pdf-to-image" },
    { title: "Sign it", slug: "pdf-sign" },
    { title: "Add a password", slug: "pdf-protect" },
  ] },
  vid: { icon: "vid", label: "video", actions: [
    { title: "Make it smaller", slug: "compress-video" },
    { title: "Cut a part", slug: "trim-video" },
    { title: "Turn it into a GIF", slug: "video-to-gif" },
    { title: "Take the audio out", slug: "extract-audio" },
    { title: "Mute it", slug: "mute-video" },
    { title: "Turn speech into text", slug: "transcribe" },
  ] },
  audio: { icon: "vid", label: "audio", actions: [{ title: "Turn speech into text", slug: "transcribe" }] },
  rar: { icon: "arch", label: "archive", actions: [{ title: "Open it", slug: "unrar" }, { title: "Turn it into a ZIP", slug: "rar-to-zip" }] },
  "7z": { icon: "arch", label: "archive", actions: [{ title: "Open it", slug: "open-7z" }, { title: "Turn it into a ZIP", slug: "7z-to-zip" }] },
  tar: { icon: "arch", label: "archive", actions: [{ title: "Turn it into a ZIP", slug: "tar-to-zip" }] },
  tgz: { icon: "arch", label: "archive", actions: [{ title: "Open it", slug: "tar-gz" }, { title: "Turn it into a ZIP", slug: "tar-to-zip" }] },
  gz: { icon: "arch", label: "archive", actions: [{ title: "Open it", slug: "open-gz" }] },
  xz: { icon: "arch", label: "archive", actions: [{ title: "Open it", slug: "open-xz" }] },
  cab: { icon: "arch", label: "archive", actions: [{ title: "Open it", slug: "open-cab" }] },
  jar: { icon: "arch", label: "Java archive", actions: [{ title: "Open it", slug: "extract-jar" }] },
  apk: { icon: "app", label: "Android app", actions: [{ title: "Open it", slug: "apk-extractor" }] },
  ipa: { icon: "app", label: "iPhone app", actions: [{ title: "Open it", slug: "ipa-extractor" }] },
  iso: { icon: "app", label: "disk image", actions: [{ title: "Open it", slug: "iso-extractor" }] },
  docx: { icon: "pdf", label: "Word file", actions: [{ title: "Turn it into a PDF", slug: "word-to-pdf" }] },
  txt: { icon: "pdf", label: "text file", actions: [{ title: "Turn it into a PDF", slug: "txt-to-pdf" }] },
  psd: { icon: "img", label: "Photoshop file", actions: [{ title: "Open it", slug: "open-psd" }] },
  tiff: { icon: "img", label: "TIFF image", actions: [{ title: "Open it", slug: "open-tiff" }] },
  ai: { icon: "img", label: "Illustrator file", actions: [{ title: "Open it", slug: "open-ai" }] },
  jxl: { icon: "img", label: "JPEG XL image", actions: [{ title: "Convert it", slug: "jxl" }] },
  json: { icon: "app", label: "JSON file", actions: [{ title: "Format and check it", slug: "json-formatter" }] },
  model: { icon: "app", label: "3D model", actions: [{ title: "Look at it in 3D", slug: "3d-viewer" }] },
  mc: { icon: "arch", label: "Minecraft file", actions: [{ title: "Open it", slug: "minecraft-extractor" }] },
};
const EXT: Record<string, keyof typeof TYPES> = {
  heic: "heic", heif: "heic",
  cr2: "raw", cr3: "raw", nef: "raw", arw: "raw", dng: "raw", raf: "raw", orf: "raw", rw2: "raw",
  jpg: "img", jpeg: "img", png: "img", webp: "img", avif: "img", bmp: "img", svg: "svg", gif: "gif",
  pdf: "pdf", mp4: "vid", mov: "vid", webm: "vid", mkv: "vid", avi: "vid", m4v: "vid",
  mp3: "audio", wav: "audio", m4a: "audio", ogg: "audio",
  rar: "rar", "7z": "7z", tar: "tar", tgz: "tgz", gz: "gz", gzip: "gz", xz: "xz", cab: "cab", jar: "jar", war: "jar",
  apk: "apk", ipa: "ipa", iso: "iso", docx: "docx", txt: "txt", psd: "psd", tif: "tiff", tiff: "tiff", ai: "ai", jxl: "jxl",
  json: "json", stl: "model", obj: "model", glb: "model", gltf: "model", mcpack: "mc", mcworld: "mc", mcaddon: "mc", mctemplate: "mc",
};

export function describeFile(name: string): { ext: string; type: FileType | null } {
  const low = name.toLowerCase();
  const ext = low.endsWith(".tar.gz") ? "tgz" : low.includes(".") ? low.split(".").pop() || "" : "";
  return { ext, type: EXT[ext] ? TYPES[EXT[ext]] : null };
}

export function fileSize(bytes: number): string {
  if (bytes < 1048576) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return bytes < 1073741824 ? `${(bytes / 1048576).toFixed(1)} MB` : `${(bytes / 1073741824).toFixed(1)} GB`;
}
