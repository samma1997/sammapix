import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import UrlEncodeDecodeClient from "@/components/tools/UrlEncodeDecodeClient";
import RelatedTools from "@/components/tools/RelatedTools";
import Link from "next/link";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));

const TOOL_URL = `${APP_URL}/tools/url-encode-decode`;

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Free URL Encoder / Decoder Online: No Upload",
  description:
    "Encode or decode URL / percent-encoded text instantly in your browser — no upload, no signup. Supports encodeURIComponent and encodeURI with live output.",
  keywords: [
    "url encode decode",
    "url encoder",
    "url decoder",
    "percent encoding",
    "encode url online",
    "decode url no upload",
    "encodeURIComponent online",
    "encodeURI online",
    "url percent encode",
    "percent decode online",
    "url encoding tool",
    "browser url encoder",
  ],
  alternates: {
    canonical: TOOL_URL,
  },
  openGraph: {
    title: "Free URL Encoder / Decoder Online — No Upload",
    description:
      "Encode or decode URL percent-encoded text instantly in your browser. Supports encodeURIComponent (query params) and encodeURI (full URLs). Nothing is ever uploaded.",
    url: TOOL_URL,
    type: "website",
    siteName: "SammaPix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix — free browser tools, no upload" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free URL Encoder / Decoder Online — No Upload",
    description:
      "Encode or decode percent-encoded URLs instantly in your browser. encodeURIComponent + encodeURI. 100% client-side, no upload, no signup.",
  },
};

// ── JSON-LD Schemas ───────────────────────────────────────────────────────────

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free URL Encoder / Decoder",
  description:
    "Encode or decode URL percent-encoded text instantly in your browser using native JavaScript functions (encodeURIComponent / decodeURIComponent and encodeURI / decodeURI). No upload, no account required.",
  url: TOOL_URL,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web Browser",
  browserRequirements: "Requires JavaScript",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Luca Sammarco",
    url: "https://lucasammarco.com",
  },
  creator: {
    "@type": "Organization",
    name: "SammaPix",
    url: APP_URL,
  },
  featureList: [
    "URL encode text with encodeURIComponent (query parameters, path segments)",
    "URL encode text with encodeURI (full URL preservation)",
    "URL decode with decodeURIComponent and decodeURI",
    "Honest error message on malformed percent-encoded input",
    "Swap button to pipe output back to input and toggle mode",
    "Live output — updates as you type with a light debounce",
    "100% private — no data ever leaves your browser",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is my text uploaded to any server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. This tool uses native JavaScript functions (encodeURIComponent, encodeURI, decodeURIComponent, decodeURI) that run entirely inside your browser. No text is ever sent to a server.",
      },
    },
    {
      "@type": "Question",
      name: "What is percent-encoding (URL encoding)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Percent-encoding (also called URL encoding) is a mechanism for representing special characters in a URL using a percent sign followed by two hexadecimal digits — for example, a space becomes %20 and a forward slash becomes %2F. It ensures that URLs remain valid and unambiguous across all HTTP clients and servers.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between encodeURIComponent and encodeURI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "encodeURIComponent encodes almost every character except A-Z, a-z, 0-9, -, _, ., !, ~, *, ', (, and ). It is the right choice for encoding individual query parameter values, path segments, or any string that will be embedded inside a URL. encodeURI leaves URL structure characters alone (: / ? # [ ] @ ! $ & ' ( ) * + , ; =) because they carry syntactic meaning in a full URL. Use encodeURI when you have a complete URL and only want to sanitize unsafe characters without breaking its structure.",
      },
    },
    {
      "@type": "Question",
      name: "What happens when I decode malformed input?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If the input contains an invalid percent sequence — for example %GG or a lone percent sign at the end — the native decodeURIComponent function throws a URIError. This tool catches that error and shows an honest message instead of crashing or returning garbage.",
      },
    },
    {
      "@type": "Question",
      name: "What does the Swap button do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Swap moves the current output into the input field and flips the mode (Encode becomes Decode and vice versa). This lets you chain operations — for example, encode some text, then immediately decode it back to verify round-trip fidelity.",
      },
    },
    {
      "@type": "Question",
      name: "Is this tool free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, completely free. There is no file size limit, no account, no signup, and no usage cap. It runs entirely in your browser with no server involved.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: APP_URL },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "URL Encoder / Decoder", item: TOOL_URL },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to URL-encode or decode text online for free",
  description:
    "Encode or decode percent-encoded text instantly in your browser using native JS functions — no upload, no account.",
  totalTime: "PT1M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Choose Encode or Decode mode",
      text: "Click the Encode tab to convert plain text to percent-encoded form, or the Decode tab to convert percent-encoded text back to readable form.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Select Component or Full URL mode and type your input",
      text: "Pick encodeURIComponent (default, for query params and path segments) or encodeURI (for a complete URL). Then type or paste your text into the input area — the output updates instantly.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Copy the result or Swap for chained operations",
      text: "Click Copy to copy the output to your clipboard. Use the Swap button to pipe the output back as input in the opposite mode, useful for round-trip testing.",
    },
  ],
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function UrlEncodeDecodePage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* ── Hero split ── */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("url-encode-decode")}
          name="URL Encoder / Decoder"
          title="Free URL Encoder / Decoder."
          sub={"Encode or decode URL / percent-encoded text instantly in your browser — no upload, no signup."}
          chips={["100% Free", "No Upload", "No Signup", "encodeURIComponent", "encodeURI"]}
        />
        <ToolStage kind={toolKind("url-encode-decode")} text={stageText("url-encode-decode")}>
          <UrlEncodeDecodeClient />
        </ToolStage>
      </section>

      {/* ── Related tools ── */}
      <div className="max-w-[760px] px-[18px] md:px-14 pb-8">
        <RelatedTools toolId="url-encode-decode" />
      </div>

      {/* ── SEO content ── */}
      <div className="bg-white border-t border-hair">
        <div className="max-w-[760px] px-[18px] md:px-14 py-12 space-y-10">

          {/* About */}
          <section>
            <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              URL encoding and decoding without uploading anything
            </h2>
            <p className="text-[15px] md:text-base text-grey leading-[1.65]">
              This tool uses the native browser functions <code className="font-mono text-ink">encodeURIComponent</code>,{" "}
              <code className="font-mono text-ink">encodeURI</code>,{" "}
              <code className="font-mono text-ink">decodeURIComponent</code> and{" "}
              <code className="font-mono text-ink">decodeURI</code> — the same functions used by every modern JavaScript runtime.
              No library, no server, no upload. Your text is processed entirely inside your browser tab.
            </p>
          </section>

          {/* When to use */}
          <section>
            <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              encodeURIComponent vs encodeURI — which one to use?
            </h2>
            <div className="space-y-3 text-sm text-grey leading-relaxed">
              <p>
                <strong className="text-ink">encodeURIComponent</strong> encodes nearly every character
                except <code className="font-mono">A-Z a-z 0-9 - _ . ! ~ * &apos; ( )</code>. It is the correct choice for
                encoding individual query string values, form field values, or path segments that will be embedded inside a URL.
                For example, <code className="font-mono">hello world</code> becomes <code className="font-mono">hello%20world</code>.
              </p>
              <p>
                <strong className="text-ink">encodeURI</strong> preserves URL structural characters
                like <code className="font-mono">: / ? # [ ] @ $ &amp; + , ; =</code> because they carry syntactic meaning.
                Use it when you have a complete URL and only want to fix unsafe characters without altering the structure.
              </p>
            </div>
          </section>

          {/* Use cases */}
          <section>
            <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Common use cases
            </h2>
            <ul className="space-y-2 text-sm text-grey">
              {[
                "Building API query strings that include special characters like spaces, ampersands, or equals signs",
                "Encoding user input before embedding it in a URL to prevent injection or broken links",
                "Decoding a URL-encoded redirect parameter received from an OAuth flow or form submission",
                "Verifying that a URL parameter survived a round-trip through encoding and decoding",
                "Debugging a web request where percent-encoded values look garbled",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-ink mt-0.5">–</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Internal links */}
          <section>
            <h2 className="font-display m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">
              Related developer tools on SammaPix
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: "Hash Generator", href: "/tools/hash-generator", desc: "MD5, SHA-256, SHA-512 from text or file" },
                { name: "Image to Base64", href: "/tools/image-to-base64", desc: "Encode images as Data URI or plain base64" },
                { name: "QR Code Generator", href: "/tools/qr-code-generator", desc: "Generate QR codes for URLs and text" },
              ].map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="block p-3 border border-gray-200 bg-white hover:border-ink transition-colors group"
                >
                  <p className="text-[15px] md:text-base font-medium text-ink group-hover:text-ink transition-colors">{tool.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
