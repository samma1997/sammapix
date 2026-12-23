// AI tools (rebrand 2026, tavola "AiTools · A · Banco"): cosa consuma le azioni AI e cosa no.
import type { Metadata } from "next";
import Link from "next/link";
import PixelIcon from "@/components/brand/PixelIcon";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { CreditsBar, PageHead } from "@/components/dashboard/shell/dash-ui";
import { CARD, EASE, H2, LINK } from "@/components/dashboard/shell/dash-css";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY } from "@/lib/constants";
import { toolIcon } from "@/lib/dashboard/dash-tools";

export const metadata: Metadata = { title: "AI tools | SammaPix", robots: { index: false, follow: false } };

type T = { slug: string; name: string; text: string; tag: string; free?: boolean };
const GROUPS: { title: string; tools: T[] }[] = [
  { title: "Uses your AI credits", tools: [
    { slug: "ai-rename", name: "AI Rename", text: "File names that say what is in the photo.", tag: "1 credit per photo" },
    { slug: "alt-text", name: "AI Alt Text", text: "Alt text for accessibility and search.", tag: "1 credit per photo" },
    { slug: "ai-organize", name: "AI Organize", text: "Sorts files into folders, finds duplicates, renames them by content.", tag: "1 credit per file" },
    { slug: "image-to-text", name: "Image to Text", text: "Pulls the text out of photos, screenshots and scans.", tag: "1 credit per image" },
    { slug: "extract-document", name: "Extract Document", text: "Reads receipts and invoices: vendor, date, total, line items.", tag: "1 credit per document" },
    { slug: "transcribe", name: "Transcribe", text: "Video or audio to text and SRT subtitles, with timestamps.", tag: "1 credit per file" },
  ] },
  { title: "Free", tools: [
    { slug: "smartsort", name: "AI Photo Sort", text: "Sorts your images into categories.", tag: "Free · limited per minute", free: true },
  ] },
  { title: "Several steps in one", tools: [
    { slug: "weblift", name: "Web Optimize", text: "Compress, WebP and AI rename in one click.", tag: "AI rename step included" },
    { slug: "blogdrop", name: "Blog Ready", text: "Compress, resize to 1200 px, WebP and AI names in one drop.", tag: "AI rename step included" },
  ] },
];

export default function AiToolsPage() {
  return (
    <DashPage>
      <PageHead crumb="AI tools" title="AI tools" sub="Nine tools that read your files with AI." />

      <section className={`${CARD} flex flex-col gap-3.5 p-5 md:p-6`}>
        <CreditsBar />
        <div className="flex flex-col items-start justify-between gap-2 border-t border-hair pt-3.5 text-sm text-grey sm:flex-row sm:items-center">
          <span>First your {AI_OPS_FREE_PER_DAY} free a day ({AI_OPS_PRO_PER_DAY} with Pro). Then the credits you own.</span>
          <Link href="/dashboard/credits" className={LINK}>Buy credits</Link>
        </div>
      </section>

      {GROUPS.map((g) => (
        <section key={g.title} className="flex flex-col gap-3.5">
          <h2 className={H2}>{g.title}</h2>
          <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
            {g.tools.map((t) => (
              <Link key={t.slug} href={`/dashboard/tools/${t.slug}`} className={`flex flex-col gap-3 rounded-[14px] bg-white p-5 shadow-[inset_0_0_0_2px_#0A0A0A] transition-[transform,background-color] duration-200 ${EASE} hover:-translate-y-0.5 hover:bg-lime active:translate-y-0`}>
                <PixelIcon kind={toolIcon(t.slug)} size={32} />
                <span className="font-display text-[21px] font-bold leading-tight tracking-[-0.02em]">{t.name}</span>
                <span className="flex-1 text-sm leading-[1.45] text-[#3A3A3A]">{t.text}</span>
                <span className={`self-start rounded-full px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] ${t.free ? "bg-ink text-lime" : "bg-white shadow-[inset_0_0_0_1.5px_#0A0A0A]"}`}>{t.tag}</span>
                <span className="text-sm font-bold">Open {t.name} →</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <p className="m-0 flex items-start gap-2.5 text-[13px] leading-normal text-grey">
        <span className="shrink-0"><PixelIcon kind="lock" size={18} /></span>
        AI tools send a copy of your file to our server so the AI can read it. Compress and resize never do.
      </p>
    </DashPage>
  );
}
