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
      "Most tools work inside your browser, so your file never leaves your device. The AI tools are the exception: they send a copy to Google Gemini through our server. Some send a small preview (512 px), others the whole file. The HEIC converter can also use our server for small files.",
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

