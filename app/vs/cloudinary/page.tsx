import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Bot, Lock, DollarSign, Boxes, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "SammaPix vs Cloudinary: Image API for AI Agents & Pay-as-you-go (2026)",
  description:
    "SammaPix vs Cloudinary: an honest comparison. Cloudinary is a full media CDN with a monthly plan; SammaPix is pay-as-you-go image + PDF processing an AI agent can call over MCP with no key and zero-retention. See where each one wins.",
  keywords: [
    "sammapix vs cloudinary",
    "cloudinary alternative pay as you go",
    "cloudinary for ai agents",
    "image api without monthly plan",
    "cloudinary mcp",
    "cloudinary vs api",
  ],
  alternates: { canonical: `${APP_URL}/vs/cloudinary` },
  openGraph: {
    title: "SammaPix vs Cloudinary - Image API for AI Agents & Pay-as-you-go (2026)",
    description:
      "Cloudinary is a media CDN with an $89+/month plan. SammaPix is pay-as-you-go image + PDF processing over MCP, no key, zero-retention. Full comparison.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs Cloudinary: Image API for AI Agents (2026)",
    description:
      "Cloudinary is a media CDN with a monthly plan; SammaPix is pay-as-you-go, MCP-native, zero-retention. Honest comparison.",
  },
};

const tableRows = [
  { feature: "Pricing model", sammapix: "Pay-as-you-go", other: "$89+/month plan" },
  { feature: "Free tier", sammapix: "25 ops/day", other: "25 credits/month" },
  { feature: "Per-operation price", sammapix: "$0.003–0.005", other: "~$0.0004*" },
  { feature: "Monthly commitment", sammapix: false, other: true },
  { feature: "Image processing", sammapix: true, other: true },
  { feature: "PDF tools (compress/split/merge)", sammapix: true, other: "Limited" },
  { feature: "AI vision (describe/OCR/tags)", sammapix: true, other: "Add-on" },
  { feature: "Pipeline (chain ops in 1 call)", sammapix: true, other: false },
  { feature: "MCP server for AI agents", sammapix: true, other: false },
  { feature: "OAuth (no API key to paste)", sammapix: true, other: false },
  { feature: "Zero-retention (nothing stored)", sammapix: true, other: "Stores assets" },
  { feature: "Hosting / CDN delivery", sammapix: false, other: true },
  { feature: "Media storage / DAM", sammapix: false, other: true },
  { feature: "Video processing", sammapix: false, other: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsCloudinaryPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <Link href="/vs" className="transition-colors hover:text-ink">Comparisons</Link>
        <span>/</span>
        <span>vs Cloudinary</span>
      </div>

      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs Cloudinary
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          Cloudinary is a full media CDN — storage, delivery, video, and a huge transformation catalog, on a monthly plan. SammaPix is pay-as-you-go image and PDF processing an AI agent can call over MCP, with no key and zero-retention. They solve different problems.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/for-ai-agents">
            <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-ink text-white hover:bg-lime hover:text-ink">
              SammaPix for AI agents
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </Link>
          <Link href="/pricing">
            <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-white text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] hover:bg-lime">
              See pricing
            </button>
          </Link>
        </div>
      </div>

      <div className="mb-14 grid shadow-[0_0_0_2px_#0A0A0A] md:mb-20 md:grid-cols-2">
        <div className="bg-lime p-6 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">SammaPix<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want an AI agent to process images + PDFs over MCP</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Prefer pay-as-you-go with no monthly commitment</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need zero-retention for private files</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Want to chain operations in one pipeline call</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Don&apos;t need to host or deliver the images</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">Cloudinary<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need a media CDN that stores and delivers assets</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Process video as well as images</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Run high volume and can commit to a monthly plan</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want a full DAM and URL-based transformations</li>
          </ul>
        </div>
      </div>

      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">Feature comparison</h2>
        <div className="overflow-x-auto border-t-2 border-ink">
          <table className="w-full border-collapse text-sm md:text-base">
            <thead>
              <tr className="border-b border-ink">
                <th className="w-1/2 py-3.5 pr-3 text-left text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Feature</th>
                <th className="w-1/4 bg-lime px-3 py-3.5 text-center text-ink font-mono text-[11px] font-bold uppercase tracking-[0.06em]">SammaPix</th>
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Cloudinary</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className="border-b border-hair">
                  <td className="py-3.5 pr-3 font-semibold text-ink">{row.feature}</td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.sammapix} /></td>
                  <td className="px-3 py-3.5 text-center"><Cell value={row.other} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-4 max-w-[860px] text-[13px] leading-relaxed text-grey">
          * Cloudinary&apos;s per-transform price is lower, but it is pooled with storage and bandwidth and requires a monthly plan (Free 25 credits/mo, Plus ~$89/mo, Advanced ~$224/mo). Prices as of 2026; check each vendor for current rates.
        </p>
      </div>

      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">The key differences</h2>
        <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Boxes className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Cloudinary hosts your media: SammaPix processes and hands it back
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              This is the fundamental difference, and we will be plain about it: Cloudinary is a media platform. It stores your assets, serves them from a CDN, transforms them on the fly via URL, handles video, and gives you a digital asset manager. SammaPix is not a CDN and does not host anything. You send a file, it is processed in memory, and you get the result back. If you need to store and deliver images to end users at scale, Cloudinary is the right category of tool. If you need on-demand processing an agent or backend can call, SammaPix is simpler and cheaper to start.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <DollarSign className="h-4 w-4 text-grey" strokeWidth={1.5} />
              No monthly commitment
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Cloudinary&apos;s per-transform price is genuinely low, but you access it through a plan: Free at 25 credits per month, then roughly $89/month and $224/month tiers, with overages on top. For a small project, an occasional workload, or an agent that processes a handful of images a day, that is a commitment you may not want. SammaPix charges per operation from a prepaid credit balance, with a free daily tier and no monthly floor. You pay for what you use and nothing when you don&apos;t.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Bot className="h-4 w-4 text-ink" strokeWidth={1.5} />
              Built for AI agents (MCP), not just developers
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Cloudinary is an excellent developer platform, but connecting an AI agent means provisioning keys and writing an integration. SammaPix runs as a remote MCP server: an agent adds one URL, authorizes with Google (OAuth, no key to paste), and discovers 20+ image and PDF tools plus AI vision automatically. The pipeline tool chains operations in a single call, which matters because for an agent tokens are the real cost.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Zero-retention by design
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Because Cloudinary is a storage-and-delivery platform, your assets live on its servers by design — that is the point of a DAM. SammaPix stores nothing: files are processed in memory and discarded when the request ends. For an agent handling a user&apos;s private photos, contracts or scans, that difference is the deciding factor.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where Cloudinary genuinely wins
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              Cloudinary is a far larger platform. Storage, global CDN delivery, video transcoding, a huge transformation catalog, responsive delivery, and a mature DAM are things SammaPix does not do and is not trying to do. If your job is to host and serve media to millions of users, or to manage a large asset library with on-the-fly URL transformations, Cloudinary is the better tool and its per-transform economics are hard to beat. The two are complementary more than competitive.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-14 bg-paper p-5 md:mb-20 md:p-10">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="h-4 w-4 text-ink" strokeWidth={1.5} />
          <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">The short version</h2>
        </div>
        <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
          Use Cloudinary when you need to store and deliver media at scale and can commit to a plan. Use SammaPix when you need on-demand image and PDF processing — especially for an AI agent — with pay-as-you-go pricing, no key, and nothing stored. For a deeper look at the agent side, see our{" "}
          <Link href="/blog/image-api-for-ai-agents-comparison-2026" className="font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4 hover:decoration-ink">image API comparison for agents</Link>{" "}and how to{" "}
          <Link href="/blog/image-pipelines-for-ai-agents" className="font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4 hover:decoration-ink">build image pipelines</Link>.
        </p>
      </div>

      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink md:text-[32px]">Explore SammaPix</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <Link href="/for-ai-agents" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">For AI Agents</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">MCP server, pipeline, OAuth, zero-retention</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
          <Link href="/pricing" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">Pricing</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">Pay-as-you-go credits, free daily tier</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Give your agent image + PDF tools</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          One MCP connection, pay-as-you-go, zero-retention. No monthly plan, no key to paste.
        </p>
        <Link href="/for-ai-agents">
          <button className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] bg-lime text-ink hover:bg-white">
            See the agent toolbox
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </Link>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "SammaPix vs Cloudinary: Image API for AI Agents & Pay-as-you-go (2026)",
            description:
              "Honest comparison between SammaPix and Cloudinary: media CDN with a monthly plan vs pay-as-you-go image and PDF processing over MCP with zero-retention.",
            author: { "@type": "Person", name: "Luca Sammarco" },
            publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
            datePublished: "2026-09-16",
            dateModified: "2026-09-16",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${APP_URL}` },
              { "@type": "ListItem", position: 2, name: "Comparisons", item: `${APP_URL}/vs` },
              { "@type": "ListItem", position: 3, name: "SammaPix vs Cloudinary", item: `${APP_URL}/vs/cloudinary` },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is SammaPix a Cloudinary alternative?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Partly. SammaPix replaces Cloudinary for on-demand image and PDF processing with pay-as-you-go pricing and no monthly plan, and it adds an MCP server so AI agents can call it directly. It does not replace Cloudinary's storage, CDN delivery, video, or DAM — SammaPix processes files and returns them rather than hosting them.",
                },
              },
              {
                "@type": "Question",
                name: "Is SammaPix cheaper than Cloudinary?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "It depends. Cloudinary's per-transform price is lower, but it requires a monthly plan and pools transforms with storage and bandwidth. SammaPix is pay-as-you-go with no monthly floor, so for small or occasional workloads it is cheaper to start; for very high volume with hosting, Cloudinary's economics win.",
                },
              },
              {
                "@type": "Question",
                name: "Can an AI agent use Cloudinary directly?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Only through a coded integration with an API key. SammaPix is a remote MCP server, so an agent connects with one URL and OAuth (no key to paste) and discovers the tools automatically.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
