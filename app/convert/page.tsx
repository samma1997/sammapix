import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Free Image Format Converter - Convert Any Format | ${APP_NAME}`,
  description:
    "Convert HEIC to JPG, PNG to WebP, JPG to WebP, and more. All free, no signup. Most run in your browser; HEIC photos up to 4.4 MB are converted on our server and sent back.",
  keywords: [
    "image converter online free",
    "heic to jpg",
    "png to webp",
    "jpg to webp",
    "webp to jpg",
    "image format converter",
    "free online image conversion",
  ],
  alternates: {
    canonical: `${APP_URL}/convert`,
    languages: {
      en: `${APP_URL}/convert`,
      it: `${APP_URL}/it/convertire-immagini`,
      "x-default": `${APP_URL}/convert`,
    },
  },
  openGraph: {
    title: `Free Image Format Converter | ${APP_NAME}`,
    description:
      "Convert HEIC to JPG, PNG to WebP, JPG to WebP and more. Free, no signup. Most run in your browser.",
    type: "website",
    url: `${APP_URL}/convert`,
    siteName: APP_NAME,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Image Format Converter- ${APP_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Free Image Format Converter - Convert Any Format | ${APP_NAME}`,
    description:
      "Convert HEIC to JPG, PNG to WebP, JPG to WebP, and more. All free, no signup. Most run in your browser; HEIC photos up to 4.4 MB are converted on our server and sent back.",
  },
};

const CONVERSIONS = [
  {
    pair: "heic-to-jpg",
    from: "HEIC",
    to: "JPG",
    description: "Convert iPhone photos to universally-compatible JPG.",
  },
  {
    pair: "heic-to-png",
    from: "HEIC",
    to: "PNG",
    description: "Convert iPhone HEIC photos to lossless PNG.",
  },
  {
    pair: "png-to-webp",
    from: "PNG",
    to: "WebP",
    description: "Shrink PNG files by up to 80 % with WebP.",
  },
  {
    pair: "jpg-to-webp",
    from: "JPG",
    to: "WebP",
    description: "Cut JPG file size by 25–35 % with WebP.",
  },
  {
    pair: "jpeg-to-webp",
    from: "JPEG",
    to: "WebP",
    description: "Convert JPEG to WebP for faster web delivery.",
  },
  {
    pair: "webp-to-jpg",
    from: "WebP",
    to: "JPG",
    description: "Convert WebP back to JPG for maximum compatibility.",
  },
  {
    pair: "png-to-jpg",
    from: "PNG",
    to: "JPG",
    description: "Reduce PNG file size by 60–80 % by converting to JPG.",
  },
  {
    pair: "gif-to-webp",
    from: "GIF",
    to: "WebP",
    description: "Convert animated or static GIFs to smaller WebP files.",
  },
  {
    pair: "webp-to-png",
    from: "WebP",
    to: "PNG",
    description: "Convert WebP images to lossless PNG for editing or print.",
  },
  {
    pair: "avif-to-jpg",
    from: "AVIF",
    to: "JPG",
    description: "Convert next-gen AVIF images to universally-supported JPG.",
  },
  {
    pair: "tiff-to-jpg",
    from: "TIFF",
    to: "JPG",
    description: "Convert large TIFF files to lightweight JPG for sharing.",
  },
  {
    pair: "svg-to-png",
    from: "SVG",
    to: "PNG",
    description: "Rasterize SVG vector graphics into pixel-based PNG images.",
  },
  {
    pair: "bmp-to-jpg",
    from: "BMP",
    to: "JPG",
    description: "Convert legacy BMP bitmaps to compressed JPG format.",
  },
  {
    pair: "jpg-to-png",
    from: "JPG",
    to: "PNG",
    description: "Convert JPG photos to lossless PNG for editing and design.",
  },
  {
    pair: "png-to-ico",
    from: "PNG",
    to: "ICO",
    description: "Convert PNG images to ICO favicon format for websites.",
  },
  {
    pair: "webp-to-gif",
    from: "WebP",
    to: "GIF",
    description: "Convert WebP images to universally-compatible GIF format.",
  },
  {
    pair: "raw-to-jpg",
    from: "RAW",
    to: "JPG",
    description: "Convert RAW camera files (CR2, NEF, ARW) to shareable JPG.",
  },
  {
    pair: "arw-to-jpg",
    from: "ARW",
    to: "JPG",
    description: "Convert Sony ARW RAW photos to universally-compatible JPG.",
  },
  {
    pair: "nef-to-jpg",
    from: "NEF",
    to: "JPG",
    description: "Convert Nikon NEF RAW photos to shareable JPG.",
  },
  {
    pair: "cr2-to-jpg",
    from: "CR2",
    to: "JPG",
    description: "Convert Canon CR2 RAW photos to universally-compatible JPG.",
  },
  {
    pair: "dng-to-jpg",
    from: "DNG",
    to: "JPG",
    description: "Convert Adobe DNG RAW photos to shareable JPG.",
  },
  {
    pair: "tiff-to-png",
    from: "TIFF",
    to: "PNG",
    description: "Convert TIFF files to lossless, web-friendly PNG format.",
  },
  {
    pair: "bmp-to-png",
    from: "BMP",
    to: "PNG",
    description: "Convert uncompressed BMP bitmaps to lossless PNG.",
  },
  {
    pair: "gif-to-jpg",
    from: "GIF",
    to: "JPG",
    description: "Convert static GIF images to JPG with better colour support.",
  },
  {
    pair: "avif-to-png",
    from: "AVIF",
    to: "PNG",
    description: "Convert next-gen AVIF images to lossless, editable PNG.",
  },
  {
    pair: "heic-to-webp",
    from: "HEIC",
    to: "WebP",
    description: "Convert iPhone HEIC photos to optimized WebP for the web.",
  },
  {
    pair: "svg-to-jpg",
    from: "SVG",
    to: "JPG",
    description: "Rasterize SVG vector graphics to compact JPG images.",
  },
  {
    pair: "jxl-to-jpg",
    from: "JXL",
    to: "JPG",
    description: "Convert next-gen JPEG XL (JXL) images to universally-compatible JPG.",
  },
  {
    pair: "jxl-to-png",
    from: "JXL",
    to: "PNG",
    description: "Convert JPEG XL (JXL) files to lossless PNG for editing.",
  },
  {
    pair: "jxl-to-webp",
    from: "JXL",
    to: "WebP",
    description: "Convert JPEG XL (JXL) images to optimized WebP for the web.",
  },
  {
    pair: "jpg-to-jxl",
    from: "JPG",
    to: "JXL",
    description: "Convert JPG photos to next-gen JPEG XL (JXL) format.",
  },
  {
    pair: "png-to-jxl",
    from: "PNG",
    to: "JXL",
    description: "Convert PNG images to smaller next-gen JPEG XL (JXL) files.",
  },
  {
    pair: "webp-to-jxl",
    from: "WebP",
    to: "JXL",
    description: "Convert WebP images to next-gen JPEG XL (JXL) format.",
  },
];

const VIDEO_CONVERSIONS = [
  {
    pair: "mp4-to-mp3",
    from: "MP4",
    to: "MP3",
    description: "Extract MP3 audio from MP4 video files.",
  },
  {
    pair: "video-to-mp3",
    from: "Video",
    to: "MP3",
    description: "Extract MP3 audio from any video file.",
  },
  {
    pair: "mov-to-mp3",
    from: "MOV",
    to: "MP3",
    description: "Extract MP3 audio from QuickTime MOV videos.",
  },
  {
    pair: "webm-to-mp3",
    from: "WebM",
    to: "MP3",
    description: "Extract MP3 audio from WebM video files.",
  },
  {
    pair: "mov-to-mp4",
    from: "MOV",
    to: "MP4",
    description: "Convert QuickTime MOV videos to universally-compatible MP4.",
  },
  {
    pair: "webm-to-mp4",
    from: "WebM",
    to: "MP4",
    description: "Convert WebM videos to widely-supported MP4.",
  },
  {
    pair: "avi-to-mp4",
    from: "AVI",
    to: "MP4",
    description: "Convert legacy AVI videos to modern MP4 format.",
  },
  {
    pair: "mkv-to-mp4",
    from: "MKV",
    to: "MP4",
    description: "Convert MKV videos to universally-compatible MP4.",
  },
];

export default function ConvertIndexPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 text-ink md:px-14 md:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
        <Link href="/" className="hover:text-[#525252] transition-colors">
          {APP_NAME}
        </Link>
        <span>/</span>
        <span className="text-[#525252]">Convert</span>
      </nav>

      <h1 className="mb-4 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
        Free Image Format Converter
      </h1>
      <p className="mb-10 max-w-[720px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
        Convert between image formats for free. Most conversions run in your browser; HEIC photos up to 4.4 MB are converted on our server and sent back, not stored.
      </p>

      {/* JSON-LD BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${APP_URL}`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Convert",
                item: `${APP_URL}/convert`,
              },
            ],
          }),
        }}
      />

      {/* JSON-LD CollectionPage + ItemList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Free Image Format Converter",
            description:
              "Convert HEIC to JPG, PNG to WebP, JPG to WebP, and more. All conversions are free, browser-based, and private.",
            url: `${APP_URL}/convert`,
            publisher: {
              "@type": "Organization",
              name: APP_NAME,
              url: APP_URL,
            },
            mainEntity: {
              "@type": "ItemList",
              name: "Image Format Conversions",
              numberOfItems: CONVERSIONS.length,
              itemListElement: CONVERSIONS.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `${c.from} to ${c.to}`,
                url: `${APP_URL}/convert/${c.pair}`,
                description: c.description,
              })),
            },
          }),
        }}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CONVERSIONS.map(({ pair, from, to, description }) => (
          <Link
            key={pair}
            href={`/convert/${pair}`}
            className="group rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[16px] font-bold">
                {from} → {to}
              </p>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#A3A3A3] group-hover:text-[#525252] dark:group-hover:text-[#A3A3A3] transition-colors"
                strokeWidth={1.5}
              />
            </div>
            <p className="text-[13px] leading-relaxed text-grey">{description}</p>
          </Link>
        ))}
      </div>

      {/* Video & audio conversions — separate section so the image-format
          collection above stays semantically clean. These pair pages were
          previously only reachable from a single blog link (near-orphaned). */}
      <h2 className="text-lg font-semibold text-[#171717] dark:text-[#E5E5E5] mt-12 mb-3">
        Video &amp; audio conversions
      </h2>
      <p className="text-sm text-[#737373] leading-relaxed mb-6">
        Convert video and audio formats right in your browser. Nothing is uploaded.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEO_CONVERSIONS.map(({ pair, from, to, description }) => (
          <Link
            key={pair}
            href={`/convert/${pair}`}
            className="group rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[16px] font-bold">
                {from} → {to}
              </p>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#A3A3A3] group-hover:text-[#525252] dark:group-hover:text-[#A3A3A3] transition-colors"
                strokeWidth={1.5}
              />
            </div>
            <p className="text-[13px] leading-relaxed text-grey">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
