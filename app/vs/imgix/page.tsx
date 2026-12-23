import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/lib/constants";
import { Check, X, ArrowRight, Bot, Lock, DollarSign, Globe, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "SammaPix vs imgix: Image API for AI Agents & Pay-as-you-go (2026)",
  description:
    "SammaPix vs imgix: an honest comparison. imgix is an image CDN billed by delivery and plan; SammaPix is pay-as-you-go image + PDF processing an AI agent can call over MCP, with no key and zero-retention. Where each one wins.",
  keywords: [
    "sammapix vs imgix",
    "imgix alternative pay as you go",
    "imgix for ai agents",
    "image cdn alternative api",
    "imgix mcp",
    "image processing api no bandwidth billing",
  ],
  alternates: { canonical: `${APP_URL}/vs/imgix` },
  openGraph: {
    title: "SammaPix vs imgix - Image API for AI Agents & Pay-as-you-go (2026)",
    description:
      "imgix is an image CDN billed by delivery and plan. SammaPix is pay-as-you-go image + PDF processing over MCP, no key, zero-retention. Full comparison.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SammaPix vs imgix: Image API for AI Agents (2026)",
    description:
      "imgix is an image CDN with plans and bandwidth billing; SammaPix is pay-as-you-go, MCP-native, zero-retention. Honest comparison.",
  },
};

const tableRows = [
  { feature: "Pricing model", sammapix: "Pay-as-you-go", other: "Plan + delivery credits" },
  { feature: "Free tier", sammapix: "25 ops/day", other: "1,000 origin images" },
  { feature: "Billed by bandwidth/delivery", sammapix: false, other: true },
  { feature: "Monthly commitment", sammapix: false, other: "$25+/mo to scale" },
  { feature: "Image processing", sammapix: true, other: true },
  { feature: "PDF tools (compress/split/merge)", sammapix: true, other: false },
  { feature: "AI vision (describe/OCR/tags)", sammapix: true, other: "Add-on" },
  { feature: "Pipeline (chain ops in 1 call)", sammapix: true, other: false },
  { feature: "MCP server for AI agents", sammapix: true, other: false },
  { feature: "OAuth (no API key to paste)", sammapix: true, other: false },
  { feature: "Zero-retention (nothing stored)", sammapix: true, other: "Caches at edge" },
  { feature: "CDN delivery / real-time URLs", sammapix: false, other: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-ink" strokeWidth={2} />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-[#A3A3A3]" strokeWidth={2} />;
  return <span className="text-[13px] font-semibold text-ink md:text-sm">{value}</span>;
}

export default function VsImgixPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-[18px] pb-16 pt-6 text-ink md:px-14 md:pb-24 md:pt-12">
      <div className="mb-4 flex items-center gap-2 text-grey md:mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
        <Link href="/" className="transition-colors hover:text-ink">SammaPix</Link>
        <span>/</span>
        <Link href="/vs" className="transition-colors hover:text-ink">Comparisons</Link>
        <span>/</span>
        <span>vs imgix</span>
      </div>

      <div className="mb-8 flex flex-col items-start md:mb-12">
        <div className="order-last mt-5 text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
          Honest comparison. No sponsored ranking.
        </div>
        <h1 className="m-0 font-display text-[38px] font-bold leading-[.98] tracking-[-0.05em] text-ink md:text-[72px]">
          SammaPix vs imgix
        </h1>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-[1.55] text-grey md:text-xl">
          imgix is a real-time image CDN — transform via URL, deliver from the edge, billed by plan and bandwidth. SammaPix is pay-as-you-go image and PDF processing an AI agent can call over MCP, with no key and zero-retention. Different jobs.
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
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Prefer pay-as-you-go with no bandwidth billing</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need PDF tools and AI vision, not just image transforms</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Need zero-retention for private files</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} /> Don&apos;t need edge delivery of the results</li>
          </ul>
        </div>
        <div className="border-t-2 border-ink bg-white p-6 md:border-l-2 md:border-t-0 md:p-10">
          <h2 className="m-0 mb-5 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[40px]">imgix<span className="mt-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Choose it if you</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-ink md:text-[17px]">
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Need real-time image transforms served from a CDN</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Deliver responsive images to a website or app</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Want URL-based transformations against an origin</li>
            <li className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-grey" strokeWidth={2} /> Are comfortable with plan + bandwidth pricing</li>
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
                <th className="w-1/4 px-3 py-3.5 text-center text-grey font-mono text-[11px] font-bold uppercase tracking-[0.06em]">imgix</th>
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
          imgix offers a free tier (up to 1,000 origin images, full API) and credit-based bundles from roughly $25/month upward, where bandwidth/delivery is the main cost driver. Prices as of 2026; check imgix for current rates.
        </p>
      </div>

      <div className="mb-14 md:mb-20">
        <h2 className="m-0 mb-6 font-display text-[28px] font-bold leading-none tracking-[-0.04em] text-ink md:mb-8 md:text-[44px]">The key differences</h2>
        <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Globe className="h-4 w-4 text-grey" strokeWidth={1.5} />
              imgix is a delivery CDN: SammaPix is a processing endpoint
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              imgix sits in front of your image origin and transforms images in real time as they are requested, then caches and delivers them from the edge. It is built for websites and apps that serve responsive images to users. SammaPix does not deliver or cache anything: you send a file, it is processed in memory, and you get the result back. If your goal is fast delivery of transformed images to a browser, imgix is the right tool. If your goal is to process a file once — especially from an AI agent or a backend job — SammaPix is simpler and is not billed by bandwidth.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <DollarSign className="h-4 w-4 text-grey" strokeWidth={1.5} />
              No bandwidth bill, no plan
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              imgix&apos;s primary cost driver is delivery: every optimized image served consumes bandwidth, and overages run higher than contracted rates. That is exactly right for a CDN, but it means your bill scales with traffic, not just with work done. SammaPix charges per operation from a prepaid balance with a free daily tier and no monthly floor — you pay for the processing, never for delivery, because it does not deliver.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Bot className="h-4 w-4 text-ink" strokeWidth={1.5} />
              Agent-native, plus PDF and AI vision
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              imgix is an image CDN; it does not do PDFs and its AI features are an add-on. SammaPix gives an agent one MCP connection to 20+ image and PDF tools plus AI vision (describe, alt text, OCR, tags) and a pipeline that chains steps in a single call. The agent authorizes with OAuth — no key to paste — and discovers everything automatically.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Lock className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Zero-retention
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              imgix caches transformed images at the edge to deliver them quickly — that is how a CDN works. SammaPix stores nothing: files are processed in memory and discarded when the request ends, which is what you want when an agent handles private or sensitive files.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2.5 border-t-2 border-ink pt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink [&>svg]:hidden md:text-2xl">
              <Check className="h-4 w-4 text-grey" strokeWidth={1.5} />
              Where imgix genuinely wins
            </h3>
            <p className="m-0 text-[15px] leading-[1.65] text-grey md:text-base">
              For serving responsive images on a high-traffic website, imgix is excellent: real-time URL transforms, an established edge network, and deep image rendering options. SammaPix is not a CDN and will not replace that. The two are complementary — process and prepare with SammaPix, deliver at scale with a CDN.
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
          Use imgix to deliver responsive, transformed images from a CDN. Use SammaPix to process images and PDFs on demand — especially for an AI agent — pay-as-you-go, no bandwidth bill, nothing stored. See our{" "}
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
          <Link href="/vs/cloudinary" className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime">
            <div>
              <p className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-ink">SammaPix vs Cloudinary</p>
              <p className="m-0 mt-1 text-sm leading-snug text-grey group-hover:text-ink">The other big media platform, compared</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <div className="flex flex-col items-start bg-ink p-6 text-white md:p-14">
        <h2 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">Process images without a CDN bill</h2>
        <p className="m-0 mb-7 max-w-[640px] text-[15px] leading-[1.6] text-[#D4D4D4] md:text-lg">
          Pay-as-you-go image + PDF processing over MCP. No plan, no bandwidth billing, zero-retention.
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
            headline: "SammaPix vs imgix: Image API for AI Agents & Pay-as-you-go (2026)",
            description:
              "Honest comparison between SammaPix and imgix: image CDN billed by delivery vs pay-as-you-go image and PDF processing over MCP with zero-retention.",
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
              { "@type": "ListItem", position: 3, name: "SammaPix vs imgix", item: `${APP_URL}/vs/imgix` },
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
                name: "Is SammaPix an imgix alternative?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "For processing, yes: SammaPix compresses, converts, resizes, crops and more, pay-as-you-go and without bandwidth billing. It is not a CDN, so it does not replace imgix's real-time URL transforms and edge delivery. Many teams process with SammaPix and deliver with a CDN.",
                },
              },
              {
                "@type": "Question",
                name: "Does imgix charge for bandwidth?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. imgix's main cost driver is delivery — every optimized image served consumes bandwidth, and overages run higher than contracted rates. SammaPix does not deliver images, so it never bills bandwidth; you pay per processing operation.",
                },
              },
              {
                "@type": "Question",
                name: "Can an AI agent call imgix?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Only through a coded integration and URL transforms. SammaPix is a remote MCP server, so an agent connects with one URL and OAuth and discovers 20+ image and PDF tools plus AI vision automatically.",
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
}
