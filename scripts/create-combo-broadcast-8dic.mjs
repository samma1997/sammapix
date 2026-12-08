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

import { buildComboEmailHtml } from "./email-combo-html.mjs";

const subject = "New on SammaPix: one-click photo combos";
const html = buildComboEmailHtml(BASE);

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
