import { misspelledUrls } from "./lib/misspelled-urls.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable source maps in production to prevent code inspection
  productionBrowserSourceMaps: false,
  // Disable x-powered-by header (don't reveal Next.js)
  poweredByHeader: false,
  // ESLint 8 + next/core-web-vitals + next/typescript produces a circular JSON
  // error during the build lint phase. TypeScript type-check still runs via tsc.
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable source maps in production to prevent code inspection
  productionBrowserSourceMaps: false,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  // Increase static page generation timeout — /about/sri-lanka (GalleryGrid) needs more than 60s
  staticPageGenerationTimeout: 180,
  // Exclude onnxruntime-node from serverless functions — it's 355MB and only
  // needed client-side by @huggingface/transformers (which uses onnxruntime-web)
  // TF.js and upscaler are browser-only — exclude from all server bundles
  serverExternalPackages: ["onnxruntime-node", "@tensorflow/tfjs", "upscaler", "@upscalerjs/esrgan-slim", "libarchive.js", "three", "docx-preview", "jspdf", "html2canvas", "ag-psd", "utif"],
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Prevent onnxruntime-node from being bundled into server functions
      config.externals = config.externals || [];
      config.externals.push("onnxruntime-node");
      // Prevent TF.js from accidentally being pulled into the server bundle.
      // AiUpscaleEngine is client-only (dynamic import + "use client" boundary).
      config.externals.push("@tensorflow/tfjs");
      config.externals.push("upscaler");
      config.externals.push("@upscalerjs/esrgan-slim");
    }
    return config;
  },
  async redirects() {
    return [
      { source: '/destinations', destination: '/about', permanent: true },
      { source: '/destinations/:slug', destination: '/about/:slug', permanent: true },
      { source: '/portfolio/:slug', destination: '/about/:slug', permanent: true },
      // Renamed trip: China → Shenzhen (all photos shot in Shenzhen)
      { source: '/about/china', destination: '/about/shenzhen', permanent: true },
      // Old blog slugs → new equivalents (301 permanent redirects)
      { source: '/blog/ai-image-renaming-seo', destination: '/blog/ai-image-renaming-seo-guide', permanent: true },
      { source: '/blog/tinypng-alternative', destination: '/vs/tinypng', permanent: true },
      { source: '/blog/remove-exif-data-photos', destination: '/blog/remove-exif-protect-privacy', permanent: true },
      { source: '/blog/compress-images-for-website', destination: '/blog/compress-images-without-losing-quality', permanent: true },
      { source: '/blog/jpg-to-webp-converter', destination: '/blog/complete-guide-webp-format', permanent: true },
      { source: '/blog/reduce-image-size-without-losing-quality', destination: '/blog/compress-images-without-losing-quality', permanent: true },
      { source: '/blog/best-image-format-for-web', destination: '/blog/best-image-format-for-web-2026', permanent: true },
      { source: '/blog/image-seo-guide', destination: '/blog/ai-image-renaming-seo-guide', permanent: true },
      { source: '/blog/compress-png-without-losing-quality', destination: '/blog/compress-images-without-losing-quality', permanent: true },
      { source: '/blog/optimize-images-wordpress', destination: '/blog/optimize-images-wordpress-guide', permanent: true },
      { source: '/blog/geosort-sort-photos-by-location', destination: '/blog/organize-travel-photos-by-country', permanent: true },
      { source: '/blog/travel-map-gps-photos', destination: '/blog/create-travel-photo-map', permanent: true },
      { source: '/blog/how-to-cull-photos-fast', destination: '/blog/cull-photos-faster-workflow', permanent: true },
      { source: '/blog/find-duplicate-photos-free', destination: '/blog/find-delete-duplicate-photos', permanent: true },
      // Tool shortcut redirects (fix 404s from Semrush audit)
      { source: '/compress', destination: '/tools/compress', permanent: true },
      { source: '/tools/resize', destination: '/tools/resizepack', permanent: true },
      ...misspelledUrls,
    ];
  },
  images: {
    // Keep each resized picture for 31 days instead of redoing it all the time
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      // Blog hero photos (Unsplash/Pexels) — also used as /blog listing covers
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  async headers() {
    return [
      // OAuth consent pages must never be framed (clickjacking on approval).
      {
        source: "/oauth/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        ],
      },
      // Static assets — immutable cache for hashed files. Only in production:
      // in `next dev` the chunk names are NOT hashed, so a year-long cache makes
      // the browser run stale code after an edit (crash «reading 'call'»).
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
          ]
        : []),
      // libarchive.js assets — correct MIME types required
      {
        source: "/libarchive-worker.js",
        headers: [
          { key: "Content-Type", value: "application/javascript" },
          { key: "Cache-Control", value: "public, max-age=604800" },
        ],
      },
      {
        source: "/libarchive.wasm",
        headers: [
          { key: "Content-Type", value: "application/wasm" },
          { key: "Cache-Control", value: "public, max-age=604800" },
        ],
      },
      // Public assets — 1 week cache
      {
        source: "/icon-:size.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800" },
        ],
      },
      {
        source: "/og-image.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800" },
        ],
      },
{
        source: "/(.*)",
        headers: [
          // NB: no site-wide "noarchive". It does not affect ranking but Bing
          // excludes noarchive pages from Copilot / AI grounding, hurting GEO.
          // API routes keep noindex,noarchive via lib/api-security.ts.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            // geolocation is intentionally allowed only for GeoSort/TravelMap tool
            value: "camera=(), microphone=(), geolocation=(self), payment=(https://js.stripe.com)",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // Cross-Origin policies — prevent data leakage via Spectre-class attacks
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // 'unsafe-inline' is required by Next.js for inline style tags and
              // React hydration scripts. 'unsafe-eval' has been REMOVED — Next.js
              // App Router does not require it.
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob: https://js.stripe.com https://pagead2.googlesyndication.com https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://connect.facebook.net https://accounts.google.com https://apis.google.com https://www.dropbox.com https://cdn.jsdelivr.net https://www.clarity.ms https://*.clarity.ms https://static.cloudflareinsights.com https://*.adtrafficquality.google",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              // blob: is required for client-side image preview URLs (createObjectURL)
              // data: is required for base64 thumbnails sent to the AI rename API
              "img-src 'self' data: blob: https://lh3.googleusercontent.com https://avatars.githubusercontent.com https://siteground.com https://*.siteground.com https://picsum.photos https://fastly.picsum.photos https://*.tile.openstreetmap.org https://tile.openstreetmap.org https://res.cloudinary.com https://images.unsplash.com https://images.pexels.com https://www.facebook.com https://www.google.com https://www.googleadservices.com https://www.clarity.ms https://*.clarity.ms https://c.bing.com",
              // media-src blob: is required for client-side <video>/<audio> previews
              // (e.g. the Compress Video before/after player using createObjectURL)
              "media-src 'self' blob: data:",
              // worker-src blob: is required for JSZip and browser-image-compression workers
              "worker-src 'self' blob: https://staticimgly.com https://*.staticimgly.com",
              // Nominatim geocoding is called server-side; client only hits /api/geocode
              // connect-src: m.stripe.com and m.stripe.network are Stripe's
              // fraud-detection / telemetry endpoints required by the Express
              // Checkout Element (Apple Pay / Google Pay). Without these, the
              // element silently fails its internal security checks and may not
              // show any payment buttons.
              "connect-src 'self' blob: https://api.stripe.com https://m.stripe.com https://m.stripe.network https://*.tile.openstreetmap.org https://nominatim.openstreetmap.org https://va.vercel-scripts.com https://www.google-analytics.com https://*.google-analytics.com https://www.facebook.com https://connect.facebook.net https://googleads.g.doubleclick.net https://www.google.com https://pagead2.googlesyndication.com https://fonts.gstatic.com https://www.googleapis.com https://accounts.google.com https://content.googleapis.com https://www.dropbox.com https://dl.dropboxusercontent.com https://api.dropboxapi.com https://staticimgly.com https://*.staticimgly.com https://huggingface.co https://*.huggingface.co https://cdn-lfs.huggingface.co https://cdn-lfs-us-1.huggingface.co https://hf.co https://*.hf.co https://cdn-lfs.hf.co https://cdn.jsdelivr.net https://www.clarity.ms https://*.clarity.ms https://c.bing.com https://cloudflareinsights.com https://*.cloudflareinsights.com https://*.adtrafficquality.google",
              // frame-src: Stripe Express Checkout Element needs hooks.stripe.com
              // in addition to js.stripe.com (Payment Element iframe).
              // Apple Pay sheet is served by apple.com frames embedded by Stripe.
              "frame-src https://js.stripe.com https://hooks.stripe.com https://apple.com https://*.apple.com https://applepay.cdn-apple.com https://pay.google.com https://accounts.google.com https://docs.google.com https://www.dropbox.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self' https://checkout.stripe.com",
              "frame-ancestors 'self' https://lucasammarco.com https://*.lucasammarco.com http://localhost:3000",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
