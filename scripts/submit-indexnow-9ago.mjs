const HOST = "https://www.sammapix.com";
const KEY = "8ff2c670754c4662988fb6b3f9e11df9";
const NEW_URLS = [
  "/tools/ai-label","/tools/ai-label-video","/tools/avif-to-jpg","/tools/convert-to-avif",
  "/blog/eu-ai-act-label-ai-content","/blog/how-to-add-made-with-ai-label",
  "/blog/resize-photo-signature-indian-exams","/blog/upsc-photo-signature-size-2026","/blog/resize-photo-to-20kb",
  "/blog/us-passport-photo-requirements-2026","/blog/dv-lottery-photo-requirements",
  "/blog/canada-passport-photo-requirements-2026","/blog/uk-passport-photo-requirements-2026",
  "/blog/what-are-content-credentials-c2pa","/blog/how-to-check-if-image-is-ai-generated",
  "/it/blog/etichetta-contenuti-ai-obbligo-ue","/it/blog/come-aggiungere-etichetta-ai-foto",
  "/de/blog/eu-ai-act-ki-inhalte-kennzeichnen","/de/blog/made-with-ai-label-hinzufuegen",
  "/fr/blog/ai-act-etiqueter-contenu-ia","/fr/blog/ajouter-label-made-with-ai",
  "/es/blog/ley-ia-etiquetar-contenido-ia","/es/blog/anadir-etiqueta-made-with-ai",
  "/fr/blog/photo-identite-taille-regles","/de/blog/biometrisches-passbild-bewerbungsfoto","/es/blog/foto-dni-pasaporte-tamano",
  "/sitemap.xml",
];
const body = { host: "www.sammapix.com", key: KEY, keyLocation: `${HOST}/${KEY}.txt`, urlList: NEW_URLS.map((u) => `${HOST}${u}`) };
const b = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
console.log("Bing/IndexNow:", b.status);
const y = await fetch("https://yandex.com/indexnow", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
console.log("Yandex:", y.status);
console.log("Inviate", NEW_URLS.length, "URL");
