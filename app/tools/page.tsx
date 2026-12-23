import React from "react";
import type { Metadata } from "next";
import AllToolsBrowser from "@/components/tools/AllToolsBrowser";
import { ALL_TOOLS } from "@/lib/all-tools";
import { TOOLS } from "@/lib/tools-metadata";
import { TOOL_COUNT } from "@/lib/constants";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: `${TOOL_COUNT} Free Image & Video Tools for Photographers & Developers`,
  description:
    `Complete suite of ${TOOL_COUNT} free browser-based image and video tools. Compress JPG/PNG, convert WebP, compress and convert video, PDF to image, AI rename, AI alt text, remove EXIF, batch process, apply film effects. No uploads, no account needed for core tools.`,
  keywords: [
    "free image tools",
    "image compressor",
    "webp converter",
    "photo editing tools",
    "ai image rename",
    "ai alt text generator",
    "video thumbnail picker",
    "batch image processing",
    "online photo tools",
    "browser-based image editor",
    "exif remover",
    "heic converter",
    "image optimizer",
  ],
  alternates: { canonical: "https://www.sammapix.com/tools" },
  openGraph: {
    title: `${TOOL_COUNT} Free Image & Video Tools for Photographers & Developers`,
    description:
      "Compress, convert, rename, resize, remove EXIF, apply film effects, batch process and more. All in browser. No uploads. No account needed.",
    url: "https://sammapix.com/tools",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `SammaPix. ${TOOL_COUNT} Free Image & Video Tools`,
      },
    ],
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ToolsPage() {
  const toolsList = Object.values(TOOLS);
  const toolsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Free Image Tools for Photographers",
        url: "https://sammapix.com/tools",
        description: `Suite of ${TOOL_COUNT} browser-based image and video optimization tools`,
        publisher: {
          "@type": "Organization",
          name: "SammaPix",
          url: "https://sammapix.com",
        },
      },
      {
        "@type": "ItemList",
        name: "SammaPix Tools",
        description: `${TOOL_COUNT} free browser-based image and video optimization tools`,
        numberOfItems: toolsList.length,
        itemListElement: toolsList.map((tool, index) => ({
          "@type": "SoftwareApplication",
          position: index + 1,
          name: tool.name,
          url: `https://sammapix.com${tool.slug}`,
          description: tool.shortDesc,
          applicationCategory: "PhotographyApplication",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsSchema) }}
      />

      <section className="flex flex-col gap-4 px-4 pb-6 pt-7 md:gap-6 md:px-14 md:pb-10 md:pt-14">
        <div className="flex flex-col gap-2 md:gap-3">
          <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-grey md:text-xs">All tools</p>
          <h1 className="m-0 font-display text-[34px] font-bold leading-[0.98] tracking-[-0.045em] md:text-[64px] md:tracking-[-0.05em]">
            {ALL_TOOLS.length} free tools.<br />Pick what you want to do.
          </h1>
          <p className="m-0 text-[15px] leading-[1.5] text-grey md:text-lg">Most run right in your browser, no upload. No signup for most tools.</p>
        </div>
        <AllToolsBrowser />
      </section>

      {/* Comparison table (serve a Google) */}
      <section className="bg-paper px-4 py-10 md:px-14 md:py-16">
        <h2 className="m-0 font-display text-[26px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">Tool comparison at a glance</h2>
        <div className="mt-5 overflow-x-auto rounded-[14px] bg-white shadow-[inset_0_0_0_1.5px_#0A0A0A] md:mt-7">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="bg-ink text-left font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-white">
                <th className="px-4 py-3">Tool</th>
                <th className="px-4 py-3">What it does</th>
                <th className="px-4 py-3">Free?</th>
                <th className="px-4 py-3">Needs login?</th>
              </tr>
            </thead>
            <tbody>
              {[
                  // ── Single tools ──
                  { name: "Compress",        fn: "Reduce file size for JPG, PNG, WebP, GIF",           free: true, login: false },
                  { name: "WebP Converter",  fn: "Convert any image to modern WebP format",            free: true, login: false },
                  { name: "HEIC Converter",  fn: "Convert iPhone HEIC photos to JPG or WebP",          free: true, login: false },
                  { name: "PDF to Image",   fn: "Convert each PDF page to JPG, PNG, or WebP",         free: true, login: false },
                  { name: "ResizePack",      fn: "Resize for Instagram, Twitter, LinkedIn presets",    free: true, login: false },
                  { name: "CropRatio",       fn: "Crop to exact ratios -- 1:1, 16:9, 4:3, A4",        free: true, login: false },
                  { name: "AI Rename",       fn: "AI-generated SEO filenames using Gemini",            free: true, login: true },
                  { name: "AI Alt Text",     fn: "Generate accessibility-compliant alt text with AI",  free: true, login: true },
                  { name: "Transcribe",      fn: "AI video/audio transcription with SRT subtitles",   free: true, login: true },
                  { name: "Image to Text (OCR)", fn: "Extract text from photos and screenshots",       free: true, login: true },
                  { name: "LUT Generator",   fn: "Extract 3D LUT from any photo, apply to batch, export .cube", free: true, login: false },
                  { name: "Batch Photo Enhancer", fn: "AI clean compressed photos + 2x upscale in batch", free: true, login: false },
                  { name: "FilmLab",         fn: "14 analog film presets -- Kodak, Fuji, Ilford",      free: true, login: false },
                  { name: "StampIt",         fn: "Batch watermark with text or logo, 9 positions",    free: true, login: false },
                  { name: "EXIF Lens",       fn: "Strip GPS, camera data, and all metadata",          free: true, login: false },
                  { name: "TwinHunt",        fn: "Find exact and near-duplicate photos",              free: true, login: false },
                  { name: "GeoSort",         fn: "Sort photos by country using GPS EXIF data",        free: true, login: false },
                  { name: "TravelMap",       fn: "Generate interactive map from travel photos",       free: true, login: false },
                  { name: "Cull",            fn: "Rate and cull a shoot with star ratings",           free: true, login: false },
                  // ── Combo tools ──
                  { name: "WebLift",         fn: "Compress + WebP + AI Rename in one click",          free: true, login: true },
                  { name: "BlogDrop",        fn: "Compress + resize + WebP + SEO blog names",         free: true, login: true },
                  { name: "SmartSort",       fn: "AI categorizes and sorts images into folders",        free: true, login: true },
                  { name: "BatchName",       fn: "Rename files with custom pattern ({001}, {date})",  free: true, login: false },
                  { name: "Clean Background",fn: "Remove image background instantly with AI",          free: true, login: false },
                  { name: "Enhance Resolution", fn: "AI upscale images 2x or 4x without losing quality",  free: true, login: false },
                  { name: "Passport Photo",     fn: "Auto crop + white background for passport/visa photos", free: true, login: false },
                  { name: "Open RAR Online",   fn: "Extract RAR archives in-browser — no upload, no software", free: true, login: false },
              ].map((row) => (
                <tr key={row.name} className="border-t border-hair">
                  <td className="px-4 py-2.5 font-bold">{row.name}</td>
                  <td className="px-4 py-2.5 text-grey">{row.fn}</td>
                  <td className="px-4 py-2.5 font-bold">{row.free ? "Yes" : "Pro"}</td>
                  <td className="px-4 py-2.5 font-bold">{row.login ? "Free account" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 text-[13px] leading-[1.6] text-grey">
          Most tools work in your browser. AI tools send a copy of your file (for photos, a small thumbnail) to our server and Google Gemini. HEIC photos up to 4.4 MB are converted on our server.
        </p>
      </section>
    </main>
  );
}
