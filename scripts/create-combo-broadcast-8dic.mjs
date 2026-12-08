/**
 * Crea (come BOZZA, NON invia) un broadcast Resend verso TUTTA l'audience:
 * annuncio delle nuove combo "one-click" + Node Studio. Voce value-first, soft
 * Day Pass (one-time), come le newsletter precedenti.
 *
 *   node --env-file=.env.local scripts/create-combo-broadcast-8dic.mjs          # crea SOLO bozza
 *   node --env-file=.env.local scripts/create-combo-broadcast-8dic.mjs --send   # crea e invia a tutti (SOLO con ok Luca)
 */
const KEY = process.env.RESEND_API_KEY;
const AUDIENCE = process.env.RESEND_AUDIENCE_ID;
const FROM = process.env.RESEND_FROM || "Luca at SammaPix <luca@sammapix.com>";
const REPLY_TO = process.env.RESEND_REPLY_TO || "lucasamm97@gmail.com";
const BASE = "https://www.sammapix.com";
const SEND = process.argv.includes("--send");

if (!KEY || !AUDIENCE) { console.error("Manca RESEND_API_KEY o RESEND_AUDIENCE_ID"); process.exit(1); }

const subject = "New on SammaPix: one-click photo combos";
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="background:#ffffff;margin:0;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#171717">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">Resize + compress + crop in one click, free, in your browser.</div>
  <div style="margin:0 auto;padding:40px 24px;max-width:520px">
    <p style="font-size:16px;line-height:1.6;margin:0 0 16px">Hey,</p>
    <p style="font-size:16px;line-height:1.6;margin:0 0 16px">We just shipped something fun: <strong>one-click combos</strong> &mdash; several tools chained into a single pass. Drop your images, it does the rest. All free, all in your browser, nothing uploaded.</p>
    <p style="font-size:16px;line-height:1.6;margin:0 0 8px">A few people are already using:</p>
    <ul style="font-size:15px;line-height:1.8;color:#404040;margin:0 0 16px;padding-left:20px">
      <li><a href="${BASE}/tools/optimize-images" style="color:#6366F1">Optimize for web</a>: resize + compress + WebP in one go.</li>
      <li><a href="${BASE}/tools/instagram-ready" style="color:#6366F1">Resize for Instagram</a>: crop square, 1080px, compress.</li>
      <li><a href="${BASE}/tools/youtube-thumbnail" style="color:#6366F1">YouTube thumbnail</a>: exact 1280&times;720, under 2MB.</li>
      <li><a href="${BASE}/tools/profile-picture" style="color:#6366F1">Round profile picture</a> &amp; <a href="${BASE}/tools/pixelate-image" style="color:#6366F1">pixelate / censor</a> a face or plate.</li>
    </ul>
    <p style="font-size:15px;line-height:1.6;color:#404040;margin:0 0 16px">See all 28 &rarr; <a href="${BASE}/combos" style="color:#6366F1">one-click combos</a>. Want a different recipe? You can build your own pipeline on a visual canvas &mdash; drag nodes, connect, run. <a href="${BASE}/combos" style="color:#6366F1">Start here</a>.</p>
    <p style="font-size:14px;line-height:1.6;color:#737373;margin:0 0 16px">Single images are free to download. If you process a whole batch and want it all as one .zip, that is a <a href="${BASE}/pricing" style="color:#6366F1">Day Pass</a> thing &mdash; one-time, no subscription. No pressure though.</p>
    <p style="font-size:14px;line-height:1.6;margin:24px 0 0">Luca</p>
    <hr style="border:none;border-top:1px solid #eee;margin:28px 0 12px">
    <p style="font-size:11px;color:#a3a3a3;line-height:1.5;margin:0">You get this because you have a SammaPix account. <a href="${BASE}/unsubscribe" style="color:#a3a3a3">Unsubscribe</a>.</p>
  </div>
</body></html>`;

const create = await fetch("https://api.resend.com/broadcasts", {
  method: "POST",
  headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
  body: JSON.stringify({ audience_id: AUDIENCE, from: FROM, reply_to: REPLY_TO, subject, name: "Combos announcement - Dec 2026", html }),
}).then(r => r.json());

if (create.id) {
  console.log(`Bozza broadcast creata: ${create.id}`);
  console.log(`Oggetto: ${subject}`);
  console.log(`La trovi in Resend > Broadcasts, pronta da rivedere e inviare.`);
} else {
  console.error("Errore creazione:", JSON.stringify(create)); process.exit(1);
}

if (SEND) {
  const send = await fetch(`https://api.resend.com/broadcasts/${create.id}/send`, {
    method: "POST", headers: { Authorization: `Bearer ${KEY}` },
  }).then(r => r.json());
  console.log("INVIO:", JSON.stringify(send));
} else {
  console.log("\n(solo BOZZA) Per inviare: premi invio dal pannello Resend, o aggiungi --send.");
}
