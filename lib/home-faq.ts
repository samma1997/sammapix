// Domande della Home (sezione 06 + schema FAQPage). Vedi note in components/home/HomeFaq.tsx.
import type { PixelKind } from "@/components/brand/PixelIcon";
import {
  DAY_PASS_PRICE,
  MAX_FILES_FREE,
  MAX_FILES_PRO,
  MAX_FILE_SIZE_FREE,
  MAX_FILE_SIZE_PRO,
  AI_OPS_FREE_PER_DAY,
  AI_OPS_PRO_PER_DAY,
} from "@/lib/constants";

const MB = (b: number) => `${Math.round(b / (1024 * 1024))} MB`;
const PASS = `$${(DAY_PASS_PRICE / 100).toFixed(2)}`;
const PASS_IT = `€${(DAY_PASS_PRICE / 100).toFixed(2).replace(".", ",")}`;

export const HOME_FAQ: { icon: PixelKind; question: string; answer: string }[] = [
  {
    icon: "dl",
    question: "Is SammaPix really free?",
    answer: `Yes. Every tool is free and no card is needed. Free limits: ${MAX_FILES_FREE} files at once, photos up to ${MB(MAX_FILE_SIZE_FREE)}, ${AI_OPS_FREE_PER_DAY} AI actions a day. A Day Pass (${PASS} for 24 hours) or Pro lifts them.`,
  },
  {
    icon: "lock",
    question: "How does SammaPix protect my privacy?",
    answer:
      "Most tools work inside your browser, so your file never leaves your device. The AI tools are the exception: they send a copy to Google Gemini through our server. AI Rename and AI Alt Text send a reduced copy (up to 1024 and 512 px), the others the whole file. The HEIC converter can also use our server for small files.",
  },
  {
    icon: "user",
    question: "Do I need to create an account?",
    answer: "Not for most tools. The AI tools ask you to sign in with a free account.",
  },
  {
    icon: "phone",
    question: "Can I use SammaPix on mobile?",
    answer: "Yes. The tools run in the browser on iPhone, iPad and Android. Nothing to install.",
  },
  {
    icon: "scale",
    question: "What's the difference between Free and Pro?",
    answer: `Free: ${MAX_FILES_FREE} files at once, photos up to ${MB(MAX_FILE_SIZE_FREE)}, ${AI_OPS_FREE_PER_DAY} AI actions a day, no ZIP export. Pro and the Day Pass: ${MAX_FILES_PRO} files at once, photos up to ${MB(MAX_FILE_SIZE_PRO)}, ${AI_OPS_PRO_PER_DAY} AI actions a day, ZIP export and combos with no step limit.`,
  },
  {
    icon: "big",
    question: "Is there a file size limit?",
    answer: `Photos: up to ${MB(MAX_FILE_SIZE_FREE)} each on Free, ${MB(MAX_FILE_SIZE_PRO)} with Pro or a Day Pass. Archives like RAR and CAB: up to 200 MB on Free, bigger with Pro or a Day Pass.`,
  },
  {
    icon: "app",
    question: "Is SammaPix open source?",
    answer: "Yes. The code is public on GitHub, so anyone can check what happens to their files.",
  },
  {
    icon: "server",
    question: "Is my data stored on your servers?",
    answer:
      "Files handled in your browser never reach our servers. Files you send to an AI tool are processed and not saved by SammaPix; Google Gemini handles them under its own terms. The Privacy Policy has the details.",
  },
];


// Stesse domande in italiano (Home /it), stessi fatti.
export const HOME_FAQ_IT: typeof HOME_FAQ = [
  {
    icon: "dl",
    question: "SammaPix è davvero gratis?",
    answer: `Sì. Tutti gli strumenti sono gratis e non serve la carta. Limiti gratis: ${MAX_FILES_FREE} file insieme, foto fino a ${MB(MAX_FILE_SIZE_FREE)}, ${AI_OPS_FREE_PER_DAY} azioni AI al giorno. Il Day Pass (${PASS_IT} per 24 ore) o il Pro li alzano.`,
  },
  {
    icon: "lock",
    question: "Come protegge la mia privacy SammaPix?",
    answer:
      "Quasi tutti gli strumenti lavorano dentro il tuo browser, quindi il file non esce dal tuo dispositivo. Fanno eccezione gli strumenti AI: mandano una copia a Google Gemini passando dal nostro server. AI Rename e AI Alt Text mandano una copia ridotta (fino a 1024 e 512 px), gli altri il file intero. Anche il convertitore HEIC può usare il nostro server per i file piccoli.",
  },
  {
    icon: "user",
    question: "Devo creare un account?",
    answer: "Non per la maggior parte degli strumenti. Gli strumenti AI chiedono di accedere con un account gratuito.",
  },
  {
    icon: "phone",
    question: "Posso usare SammaPix dal telefono?",
    answer: "Sì. Gli strumenti funzionano nel browser su iPhone, iPad e Android. Niente da installare.",
  },
  {
    icon: "scale",
    question: "Che differenza c’è tra Gratis e Pro?",
    answer: `Gratis: ${MAX_FILES_FREE} file insieme, foto fino a ${MB(MAX_FILE_SIZE_FREE)}, ${AI_OPS_FREE_PER_DAY} azioni AI al giorno, niente ZIP. Pro e Day Pass: ${MAX_FILES_PRO} file insieme, foto fino a ${MB(MAX_FILE_SIZE_PRO)}, ${AI_OPS_PRO_PER_DAY} azioni AI al giorno, ZIP e combo con passi senza limite.`,
  },
  {
    icon: "big",
    question: "C’è un limite di peso per i file?",
    answer: `Foto: fino a ${MB(MAX_FILE_SIZE_FREE)} l’una gratis, ${MB(MAX_FILE_SIZE_PRO)} con Pro o Day Pass. Archivi come RAR e CAB: fino a 200 MB gratis, di più con Pro o Day Pass.`,
  },
  {
    icon: "app",
    question: "SammaPix è open source?",
    answer: "Sì. Il codice è pubblico su GitHub, così chiunque può controllare cosa succede ai propri file.",
  },
  {
    icon: "server",
    question: "I miei dati restano sui vostri server?",
    answer:
      "I file lavorati nel browser non arrivano mai ai nostri server. I file che mandi a uno strumento AI vengono elaborati e non salvati da SammaPix; Google Gemini li tratta secondo le sue condizioni. I dettagli sono nell’Informativa sulla privacy.",
  },
];
