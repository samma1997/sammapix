# SammaPix — Backlink Targeting Brief (6 dic 2026)

> **A cosa serve:** dire ESATTAMENTE a quali pagine mandare autorità, in che ordine, con quali anchor. Basato sui dati GSC reali di oggi (28 gg). Il "come" (dove submittare, cosa scrivere) è nei due file esistenti:
> - **Liste/roundup esterni** → `BACKLINK-PLAYBOOK.md`
> - **Link contestuali da lucasammarco.com** → `BACKLINK-LUCASAMMARCO.md`
>
> **Regola sacra:** meglio 10 backlink veri che 100 spazzatura. Anchor VARIE e naturali, mai keyword esatte ripetute. Argomento forte: **client-side + open source MIT** (repo `github.com/samma1997/sammapix`), i file non lasciano il device.

---

## Perché queste pagine (la logica)

Tutte stanno a **posizione 8-11** con DECINE/CENTINAIA di migliaia di impressioni. Il title è già a posto (CTR normale per la posizione, o già fixato). Il tetto è **autorità**. Spostarle da pos 8 → pos 3-4 moltiplica i click a parità di impressioni. Priorità = impressioni bloccate × quanto converte × quanto è indietro.

## 🎯 Target prioritizzati (dati GSC 2026-11-07 → 12-04)

| # | Pagina | Impr/mese | Pos | CTR | Perché è prioritaria |
|---|---|---|---|---|---|
| 1 | **/tools/unrar** | 20.191 | **11,7** | **2,2%** | Converte di più (Day Pass) ED è la più indietro → upside massimo se sale |
| 2 | **/tools/zip-creator** | **100.469** | 8,2 | 1,3% | Volume enorme: anche +2 posizioni = migliaia di click |
| 3 | **/crop/9-16** + /crop/16-9 | ~50.000 | 8,2 | 1,6-1,7% | CTR già buono, convertono su upsell crop |
| 4 | **/resize/whatsapp** | 41.195 | 8,1 | 1,3% | Alto volume, title appena ottimizzato (DP) |
| 5 | /compress-to/2mb | 29.231 | 8,5 | 0,9% | Volume alto (concorrenza dura: serve autorità più di tutti) |

> Nota: gif-to-mp4 (36k impr) e il cluster compress-to hanno title che già matcha la query ma SERP competitiva → salgono SOLO con autorità, non con on-page. Un backlink aiuta la posizione anche lì.

## Anchor suggerite (variare, mai tutte uguali)

- **unrar** → "aprire file RAR nel browser", "estrarre un .rar senza WinRAR", "unrar online gratis"
- **zip-creator** → "creare un file ZIP da più file", "fare uno ZIP da una cartella online", "zip maker nel browser"
- **crop** → "ritagliare una foto in 9:16", "crop per storie Instagram"
- **resize/whatsapp** → "ridimensionare la foto profilo WhatsApp", "dimensione DP WhatsApp"
- **compress-to/2mb** → "comprimere una foto sotto i 2MB"

## Due canali, in parallelo

**A) lucasammarco.com (dofollow contestuale, il più forte)** — vedi `BACKLINK-LUCASAMMARCO.md`, già pronto. 1-2 articoli pertinenti, link nel testo (NON footer, NON lista secca), anchor naturali varie. **Priorità: unrar + zip-creator + crop** (i 3 target top).

**B) Liste/roundup esterni** — vedi `BACKLINK-PLAYBOOK.md`. Per ogni lista, proporre il TOOL pertinente (non l'intera suite):
- Archivi/utility → unrar, zip-creator (angolo: client-side + MIT, i file non si caricano)
- Image tools / privacy → crop, resize, compress (AlternativeTo, SaaSHub, awesome-lists)
- Product Hunt → lancio suite (compito di Luca)

## Misura
Backlink = effetto lento (1-3 mesi). Ricontrollare posizione di questi 5 target a **~inizio marzo 2027** con `node --env-file=.env.local scripts/gsc-opportunities.mjs`. Se unrar/zip-creator salgono di 2-4 posizioni → i backlink funzionano, raddoppiare lo sforzo.

---

*Non pubblicare nulla su servizi esterni senza l'ok di Luca. Questo file è pronto da passare al Claude di lucasammarco.com o da eseguire a mano.*
