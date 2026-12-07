import type { Metadata } from "next";
import type { ComboStudioStep } from "@/components/tools/ComboStudio";
import type { IconKey } from "@/components/tools/ComboFlowDemo";
import { APP_URL } from "@/lib/constants";

/**
 * Combo landing pages — config-driven. One entry here = one public /tools/<slug>
 * page that embeds the REAL Node Studio canvas with a preset pipeline.
 * Adding a combo is a single object; the page file stays a 3-line shell.
 *
 * Keep each combo targeting a query people actually search, and distinct from
 * the others (avoid cannibalisation). Steps use the existing 15 Studio nodes.
 */

export interface ComboFaq {
  question: string;
  answer: string;
}

export interface ComboDef {
  /** URL slug + tool id. Must match app/tools/<slug>/page.tsx and TOOL_SLUGS. */
  slug: string;
  /** Short product name, e.g. "Resize and Compress". */
  name: string;
  /** H1 on the page. */
  h1: string;
  /** <title>. */
  metaTitle: string;
  /** Meta + OG description. */
  metaDescription: string;
  /** Shorter OG/twitter description. */
  ogDescription: string;
  keywords: string[];
  /** Hero paragraph. Wrap key words in **double asterisks** to bold them. */
  lede: string;
  /** Step pills shown in the hero, e.g. ["1. Resize 1920px", "2. Compress 80%"]. The arrows + "Download ZIP" are added automatically. */
  pills: string[];
  /** Trust check items under the pills. */
  checks: string[];
  /** Nodes for the hero node-flow visual (label + icon key). */
  demoNodes: { label: string; icon: IconKey }[];
  /** Hero demo image from /public. */
  demoSrc: string;
  /** The real pipeline run by ComboStudio. */
  steps: ComboStudioStep[];
  /** HowToUse steps. */
  howTo: { title: string; desc: string }[];
  /** Plain-text answer block for AI/snippets. */
  quickAnswer: string;
  faqs: ComboFaq[];
  /** HowTo schema name. */
  howToSchemaName: string;
  /** HowTo schema steps (name + text). */
  howToSchemaSteps: { name: string; text: string }[];
  /** softwareSchema description. */
  schemaDescription: string;
  /** Related tool ids (cross-link). */
  related: string[];
}

export const COMBOS: Record<string, ComboDef> = {
  "resize-compress": {
    slug: "resize-compress",
    name: "Resize and Compress",
    h1: "Resize and Compress. One Click, Two Steps",
    metaTitle: "Resize and Compress Images Online Free (Batch, No Upload)",
    metaDescription:
      "Resize and compress your images in one click — two steps, one upload. Shrink dimensions to web-friendly size and cut file weight up to 80%. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Resize + compress your images in one click. Web-friendly dimensions and up to 80% smaller files. Batch, free, in-browser.",
    keywords: [
      "resize and compress image",
      "resize and compress online",
      "compress and resize image",
      "reduce image size online",
      "resize compress batch",
      "shrink image dimensions and file size",
    ],
    lede:
      "A combo that does both at once: **resize** your images to a web-friendly size, then **compress** them up to 80% smaller — in a single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Resize 1920px", "2. Compress 80%"],
    checks: ["2 steps · 1 click", "Batch", "Up to 80% smaller", "100% private, no upload"],
    demoNodes: [
      { label: "Resize", icon: "resize" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/cull-italy.webp",
    steps: [
      { kind: "resize", config: { maxPx: 1920 } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is resized to a web-friendly 1920px, then compressed to 80% quality, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To resize and compress images in one step, use SammaPix Resize and Compress — a free combo that runs both operations in a single pass. It resizes each image to a web-friendly 1920px, then compresses it to about 80% quality, cutting file size dramatically while keeping it sharp. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup. For exact sizes or custom pipelines, use Node Studio.",
    howToSchemaName: "How to resize and compress images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "The images are resized to a web-friendly 1920px, then compressed to 80% quality — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo tool that resizes images to a web-friendly size and compresses them in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'resize and compress' do in one step?", answer: "It runs two operations in a single pass: first it resizes each image down to a web-friendly size (max 1920px on the longest side), then it compresses it to about 80% quality. The result is a much smaller file that still looks great — ideal for websites, email and sharing." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I choose the exact size or quality?", answer: "This combo uses a web-friendly preset (1920px, 80%). To pick exact dimensions, quality, or to build your own multi-step pipeline (crop, watermark, WebP, rename…), use Node Studio with a Pro or Day Pass." },
      { question: "What formats can I use?", answer: "JPG, PNG and WebP images. HEIC files from iPhone are converted automatically before the combo runs." },
    ],
    related: ["optimize-images", "resize-webp", "strip-exif-compress"],
  },

  "optimize-images": {
    slug: "optimize-images",
    name: "Optimize Images for Web",
    h1: "Optimize Images for Web. One Click, Three Steps",
    metaTitle: "Optimize Images for Web Online Free (Resize + Compress + WebP)",
    metaDescription:
      "Optimize your images for the web in one click — resize to a web-friendly size, compress up to 80%, and convert to WebP. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Resize, compress and convert to WebP in one click. Up to 80% smaller, web-ready. Batch, free, in-browser.",
    keywords: [
      "optimize images for web",
      "image optimizer online",
      "optimize images online free",
      "resize compress convert webp",
      "web image optimizer",
      "batch image optimizer",
    ],
    lede:
      "The full web-ready combo: **resize** to a web-friendly size, **compress** up to 80%, then convert to **WebP** — in a single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Resize 1920px", "2. Compress 80%", "3. WebP"],
    checks: ["3 steps · 1 click", "Batch", "Smaller + WebP", "100% private, no upload"],
    demoNodes: [
      { label: "Resize", icon: "resize" },
      { label: "Compress", icon: "compress" },
      { label: "WebP", icon: "webp" },
    ],
    demoSrc: "/demo/cull-thailand.webp",
    steps: [
      { kind: "resize", config: { maxPx: 1920 } },
      { kind: "compress", config: { quality: 80 } },
      { kind: "webp", config: { quality: 85 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is resized to 1920px, compressed to 80%, then converted to WebP, in one pass." },
      { title: "Download", desc: "Download each WebP or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To optimize images for the web, use SammaPix Optimize Images — a free combo that resizes to a web-friendly 1920px, compresses to about 80% quality, and converts to WebP in a single pass. WebP alone is 25-35% smaller than JPEG, so the three steps together give the biggest page-speed win. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to optimize images for the web online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is resized to a web-friendly 1920px, compressed to 80%, then converted to WebP — in one pass." },
      { name: "Download", text: "Download each WebP or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that resizes, compresses and converts images to WebP for the web in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'optimize images for web' do here?", answer: "It runs three operations in a single pass: it resizes each image to a web-friendly size (max 1920px on the longest side), compresses it to about 80% quality, then converts it to WebP — the most efficient web format. The result is a dramatically lighter file that still looks sharp, ready to drop into a website." },
      { question: "Why WebP?", answer: "WebP is typically 25-35% smaller than JPEG at the same quality and is supported by every modern browser. Combined with resizing and compression, it's the single biggest win for page-speed and Core Web Vitals." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I change the size, quality or format?", answer: "Yes — each node on the canvas has its own settings. To add more steps (crop, watermark, strip EXIF, AI rename…) or build your own pipeline, use Node Studio with a Pro or Day Pass." },
    ],
    related: ["resize-compress", "resize-webp", "strip-exif-compress"],
  },

  "resize-webp": {
    slug: "resize-webp",
    name: "Resize and Convert to WebP",
    h1: "Resize and Convert to WebP. One Click, Two Steps",
    metaTitle: "Resize and Convert to WebP Online Free (Batch, No Upload)",
    metaDescription:
      "Resize your images and convert them to WebP in one click — web-friendly dimensions and the most efficient web format. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Resize + convert to WebP in one click. Web-friendly dimensions, smallest web format. Batch, free, in-browser.",
    keywords: [
      "resize and convert to webp",
      "resize webp online",
      "resize image to webp",
      "convert to webp and resize",
      "webp resize batch",
      "image to webp online free",
    ],
    lede:
      "A combo that does both at once: **resize** your images to a web-friendly size, then convert them to **WebP** — the smallest modern web format. Single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Resize 1440px", "2. WebP"],
    checks: ["2 steps · 1 click", "Batch", "Smallest web format", "100% private, no upload"],
    demoNodes: [
      { label: "Resize", icon: "resize" },
      { label: "WebP", icon: "webp" },
    ],
    demoSrc: "/demo/cull-france.webp",
    steps: [
      { kind: "resize", config: { maxPx: 1440 } },
      { kind: "webp", config: { quality: 85 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is resized to a web-friendly 1440px, then converted to WebP, in one pass." },
      { title: "Download", desc: "Download each WebP or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To resize and convert images to WebP, use SammaPix Resize and WebP — a free combo that resizes each image to a web-friendly 1440px, then re-encodes it as WebP in a single pass. WebP is 25-35% smaller than JPEG or PNG at the same quality. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to resize and convert images to WebP online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is resized to a web-friendly 1440px, then converted to WebP — in one pass." },
      { name: "Download", text: "Download each WebP or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that resizes images to a web-friendly size and converts them to WebP in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'resize and convert to WebP' do?", answer: "It runs two operations in a single pass: first it resizes each image down to a web-friendly size (max 1440px on the longest side), then it re-encodes it as WebP. You get correctly-sized images in the smallest modern web format, ready for a website." },
      { question: "Why convert to WebP?", answer: "WebP is typically 25-35% smaller than JPEG or PNG at the same visual quality, and every modern browser supports it. Resizing first means you're not shipping oversized images either." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I change the size or quality?", answer: "Yes — each node on the canvas has its own settings. To add more steps or build your own pipeline (crop, compress, watermark, strip EXIF…), use Node Studio with a Pro or Day Pass." },
    ],
    related: ["optimize-images", "resize-compress", "strip-exif-compress"],
  },

  "strip-exif-compress": {
    slug: "strip-exif-compress",
    name: "Strip EXIF and Compress",
    h1: "Remove Metadata and Compress. One Click, Two Steps",
    metaTitle: "Remove Metadata and Compress Images Online Free (No Upload)",
    metaDescription:
      "Strip EXIF metadata and compress your images in one click — remove GPS, camera and date data, then shrink the file up to 80%. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Strip EXIF + compress in one click. Remove GPS/camera data and cut file size up to 80%. Batch, free, in-browser.",
    keywords: [
      "remove metadata and compress image",
      "strip exif and compress",
      "remove exif compress online",
      "delete metadata compress photo",
      "strip gps data and compress",
      "clean metadata image online free",
    ],
    lede:
      "A privacy combo that does both at once: **strip all EXIF** metadata (GPS, camera, date), then **compress** up to 80% smaller — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Strip EXIF", "2. Compress 80%"],
    checks: ["2 steps · 1 click", "Batch", "GPS + camera data removed", "100% private, no upload"],
    demoNodes: [
      { label: "Strip EXIF", icon: "exif" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/cull-japan.webp",
    steps: [
      { kind: "exif-strip" },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "All EXIF metadata is stripped, then each image is compressed to 80%, in one pass." },
      { title: "Download", desc: "Download each clean image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To remove metadata and compress images, use SammaPix Strip EXIF and Compress — a free combo that strips all EXIF data (GPS, camera, date) and then compresses each image to about 80% in a single pass. Because everything runs in your browser and nothing is uploaded, it's genuinely private — the safest way to scrub location data before sharing. It works in batch and needs no signup.",
    howToSchemaName: "How to remove metadata and compress images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "All EXIF metadata (GPS, camera, date) is stripped, then each image is compressed to 80% — in one pass." },
      { name: "Download", text: "Download each clean image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that removes all EXIF metadata and compresses images in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'remove metadata and compress' do?", answer: "It runs two operations in a single pass: first it strips all EXIF metadata — GPS location, camera model, serial number, date and time — from every image, then it compresses the file to about 80% quality. You get privacy-safe, lighter images ready to share." },
      { question: "Which metadata gets removed?", answer: "All embedded EXIF data: GPS coordinates, camera make/model, lens, exposure settings, software, and timestamps. The visible image is untouched; only the hidden data is cleared." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server, which is exactly what you want when scrubbing private metadata. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I add more steps?", answer: "Yes — each node on the canvas has its own settings. To add resize, WebP, watermark or your own pipeline, use Node Studio with a Pro or Day Pass." },
    ],
    related: ["resize-compress", "optimize-images", "resize-webp"],
  },

  // ── Batch 2 (targeted combos with real search demand) ───────────────────────

  "crop-resize": {
    slug: "crop-resize",
    name: "Crop and Resize",
    h1: "Crop and Resize. One Click, Two Steps",
    metaTitle: "Crop and Resize Images Online Free (Batch, No Upload)",
    metaDescription:
      "Crop your images to a clean aspect ratio and resize them in one click — square, 4:5, 16:9 and more, then scale to the size you need. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Crop to a ratio + resize in one click. Square, 4:5, 16:9. Batch, free, in-browser.",
    keywords: [
      "crop and resize image",
      "crop and resize online",
      "resize and crop image",
      "crop resize batch",
      "crop image to size online",
      "crop and scale image free",
    ],
    lede:
      "A combo that does both at once: **crop** every image to a clean aspect ratio (square by default), then **resize** it to the size you need — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Resize 1080px"],
    checks: ["2 steps · 1 click", "Batch", "Clean aspect ratio", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/geosort-italy.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "resize", config: { maxPx: 1080 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is center-cropped to a 1:1 square, then resized to 1080px, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To crop and resize images in one step, use SammaPix Crop and Resize — a free combo that center-crops each image to a clean aspect ratio (1:1 by default, or 4:5, 16:9, 4:3, 3:2) then resizes it to your target size, all in a single pass. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup. Change the ratio or size directly on the canvas.",
    howToSchemaName: "How to crop and resize images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is center-cropped to a 1:1 square, then resized to 1080px — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops images to an aspect ratio and resizes them in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'crop and resize' do in one step?", answer: "It center-crops each image to a chosen aspect ratio (1:1 by default), then resizes it to a target size — in a single pass. You get consistently-shaped, correctly-sized images, ideal for grids, thumbnails and social feeds." },
      { question: "Which ratios can I use?", answer: "1:1 (square), 4:5, 16:9, 4:3, 3:2, or keep the original. Pick it right on the crop node; the resize node sets the final size." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I build a longer pipeline?", answer: "Yes — add compress, WebP, watermark or your own steps on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["resize-compress", "crop-webp", "instagram-ready"],
  },

  "crop-webp": {
    slug: "crop-webp",
    name: "Crop and Convert to WebP",
    h1: "Crop and Convert to WebP. One Click, Two Steps",
    metaTitle: "Crop and Convert to WebP Online Free (Batch, No Upload)",
    metaDescription:
      "Crop your images to a clean ratio and convert them to WebP in one click — square, 4:5, 16:9, then the smallest modern web format. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Crop to a ratio + convert to WebP in one click. Batch, free, in-browser.",
    keywords: [
      "crop and convert to webp",
      "crop image to webp",
      "crop webp online",
      "crop and webp batch",
      "square crop webp",
      "crop to ratio webp free",
    ],
    lede:
      "A combo that does both at once: **crop** every image to a clean aspect ratio, then convert it to **WebP** — the smallest modern web format. Single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. WebP"],
    checks: ["2 steps · 1 click", "Batch", "Clean ratio + WebP", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "WebP", icon: "webp" },
    ],
    demoSrc: "/demo/geosort-japan.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "webp", config: { quality: 85 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is center-cropped to a 1:1 square, then converted to WebP, in one pass." },
      { title: "Download", desc: "Download each WebP or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To crop and convert images to WebP, use SammaPix Crop and WebP — a free combo that center-crops each image to a clean aspect ratio (1:1 by default) then re-encodes it as WebP in a single pass. WebP is 25-35% smaller than JPEG or PNG. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to crop and convert images to WebP online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is center-cropped to a 1:1 square, then converted to WebP — in one pass." },
      { name: "Download", text: "Download each WebP or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops images to an aspect ratio and converts them to WebP in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'crop and convert to WebP' do?", answer: "It center-crops each image to a chosen aspect ratio (1:1 by default), then re-encodes it as WebP — in a single pass. You get consistently-shaped images in the smallest modern web format." },
      { question: "Which ratios can I use?", answer: "1:1 (square), 4:5, 16:9, 4:3, 3:2, or keep the original. Choose it on the crop node." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I add resize or compression?", answer: "Yes — add more steps on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["crop-resize", "resize-webp", "optimize-images"],
  },

  "compress-webp": {
    slug: "compress-webp",
    name: "Compress and Convert to WebP",
    h1: "Compress and Convert to WebP. One Click, Two Steps",
    metaTitle: "Compress and Convert to WebP Online Free (Batch, No Upload)",
    metaDescription:
      "Compress your images and convert them to WebP in one click — cut quality weight, then switch to the smallest modern format. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Compress + convert to WebP in one click. Smallest files. Batch, free, in-browser.",
    keywords: [
      "compress and convert to webp",
      "compress to webp online",
      "webp compressor",
      "compress webp image",
      "reduce webp size",
      "compress image to webp free",
    ],
    lede:
      "A combo for the lightest possible files: **compress** each image, then convert it to **WebP** — the smallest modern web format. Single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Compress 80%", "2. WebP"],
    checks: ["2 steps · 1 click", "Batch", "Smallest files", "100% private, no upload"],
    demoNodes: [
      { label: "Compress", icon: "compress" },
      { label: "WebP", icon: "webp" },
    ],
    demoSrc: "/demo/geosort-france.webp",
    steps: [
      { kind: "compress", config: { quality: 80 } },
      { kind: "webp", config: { quality: 82 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is compressed to 80%, then converted to WebP, in one pass." },
      { title: "Download", desc: "Download each WebP or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To compress images and convert them to WebP, use SammaPix Compress and WebP — a free combo that compresses each image then re-encodes it as WebP in a single pass, giving you the lightest possible files. WebP is 25-35% smaller than JPEG at the same quality. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to compress and convert images to WebP online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is compressed to 80%, then converted to WebP — in one pass." },
      { name: "Download", text: "Download each WebP or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that compresses images and converts them to WebP in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'compress and convert to WebP' do?", answer: "It compresses each image, then re-encodes it as WebP — in a single pass. Combining compression with WebP gives you the smallest possible files while keeping the image sharp." },
      { question: "Is WebP smaller than JPEG?", answer: "Yes — typically 25-35% smaller at the same visual quality, and supported by every modern browser. Compressing first squeezes out even more weight." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I resize too?", answer: "Yes — add a resize step on the canvas, or use the Optimize Images combo (resize + compress + WebP) for the full web-ready pipeline." },
    ],
    related: ["optimize-images", "resize-webp", "resize-compress"],
  },

  "convert-compress": {
    slug: "convert-compress",
    name: "Convert and Compress",
    h1: "Convert and Compress. One Click, Two Steps",
    metaTitle: "Convert and Compress Images Online Free (JPG/PNG/WebP, No Upload)",
    metaDescription:
      "Convert your images to JPG, PNG or WebP and compress them in one click — change format, then cut file weight up to 80%. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Convert format + compress in one click. JPG, PNG, WebP. Batch, free, in-browser.",
    keywords: [
      "convert and compress image",
      "convert to jpg and compress",
      "png to jpg and compress",
      "convert compress online",
      "change format and reduce size",
      "convert image and compress free",
    ],
    lede:
      "A combo that does both at once: **convert** your images to JPG, PNG or WebP, then **compress** them up to 80% smaller — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Convert JPG", "2. Compress 80%"],
    checks: ["2 steps · 1 click", "Batch", "Change format + shrink", "100% private, no upload"],
    demoNodes: [
      { label: "Convert", icon: "convert" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/geosort-thailand.webp",
    steps: [
      { kind: "convert", config: { format: "jpg" } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG, WebP or HEIC files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is converted to JPG, then compressed to 80%, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To convert and compress images in one step, use SammaPix Convert and Compress — a free combo that re-encodes each image to JPG, PNG or WebP then compresses it to about 80% in a single pass. Useful for turning PNG or HEIC into lighter JPGs. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup. Pick the target format on the convert node.",
    howToSchemaName: "How to convert and compress images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG, WebP or HEIC files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is converted to JPG, then compressed to 80% — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that converts images to JPG, PNG or WebP and compresses them in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'convert and compress' do?", answer: "It re-encodes each image to a chosen format (JPG by default, or PNG / WebP), then compresses it to about 80% — in a single pass. It's the quickest way to turn heavy PNGs or iPhone HEICs into light, shareable JPGs." },
      { question: "Which formats can I target?", answer: "JPG, PNG or WebP. Choose on the convert node. JPG flattens transparency onto white." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I resize as well?", answer: "Yes — add a resize step on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["resize-compress", "compress-webp", "optimize-images"],
  },

  "watermark-resize": {
    slug: "watermark-resize",
    name: "Watermark and Resize",
    h1: "Watermark and Resize. One Click, Two Steps",
    metaTitle: "Add Watermark and Resize Images Online Free (Batch, No Upload)",
    metaDescription:
      "Add a text watermark and resize your images in one click — protect your photos, then scale them for the web. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Add watermark + resize in one click. Protect and scale your photos. Batch, free, in-browser.",
    keywords: [
      "add watermark and resize",
      "watermark and resize image",
      "batch watermark resize",
      "watermark photos online",
      "add text watermark resize",
      "watermark resize free",
    ],
    lede:
      "A combo for photographers: **add a text watermark** to every image, then **resize** it for the web — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Watermark", "2. Resize 1920px"],
    checks: ["2 steps · 1 click", "Batch", "Protect + scale", "100% private, no upload"],
    demoNodes: [
      { label: "Watermark", icon: "watermark" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/smartsort-food-italian.webp",
    steps: [
      { kind: "watermark", config: { text: "SammaPix", position: "bottom-right", opacity: 60 } },
      { kind: "resize", config: { maxPx: 1920 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "A text watermark is added to each image, then it's resized to 1920px, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To add a watermark and resize images in one step, use SammaPix Watermark and Resize — a free combo that overlays a text watermark on every image then resizes it for the web, in a single pass. Set your own watermark text, position and opacity on the node. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to add a watermark and resize images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "A text watermark is added to each image, then it's resized to 1920px — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that adds a text watermark and resizes images in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'watermark and resize' do?", answer: "It overlays a text watermark on each image, then resizes it to a web-friendly size — in a single pass. Ideal for photographers sharing proofs or protecting images before posting." },
      { question: "Can I change the watermark text and position?", answer: "Yes — set your own text, position (top-left, center, bottom-right) and opacity directly on the watermark node." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I add compression or WebP?", answer: "Yes — add more steps on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["resize-compress", "optimize-images", "crop-resize"],
  },

  "instagram-ready": {
    slug: "instagram-ready",
    name: "Resize Image for Instagram",
    h1: "Resize for Instagram. One Click, Three Steps",
    metaTitle: "Resize Image for Instagram Online Free (Square, Batch, No Upload)",
    metaDescription:
      "Get your photos Instagram-ready in one click — crop to a square, resize to 1080px, and compress. Perfect feed size, batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Crop square + resize 1080 + compress in one click. Instagram-ready. Batch, free, in-browser.",
    keywords: [
      "resize image for instagram",
      "instagram photo size",
      "crop image for instagram",
      "instagram square resize",
      "resize photo instagram 1080",
      "instagram image resizer free",
    ],
    lede:
      "Get your photos Instagram-ready in one pass: **crop** to a perfect square, **resize** to 1080px, then **compress** for a fast upload — in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Resize 1080px", "3. Compress 80%"],
    checks: ["3 steps · 1 click", "Batch", "Perfect feed size", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/smartsort-animal-dog.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "resize", config: { maxPx: 1080 } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your photos", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each photo is cropped to a 1:1 square, resized to 1080px, then compressed, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP, ready to post." },
    ],
    quickAnswer:
      "To resize a photo for Instagram, use SammaPix Resize for Instagram — a free combo that crops each photo to a perfect 1:1 square, resizes it to Instagram's 1080px feed size, then compresses it for a fast upload, all in a single pass. Prefer a portrait post? Switch the crop node to 4:5. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to resize a photo for Instagram online",
    howToSchemaSteps: [
      { name: "Add your photos", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each photo is cropped to a 1:1 square, resized to 1080px, then compressed — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP, ready to post. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops photos to a square, resizes them to 1080px and compresses them for Instagram in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What size does this make for Instagram?", answer: "It crops to a 1:1 square and resizes to 1080px on the longest side — Instagram's recommended feed resolution — then compresses for a quick upload. For a portrait post switch the crop node to 4:5." },
      { question: "Can I do portrait (4:5) instead of square?", answer: "Yes — change the crop node ratio to 4:5. The resize and compress steps stay the same." },
      { question: "Is it free, and are my photos private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your photos are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I add a watermark?", answer: "Yes — add a watermark step on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["crop-resize", "resize-compress", "watermark-resize"],
  },

  "grayscale-compress": {
    slug: "grayscale-compress",
    name: "Black & White and Compress",
    h1: "Black & White and Compress. One Click, Two Steps",
    metaTitle: "Convert to Black and White and Compress Online Free (No Upload)",
    metaDescription:
      "Turn your images black and white and compress them in one click — a clean grayscale look, then a lighter file. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Grayscale + compress in one click. Clean black & white, lighter files. Batch, free, in-browser.",
    keywords: [
      "convert to black and white and compress",
      "grayscale and compress image",
      "black and white image online",
      "make image grayscale and smaller",
      "batch grayscale compress",
      "black white photo converter free",
    ],
    lede:
      "A combo that does both at once: convert every image to **black & white** (grayscale), then **compress** it to a lighter file — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Grayscale", "2. Compress 80%"],
    checks: ["2 steps · 1 click", "Batch", "Clean B&W + lighter", "100% private, no upload"],
    demoNodes: [
      { label: "Grayscale", icon: "filter" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/cull-france.webp",
    steps: [
      { kind: "filter", config: { preset: "grayscale" } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image is converted to grayscale, then compressed to 80%, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To convert images to black and white and compress them, use SammaPix Black & White and Compress — a free combo that applies a clean grayscale filter then compresses each image to about 80%, in a single pass. Prefer a warm tone? Switch the filter node to sepia. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to convert images to black and white and compress online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is converted to grayscale, then compressed to 80% — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that converts images to black and white and compresses them in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does this combo do?", answer: "It applies a grayscale (black & white) filter to each image, then compresses it to about 80% — in a single pass. You get a clean monochrome look in a lighter file." },
      { question: "Can I do sepia instead?", answer: "Yes — switch the filter node preset to sepia (or invert) right on the canvas." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I resize or convert too?", answer: "Yes — add more steps on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["resize-compress", "convert-compress", "optimize-images"],
  },

  "crop-compress": {
    slug: "crop-compress",
    name: "Crop and Compress",
    h1: "Crop and Compress. One Click, Two Steps",
    metaTitle: "Crop and Compress Images Online Free (Batch, No Upload)",
    metaDescription:
      "Crop your images to a clean ratio and compress them in one click — square, 4:5, 9:16 and more, then cut file weight up to 80%. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Crop to a ratio + compress in one click. Clean shape, lighter files. Batch, free, in-browser.",
    keywords: [
      "crop and compress image",
      "crop and compress online",
      "crop compress batch",
      "crop image and reduce size",
      "crop and shrink photo",
      "crop compress free",
    ],
    lede:
      "A combo that does both at once: **crop** every image to a clean aspect ratio, then **compress** it up to 80% smaller — single pass, in batch. Drag the crop frame to choose exactly what to keep. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Compress 80%"],
    checks: ["2 steps · 1 click", "Batch", "Drag-to-crop", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/cull-thailand.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Set the crop, run", desc: "Pick a ratio and drag the frame to choose what to keep, then it's compressed to 80%, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To crop and compress images in one step, use SammaPix Crop and Compress — a free combo that crops each image to a chosen aspect ratio (drag the frame to position it exactly) then compresses it to about 80%, in a single pass. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to crop and compress images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image is cropped to your chosen ratio and position, then compressed to 80% — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops images to an aspect ratio and compresses them in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'crop and compress' do?", answer: "It crops each image to a chosen aspect ratio — with a draggable frame so you pick exactly what to keep — then compresses it to about 80%, in a single pass. Perfect for consistently-shaped, lighter images." },
      { question: "Can I choose where it crops?", answer: "Yes — drag the crop frame directly on your image, or use the ratios (1:1, 4:5, 9:16, 16:9 and more) on the crop node." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I add resize or WebP?", answer: "Yes — add more steps on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["crop-resize", "resize-compress", "instagram-ready"],
  },

  "watermark-compress": {
    slug: "watermark-compress",
    name: "Watermark and Compress",
    h1: "Watermark and Compress. One Click, Two Steps",
    metaTitle: "Add Watermark and Compress Images Online Free (Batch, No Upload)",
    metaDescription:
      "Add a text watermark and compress your images in one click — protect your photos, then cut file weight up to 80%. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Add watermark + compress in one click. Protect and shrink your photos. Batch, free, in-browser.",
    keywords: [
      "add watermark and compress",
      "watermark and compress image",
      "batch watermark compress",
      "watermark and reduce size",
      "protect and compress photos",
      "watermark compress free",
    ],
    lede:
      "A combo for sharing safely: **add a text watermark** to every image, then **compress** it up to 80% smaller — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Watermark", "2. Compress 80%"],
    checks: ["2 steps · 1 click", "Batch", "Protect + shrink", "100% private, no upload"],
    demoNodes: [
      { label: "Watermark", icon: "watermark" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/smartsort-food-italian.webp",
    steps: [
      { kind: "watermark", config: { text: "SammaPix", position: "bottom-right", opacity: 60 } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "A text watermark is added to each image, then it's compressed to 80%, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To add a watermark and compress images in one step, use SammaPix Watermark and Compress — a free combo that overlays a text watermark on every image then compresses it to about 80%, in a single pass. Set your own watermark text, position and opacity on the node. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to add a watermark and compress images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "A text watermark is added to each image, then it's compressed to 80% — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that adds a text watermark and compresses images in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does 'watermark and compress' do?", answer: "It overlays a text watermark on each image, then compresses it to about 80% — in a single pass. Ideal for sharing protected, lightweight images or proofs." },
      { question: "Can I change the watermark text and position?", answer: "Yes — set your own text, position (top-left, center, bottom-right) and opacity directly on the watermark node." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server. For very large batches you may be prompted to grab a Day Pass or Pro." },
      { question: "Can I resize too?", answer: "Yes — add a resize step on the canvas, or use the Watermark and Resize combo, or open Node Studio for a full custom pipeline." },
    ],
    related: ["watermark-resize", "resize-compress", "optimize-images"],
  },

  "profile-picture": {
    slug: "profile-picture",
    name: "Round Profile Picture Maker",
    h1: "Round Profile Picture. One Click, Two Steps",
    metaTitle: "Round Profile Picture Maker — Circle Crop Online Free (No Upload)",
    metaDescription:
      "Make a round profile picture in one click — square crop then a perfect circle mask with a transparent background. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Circle-crop any photo into a round profile picture. Transparent PNG, batch, free, in-browser.",
    keywords: [
      "round profile picture",
      "circle crop image",
      "circle profile picture maker",
      "crop image into circle",
      "round image online",
      "make profile picture round free",
    ],
    lede:
      "Turn any photo into a **round profile picture**: **crop** to a square (drag to frame your face), then apply a perfect **circle** mask with a transparent background — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Circle"],
    checks: ["2 steps · 1 click", "Transparent PNG", "Drag-to-crop", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Circle", icon: "round" },
    ],
    demoSrc: "/demo/cull-japan.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "round", config: { mode: "circle" } },
    ],
    howTo: [
      { title: "Drop your photos", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the crop frame over the face, then a circle mask is applied with a transparent background, in one pass." },
      { title: "Download", desc: "Download each round PNG or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To make a round profile picture, use SammaPix Round Profile Picture — a free combo that crops each photo to a square (drag the frame to position the face) then applies a circle mask with a transparent background, in a single pass. The result is a ready-to-use round PNG. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to make a round profile picture online",
    howToSchemaSteps: [
      { name: "Add your photos", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each photo is cropped to a square, then masked into a circle with a transparent background — in one pass." },
      { name: "Download", text: "Download each round PNG or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops photos to a square and masks them into a circle for round profile pictures. 100% in-browser, no upload.",
    faqs: [
      { question: "How do I crop a photo into a circle?", answer: "Drop it here: the combo crops to a square (drag the frame to center the face) then applies a circle mask. You get a round PNG with a transparent background, ready for any avatar." },
      { question: "Does it keep a transparent background?", answer: "Yes — the circle mask outputs a PNG with transparency, so the corners outside the circle are clear, not white." },
      { question: "Is it free, and are my photos private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your photos are never uploaded to a server." },
      { question: "Can I resize it too?", answer: "Yes — add a resize step on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["crop-resize", "instagram-ready", "resize-compress"],
  },

  "resize-watermark-compress": {
    slug: "resize-watermark-compress",
    name: "Resize, Watermark and Compress",
    h1: "Resize, Watermark and Compress. One Click, Three Steps",
    metaTitle: "Resize, Watermark and Compress Photos Online Free (Batch, No Upload)",
    metaDescription:
      "Deliver proofs in one click — resize to a web size, add a text watermark, and compress. Perfect for photographers. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Resize + watermark + compress in one click. Photographer proofs, batch, free, in-browser.",
    keywords: [
      "resize watermark compress photos",
      "watermark and resize and compress",
      "batch watermark photos for web",
      "photographer proof watermark tool",
      "add watermark resize compress free",
      "protect photos for web",
    ],
    lede:
      "The proof-delivery combo for photographers: **resize** to a web size, add a **watermark**, then **compress** — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Resize 1920px", "2. Watermark", "3. Compress 80%"],
    checks: ["3 steps · 1 click", "Batch", "Protect + web-ready", "100% private, no upload"],
    demoNodes: [
      { label: "Resize", icon: "resize" },
      { label: "Watermark", icon: "watermark" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/filmlab-cinematic.jpg",
    steps: [
      { kind: "resize", config: { maxPx: 1920 } },
      { kind: "watermark", config: { text: "SammaPix", position: "bottom-right", opacity: 60 } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your photos", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each photo is resized to 1920px, watermarked, then compressed to 80%, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP, ready to send." },
    ],
    quickAnswer:
      "To resize, watermark and compress photos in one step, use SammaPix Resize, Watermark and Compress — a free combo that resizes each photo to a web size, overlays your text watermark, then compresses it, in a single pass. It's the fastest way to deliver protected, web-ready proofs. Set your own watermark text and position on the node. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to resize, watermark and compress photos online",
    howToSchemaSteps: [
      { name: "Add your photos", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each photo is resized to 1920px, watermarked, then compressed to 80% — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that resizes, watermarks and compresses photos in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What is this combo for?", answer: "It's the classic photographer proof-delivery pipeline: resize to a web size, add a visible watermark so proofs can't be used unpaid, then compress for easy sending — all in one pass on a whole batch." },
      { question: "Can I change the watermark?", answer: "Yes — set your own text, position and opacity on the watermark node." },
      { question: "Is it free, and are my photos private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your photos are never uploaded to a server, which matters for unpublished client work." },
      { question: "Can I convert to WebP instead?", answer: "Yes — swap the compress node for WebP on the canvas, or open Node Studio for a full custom pipeline." },
    ],
    related: ["watermark-resize", "watermark-compress", "optimize-images"],
  },

  "sepia-compress": {
    slug: "sepia-compress",
    name: "Sepia and Compress",
    h1: "Sepia and Compress. One Click, Two Steps",
    metaTitle: "Sepia Filter and Compress Images Online Free (Batch, No Upload)",
    metaDescription:
      "Apply a warm sepia filter and compress your images in one click — a vintage tone, then a lighter file. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Sepia filter + compress in one click. Warm vintage tone, lighter files. Batch, free, in-browser.",
    keywords: [
      "sepia filter online",
      "sepia and compress image",
      "add sepia to photo online",
      "vintage filter batch",
      "sepia photo converter free",
      "warm tone filter image",
    ],
    lede:
      "A combo that does both at once: apply a warm **sepia** filter to every image, then **compress** it to a lighter file — single pass, in batch. No signup, no upload, everything runs in your browser.",
    pills: ["1. Sepia", "2. Compress 80%"],
    checks: ["2 steps · 1 click", "Batch", "Warm vintage tone", "100% private, no upload"],
    demoNodes: [
      { label: "Sepia", icon: "filter" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/filmlab-faded.jpg",
    steps: [
      { kind: "filter", config: { preset: "sepia" } },
      { kind: "compress", config: { quality: 80 } },
    ],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Run the combo", desc: "Each image gets a sepia filter, then it's compressed to 80%, in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To add a sepia filter and compress images, use SammaPix Sepia and Compress — a free combo that applies a warm sepia tone then compresses each image to about 80%, in a single pass. Prefer black & white? Switch the filter node to grayscale. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to apply a sepia filter and compress images online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run the combo", text: "Each image gets a sepia filter, then it's compressed to 80% — in one pass." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that applies a sepia filter and compresses images in one step. 100% in-browser, no upload.",
    faqs: [
      { question: "What does this combo do?", answer: "It applies a warm sepia (vintage) tone to each image, then compresses it to about 80% — in a single pass, giving you a styled, lighter file." },
      { question: "Can I do black & white instead?", answer: "Yes — switch the filter node preset to grayscale (or invert) right on the canvas." },
      { question: "Is it free, and are my images private?", answer: "Yes, it's free with no signup, and everything runs in your browser — your images are never uploaded to a server." },
      { question: "Can I resize too?", answer: "Yes — add a resize step on the canvas, or open Node Studio for a full custom pipeline with a Pro or Day Pass." },
    ],
    related: ["grayscale-compress", "convert-compress", "resize-compress"],
  },

  "youtube-thumbnail": {
    slug: "youtube-thumbnail",
    name: "YouTube Thumbnail Maker",
    h1: "YouTube Thumbnail Size. One Click",
    metaTitle: "YouTube Thumbnail Size Maker — Resize to 1280×720 Free (No Upload)",
    metaDescription:
      "Make a perfect 1280×720 YouTube thumbnail in one click — crop to 16:9, resize and compress under the 2MB limit. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Crop 16:9 + resize to 1280×720 + compress under 2MB. Perfect YouTube thumbnails, free, in-browser.",
    keywords: [
      "youtube thumbnail size",
      "youtube thumbnail maker",
      "resize image for youtube thumbnail",
      "1280x720 thumbnail",
      "youtube thumbnail dimensions",
      "crop image 16:9 youtube",
    ],
    lede:
      "Get the exact YouTube thumbnail size in one pass: **crop** to 16:9, **resize** to 1280×720, then **compress** under YouTube's 2MB limit. Drag the crop frame to pick the shot. No signup, no upload, in your browser.",
    pills: ["1. Crop 16:9", "2. Resize 1280", "3. Compress 85%"],
    checks: ["3 steps · 1 click", "1280×720", "Under 2MB", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/crop-16-9.jpg",
    steps: [
      { kind: "crop", config: { ratio: "16:9" } },
      { kind: "resize", config: { maxPx: 1280 } },
      { kind: "compress", config: { quality: 85 } },
    ],
    howTo: [
      { title: "Drop your image", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the crop frame over the key part, then it's sized to 1280×720 and compressed under 2MB, in one pass." },
      { title: "Download", desc: "Download the thumbnail, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "A YouTube thumbnail should be 1280×720 pixels (16:9), under 2MB. The SammaPix YouTube Thumbnail Maker crops any image to 16:9, resizes it to 1280×720, and compresses it under the limit in a single pass — drag the crop frame to choose the shot. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a YouTube thumbnail the right size",
    howToSchemaSteps: [
      { name: "Add your image", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The image is cropped to 16:9, resized to 1280×720, then compressed under 2MB — in one pass." },
      { name: "Download", text: "Download the thumbnail or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to 16:9, resizes to 1280×720 and compresses images into YouTube thumbnails. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a YouTube thumbnail?", answer: "1280×720 pixels, a 16:9 ratio, and under 2MB. This combo hits all three automatically." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame on your image before it's resized, so the important part stays centered." },
      { question: "Is it free, and is my image private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I do a batch of thumbnails?", answer: "Yes — drop several images and download them all as a ZIP." },
    ],
    related: ["instagram-ready", "crop-resize", "resize-compress"],
  },

  "pinterest-pin": {
    slug: "pinterest-pin",
    name: "Pinterest Pin Maker",
    h1: "Pinterest Pin Size. One Click",
    metaTitle: "Pinterest Pin Size Maker — Resize to 1000×1500 (2:3) Free, No Upload",
    metaDescription:
      "Make a perfect 1000×1500 (2:3) Pinterest pin in one click — crop to 2:3, resize and compress. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Crop 2:3 + resize to 1000×1500 + compress. Perfect Pinterest pins, free, in-browser.",
    keywords: [
      "pinterest pin size",
      "pinterest image size",
      "resize image for pinterest",
      "1000x1500 pin",
      "pinterest pin dimensions",
      "crop image 2:3 pinterest",
    ],
    lede:
      "Get the ideal Pinterest pin size in one pass: **crop** to 2:3, **resize** to 1000×1500, then **compress**. Drag the crop frame to pick the shot. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 2:3", "2. Resize 1500", "3. Compress 85%"],
    checks: ["3 steps · 1 click", "1000×1500 (2:3)", "Batch", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
      { label: "Compress", icon: "compress" },
    ],
    demoSrc: "/demo/crop-4-5.jpg",
    steps: [
      { kind: "crop", config: { ratio: "2:3" } },
      { kind: "resize", config: { maxPx: 1500 } },
      { kind: "compress", config: { quality: 85 } },
    ],
    howTo: [
      { title: "Drop your image", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the crop frame to pick the shot, then it's sized to 1000×1500 and compressed, in one pass." },
      { title: "Download", desc: "Download the pin, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "The ideal Pinterest pin is 1000×1500 pixels, a 2:3 ratio. The SammaPix Pinterest Pin Maker crops any image to 2:3, resizes it to 1000×1500, and compresses it in a single pass — drag the crop frame to choose the shot. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a Pinterest pin the right size",
    howToSchemaSteps: [
      { name: "Add your image", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The image is cropped to 2:3, resized to 1000×1500, then compressed — in one pass." },
      { name: "Download", text: "Download the pin or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to 2:3, resizes to 1000×1500 and compresses images into Pinterest pins. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a Pinterest pin?", answer: "The recommended size is 1000×1500 pixels, a 2:3 aspect ratio. This combo produces exactly that." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame on your image before it's resized." },
      { question: "Is it free, and is my image private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I make several pins at once?", answer: "Yes — drop a batch and download them all as a ZIP." },
    ],
    related: ["instagram-ready", "crop-resize", "resize-compress"],
  },

  "whatsapp-dp": {
    slug: "whatsapp-dp",
    name: "WhatsApp DP Maker",
    h1: "WhatsApp DP Size. One Click",
    metaTitle: "WhatsApp DP Size Maker — Perfect Square Profile Picture Free (No Upload)",
    metaDescription:
      "Make a perfect WhatsApp DP (display picture) in one click — crop to a square and resize to 640×640. Drag to frame your face. Free, batch, 100% in-browser, no upload.",
    ogDescription:
      "Crop square + resize to 640×640 for a crisp WhatsApp DP. Drag-to-frame, free, in-browser.",
    keywords: [
      "whatsapp dp size",
      "whatsapp profile picture size",
      "whatsapp dp maker",
      "resize image for whatsapp dp",
      "whatsapp pp size",
      "640x640 profile picture",
    ],
    lede:
      "Get a crisp WhatsApp DP in one pass: **crop** to a perfect square (drag to frame your face), then **resize** to 640×640 — the size WhatsApp wants. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Resize 640px"],
    checks: ["2 steps · 1 click", "640×640", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/cull-japan.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "resize", config: { maxPx: 640 } },
    ],
    howTo: [
      { title: "Drop your photo", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the square crop frame over your face, then it's resized to 640×640, in one pass." },
      { title: "Download", desc: "Download your WhatsApp DP, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "A WhatsApp DP (display picture) looks best as a 640×640 square. The SammaPix WhatsApp DP Maker crops any photo to a square — drag the frame to center your face — then resizes it to 640×640 in a single pass. WhatsApp shows it as a circle, so keep your face centered. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a WhatsApp DP the right size",
    howToSchemaSteps: [
      { name: "Add your photo", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The photo is cropped to a square, then resized to 640×640 — in one pass." },
      { name: "Download", text: "Download the DP or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to a square and resizes photos to 640×640 for a WhatsApp DP. 100% in-browser, no upload.",
    faqs: [
      { question: "What is the best WhatsApp DP size?", answer: "640×640 pixels, a square. WhatsApp displays it as a circle, so keep the subject centered. This combo produces exactly that." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame on your photo to center your face before it's resized." },
      { question: "Is it free, and is my photo private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I make it round?", answer: "WhatsApp rounds it automatically. If you want a round PNG for elsewhere, use the Round Profile Picture combo." },
    ],
    related: ["profile-picture", "instagram-ready", "crop-resize"],
  },

  "tiktok-pfp": {
    slug: "tiktok-pfp",
    name: "TikTok Profile Picture Maker",
    h1: "TikTok Profile Picture Size. One Click",
    metaTitle: "TikTok Profile Picture Size Maker — Perfect Square PFP Free (No Upload)",
    metaDescription:
      "Make a crisp TikTok profile picture in one click — crop to a square and resize to 720×720. Drag to frame your face. Free, batch, 100% in-browser, no upload.",
    ogDescription:
      "Crop square + resize to 720×720 for a sharp TikTok PFP. Drag-to-frame, free, in-browser.",
    keywords: [
      "tiktok profile picture size",
      "tiktok pfp size",
      "tiktok profile picture maker",
      "resize image for tiktok profile",
      "tiktok pfp maker",
      "square profile picture tiktok",
    ],
    lede:
      "Get a sharp TikTok profile picture in one pass: **crop** to a perfect square (drag to frame your face), then **resize** to 720×720 so it stays crisp. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Resize 720px"],
    checks: ["2 steps · 1 click", "720×720", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/smartsort-animal-dog.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "resize", config: { maxPx: 720 } },
    ],
    howTo: [
      { title: "Drop your photo", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the square crop frame over your face, then it's resized to 720×720, in one pass." },
      { title: "Download", desc: "Download your TikTok PFP, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "A TikTok profile picture is shown as a circle but should be uploaded as a square — 720×720 keeps it crisp. The SammaPix TikTok Profile Picture Maker crops any photo to a square — drag the frame to center your face — then resizes it to 720×720 in a single pass. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a TikTok profile picture the right size",
    howToSchemaSteps: [
      { name: "Add your photo", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The photo is cropped to a square, then resized to 720×720 — in one pass." },
      { name: "Download", text: "Download the PFP or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to a square and resizes photos to 720×720 for a TikTok profile picture. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a TikTok profile picture?", answer: "Upload a square at least 200×200; 720×720 keeps it crisp. TikTok displays it as a circle, so keep your face centered. This combo makes a clean 720×720 square." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame to center your face before it's resized." },
      { question: "Is it free, and is my photo private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I make it round?", answer: "TikTok rounds it automatically. For a round PNG to use elsewhere, try the Round Profile Picture combo." },
    ],
    related: ["profile-picture", "whatsapp-dp", "instagram-ready"],
  },

  "linkedin-profile-picture": {
    slug: "linkedin-profile-picture",
    name: "LinkedIn Profile Picture Maker",
    h1: "LinkedIn Profile Picture Size. One Click",
    metaTitle: "LinkedIn Profile Picture Size Maker — Perfect 400×400 Free (No Upload)",
    metaDescription:
      "Make a sharp LinkedIn profile picture in one click — crop to a square and resize to 400×400 (the recommended size). Drag to frame your headshot. Free, batch, in-browser.",
    ogDescription:
      "Crop square + resize to the LinkedIn 400×400 size. Drag-to-frame your headshot. Free, in-browser.",
    keywords: [
      "linkedin profile picture size",
      "linkedin profile photo size",
      "linkedin headshot size",
      "resize photo for linkedin",
      "linkedin pfp maker",
      "400x400 profile picture",
    ],
    lede:
      "Get the right LinkedIn profile picture in one pass: **crop** to a perfect square (drag to frame your headshot), then **resize** to a crisp 800×800 (well above LinkedIn's 400×400 minimum). No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Resize 800px"],
    checks: ["2 steps · 1 click", "Sharp headshot", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/cull-italy.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "resize", config: { maxPx: 800 } },
    ],
    howTo: [
      { title: "Drop your photo", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the square crop frame over your headshot, then it's resized to a sharp 800×800, in one pass." },
      { title: "Download", desc: "Download your LinkedIn photo, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "LinkedIn recommends a 400×400 square profile picture (and accepts up to larger). The SammaPix LinkedIn Profile Picture Maker crops any photo to a square — drag the frame to center your headshot — then resizes it to a crisp 800×800 so it looks sharp on every screen. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a LinkedIn profile picture the right size",
    howToSchemaSteps: [
      { name: "Add your photo", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The photo is cropped to a square, then resized to 800×800 — in one pass." },
      { name: "Download", text: "Download the photo or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to a square and resizes photos for a LinkedIn profile picture. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a LinkedIn profile picture?", answer: "LinkedIn recommends 400×400 pixels, square. Uploading a larger square (like 800×800) keeps it sharp on high-resolution screens. This combo makes a clean square at that size." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame to center your headshot before it's resized." },
      { question: "Is it free, and is my photo private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I add a background or border?", answer: "Yes — add a Background or Border node on the canvas, or open Node Studio for a full custom pipeline." },
    ],
    related: ["profile-picture", "whatsapp-dp", "tiktok-pfp"],
  },

  "facebook-profile-picture": {
    slug: "facebook-profile-picture",
    name: "Facebook Profile Picture Maker",
    h1: "Facebook Profile Picture Size. One Click",
    metaTitle: "Facebook Profile Picture Size Maker — Perfect Square Free (No Upload)",
    metaDescription:
      "Make a crisp Facebook profile picture in one click — crop to a square and resize to 720×720. Drag to frame your face. Free, batch, 100% in-browser, no upload.",
    ogDescription:
      "Crop square + resize to 720×720 for a sharp Facebook profile picture. Drag-to-frame, free, in-browser.",
    keywords: [
      "facebook profile picture size",
      "facebook pfp size",
      "facebook profile photo size",
      "resize photo for facebook",
      "facebook profile picture maker",
      "square profile picture facebook",
    ],
    lede:
      "Get a sharp Facebook profile picture in one pass: **crop** to a perfect square (drag to frame your face), then **resize** to 720×720 so it stays crisp. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Resize 720px"],
    checks: ["2 steps · 1 click", "720×720", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/geosort-italy.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "resize", config: { maxPx: 720 } },
    ],
    howTo: [
      { title: "Drop your photo", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the square crop frame over your face, then it's resized to 720×720, in one pass." },
      { title: "Download", desc: "Download your Facebook photo, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "A Facebook profile picture displays at 170×170 on desktop but should be uploaded as a larger square so it stays sharp — 720×720 is ideal. The SammaPix Facebook Profile Picture Maker crops any photo to a square — drag the frame to center your face — then resizes it to 720×720 in a single pass. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a Facebook profile picture the right size",
    howToSchemaSteps: [
      { name: "Add your photo", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The photo is cropped to a square, then resized to 720×720 — in one pass." },
      { name: "Download", text: "Download the photo or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to a square and resizes photos to 720×720 for a Facebook profile picture. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a Facebook profile picture?", answer: "It displays at 170×170 on desktop and 128×128 on mobile, but upload a larger square (720×720) so it stays sharp. This combo makes a clean 720×720 square." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame to center your face before it's resized." },
      { question: "Is it free, and is my photo private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I make it round?", answer: "Facebook rounds it automatically. For a round PNG to use elsewhere, try the Round Profile Picture combo." },
    ],
    related: ["profile-picture", "linkedin-profile-picture", "whatsapp-dp"],
  },

  "discord-pfp": {
    slug: "discord-pfp",
    name: "Discord PFP Maker",
    h1: "Discord PFP Size. One Click",
    metaTitle: "Discord PFP Size Maker — Perfect Square Avatar Free (No Upload)",
    metaDescription:
      "Make a clean Discord PFP (avatar) in one click — crop to a square and resize to 512×512. Drag to frame it. Free, batch, 100% in-browser, no upload.",
    ogDescription:
      "Crop square + resize to 512×512 for a crisp Discord PFP. Drag-to-frame, free, in-browser.",
    keywords: [
      "discord pfp size",
      "discord profile picture size",
      "discord avatar size",
      "resize image for discord pfp",
      "discord pfp maker",
      "512x512 avatar",
    ],
    lede:
      "Get a crisp Discord PFP in one pass: **crop** to a perfect square (drag to frame it), then **resize** to 512×512 — the ideal avatar size. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 1:1", "2. Resize 512px"],
    checks: ["2 steps · 1 click", "512×512", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/smartsort-animal-dog.webp",
    steps: [
      { kind: "crop", config: { ratio: "1:1" } },
      { kind: "resize", config: { maxPx: 512 } },
    ],
    howTo: [
      { title: "Drop your image", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the square crop frame over the subject, then it's resized to 512×512, in one pass." },
      { title: "Download", desc: "Download your Discord PFP, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "A Discord PFP (avatar) is displayed as a circle but should be uploaded as a square — 512×512 keeps it crisp. The SammaPix Discord PFP Maker crops any image to a square — drag the frame to position it — then resizes it to 512×512 in a single pass. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a Discord PFP the right size",
    howToSchemaSteps: [
      { name: "Add your image", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The image is cropped to a square, then resized to 512×512 — in one pass." },
      { name: "Download", text: "Download the PFP or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to a square and resizes images to 512×512 for a Discord PFP. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a Discord PFP?", answer: "Upload a square at least 128×128; 512×512 keeps it crisp. Discord shows it as a circle, so keep the subject centered. This combo makes a clean 512×512 square." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame to position the subject before it's resized." },
      { question: "Is it free, and is my image private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I make it round?", answer: "Discord rounds it automatically. For a round PNG to use elsewhere, try the Round Profile Picture combo." },
    ],
    related: ["profile-picture", "tiktok-pfp", "whatsapp-dp"],
  },

  "youtube-banner": {
    slug: "youtube-banner",
    name: "YouTube Banner Maker",
    h1: "YouTube Banner Size. One Click",
    metaTitle: "YouTube Banner Size Maker — Channel Art 2560×1440 Free (No Upload)",
    metaDescription:
      "Make YouTube channel art the right size in one click — crop to 16:9 and resize to 2560×1440. Drag to frame the safe area. Free, batch, 100% in-browser, no upload.",
    ogDescription:
      "Crop 16:9 + resize to 2560×1440 for YouTube channel art. Drag-to-frame, free, in-browser.",
    keywords: [
      "youtube banner size",
      "youtube channel art size",
      "youtube banner maker",
      "youtube channel banner dimensions",
      "2560x1440 banner",
      "resize image for youtube banner",
    ],
    lede:
      "Get YouTube channel art the right size in one pass: **crop** to 16:9, then **resize** to 2560×1440 — YouTube's recommended banner size. Drag the crop frame to keep the key part in the safe area. No signup, no upload, in your browser.",
    pills: ["1. Crop 16:9", "2. Resize 2560px"],
    checks: ["2 steps · 1 click", "2560×1440", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/crop-16-9.jpg",
    steps: [
      { kind: "crop", config: { ratio: "16:9" } },
      { kind: "resize", config: { maxPx: 2560 } },
    ],
    howTo: [
      { title: "Drop your image", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the 16:9 crop frame to keep the key content centered, then it's resized to 2560×1440, in one pass." },
      { title: "Download", desc: "Download your banner, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "YouTube channel art should be 2560×1440 pixels (16:9), with the important content inside the 1546×423 safe area. The SammaPix YouTube Banner Maker crops any image to 16:9 and resizes it to 2560×1440 in one pass — drag the crop frame to keep your subject in the center. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a YouTube banner the right size",
    howToSchemaSteps: [
      { name: "Add your image", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The image is cropped to 16:9, then resized to 2560×1440 — in one pass." },
      { name: "Download", text: "Download the banner or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to 16:9 and resizes images to 2560×1440 for YouTube channel art. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a YouTube banner?", answer: "2560×1440 pixels, a 16:9 ratio. Keep key content inside the 1546×423 safe area so it shows on every device. This combo outputs exactly 2560×1440." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the crop frame to center the important part before it's resized." },
      { question: "Is it free, and is my image private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I compress it too?", answer: "Yes — add a compress node on the canvas, or open Node Studio for a full custom pipeline." },
    ],
    related: ["youtube-thumbnail", "x-header", "linkedin-banner"],
  },

  "x-header": {
    slug: "x-header",
    name: "Twitter / X Header Maker",
    h1: "Twitter / X Header Size. One Click",
    metaTitle: "Twitter / X Header Size Maker — 1500×500 Banner Free (No Upload)",
    metaDescription:
      "Make a Twitter / X header the right size in one click — crop to 3:1 and resize to 1500×500. Drag to frame it. Free, batch, 100% in-browser, no upload.",
    ogDescription:
      "Crop 3:1 + resize to 1500×500 for a Twitter/X header. Drag-to-frame, free, in-browser.",
    keywords: [
      "twitter header size",
      "x header size",
      "twitter banner size",
      "x banner maker",
      "1500x500 header",
      "resize image for twitter header",
    ],
    lede:
      "Get a Twitter / X header the right size in one pass: **crop** to 3:1, then **resize** to 1500×500. Drag the crop frame to pick what stays. No signup, no upload, everything runs in your browser.",
    pills: ["1. Crop 3:1", "2. Resize 1500px"],
    checks: ["2 steps · 1 click", "1500×500", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/crop-16-9.jpg",
    steps: [
      { kind: "crop", config: { ratio: "3:1" } },
      { kind: "resize", config: { maxPx: 1500 } },
    ],
    howTo: [
      { title: "Drop your image", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the 3:1 crop frame to pick the strip you want, then it's resized to 1500×500, in one pass." },
      { title: "Download", desc: "Download your header, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "A Twitter / X header is 1500×500 pixels, a 3:1 ratio. The SammaPix Twitter / X Header Maker crops any image to 3:1 and resizes it to 1500×500 in one pass — drag the crop frame to choose the strip. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a Twitter / X header the right size",
    howToSchemaSteps: [
      { name: "Add your image", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The image is cropped to 3:1, then resized to 1500×500 — in one pass." },
      { name: "Download", text: "Download the header or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to 3:1 and resizes images to 1500×500 for a Twitter / X header. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a Twitter / X header?", answer: "1500×500 pixels, a 3:1 ratio. This combo outputs exactly that." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the 3:1 crop frame to pick the strip you want before it's resized." },
      { question: "Is it free, and is my image private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I compress it too?", answer: "Yes — add a compress node on the canvas, or open Node Studio for a full custom pipeline." },
    ],
    related: ["youtube-banner", "linkedin-banner", "pinterest-pin"],
  },

  "linkedin-banner": {
    slug: "linkedin-banner",
    name: "LinkedIn Banner Maker",
    h1: "LinkedIn Banner Size. One Click",
    metaTitle: "LinkedIn Banner Size Maker — Cover 1584×396 Free (No Upload)",
    metaDescription:
      "Make a LinkedIn banner the right size in one click — crop to 4:1 and resize to 1584×396. Drag to frame it. Free, batch, 100% in-browser, no upload.",
    ogDescription:
      "Crop 4:1 + resize to 1584×396 for a LinkedIn banner. Drag-to-frame, free, in-browser.",
    keywords: [
      "linkedin banner size",
      "linkedin cover photo size",
      "linkedin background photo size",
      "linkedin banner maker",
      "1584x396 banner",
      "resize image for linkedin banner",
    ],
    lede:
      "Get a LinkedIn banner the right size in one pass: **crop** to 4:1, then **resize** to 1584×396 — LinkedIn's cover size. Drag the crop frame to pick what stays. No signup, no upload, in your browser.",
    pills: ["1. Crop 4:1", "2. Resize 1584px"],
    checks: ["2 steps · 1 click", "1584×396", "Drag-to-frame", "100% private, no upload"],
    demoNodes: [
      { label: "Crop", icon: "crop" },
      { label: "Resize", icon: "resize" },
    ],
    demoSrc: "/demo/crop-16-9.jpg",
    steps: [
      { kind: "crop", config: { ratio: "4:1" } },
      { kind: "resize", config: { maxPx: 1584 } },
    ],
    howTo: [
      { title: "Drop your image", desc: "Drag in any JPG, PNG or WebP. Everything runs in your browser — nothing is uploaded." },
      { title: "Frame and run", desc: "Drag the 4:1 crop frame to pick the strip, then it's resized to 1584×396, in one pass." },
      { title: "Download", desc: "Download your banner, or a whole batch as a ZIP." },
    ],
    quickAnswer:
      "A LinkedIn banner (background/cover photo) is 1584×396 pixels, a 4:1 ratio. The SammaPix LinkedIn Banner Maker crops any image to 4:1 and resizes it to 1584×396 in one pass — drag the crop frame to choose the strip. Free, batch, in your browser, nothing uploaded.",
    howToSchemaName: "How to make a LinkedIn banner the right size",
    howToSchemaSteps: [
      { name: "Add your image", text: "Drop any JPG, PNG or WebP. Everything runs in your browser." },
      { name: "Run the combo", text: "The image is cropped to 4:1, then resized to 1584×396 — in one pass." },
      { name: "Download", text: "Download the banner or a batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based combo that crops to 4:1 and resizes images to 1584×396 for a LinkedIn banner. 100% in-browser, no upload.",
    faqs: [
      { question: "What size is a LinkedIn banner?", answer: "1584×396 pixels, roughly a 4:1 ratio. This combo outputs exactly that." },
      { question: "Can I choose what's in frame?", answer: "Yes — drag the 4:1 crop frame to pick the strip before it's resized." },
      { question: "Is it free, and is my image private?", answer: "Yes, free with no signup, and everything runs in your browser — nothing is uploaded." },
      { question: "Can I compress it too?", answer: "Yes — add a compress node on the canvas, or open Node Studio for a full custom pipeline." },
    ],
    related: ["linkedin-profile-picture", "x-header", "youtube-banner"],
  },

  "pixelate-image": {
    slug: "pixelate-image",
    name: "Pixelate Image",
    h1: "Pixelate an Image. One Click",
    metaTitle: "Pixelate an Image Online Free (Censor, Batch, No Upload)",
    metaDescription:
      "Pixelate any image in one click — block out faces, plates or sensitive info, or get a retro pixel look. Adjustable block size. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Pixelate images to censor or stylize. Adjustable blocks, batch, free, in-browser.",
    keywords: [
      "pixelate image online",
      "pixelate photo",
      "pixelate image free",
      "censor image online",
      "pixelate picture",
      "blur out faces pixelate",
    ],
    lede:
      "**Pixelate** any image into blocks in one pass — great to **censor** faces, plates or sensitive info, or for a retro pixel look. Set the block size on the node. No signup, no upload, everything runs in your browser.",
    pills: ["1. Pixelate"],
    checks: ["1 click", "Adjustable blocks", "Batch", "100% private, no upload"],
    demoNodes: [{ label: "Pixelate", icon: "pixelate" }],
    demoSrc: "/demo/cull-japan.webp",
    steps: [{ kind: "pixelate", config: { size: 16 } }],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Set blocks and run", desc: "Choose the block size, and each image is pixelated in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To pixelate an image, use SammaPix Pixelate Image — a free tool that turns any photo into adjustable blocks in one pass. It's ideal for censoring faces, licence plates or sensitive details before sharing, or for a retro pixel-art look. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to pixelate an image online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run", text: "Choose the block size; each image is pixelated into blocks." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based tool that pixelates images into adjustable blocks to censor or stylize. 100% in-browser, no upload.",
    faqs: [
      { question: "How do I pixelate an image?", answer: "Drop it here, set the block size on the Pixelate node, and download. Bigger blocks = stronger censoring. It runs in your browser, so nothing is uploaded." },
      { question: "Can I pixelate just a face?", answer: "This tool pixelates the whole image. For a retro look or a fully censored image it's perfect; to pixelate only a region, crop that part first or use a region-based editor." },
      { question: "Is it free and private?", answer: "Yes — free, no signup, and the image never leaves your device." },
      { question: "Can I compress it too?", answer: "Yes — add a Compress node on the canvas, or open Node Studio for a full custom pipeline." },
    ],
    related: ["blur-image", "strip-exif-compress", "crop-resize"],
  },

  "blur-image": {
    slug: "blur-image",
    name: "Blur Image",
    h1: "Blur an Image. One Click",
    metaTitle: "Blur an Image Online Free (Soften or Censor, Batch, No Upload)",
    metaDescription:
      "Blur any image in one click — soften a background, obscure faces or sensitive info. Adjustable strength. Batch, free, 100% in-browser, no upload.",
    ogDescription:
      "Blur images to soften or obscure. Adjustable strength, batch, free, in-browser.",
    keywords: [
      "blur image online",
      "blur photo online",
      "blur image free",
      "blur background image",
      "blur picture online",
      "obscure image blur",
    ],
    lede:
      "**Blur** any image in one pass — soften a background or **obscure** faces and sensitive info. Set the blur strength on the node. No signup, no upload, everything runs in your browser.",
    pills: ["1. Blur"],
    checks: ["1 click", "Adjustable strength", "Batch", "100% private, no upload"],
    demoNodes: [{ label: "Blur", icon: "blur" }],
    demoSrc: "/demo/cull-france.webp",
    steps: [{ kind: "blur", config: { amount: 12 } }],
    howTo: [
      { title: "Drop your images", desc: "Drag in JPG, PNG or WebP files. Everything runs in your browser — nothing is uploaded." },
      { title: "Set strength and run", desc: "Choose the blur amount, and each image is blurred in one pass." },
      { title: "Download", desc: "Download each image or the whole batch as a single ZIP." },
    ],
    quickAnswer:
      "To blur an image, use SammaPix Blur Image — a free tool that applies an adjustable Gaussian blur to any photo in one pass. Use it to soften a background or obscure faces and sensitive details before sharing. It works in batch, runs entirely in your browser (nothing is uploaded), and needs no signup.",
    howToSchemaName: "How to blur an image online",
    howToSchemaSteps: [
      { name: "Add your images", text: "Drop JPG, PNG or WebP files. Everything runs in your browser." },
      { name: "Run", text: "Choose the blur strength; each image is blurred." },
      { name: "Download", text: "Download each image or the whole batch as a ZIP. Nothing is uploaded." },
    ],
    schemaDescription:
      "Free browser-based tool that applies an adjustable blur to images to soften or obscure them. 100% in-browser, no upload.",
    faqs: [
      { question: "How do I blur an image?", answer: "Drop it here, set the blur strength on the Blur node, and download. It runs in your browser, so nothing is uploaded." },
      { question: "Can I blur just part of the image?", answer: "This tool blurs the whole image. To obscure only a region, crop it first or use a region-based editor; for full-image softening or censoring it's ideal." },
      { question: "Is it free and private?", answer: "Yes — free, no signup, and the image never leaves your device." },
      { question: "Can I pixelate instead?", answer: "Yes — try the Pixelate Image tool, or add a Pixelate node on the canvas." },
    ],
    related: ["pixelate-image", "strip-exif-compress", "crop-resize"],
  },

};

export const COMBO_SLUGS = Object.keys(COMBOS);

/** Build Next.js Metadata for a combo page from its config. */
export function buildComboMetadata(def: ComboDef): Metadata {
  const url = `${APP_URL}/tools/${def.slug}`;
  return {
    title: def.metaTitle,
    description: def.metaDescription,
    keywords: def.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: def.metaTitle,
      description: def.ogDescription,
      url,
      siteName: "SammaPix",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `SammaPix ${def.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: def.metaTitle,
      description: def.ogDescription,
    },
  };
}
