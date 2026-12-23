import { MetadataRoute } from "next";
import { BLOG_SLUGS, APP_URL } from "@/lib/constants";
import { POSTS } from "@/lib/blog-posts";
import { getAllPlatforms } from "@/lib/resize-platforms";
import { getAllOptimizePlatforms } from "@/lib/optimize-platforms";
import { getAllImageSizePlatforms } from "@/lib/image-size-platforms";
import { getAllTargets } from "@/lib/compress-targets";
import { getAllVideoTargets } from "@/lib/video-targets";
import { getAllRatios } from "@/lib/crop-ratios";
import { getAllPassportPresets } from "@/lib/passport-presets";
import { getAllTrips } from "@/lib/destinations";

// The day the pages last really changed: update it when their content changes.
// "Now" at every build makes Google ignore the dates altogether.
const UPDATED = "2026-12-23";
const POST_DATES = new Map(POSTS.map((p) => [p.slug, p.date]));

export default function sitemap(): MetadataRoute.Sitemap {
  // Static pages with different priorities and change frequencies
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${APP_URL}`,
      lastModified: UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${APP_URL}/tools`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${APP_URL}/blog`,
      lastModified: UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${APP_URL}/about`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${APP_URL}/pricing`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/chrome`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/for-ai-agents`,
      lastModified: UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${APP_URL}/terms`,
      lastModified: UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${APP_URL}/privacy`,
      lastModified: UPDATED,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${APP_URL}/glossary`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/portfolio`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${APP_URL}/convert`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${APP_URL}/compress-to`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${APP_URL}/resize`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${APP_URL}/optimize-for`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${APP_URL}/image-size`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${APP_URL}/passport-photo`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${APP_URL}/vs`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  // Tool pages
  const toolPages: MetadataRoute.Sitemap = [
    "/tools/compress",
    "/tools/webp",
    "/tools/png-to-jpg",
    "/tools/webp-to-jpg",
    "/tools/webp-to-png",
    "/tools/svg-to-png",
    "/tools/gif-to-mp4",
    "/tools/ico-generator",
    "/tools/pdf-merge",
    "/tools/color-picker",
    "/tools/ai-rename",
    "/tools/alt-text",
    "/tools/extract-document",
    "/tools/exif",
    "/tools/filmlab",
    "/tools/stampit",
    "/tools/croproatio",
    "/tools/twinhunt",
    "/tools/geosort",
    "/tools/travelmap",
    "/tools/resizepack",
    "/tools/cull",
    "/tools/heic",
    "/tools/transcribe",
    "/tools/weblift",
    "/tools/blogdrop",
    "/tools/batchname",
    "/tools/smartsort",
    "/tools/ai-organize",
    "/tools/image-to-text",
    "/tools/pdf-to-image",
    "/tools/remove-bg",
    "/tools/upscale",
    "/tools/photo-enhance",
    "/tools/color-match",
    "/tools/passport-photo",
    "/tools/jpg-to-pdf",
    "/tools/jxl",
    "/tools/unrar",
    "/tools/open-7z",
    "/combos",
    "/tools/resize-compress",
    "/tools/optimize-images",
    "/tools/resize-webp",
    "/tools/strip-exif-compress",
    "/tools/crop-resize",
    "/tools/crop-webp",
    "/tools/compress-webp",
    "/tools/convert-compress",
    "/tools/watermark-resize",
    "/tools/instagram-ready",
    "/tools/grayscale-compress",
    "/tools/crop-compress",
    "/tools/watermark-compress",
    "/tools/profile-picture",
    "/tools/resize-watermark-compress",
    "/tools/sepia-compress",
    "/tools/youtube-thumbnail",
    "/tools/pinterest-pin",
    "/tools/whatsapp-dp",
    "/tools/tiktok-pfp",
    "/tools/linkedin-profile-picture",
    "/tools/facebook-profile-picture",
    "/tools/discord-pfp",
    "/tools/youtube-banner",
    "/tools/x-header",
    "/tools/linkedin-banner",
    "/tools/pixelate-image",
    "/tools/blur-image",
    "/tools/open-psd",
    "/tools/open-tiff",
    "/tools/open-ai",
    "/tools/zip-creator",
    "/tools/tar-gz",
    "/tools/minecraft-extractor",
    "/tools/apk-extractor",
    "/tools/raw-converter",
    "/tools/pdf-split",
    "/tools/blur-censor",
    "/tools/redact-pdf",
    "/tools/compress-video",
    "/tools/convert-video",
    "/tools/video-to-gif",
    "/tools/mute-video",
    "/tools/resize-video",
    "/tools/trim-video",
    "/tools/extract-audio",
    "/tools/instagram-grid-splitter",
    "/tools/pdf-compress",
    "/tools/pdf-rotate",
    "/tools/pdf-unlock",
    "/tools/pdf-page-numbers",
    "/tools/pdf-protect",
    "/tools/rotate-image",
    "/tools/flip-image",
    "/tools/add-border",
    "/tools/round-image",
    "/tools/add-text-to-image",
    "/tools/image-to-base64",
    "/tools/collage-maker",
    "/tools/remove-pdf-pages",
    "/tools/pdf-watermark",
    "/tools/pdf-sign",
    "/tools/pdf-organize",
    "/tools/crop-pdf",
    "/tools/flatten-pdf",
    "/tools/txt-to-pdf",
    "/tools/rar-to-zip",
    "/tools/7z-to-zip",
    "/tools/tar-to-zip",
    "/tools/iso-extractor",
    "/tools/ipa-extractor",
    "/tools/barcode-generator",
    "/tools/qr-code-generator",
    "/tools/qr-code-reader",
    "/tools/barcode-reader",
    "/tools/hash-generator",
    "/tools/url-encode-decode",
    "/tools/password-generator",
    "/tools/ai-label",
    "/tools/avif-to-jpg",
    "/tools/convert-to-avif",
    "/tools/ai-label-video",
    "/tools/json-formatter",
    "/tools/3d-viewer",
    "/tools/extract-jar",
    "/tools/open-gz",
    "/tools/open-xz",
    "/tools/word-to-pdf",
    "/tools/open-cab",
    "/tools/aspect-ratio",
  ].map((route) => ({
    url: `${APP_URL}${route}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Italian (it) translated pages. Additive: English URLs above are unchanged.
  // Each entry declares its language alternates for correct hreflang in the sitemap.
  const italianPages: MetadataRoute.Sitemap = [
    {
      en: "",
      it: "/it",
    },
    {
      en: "/tools/compress",
      it: "/it/tools/comprimere-immagini",
    },
    {
      en: "/compress-to",
      it: "/it/comprimi-a-dimensione",
    },
    {
      en: "/resize",
      it: "/it/ridimensionare-immagini",
    },
    {
      en: "/convert",
      it: "/it/convertire-immagini",
    },
    {
      en: "/about",
      it: "/it/chi-siamo",
    },
    {
      en: "/portfolio",
      it: "/it/portfolio",
    },
    {
      en: "/blog",
      it: "/it/blog",
    },
    {
      en: "/pricing",
      it: "/it/prezzi",
    },
    {
      en: "/privacy",
      it: "/it/privacy",
    },
    {
      en: "/terms",
      it: "/it/termini",
    },
    {
      en: "/passport-photo",
      it: "/it/foto-tessera",
    },
  ].map(({ en, it }) => ({
    url: `${APP_URL}${it}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${APP_URL}${en}`,
        it: `${APP_URL}${it}`,
      },
    },
  }));

  // Italian compress-to size leaf pages (programmatic, from getAllTargets)
  const italianCompressToLeaf: MetadataRoute.Sitemap = getAllTargets().map((t) => ({
    url: `${APP_URL}/it/comprimi-a/${t.slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
    alternates: {
      languages: {
        en: `${APP_URL}/compress-to/${t.slug}`,
        it: `${APP_URL}/it/comprimi-a/${t.slug}`,
      },
    },
  }));

  // Italian blog articles (net-new Italian content, no English equivalent)
  const italianBlog: MetadataRoute.Sitemap = [
    "etichetta-contenuti-ai-obbligo-ue",
    "come-aggiungere-etichetta-ai-foto",
    "come-cancellare-i-metadati-di-una-foto",
    "come-convertire-una-foto-in-pdf",
    "come-togliere-lo-sfondo-da-una-foto",
    "come-ridurre-peso-di-una-foto",
    "come-convertire-heic-in-jpg",
    "come-ridimensionare-una-foto",
    "come-convertire-webp-in-jpg",
    "come-fare-una-foto-tessera-a-casa",
  ].map((slug) => ({
    url: `${APP_URL}/it/blog/${slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // EU AI Act articles in DE / FR / ES (compliance content, EU multilingual test)
  const euLangBlog: MetadataRoute.Sitemap = [
    ["de", "eu-ai-act-ki-inhalte-kennzeichnen"],
    ["de", "made-with-ai-label-hinzufuegen"],
    ["fr", "ai-act-etiqueter-contenu-ia"],
    ["fr", "ajouter-label-made-with-ai"],
    ["es", "ley-ia-etiquetar-contenido-ia"],
    ["es", "anadir-etiqueta-made-with-ai"],
    ["fr", "photo-identite-taille-regles"],
    ["de", "biometrisches-passbild-bewerbungsfoto"],
    ["es", "foto-dni-pasaporte-tamano"],
  ].map(([loc, slug]) => ({
    url: `${APP_URL}/${loc}/blog/${slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // VS comparison pages (14 total)
  const vsPages: MetadataRoute.Sitemap = [
    "/vs/cloudinary",
    "/vs/imgix",
    "/vs/tinypng",
    "/vs/squoosh",
    "/vs/imageoptim",
    "/vs/compressor-io",
    "/vs/iloveimg",
    "/vs/vsco",
    "/vs/filterpixel",
    "/vs/shortpixel",
    "/vs/canva",
    "/vs/photopea",
    "/vs/birme",
    "/vs/optimizilla",
  ].map((route) => ({
    url: `${APP_URL}${route}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Blog pages (14 total)
  const blogPages: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${APP_URL}/blog/${slug}`,
    lastModified: POST_DATES.get(slug) ?? UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Portfolio sub-pages
  // About/trip pages- driven from lib/destinations.ts (auto-include new trips)
  const portfolioPages: MetadataRoute.Sitemap = getAllTrips().map((t) => ({
    url: `${APP_URL}/about/${t.slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Programmatic resize pages- driven from lib/resize-platforms.ts
  const resizePages: MetadataRoute.Sitemap = getAllPlatforms().map((p) => ({
    url: `${APP_URL}/resize/${p.slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // Convert sub-pages
  const convertPages: MetadataRoute.Sitemap = [
    "/convert/heic-to-jpg",
    "/convert/heic-to-png",
    "/convert/png-to-webp",
    "/convert/jpg-to-webp",
    "/convert/jpeg-to-webp",
    "/convert/webp-to-jpg",
    "/convert/png-to-jpg",
    "/convert/gif-to-webp",
    "/convert/webp-to-png",
    "/convert/avif-to-jpg",
    "/convert/tiff-to-jpg",
    "/convert/svg-to-png",
    "/convert/bmp-to-jpg",
    "/convert/jpg-to-png",
    "/convert/png-to-ico",
    "/convert/webp-to-gif",
    "/convert/arw-to-jpg",
    "/convert/nef-to-jpg",
    "/convert/dng-to-jpg",
    "/convert/raw-to-jpg",
    "/convert/cr2-to-jpg",
    "/convert/tiff-to-png",
    "/convert/bmp-to-png",
    "/convert/gif-to-jpg",
    "/convert/avif-to-png",
    "/convert/heic-to-webp",
    "/convert/svg-to-jpg",
    "/convert/jxl-to-jpg",
    "/convert/jxl-to-png",
    "/convert/jxl-to-webp",
    "/convert/jpg-to-jxl",
    "/convert/png-to-jxl",
    "/convert/webp-to-jxl",
    "/convert/mov-to-mp4",
    "/convert/avi-to-mp4",
    "/convert/mkv-to-mp4",
    "/convert/webm-to-mp4",
    "/convert/mp4-to-mp3",
    "/convert/mov-to-mp3",
    "/convert/webm-to-mp3",
    "/convert/video-to-mp3",
  ].map((route) => ({
    url: `${APP_URL}${route}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Programmatic compress-to pages — driven from lib/compress-targets.ts
  const compressToPages: MetadataRoute.Sitemap = getAllTargets().map((t) => ({
    url: `${APP_URL}/compress-to/${t.slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // Programmatic compress-video-for pages — driven from lib/video-targets.ts
  // (compress-video-for pages are driven from the registry below)
  const compressVideoForPages: MetadataRoute.Sitemap = getAllVideoTargets().map((t) => ({
    url: `${APP_URL}/compress-video/${t.slug}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // Programmatic optimize-for pages — driven from lib/optimize-platforms.ts
  const optimizeForPages: MetadataRoute.Sitemap = getAllOptimizePlatforms().map(
    (p) => ({
      url: `${APP_URL}/optimize-for/${p.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })
  );

  // Programmatic image-size pages — driven from lib/image-size-platforms.ts
  const imageSizePages: MetadataRoute.Sitemap = getAllImageSizePlatforms().map(
    (p) => ({
      url: `${APP_URL}/image-size/${p.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })
  );

  // Programmatic passport-photo pages — driven from lib/passport-photo.ts
  const passportPhotoPages: MetadataRoute.Sitemap = getAllPassportPresets().map(
    (p) => ({
      url: `${APP_URL}/passport-photo/${p.country}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })
  );

  // Programmatic crop pages — driven from lib/crop-ratios.ts
  const cropPages: MetadataRoute.Sitemap = [
    {
      url: `${APP_URL}/crop`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...getAllRatios().map((r) => ({
      url: `${APP_URL}/crop/${r.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  // Programmatic aspect-ratio (in pixels) pages — same ratio list as crop
  const aspectRatioPages: MetadataRoute.Sitemap = [
    {
      url: `${APP_URL}/aspect-ratio`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...getAllRatios().map((r) => ({
      url: `${APP_URL}/aspect-ratio/${r.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [
    ...staticPages,
    ...toolPages,
    ...italianPages,
    ...italianCompressToLeaf,
    ...italianBlog,
    ...euLangBlog,
    ...vsPages,
    ...blogPages,
    ...portfolioPages,
    ...resizePages,
    ...convertPages,
    ...compressToPages,
    ...compressVideoForPages,
    ...optimizeForPages,
    ...imageSizePages,
    ...passportPhotoPages,
    ...cropPages,
    ...aspectRatioPages,
  ];
}
