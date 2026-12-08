const HOST = "https://www.sammapix.com";
const KEY = "8ff2c670754c4662988fb6b3f9e11df9";

const COMBOS = [
  "resize-compress", "optimize-images", "resize-webp", "strip-exif-compress",
  "crop-resize", "crop-webp", "compress-webp", "convert-compress",
  "watermark-resize", "instagram-ready", "grayscale-compress", "crop-compress",
  "watermark-compress", "profile-picture", "resize-watermark-compress", "sepia-compress",
  "youtube-thumbnail", "pinterest-pin", "whatsapp-dp", "tiktok-pfp",
  "linkedin-profile-picture", "facebook-profile-picture", "discord-pfp",
  "youtube-banner", "x-header", "linkedin-banner", "pixelate-image", "blur-image",
];

const ARTICLES = [
  "how-to-optimize-images-for-web", "how-to-resize-a-photo-for-instagram",
  "how-to-compress-an-image-without-losing-quality", "how-to-remove-exif-data-from-photos",
  "how-to-crop-a-photo-into-a-circle", "youtube-thumbnail-size-guide",
  "how-to-pixelate-an-image", "whatsapp-dp-size-guide",
];

const NEW_URLS = [
  "/combos",
  ...COMBOS.map((s) => `/tools/${s}`),
  ...ARTICLES.map((s) => `/blog/${s}`),
  "/sitemap.xml",
];

const body = {
  host: "www.sammapix.com",
  key: KEY,
  keyLocation: `${HOST}/${KEY}.txt`,
  urlList: NEW_URLS.map((u) => `${HOST}${u}`),
};

const b = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
console.log("Bing/IndexNow:", b.status, "(", NEW_URLS.length, "urls )");

const y = await fetch("https://yandex.com/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
console.log("Yandex/IndexNow:", y.status);
