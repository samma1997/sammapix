# Show HN — kit pronto (pubblica TU su news.ycombinator.com/submit)

> Aspettativa onesta: la maggior parte dei Show HN affonda. Costa 10 min, se esce = ondata traffico + link. Tentar non nuoce.
> Timing consigliato: giorno feriale (mar-gio), mattina USA (~8-10 ET = 14-16 ora IT). Account HN con un minimo di storia aiuta.

## TITLE (scegline UNO — regola HN: "Show HN:" + cosa, sobrio, niente hype)
1. Show HN: SammaPix – 88 free image/PDF tools that run in your browser (no upload)
2. Show HN: I benchmarked AVIF vs WebP vs JPEG at equal quality (AVIF 27% smaller)
3. Show HN: Add a "Made with AI" label to images/video in the browser (EU AI Act)

> Consiglio: la #2 (il benchmark) è la più "HN-friendly" — è dati/tecnica, non promo. La #1 è la più ampia. Prova la #2.

## URL da mettere nel campo "url"
- Se usi il titolo #2 → https://www.sammapix.com/blog/avif-vs-webp-vs-jpeg-benchmark-2026
- Se usi il #1 → https://www.sammapix.com
- Se usi il #3 → https://www.sammapix.com/tools/ai-label

## PRIMO COMMENTO (postalo tu subito dopo aver creato il post — su HN si fa, spiega il progetto)

### Se scegli il titolo #2 (benchmark):
I kept seeing AVIF vs WebP comparisons done at "the same quality number", which is misleading because quality 75 means something different in each codec. So I ran it properly: I matched perceptual quality (SSIM 0.98) and measured the file size each format needs to reach it, across 5 real photos, using MozJPEG, libwebp and libavif.

Result: at equal visual quality, AVIF was 27% smaller than JPEG and 29% smaller than WebP. WebP was basically tied with JPEG at this high quality (its advantage shows more at medium quality). Full table and method are in the post.

The converters I built are 100% client-side (WASM), open source (MIT), no upload. Happy to answer questions on the methodology or edge cases.

### Se scegli il titolo #1 (suite):
I built SammaPix, a set of ~88 small tools for images, PDFs, video and archives that run entirely in the browser (Canvas/WASM/WebCodecs), so files never leave your device. No account for core tools, open source (MIT).

It started because I am a photographer and got tired of uploading photos to random sites just to compress or convert them. Feedback welcome, especially on things that feel slow or broken.

## REGOLE HN (per non farti seppellire/bannare)
- NON chiedere upvote a nessuno (HN penalizza duramente).
- Rispondi a OGNI commento, veloce e onesto.
- Niente linguaggio marketing. HN premia sobrietà + dati + apertura alle critiche.
- Un solo post. Se affonda, riprova tra qualche settimana con un altro angolo (non spammare).

## DOPO (se va bene)
- I link/menzioni che nascono da HN si sommano. Monitora il traffico su GSC/analytics nei 2-3 giorni dopo.
