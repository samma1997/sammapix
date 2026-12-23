// I limiti veri di ogni tool, come li applica il suo codice (components/tools/*), con un account.
// [voce, Free, Pro]. Valore uguale = vale per tutti. Tool senza limiti suoi: nessuna riga.
import { MAX_FILES_PRO, MAX_FILES_REGISTERED, MAX_FILE_SIZE_FREE, MAX_FILE_SIZE_PRO, MAX_GEOSORT_FREE, MAX_GEOSORT_PRO } from "@/lib/constants";

export type LimitRow = [string, string, string];
const mb = (b: number) => `${Math.round(b / 1048576)} MB`;
const N: LimitRow = ["Files at once", String(MAX_FILES_REGISTERED), String(MAX_FILES_PRO)];
const SIZE: LimitRow = ["Size per file", mb(MAX_FILE_SIZE_FREE), mb(MAX_FILE_SIZE_PRO)];
const max = (v: string): LimitRow => ["Size per file", v, v];
const ARCHIVE: LimitRow[] = [["Archive size", "200 MB", "No limit"]];
const VIDEO: LimitRow[] = [["Video size", "500 MB", "4 GB"], ["On a phone", "250 MB", "1 GB"]];

const groups: [string, LimitRow[]][] = [
  ["compress webp ai-rename remove-bg", [N, SIZE]],
  ["croproatio cull exif filmlab stampit travelmap twinhunt resizepack raw-converter heic avif-to-jpg convert-to-avif png-to-jpg webp-to-jpg webp-to-png jxl jpg-to-pdf", [N]],
  ["rotate-image flip-image round-image add-border collage-maker ai-label gif-to-mp4", [N, max("50 MB")]],
  ["svg-to-png color-match", [N, max("20 MB")]],
  ["photo-enhance", [N, max("15 MB")]],
  ["open-psd open-tiff open-ai pdf-merge", [N, max("100 MB")]],
  ["geosort", [["Files at once", String(MAX_GEOSORT_FREE), String(MAX_GEOSORT_PRO)]]],
  ["weblift blogdrop", [N, ["Steps at once", "2", "All"]]],
  ["color-picker ico-generator passport-photo barcode-reader qr-code-reader alt-text image-to-text extract-document", [max("20 MB")]],
  ["image-to-base64 txt-to-pdf", [max("10 MB")]],
  ["add-text-to-image word-to-pdf", [max("50 MB")]],
  ["transcribe pdf-compress pdf-rotate pdf-unlock pdf-page-numbers pdf-protect remove-pdf-pages pdf-watermark pdf-sign pdf-organize crop-pdf flatten-pdf", [max("100 MB")]],
  ["pdf-split", [["Files per split", "50", "500"], max("100 MB")]],
  ["pdf-to-image", [["Pages", "20", "200"]]],
  ["redact-pdf", [["Pages", "15", "300"]]],
  ["upscale", [["AI upscales a day", "5", "100"], ["Longest side", "1000 px", "2500 px"], ["Scale", "2x", "4x"]]],
  ["hash-generator", [max("500 MB")]],
  ["zip-creator", [["Files at once", "500", "500"]]],
  ["compress-video convert-video video-to-gif mute-video resize-video trim-video extract-audio ai-label-video", VIDEO],
  ["unrar open-7z tar-gz rar-to-zip 7z-to-zip tar-to-zip open-gz open-xz open-cab extract-jar", ARCHIVE],
];
const BY_SLUG = new Map(groups.flatMap(([slugs, rows]) => slugs.split(" ").map((s) => [s, rows] as const)));
export const limitsFor = (slug: string): LimitRow[] => BY_SLUG.get(slug) ?? [];
