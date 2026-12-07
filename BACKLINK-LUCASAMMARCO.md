# Istruzione pronta per il Claude di lucasammarco.com — backlink contestuali a SammaPix

**Obiettivo:** dare autorità alle money page di SammaPix che sono bloccate a pos 7-9 su Google (hanno tante impression ma non sfondano la top-5). Un link contestuale **dofollow** dal dominio autorevole lucasammarco.com è la leva. NON footer sitewide (vale poco e puzza di spam), ma **dentro il contenuto di 1-2 articoli pertinenti**.

---

## Da incollare al Claude di lucasammarco.com

> Su lucasammarco.com (WordPress). Voglio inserire alcuni link **dofollow contestuali** verso i miei tool gratuiti su SammaPix, dentro il corpo di articoli pertinenti (NON nel footer, NON una lista secca). Prima controlla se qualcuno di questi link esiste già per non duplicare.
>
> **Dove metterli:** scegli 1-2 articoli esistenti a tema foto/viaggio/produttività, oppure crea un breve post "Gli strumenti gratuiti che ho costruito" / "Come ottimizzo le mie foto di viaggio". Inserisci i link **nel testo in modo naturale**, con anchor varie (NON tutte uguali, NON keyword esatte ripetute). Tutti `rel` dofollow (cioè NON aggiungere nofollow), target in nuova scheda.
>
> **Link da inserire (anchor naturale → URL):**
> - "aprire file RAR online gratis" → https://www.sammapix.com/tools/unrar
> - "creare un file ZIP da più file" → https://www.sammapix.com/tools/zip-creator
> - "comprimere una foto a 2MB" → https://www.sammapix.com/compress-to/2mb
> - "ridimensionare una foto per WhatsApp" → https://www.sammapix.com/resize/whatsapp
> - "trovare foto duplicate" → https://www.sammapix.com/tools/twinhunt
> - "rinominare le foto con l'AI" → https://www.sammapix.com/tools/ai-rename
>
> **Regole:** anchor discorsive e diverse tra loro; link dentro frasi di senso compiuto, non elenchi puntati di sole URL; max 3-4 link per articolo (spalmali su 2 articoli se li metti tutti e 6); contesto coerente col paragrafo. Scrivi tu il paragrafo che li ospita se serve.
>
> Lavora in bozza e **non pubblicare finché non ti do l'ok.**

---

## Perché questi 6 (dati GSC, finestra 2-29 ott, da aggiornare se rifai la ricerca)

Mix di **alto upside** (impression × distanza dalla top-5) + **pagine che convertono davvero**:

| URL | impr/28gg | pos | perché |
|---|---|---|---|
| /tools/zip-creator | 63.633 | 7,9 | +2.316 upside, money moment ZIP |
| /compress-to/2mb | 37.169 | 8,3 | +1.562 upside, converte via upsell |
| /resize/whatsapp | 32.939 | 8,6 | +1.345 upside, converte |
| /tools/unrar | ~24.000 | 9,5 | top converter day pass |
| /tools/twinhunt | — | 9,6 | converte day pass |
| /tools/ai-rename | — | 6-7 | **motore abbonamenti** (ricorrenti) |

**Nota:** le pagine /aspect-ratio hanno upside enorme ma sono intento "calcolatore" (non convertono), quindi NON le metto come priorità backlink. Meglio concentrare l'autorità su chi fa soldi.

**Misura:** controllare la posizione di queste 6 tra ~4-8 settimane dal link (i backlink impiegano settimane/mesi). Script: `gsc-striking.mjs`.
