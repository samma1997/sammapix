import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { PRO_API_OPS_PER_DAY } from "@/lib/api/daily";
import { FREE_API_CREDITS, MAX_PIPELINE_STEPS, MAX_API_KEYS_PER_ACCOUNT } from "@/lib/api/limits";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import AgentConnect from "@/components/agents/AgentConnect";
import { ChipCloud } from "@/components/seo/SeoParts";
import ToolFaq from "@/components/tool-ui/ToolFaq";

// /for-ai-agents — dalla tavola canvas "Agents-A-Terminale" (rebrand 2026). Numeri da lib/api.

const TITLE = "SammaPix for AI Agents — Image & File Tools via MCP & API";
const DESC =
  "Give your AI agent real image and PDF processing: compress, convert, resize, crop and chain operations in one call. Connect over MCP (OAuth, no API key to paste) or REST. Zero-retention, pay-per-use, 25 free ops every day.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "MCP server image processing",
    "image tools for AI agents",
    "AI agent image API",
    "MCP image compression",
    "Claude image tools MCP",
    "AI image processing API",
    "convert image API for agents",
    "MCP tools image pdf",
    "agent file processing",
    "zero retention image API",
  ],
  alternates: { canonical: `${APP_URL}/for-ai-agents` },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: `${APP_URL}/for-ai-agents`,
    siteName: "SammaPix",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix for AI Agents" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};


const FAQ = [
  {
    q: "What is the SammaPix MCP server?",
    a: "A Model Context Protocol (MCP) server that lets AI agents run SammaPix image and PDF tools: compress, resize, crop, convert, rotate, watermark, PDF merge and split, AI alt text, OCR and more. Over MCP your agent gets 19 tools; with pipeline it chains the 15 image edits in one call.",
  },
  {
    q: "How does an agent connect — do I need an API key?",
    a: "Not over MCP. Add the address https://www.sammapix.com/api/mcp to your client; the first time a tool runs you sign in with Google and approve access once. For the REST API you make a key in your dashboard.",
  },
  {
    q: "How is it priced?",
    a: "25 free units every day (500 with Pro), plus 50 credits once on your first key. After that, credits paid once: 1,000 for $5, 5,000 for $20, 25,000 for $79. Image and PDF operations cost 1 or 2 credits, AI operations 2 or 3. A call that fails gives the credits back.",
  },
  {
    q: "Are my files stored?",
    a: "No. Files are processed during the call and then dropped. The AI operations send a smaller copy of the image to Google Gemini to read it.",
  },
  {
    q: "Can an agent try it without a key?",
    a: "Yes: 5 calls a day, files up to 5 MB, no AI operations.",
  },
  {
    q: "Is there an OpenAPI spec?",
    a: "Yes. The REST API is described in an OpenAPI 3.1 spec at https://www.sammapix.com/openapi.json, with a short overview for language models at https://www.sammapix.com/llms.txt.",
  },
];

const OPS: { kind: PixelKind; label: string; ops: string }[] = [
  { kind: "img", label: "IMAGE · 1 CREDIT", ops: "compress · resize · crop · convert · rotate · flip · grayscale · blur · adjust · tint · negate · flatten · border · round · watermark · metadata" },
  { kind: "img", label: "IMAGE · 2", ops: "optimize-web" },
  { kind: "pdf", label: "PDF · 1 CREDIT", ops: "pdf-compress · pdf-split · pdf-rotate · pdf-info" },
  { kind: "pdf", label: "PDF · 2", ops: "pdf-merge · image-to-pdf" },
  { kind: "ai", label: "AI · 2 CREDITS", ops: "describe · alt-text · suggest-filename · ocr · tags" },
  { kind: "ai", label: "AI · 3", ops: "extract-document" },
];

const COSTS: [string, string][] = [
  ["Free every day", `25 units (Pro: ${PRO_API_OPS_PER_DAY})`],
  ["On your first key", `${FREE_API_CREDITS} credits, once`],
  ["Try with no key", "5 calls a day, 5 MB, no AI"],
  ["A call that fails", "Credits back"],
  ["Limits", `20 MB a file · 25 MB a call · ${MAX_PIPELINE_STEPS} steps · ${MAX_API_KEYS_PER_ACCOUNT} keys`],
];

const PACKS: [string, string, string][] = [
  ["1,000 CREDITS", "$5", "$0.005 each"],
  ["5,000 CREDITS", "$20", "$0.004 each"],
  ["25,000 CREDITS", "$79", "$0.0032 each"],
];

const DOCS: [string, string, string][] = [
  ["/openapi.json", "OpenAPI 3.1 spec", "/openapi.json"],
  ["/llms.txt", "Short overview for language models", "/llms.txt"],
  ["/dashboard/api", "Your keys and usage", "/dashboard/api"],
];

const mono = "font-mono text-[11px] font-bold tracking-[0.06em]";
const h2 = "m-0 font-display text-[30px] font-bold leading-none tracking-[-0.045em] text-ink md:text-[40px]";
const sec = "flex flex-col gap-7 px-[18px] py-12 md:px-14 md:py-[72px]";
const btn =
  "inline-flex h-[58px] items-center justify-center rounded-xl px-6 text-base font-bold text-ink transition-colors duration-150";

function jsonLd() {
  const app = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SammaPix for AI Agents",
    description: DESC,
    url: `${APP_URL}/for-ai-agents`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web / MCP",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "25 free units per day, then credits paid once" },
    creator: { "@type": "Organization", name: "SammaPix", url: APP_URL },
    featureList: [
      "MCP server for AI agents (Google sign-in)",
      "29 operations: image, PDF and AI",
      "Pipeline: chain image edits in one call",
      "Files processed during the call, not stored",
      "REST API with API keys and OpenAPI 3.1 spec",
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
      { "@type": "ListItem", position: 2, name: "For AI Agents", item: `${APP_URL}/for-ai-agents` },
    ],
  };
  return [app, faq, breadcrumb];
}

export default function ForAiAgentsPage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      {jsonLd().map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* 01 · Testo + codice */}
      <section className="grid grid-cols-1 items-center gap-8 px-[18px] py-10 md:grid-cols-2 md:gap-12 md:px-14 md:py-16">
        <div className="flex min-w-0 flex-col gap-5">
          <span className="inline-flex gap-2">
            <span className="font-mono text-xs font-bold tracking-[0.06em]">FOR AI AGENTS</span>
            <span className="font-mono text-xs font-bold tracking-[0.06em] text-grey">· MCP + REST</span>
          </span>
          <h1 className="m-0 font-display text-[40px] font-bold leading-[0.98] tracking-[-0.05em] md:text-[66px]">
            Image and PDF tools your AI agent can run.
          </h1>
          <p className="m-0 max-w-[580px] text-[17px] leading-normal text-grey md:text-[19px]">
            Connect over MCP with a Google sign-in, or call the REST API. 29 operations, chained in one call. 25 free units
            every day.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/dashboard/api" className={`${btn} bg-lime shadow-[inset_0_0_0_2px_#0A0A0A] hover:bg-ink hover:text-lime`}>
              Get a free key
            </Link>
            <a href="#connect" className={`${btn} shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-paper`}>
              How to connect
            </a>
          </div>
        </div>
        <AgentConnect />
      </section>

      {/* 02 · Operazioni */}
      <section className={sec}>
        <h2 className={h2}>29 operations</h2>
        <div className="grid grid-cols-1 border-l border-t border-ink md:grid-cols-2">
          {OPS.map((o) => (
            <div key={o.label} className="flex flex-col gap-2.5 border-b border-r border-ink p-5">
              <span className="flex items-center gap-2.5">
                <PixelIcon kind={o.kind} size={18} />
                <span className={mono}>{o.label}</span>
              </span>
              <span className="font-mono text-[13px] leading-[1.7] text-grey">{o.ops}</span>
            </div>
          ))}
        </div>
        <span className="text-sm text-grey">
          Over MCP your agent gets 19 tools. With <b className="text-ink">pipeline</b> it chains the 15 image edits in one call.
        </span>
      </section>

      {/* 03 · Tre passi */}
      <section id="connect" className={`${sec} scroll-mt-20 bg-paper`}>
        <h2 className={h2}>Connect in three steps</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            ["01", "Add the MCP address", "Paste it in your client’s MCP settings."],
            ["02", "Sign in with Google", "The first time a tool runs, you approve access once."],
            ["03", "The agent works", "It sends a file, it gets a file back."],
          ].map(([n, t, d]) => (
            <div key={n} className="flex flex-col gap-2 border-t-2 border-ink pt-3.5">
              <span className="font-mono text-xs font-bold tracking-[0.06em]">{n}</span>
              <span className="font-display text-[22px] font-bold tracking-[-0.02em]">{t}</span>
              <span className="text-[15px] text-grey">{d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 04 · Costi */}
      <section className={sec}>
        <h2 className={h2}>What it costs</h2>
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-12">
          <div>
            {COSTS.map(([l, v]) => (
              <div key={l} className="flex items-baseline justify-between gap-5 border-t border-ink py-[13px]">
                <span className="shrink-0 text-[15px]">{l}</span>
                <span className="text-right font-display text-base font-bold md:text-xl">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className={mono}>CREDITS · PAID ONCE</span>
            <div className="grid grid-cols-3 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              {PACKS.map(([n, p, e], i) => (
                <div key={n} className={`flex flex-col gap-1.5 p-3.5 md:p-5 ${i > 0 ? "shadow-[inset_1.5px_0_0_#0A0A0A]" : ""}`}>
                  <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-grey">{n}</span>
                  <span className="font-display text-[28px] font-bold tracking-[-0.04em] md:text-4xl">{p}</span>
                  <span className="text-xs text-grey">{e}</span>
                </div>
              ))}
            </div>
            <span className="text-[13px] text-grey">The same credits work on the website too.</span>
          </div>
        </div>
      </section>

      {/* 05 · Documenti */}
      <section className={`${sec} bg-paper`}>
        <h2 className={h2}>Docs</h2>
        <div className="flex flex-col gap-2.5 md:flex-row">
          {DOCS.map(([t, d, href]) => (
            <a
              key={t}
              href={href}
              className="flex flex-1 items-center justify-between bg-white px-[18px] py-4 text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime"
            >
              <span className="flex flex-col gap-0.5">
                <span className="font-mono text-sm font-bold">{t}</span>
                <span className="text-[13px] text-grey">{d}</span>
              </span>
              <span className="font-display text-xl">&rarr;</span>
            </a>
          ))}
        </div>
      </section>

      {/* 06 · Privacy */}
      <section className="px-[18px] py-8 md:px-14">
        <div className="grid grid-cols-[auto_1fr] items-start gap-5 rounded-2xl bg-ink p-6 text-white md:gap-7 md:p-7">
          <span className="inline-flex self-start bg-lime p-1.5">
            <PixelIcon kind="lock" size={18} />
          </span>
          <span className="text-base leading-[1.55] md:text-lg">
            SammaPix doesn&rsquo;t save the files your agent sends: they are processed during the call and then dropped. The
            AI operations send a smaller copy of the image to Google Gemini to read it.
          </span>
        </div>
      </section>

      <ChipCloud
        title="Guides"
        items={[
          { label: "Give your AI agent image tools", href: "/blog/give-your-ai-agent-image-tools" },
          { label: "Build image pipelines", href: "/blog/image-pipelines-for-ai-agents" },
          { label: "Best image MCP servers 2026", href: "/blog/best-image-mcp-servers-2026" },
          { label: "Image API comparison for agents", href: "/blog/image-api-for-ai-agents-comparison-2026" },
          { label: "SammaPix vs Cloudinary", href: "/vs/cloudinary" },
          { label: "SammaPix vs imgix", href: "/vs/imgix" },
        ]}
      />

      {/* 07 · Domande (anche nello schema FAQPage) */}
      <ToolFaq title="Questions." items={FAQ} />
    </main>
  );
}
