import React from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/layout/HeroSection";
import { TOOL_COUNT } from "@/lib/constants";
import { COMBOS } from "@/lib/combos";

const HomepageToolGrid = dynamic(
  () => import("@/components/home/HomepageToolGrid").then((mod) => ({ default: mod.HomepageToolGrid })),
  {
    loading: () => (
      <div className="py-14 px-4 sm:px-6 bg-white dark:bg-[#191919]">
        <div className="max-w-5xl mx-auto">
          <div className="h-8 w-32 bg-[#F5F5F5] dark:bg-[#2A2A2A] rounded mb-6 animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-24 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg bg-[#FAFAFA] dark:bg-[#1E1E1E] animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    ),
  }
);

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata = {
  title: "SammaPix — Free AI Photo Tools, Image Compressor & Optimizer",
  description:
    `Compress, rename with AI, resize, convert -- all in one pipeline. ${TOOL_COUNT} free browser-based tools. No uploads. No account needed. HEIC and video support included.`,
  keywords: [
    "ai photo workflow",
    "free image tools",
    "photo tools for content creators",
    "browser image processing",
    "sammapix",
  ],
  alternates: { canonical: "https://www.sammapix.com", languages: { en: "https://www.sammapix.com", it: "https://www.sammapix.com/it", "x-default": "https://www.sammapix.com" } },
  openGraph: {
    title: "SammaPix -- AI Photo Workflow for Content Creators",
    description:
      `Compress, rename with AI, resize, convert -- all in one pipeline. ${TOOL_COUNT} free tools. No uploads.`,
    url: "https://www.sammapix.com",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix -- AI Photo Workflow Platform for Content Creators",
      },
    ],
  },
};

// ─── FAQ ──────────────────────────────────────────────────────────────────────

// FAQ — Brand/general only.
// Tool-specific FAQs (HEIC, WebP, EXIF, Find Duplicates, Film Filters, AI Rename,
// AI Photo Sort, Web Optimize, image compression, batch Instagram) have been moved
// to the dedicated tool pages to avoid SEO cannibalization of high-intent queries.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "Is SammaPix really free?",
    answer:
      `Yes. All ${TOOL_COUNT} tools are free forever with no watermarks. The free plan includes 20 files per batch and 10 AI credits per day. Pro ($9/month) unlocks unlimited AI features, 500 files per batch, ZIP download, and the AI Workflow Pipeline. No credit card required for the free plan.`,
  },
  {
    question: "How does SammaPix protect my privacy?",
    answer:
      "Your privacy is our top priority. All processing happens 100% in your browser -- your images never leave your device. For AI tools, only a small thumbnail (max 512px) is temporarily sent to Google Gemini, while full-resolution originals remain completely local. Your files are never uploaded. Site analytics and ads run only with your cookie consent, and never touch your images.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No account is needed for most tools. Only AI-powered tools (AI Rename, AI Alt Text, Transcribe) and AI combo tools require a free account to prevent API abuse.",
  },
  {
    question: "Can I use SammaPix on mobile?",
    answer:
      "Yes. SammaPix is fully responsive and works on iPhone, iPad, Android, and all mobile devices. All tools run directly in your mobile browser -- no app download needed.",
  },
  {
    question: "What's the difference between Free and Pro?",
    answer:
      `Free tier includes all ${TOOL_COUNT} tools with limits: 20 files per batch, 10 AI credits daily, no ZIP downloads. Pro ($9/month) removes all limits: 500 files per batch, 200 AI operations daily, ZIP downloads, no ads, and AI Workflow Pipeline access. Both plans offer zero uploads and full browser-based processing.`,
  },
  {
    question: "Is there a file size limit?",
    answer:
      "Individual files up to 100MB are supported. For batch processing, the total size can reach 1GB on Free tier (20 files) and 2GB on Pro tier (500 files). Processing happens in your browser's memory, so very large batches may slow down older devices.",
  },
  {
    question: "Does SammaPix work offline?",
    answer:
      "Core processing tools work offline once the page loads. AI-powered tools require internet since they connect to Google Gemini. You'll get a clear error if offline on AI tools.",
  },
  {
    question: "Is my data stored on your servers?",
    answer:
      "No. Your images are never uploaded to any server. All processing happens in your browser using your device's processing power. Your images are never stored or backed up. (Site analytics run only with your cookie consent.)",
  },
];


// ─── Blog guides data ─────────────────────────────────────────────────────────

const BLOG_GUIDES = [
  {
    href: "/blog/ai-image-renaming-seo-guide",
    tag: "SEO",
    title: "How AI Image Renaming Boosts Your SEO",
    summary: "Transform generic filenames into keyword-rich names that rank in Google Image Search.",
    gradient: "from-violet-500/20 to-indigo-500/20 dark:from-violet-500/10 dark:to-indigo-500/10",
    borderAccent: "group-hover:border-violet-300 dark:group-hover:border-violet-800",
  },
  {
    href: "/blog/compress-images-without-losing-quality",
    tag: "PERFORMANCE",
    title: "Compress Images Without Losing Quality",
    summary: "The right formats, quality settings, and tools for fast web images.",
    gradient: "from-blue-500/20 to-cyan-500/20 dark:from-blue-500/10 dark:to-cyan-500/10",
    borderAccent: "group-hover:border-blue-300 dark:group-hover:border-blue-800",
  },
  {
    href: "/blog/iphone-heic-to-jpg-guide",
    tag: "TOOLS",
    title: "Convert iPhone HEIC Photos to JPG Free",
    summary: "Step-by-step guide without software or uploads needed.",
    gradient: "from-emerald-500/20 to-teal-500/20 dark:from-emerald-500/10 dark:to-teal-500/10",
    borderAccent: "group-hover:border-emerald-300 dark:group-hover:border-emerald-800",
  },
  {
    href: "/blog/organize-travel-photos-by-country",
    tag: "TOOLS",
    title: "Organize Travel Photos by Country Automatically",
    summary: "Use GPS EXIF data to sort photos without manual work.",
    gradient: "from-amber-500/20 to-orange-500/20 dark:from-amber-500/10 dark:to-orange-500/10",
    borderAccent: "group-hover:border-amber-300 dark:group-hover:border-amber-800",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "SammaPix",
        url: "https://sammapix.com",
        logo: "https://sammapix.com/icon.svg",
        description:
          `AI-powered photo and video workflow platform for content creators. ${TOOL_COUNT} free browser-based tools.`,
        sameAs: [
          "https://www.instagram.com/lucasammarco.web/",
          "https://lucasammarco.com",
        ],
        founder: {
          "@type": "Person",
          name: "Luca Sammarco",
          url: "https://lucasammarco.com",
          knowsAbout: [
            "Photography",
            "Travel Photography",
            "Web Development",
            "Full-Stack Development",
            "Image Optimization",
          ],
        },
        knowsAbout: [
          "AI photo workflow",
          "Browser-based image processing",
          "Privacy-preserving image tools",
          "Photography workflow optimization",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Support",
          email: "support@sammapix.com",
          url: "https://sammapix.com",
        },
      },
      {
        "@type": "WebSite",
        name: "SammaPix",
        url: "https://sammapix.com",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://sammapix.com/tools?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <HeroSection />

      {/* -- All Tools Grid (client component with tabs) -- */}
      <HomepageToolGrid />

      {/* -- One-click combos (pre-built node pipelines) -- */}
      <section
        className="py-14 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A]"
        style={{ backgroundImage: "radial-gradient(rgba(99,102,241,0.10) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#6366F1]/12 text-[#4338CA] dark:text-[#A5B4FC] mb-2">
                <Layers className="h-3 w-3" strokeWidth={2} /> New · {Object.keys(COMBOS).length} one-click combos
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#171717] dark:text-[#E5E5E5] mb-1.5 tracking-tight">
                Pre-built pipelines. Drop, run, download
              </h2>
              <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed max-w-2xl">
                Chained tools that run in one pass, right in your browser. Drop your images, the pipeline does the rest.
                Want your own? Build it on the visual canvas with{" "}
                <Link href="/dashboard/studio" className="text-[#6366F1] hover:underline">Node Studio</Link>.
              </p>
            </div>
            <Link href="/combos" className="shrink-0 hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#6366F1] hover:underline self-end">
              See all combos <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.values(COMBOS).slice(0, 9).map((combo) => (
              <Link
                key={combo.slug}
                href={`/tools/${combo.slug}`}
                className="group p-4 bg-white dark:bg-[#191919] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-xl hover:border-[#6366F1] dark:hover:border-[#6366F1] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-12px_rgba(99,102,241,0.35)]"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] group-hover:text-[#6366F1] transition-colors">
                    {combo.name}
                  </p>
                  <ArrowRight className="h-4 w-4 text-[#A3A3A3] group-hover:text-[#6366F1] group-hover:translate-x-0.5 transition-all shrink-0" strokeWidth={2} />
                </div>
                <div className="flex flex-wrap items-center gap-1 text-[10px] font-medium text-[#525252] dark:text-[#A3A3A3]">
                  {combo.pills.map((pill, i) => (
                    <React.Fragment key={i}>
                      <span className="inline-block px-1.5 py-0.5 rounded bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#333]">
                        {pill.replace(/^\d+\.\s*/, "")}
                      </span>
                      <ArrowRight className="h-2.5 w-2.5 text-[#A3A3A3]" strokeWidth={2.5} />
                    </React.Fragment>
                  ))}
                  <span className="inline-block px-1.5 py-0.5 rounded bg-[#16A34A]/10 text-[#16A34A]">ZIP</span>
                </div>
              </Link>
            ))}
          </div>

          {/* See all (mobile + emphasis) */}
          <div className="mt-6 flex justify-center">
            <Link href="/combos" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#171717] dark:text-[#E5E5E5] hover:border-[#6366F1] hover:text-[#6366F1] transition-colors">
              See all {Object.keys(COMBOS).length} combos <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>


      {/* -- Start here — pick your workflow -- */}
      <section className="py-14 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
              Start here: pick your workflow
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Photographers & Travel Bloggers */}
            <div className="p-5 bg-white dark:bg-[#191919] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg hover:border-[#A3A3A3] dark:hover:border-[#525252] transition-colors">
              <p className="text-lg mb-1">📸</p>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
                Photographers & Travel Bloggers
              </p>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3">
                One look across 500 photos, compressed and renamed for SEO. All in minutes.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {[
                  { name: "Color Match", href: "/tools/color-match" },
                  { name: "Compress", href: "/tools/compress" },
                  { name: "AI Rename", href: "/tools/ai-rename" },
                  { name: "GeoSort", href: "/tools/geosort" },
                  { name: "TravelMap", href: "/tools/travelmap" },
                ].map((tool) => (
                  <Link
                    key={tool.name}
                    href={tool.href}
                    className="inline-block px-2 py-0.5 text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3] bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#333] rounded hover:border-[#A3A3A3] dark:hover:border-[#525252] transition-colors"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/tools/weblift"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] dark:text-[#E5E5E5] hover:text-[#6366F1] dark:hover:text-indigo-400 transition-colors"
              >
                Start with WebLift <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>

            {/* E-commerce & Product Sellers */}
            <div className="p-5 bg-white dark:bg-[#191919] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg hover:border-[#A3A3A3] dark:hover:border-[#525252] transition-colors">
              <p className="text-lg mb-1">🛒</p>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
                E-commerce & Product Sellers
              </p>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3">
                Product photos ready for Shopify, Amazon, Etsy. Batch optimized.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {[
                  { name: "Remove BG", href: "/tools/remove-bg" },
                  { name: "Resize", href: "/tools/resizepack" },
                  { name: "Compress", href: "/tools/compress" },
                  { name: "BatchName", href: "/tools/batchname" },
                ].map((tool) => (
                  <Link
                    key={tool.name}
                    href={tool.href}
                    className="inline-block px-2 py-0.5 text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3] bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#333] rounded hover:border-[#A3A3A3] dark:hover:border-[#525252] transition-colors"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/tools/weblift"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] dark:text-[#E5E5E5] hover:text-[#6366F1] dark:hover:text-indigo-400 transition-colors"
              >
                Start with WebLift <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>

            {/* Web Developers & Bloggers */}
            <div className="p-5 bg-white dark:bg-[#191919] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg hover:border-[#A3A3A3] dark:hover:border-[#525252] transition-colors">
              <p className="text-lg mb-1">💻</p>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
                Web Developers & Bloggers
              </p>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed mb-3">
                Optimize images for Core Web Vitals: WebP, compress, alt text.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {[
                  { name: "Compress", href: "/tools/compress" },
                  { name: "WebP", href: "/tools/webp" },
                  { name: "AI Alt Text", href: "/tools/alt-text" },
                  { name: "Resize", href: "/tools/resizepack" },
                ].map((tool) => (
                  <Link
                    key={tool.name}
                    href={tool.href}
                    className="inline-block px-2 py-0.5 text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3] bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#333] rounded hover:border-[#A3A3A3] dark:hover:border-[#525252] transition-colors"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/tools/blogdrop"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] dark:text-[#E5E5E5] hover:text-[#6366F1] dark:hover:text-indigo-400 transition-colors"
              >
                Start with BlogDrop <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* -- Real results from real users -- */}
      <section className="py-14 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#191919]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
              Real results from real users
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {/* Case study 1 */}
            <div className="p-5 bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg border-l-[3px] border-l-indigo-400 dark:border-l-indigo-500">
              <p className="text-sm text-[#171717] dark:text-[#E5E5E5] leading-relaxed mb-2">
                📷 &quot;71 travel photos from Sri Lanka — compressed from <strong>358 MB</strong> to <strong>65 MB</strong> in under <strong>5 minutes</strong>&quot;
              </p>
              <Link
                href="/blog/optimize-travel-photos-sri-lanka"
                className="text-xs font-medium text-[#6366F1] dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
              >
                → Read the full story
              </Link>
            </div>

            {/* Case study 2 */}
            <div className="p-5 bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg border-l-[3px] border-l-emerald-400 dark:border-l-emerald-500">
              <p className="text-sm text-[#171717] dark:text-[#E5E5E5] leading-relaxed mb-2">
                🏷️ &quot;IMG_3570.jpg → <strong>gangaramaya-temple-buddha-statues-colombo-sri-lanka.jpg</strong> — AI renamed <strong>71 photos</strong> in <strong>90 seconds</strong>&quot;
              </p>
              <Link
                href="/blog/ai-rename-travel-photos-seo-results"
                className="text-xs font-medium text-[#6366F1] dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
              >
                → Read the full story
              </Link>
            </div>

            {/* Case study 3 */}
            <div className="p-5 bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg border-l-[3px] border-l-amber-400 dark:border-l-amber-500">
              <p className="text-sm text-[#171717] dark:text-[#E5E5E5] leading-relaxed mb-2">
                📊 &quot;WebP files are <strong>30% smaller</strong> than JPEG at identical visual quality — tested on <strong>500 photos</strong>&quot;
              </p>
              <Link
                href="/blog/image-compression-benchmark-2026"
                className="text-xs font-medium text-[#6366F1] dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
              >
                → Read the benchmark
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* -- How SammaPix Works -- */}
      <section className="py-14 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
              How SammaPix works
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Drop your photos",
                body: "Drag & drop any image format. HEIC, WebP, JPG, PNG -- all supported.",
              },
              {
                step: "2",
                title: "Choose your tools",
                body: "Use single tools for free, or try combo tools that chain multiple steps together.",
              },
              {
                step: "3",
                title: "Download results",
                body: "Get optimized images instantly. No watermarks. No accounts needed for free tools.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#F5F5F5] dark:bg-[#252525] border border-[#E5E5E5] dark:border-[#333] flex items-center justify-center">
                  <span className="text-xs font-semibold text-[#525252] dark:text-[#A3A3A3]">
                    {item.step}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1">
                    {item.title}
                  </p>
                  <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- Stats bar -- */}
      <section className="py-8 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 sm:gap-16">
          {[
            { value: "25", label: "Free tools" },
            { value: "100%", label: "Browser-based" },
            { value: "0", label: "Files uploaded to servers" },
            { value: "30%", label: "Smaller with WebP vs JPEG" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-[#171717] dark:text-[#E5E5E5]">{stat.value}</p>
              <p className="text-xs text-[#737373] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -- Blog guides (card-based with gradients) -- */}
      <section className="py-14 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
              Learn Image Optimization
            </h2>
            <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
              Guides and tips to master image compression, SEO, and photography workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BLOG_GUIDES.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className={`group block bg-white dark:bg-[#191919] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-lg overflow-hidden hover:shadow-sm ${article.borderAccent} transition-all`}
              >
                {/* Gradient header */}
                <div className={`h-24 bg-gradient-to-br ${article.gradient} flex items-end p-4`}>
                  <span className="text-[10px] font-semibold bg-white/80 dark:bg-[#191919]/80 backdrop-blur-sm text-[#525252] dark:text-[#A3A3A3] px-2 py-0.5 rounded border border-[#E5E5E5]/50 dark:border-[#333]/50 uppercase tracking-wide">
                    {article.tag}
                  </span>
                </div>
                {/* Content */}
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5 leading-snug group-hover:text-[#404040] dark:group-hover:text-white transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed line-clamp-2 mb-3">
                    {article.summary}
                  </p>
                  <span className="text-xs font-medium text-[#6366F1] dark:text-indigo-400 inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                    Read more
                    <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md text-sm font-medium text-[#171717] dark:text-[#E5E5E5] hover:bg-[#FAFAFA] dark:hover:bg-[#1E1E1E] transition-colors"
            >
              Read all articles
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-60"
                aria-hidden="true"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* -- Quick actions -- */}
      <section className="py-12 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#191919]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-4">
            Quick actions
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              { name: "Compress to 100KB", href: "/compress-to/100kb" },
              { name: "Compress to 200KB", href: "/compress-to/200kb" },
              { name: "Compress to 50KB", href: "/compress-to/50kb" },
              { name: "Resize for Instagram", href: "/resize/instagram" },
              { name: "Resize for YouTube", href: "/resize/youtube-thumbnail" },
              { name: "Resize for TikTok", href: "/resize/tiktok" },
              { name: "Convert HEIC to JPG", href: "/convert/heic-to-jpg" },
              { name: "Convert PNG to WebP", href: "/convert/png-to-webp" },
              { name: "Passport Photo US", href: "/passport-photo/us" },
              { name: "Passport Photo UK", href: "/passport-photo/uk" },
              { name: "Optimize for Shopify", href: "/optimize-for/shopify" },
              { name: "Image Size for Ads", href: "/image-size/google-ads" },
              { name: "SammaPix vs TinyPNG", href: "/vs/tinypng" },
              { name: "All compress sizes →", href: "/compress-to" },
              { name: "All resize formats →", href: "/resize" },
              { name: "All conversions →", href: "/convert" },
              { name: "All optimizations →", href: "/optimize-for" },
              { name: "All image sizes →", href: "/image-size" },
              { name: "All passport photos →", href: "/passport-photo" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md text-[#525252] hover:border-[#A3A3A3] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#E5E5E5] bg-white dark:bg-[#1E1E1E] transition-colors"
              >
                {link.name} <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -- Built by a photographer -- */}
      <section className="py-14 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-5">
            {/* Avatar placeholder */}
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#171717] dark:bg-[#E5E5E5] flex items-center justify-center">
              <span className="text-sm font-bold text-white dark:text-[#171717]">LS</span>
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">
                Built by a photographer who needed this
              </h2>
              <blockquote className="text-sm italic text-[#525252] dark:text-[#A3A3A3] leading-relaxed mb-3">
                &quot;I built SammaPix because every tool I tried was either too slow, too expensive, or required uploading my photos to someone else&apos;s server. As a travel photographer, I needed something that works offline, handles HEIC, and lets me batch-process hundreds of images without leaving the browser.&quot;
              </blockquote>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-3">
                — Luca Sammarco, Full-Stack Developer & Travel Photographer
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] dark:text-[#E5E5E5] hover:text-[#6366F1] dark:hover:text-indigo-400 transition-colors"
                >
                  See my portfolio <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#737373] dark:text-[#A3A3A3] hover:text-[#171717] dark:hover:text-[#E5E5E5] transition-colors"
                >
                  About SammaPix <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- FAQ -- */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#1E1E1E]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xs text-[#A3A3A3] dark:text-[#737373] uppercase tracking-widest mb-2">
              FAQ
            </h2>
            <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
              Common questions about SammaPix.
            </p>
          </div>
          <dl className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="py-5">
                <dt className="text-sm font-semibold text-[#171717] dark:text-[#E5E5E5] mb-1.5">
                  {item.question}
                </dt>
                <dd className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
