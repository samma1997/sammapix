# SammaPix — Stato, cosa abbiamo fatto, e cosa automatizzare (davvero)

> Documento per la chat regia. Aggiornato **2026-11-11**. Scritto per decidere sui dati, non sulle impressioni.

---

## 1. Dove siamo, in numeri reali

**SEO (GSC, ultimi 28gg):**
- **19.797 click / 1,48M impression / posizione media 7,6**
- Progressione reale: 17.298 → 17.876 → 18.241 → **19.797** (circa +14% in 6 settimane). Cresce.
- Per categoria: tool/pagine **+12%**, blog **+4%**. Entrambi su.
- MA la posizione è ferma ~7,6 da mesi → il tetto è **autorità**, non contenuto.

**Vendite (Stripe, live):**
- **MRR $55,83** (7 abbonati attivi, 2 in trial). Piatto da mesi.
- **Day pass ~$108 / 30gg** su ~20 pagamenti. In lieve salita.
- Due pubblici distinti: chi compra il **Day Pass** (unrar, ipa-extractor, twinhunt) e chi si **abbona** (ai-rename).

**La verità strutturale:** il traffico sale, i soldi no. Perché: pubblico one-shot + **~48% del traffico da paesi non-paganti** (India, SEA) + **checkout mobile che perdeva** (ora fixato).

---

## 2. Cosa abbiamo fatto in questi mesi

### Contenuti / SEO
- **8 articoli commerciali "free alternative"** (Topaz, Optimizilla, Squoosh, iLovePDF, Smallpdf, remove.bg, duplicate finder, LUT), con foto portfolio reali. Risultato a 3 settimane: **topaz vince (pos 6, 60 click)**, gli altri piatti o zombie.
- **Fix title CTR** su ai-rename, twinhunt (pos 28→19 su "duplicate photo finder"), già in salita.
- **Internal linking** verso photo-enhance (6→11 link): "batch photo enhancer" pos 6,2→4,1.
- **Fix GEO**: rimosso `noarchive` sitewide → 279 pagine eleggibili per Bing Copilot / grounding AI.
- Link autore **SammaGym** (footer + about) per spingere la sister-app.

### Vendite / conversione
- **Express Checkout mobile** (Apple/Google Pay one-tap, no redirect) → **deployato in produzione**. Attacca il buco vero: mobile completa il checkout al **13,5% vs 87% desktop**. Fail-silent (se niente wallet resta l'esperienza di prima).
- Diagnosi funnel completa: l'upsell Day Pass è maturo, il buco era il checkout mobile + geo non-pagante.

### Scoperte importanti (dai dati)
- **Buco tracking:** i tool che fanno i soldi (unrar, zip-creator, ipa/iso/apk, color-match) **NON emettono l'evento `tool_used`** → siamo ciechi sulle analitiche proprio lì. Da fixare.
- **Vena contenuti esaurita:** verificato che alternative archivi, alternative AI, batch-rename hanno domanda ~zero. Nessun buco tool con domanda.
- **unrar sta scivolando** (pos 9,5 → 10,7): il tool #1 per soldi perde posizione, visto per caso.

---

## 3. Cosa funziona e cosa no (le verità provate)

| Leva | Funziona? | Prova |
|---|---|---|
| Articoli commerciali mirati su tool che convertono | 🟡 a volte | topaz sì (pos 6), 7/8 no |
| Articoli generici / definizionali | ❌ no | muoiono (AI Overview), 3 zombie |
| Fix CTR title su pagine ad alta impression | ✅ sì | twinhunt 28→19, ai-rename, photo-enhance 6→4 |
| Internal linking money page | ✅ sì | photo-enhance salito |
| Nuovi tool senza domanda verificata | ❌ no | JSON formatter ora zombie |
| Backlink / autorità | ✅✅✅ (non ancora attivato) | l'unica leva per rompere pos ~7,6 |
| Conversione (checkout mobile) | ⏳ appena fatto | in misurazione |

**Riassunto:** vincono **ottimizzazione** (CTR, posizione, conversione) e **autorità** (backlink). Perde **espansione** (nuovi articoli/tool). SammaPix è **maturo**.

---

## 4. LA domanda: possiamo automatizzare articoli (di qualità) e tool?

### Il principio
**Automatizza la DIAGNOSI, tieni umano il TRATTAMENTO.** Monitorare è ripetitivo e a regole → automatizzabile. Creare (articoli/tool) richiede giudizio (c'è domanda? è slop? cannibalizza?) → automatizzato produce spazzatura.

### Articoli automatici di qualità — analisi onesta
- **La scrittura di qualità è automatizzabile.** Un agente ha scritto il topaz-article (pos 6, 60 click). La penna NON è il problema.
- **Il collo di bottiglia è la SCELTA DEL TEMA + il GATE di qualità**, ed è esattamente dove si decide valore o danno.
- **Prova sui dati:** 8 articoli di qualità, 3 settimane → 1 vincitore, 7 piatti/zombie. Scritti bene, ma i temi non avevano domanda unica. La vena è esaurita.
- **Verdetto:** una **fabbrica di articoli totalmente automatica = EV negativo** (più zombie, rischio penalità Google per contenuto AI di massa). Un modello **semi-automatico "radar opportunità + bozza su approvazione umana"** è difendibile MA **a basso valore oggi**, perché non c'è abbastanza domanda degna da alimentarlo. Da riconsiderare **quando emerge nuova domanda** (es. esce un nuovo tool a pagamento di cui la gente cerca l'alternativa, un nuovo formato file, ecc.).

### Tool automatici — stessa logica
- Il codice di un tool è automatizzabile, ma **QUALE tool costruire è giudizio + domanda**, e non ci sono buchi. In più ogni tool = manutenzione + costi (le AI chiamano Gemini). Auto-creare tool = **debito**, non crescita. **No.**

### Il ribaltamento intelligente
Il **digest di monitoraggio** (sotto) **sostituisce** la fabbrica di articoli: invece di sfornare articoli alla cieca, ti dice **QUANDO** un articolo (o un tool) vale la pena, perché rileva nuova domanda/opportunità. Così scrivi/costruisci **manualmente** solo quando c'è davvero il segnale. Meglio di qualsiasi rubinetto automatico.

---

## 5. Cosa automatizzare (raccomandazione secca)

| Automatizzare | Verdetto | Cadenza | Perché |
|---|---|---|---|
| **Digest SEO azionabile** (cali posizione money page + nuove pagine a tiro + CTR-spreco → con la mossa consigliata, non solo numeri) | ✅ **SÌ** | **settimanale** | Cattura soldi persi in tempo (es. unrar che scivola), ti libera dal lavoro manuale |
| **Report strategico** (trend, cosa consolidare, se emerge una vera opportunità contenuto/tool) | ✅ sì | **mensile** | Visione d'insieme + segnala quando vale un articolo/tool manuale |
| **Alert errori** (pagine rotte, dead-click Clarity, tracking rotto) | 🟡 utile | continuo | Rilevazione sì, fix a mano |
| Auto-pubblicare articoli | ❌ **NO** | — | Spazzatura + rischio penalità; vena esaurita |
| Auto-creare tool | ❌ **NO** | — | Nessuna domanda, solo debito/manutenzione |
| Auto-fixare tool | ❌ no | — | Ogni fix serve giudizio |

### La frase per la regia
> Automatizziamo **UN digest settimanale azionabile** (posizioni + CTR + errori, con le mosse consigliate) + un **report mensile** strategico. Tutto ciò che "crea" (articoli, tool) resta **manuale e su segnale**, perché i dati provano che la creazione automatica fa danni, non crescita. L'automazione è **igiene ed efficienza** (ferma gli sprechi, ti libera, cattura i cali), **non è la leva di crescita.** Le leve di crescita restano **umane**: backlink/autorità e conversione.

---

## 6. Prossime mosse concrete (a prescindere dall'automazione)

1. **Backlink** (file `BACKLINK-LUCASAMMARCO.md`) → la leva #1 sulla posizione. Tua.
2. **Fix tracking `tool_used`** sui tool-soldi → vedere davvero cosa succede. Mia.
3. **Fix CTR title** su gif-to-mp4 (45k impr, CTR 0,45%) + compress-to variants. Mia.
4. **unrar**: refresh on-page + backlink (sta scivolando). Mia + tua.
5. **Misurare** l'Express Checkout mobile (completamento sale dal 13,5%?).

---

*Questo documento è il punto di verità per la decisione in regia. Se decidi di automatizzare il digest, lo costruisco e lo vedi funzionare prima di consolidare.*
