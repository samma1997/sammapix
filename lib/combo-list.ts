// Elenco /combos (rebrand 2026, tavola «Combo»): 3 gruppi, ordine e passi come nella tavola.
// I passi sono verificati contro gli step veri di lib/combos.ts.
import type { PixelKind } from "@/components/brand/PixelIcon";
import type { BrowserGroup, BrowserItem } from "@/components/tools/AllToolsBrowser";

export const COMBO_GROUPS: BrowserGroup[] = [
  { key: "fast", title: "Lighter and faster", desc: "For the web, email and storage", icon: "compress" as PixelKind },
  { key: "social", title: "Ready for social", desc: "The right size for every platform", icon: "crop" as PixelKind },
  { key: "style", title: "Protect and style", desc: "Watermark, blur, black & white", icon: "watermark" as PixelKind },
];

const L: [string, string, string, string][] = [
  ["fast", "resize-compress", "Resize and Compress", "Resize → Compress"],
  ["fast", "optimize-images", "Optimize Images for Web", "Resize → Compress → WebP"],
  ["fast", "resize-webp", "Resize and Convert to WebP", "Resize → WebP"],
  ["fast", "strip-exif-compress", "Strip EXIF and Compress", "Strip EXIF → Compress"],
  ["fast", "crop-resize", "Crop and Resize", "Crop → Resize"],
  ["fast", "crop-webp", "Crop and Convert to WebP", "Crop → WebP"],
  ["fast", "compress-webp", "Compress and Convert to WebP", "Compress → WebP"],
  ["fast", "convert-compress", "Convert and Compress", "Convert → Compress"],
  ["fast", "crop-compress", "Crop and Compress", "Crop → Compress"],
  ["social", "instagram-ready", "Resize Image for Instagram", "Crop → Resize → Compress"],
  ["social", "profile-picture", "Round Profile Picture Maker", "Crop → Circle"],
  ["social", "youtube-thumbnail", "YouTube Thumbnail Maker", "Crop → Resize → Compress"],
  ["social", "pinterest-pin", "Pinterest Pin Maker", "Crop → Resize → Compress"],
  ["social", "whatsapp-dp", "WhatsApp DP Maker", "Crop → Resize"],
  ["social", "tiktok-pfp", "TikTok Profile Picture Maker", "Crop → Resize"],
  ["social", "linkedin-profile-picture", "LinkedIn Profile Picture Maker", "Crop → Resize"],
  ["social", "facebook-profile-picture", "Facebook Profile Picture Maker", "Crop → Resize"],
  ["social", "discord-pfp", "Discord PFP Maker", "Crop → Resize"],
  ["social", "youtube-banner", "YouTube Banner Maker", "Crop → Resize"],
  ["social", "x-header", "Twitter / X Header Maker", "Crop → Resize"],
  ["social", "linkedin-banner", "LinkedIn Banner Maker", "Crop → Resize"],
  ["style", "watermark-resize", "Watermark and Resize", "Watermark → Resize"],
  ["style", "grayscale-compress", "Black & White and Compress", "Grayscale → Compress"],
  ["style", "watermark-compress", "Watermark and Compress", "Watermark → Compress"],
  ["style", "resize-watermark-compress", "Resize, Watermark and Compress", "Resize → Watermark → Compress"],
  ["style", "sepia-compress", "Sepia and Compress", "Sepia → Compress"],
  ["style", "pixelate-image", "Pixelate Image", "Pixelate"],
  ["style", "blur-image", "Blur Image", "Blur"],
];

export const COMBO_ITEMS: BrowserItem[] = L.map(([g, slug, name, sub]) => ({ g, name, href: `/tools/${slug}`, sub }));

export const COMBO_SYNONYMS: Record<string, string> = {
  smaller: "compress", shrink: "compress", lighter: "compress", reduce: "compress",
  ig: "instagram", insta: "instagram", twitter: "x", pfp: "profile", avatar: "profile", dp: "profile",
  bw: "black", mono: "black", privacy: "exif", gps: "exif", logo: "watermark",
};
