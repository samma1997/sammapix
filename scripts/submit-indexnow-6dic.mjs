const HOST = "https://www.sammapix.com";
const KEY = "8ff2c670754c4662988fb6b3f9e11df9";
const NEW_URLS = [
  // nuovi tool Open-X
  "/tools/open-psd","/tools/open-tiff","/tools/open-ai",
  // color-match (rifatto)
  "/tools/color-match",
  // money-page con title aggiornato (ricrawl)
  "/tools/unrar","/tools/zip-creator","/resize/whatsapp",
  // articoli di supporto nuovi
  "/blog/how-to-open-psd-without-photoshop",
  "/blog/how-to-open-tiff-files-online",
  "/blog/how-to-open-ai-file-without-illustrator",
  "/sitemap.xml",
];
const body = { host: "www.sammapix.com", key: KEY, keyLocation: `${HOST}/${KEY}.txt`, urlList: NEW_URLS.map((u) => `${HOST}${u}`) };
const b = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
console.log("Bing/IndexNow:", b.status);
const y = await fetch("https://yandex.com/indexnow", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
console.log("Yandex:", y.status);
console.log("Inviate", NEW_URLS.length, "URL");
