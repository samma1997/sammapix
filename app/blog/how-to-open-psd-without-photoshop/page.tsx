import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/constants";
import BlogArticleLayout from "@/components/blog/BlogArticleLayout";

// ── Metadata ──────────────────────────────────────────────────────────────────

const POST_TITLE = "How to Open a PSD File Without Photoshop (Free, 2026)";
const POST_DATE = "2026-12-06";
const POST_DATE_FORMATTED = "December 6, 2026";

export const metadata: Metadata = {
  title: "How to Open a PSD File Without Photoshop (Free, 2026)",
  description:
    "No Photoshop? Here are the free ways to open and view a .psd file: SammaPix online (no install), Photopea, GIMP, and converting PSD to PNG/JPG. Honest comparison, 2026.",
  alternates: { canonical: `${APP_URL}/blog/how-to-open-psd-without-photoshop` },
  keywords: [
    "how to open psd without photoshop",
    "open psd without photoshop",
    "view psd file free",
    "open psd online",
    "psd viewer",
    "psd to png",
    "open photoshop file free",
  ],
  openGraph: {
    title: POST_TITLE,
    description:
      "No Photoshop? The free ways to open a .psd file: SammaPix online (no install), Photopea, GIMP, and PSD to PNG/JPG. Honest comparison.",
    url: `${APP_URL}/blog/how-to-open-psd-without-photoshop`,
    type: "article",
    authors: ["https://lucasammarco.com"],
  },
};

// ── Article schema ────────────────────────────────────────────────────────────

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: POST_TITLE,
  description: metadata.description,
  datePublished: POST_DATE,
  dateModified: POST_DATE,
  author: { "@type": "Person", name: "Luca Sammarco", url: "https://lucasammarco.com" },
  publisher: { "@type": "Organization", name: "SammaPix", url: APP_URL },
  mainEntityOfPage: { "@type": "WebPage", "@id": `${APP_URL}/blog/how-to-open-psd-without-photoshop` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Blog", item: `${APP_URL}/blog` },
    { "@type": "ListItem", position: 2, name: "How to Open a PSD File Without Photoshop", item: `${APP_URL}/blog/how-to-open-psd-without-photoshop` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I open a PSD file without Photoshop?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can open a .psd file in your browser with SammaPix Open PSD (no install, nothing uploaded), in the free online editor Photopea, or in the free desktop app GIMP. If you only need to see the image, SammaPix renders it instantly and lets you download it as PNG or JPG.",
      },
    },
    {
      "@type": "Question",
      name: "How do I convert a PSD to PNG or JPG for free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the PSD with SammaPix Open PSD, then click PNG (keeps transparency) or JPG (flattened on white) to download. It runs entirely in your browser, so the file is never uploaded.",
      },
    },
    {
      "@type": "Question",
      name: "Is it safe to open a PSD online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the tool. Many online converters upload your file to their servers. SammaPix reads the PSD entirely in your browser — the file never leaves your device, which matters for client work and confidential designs.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my PSD show an error or a blank image?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Browser-based viewers read the composite preview saved inside the PSD. If the file was exported without 'Maximize Compatibility', it may not contain one. Re-save it from Photoshop (or ask the sender to) with Maximize Compatibility turned on.",
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <BlogArticleLayout
        title={POST_TITLE}
        slug="how-to-open-psd-without-photoshop"
        description="No Photoshop? You still have good free options to open a .psd file. This guide compares every working method — SammaPix in-browser (no install), Photopea, GIMP, and converting PSD to PNG/JPG — so you can pick the right one for your situation."
        date={POST_DATE}
        dateFormatted={POST_DATE_FORMATTED}
        tags={["Tools", "Workflow"]}
        readingTime={9}
        headings={[
          { id: "what-is-psd", title: "What a PSD file is (and why it won't just open)" },
          { id: "methods", title: "4 ways to open a PSD without Photoshop, compared" },
          { id: "method-sammapix", title: "Method 1: SammaPix online (no install, private)" },
          { id: "method-photopea", title: "Method 2: Photopea (full editor in the browser)" },
          { id: "method-gimp", title: "Method 3: GIMP (free desktop editor)" },
          { id: "method-convert", title: "Method 4: Convert PSD to PNG or JPG" },
          { id: "no-preview", title: "If your PSD shows an error or blank image" },
          { id: "layers", title: "Do you actually need the layers?" },
          { id: "privacy", title: "A note on privacy (client & confidential files)" },
          { id: "faq", title: "FAQ" },
        ]}
        summary={[
          "A .psd is Photoshop's layered format. Windows and macOS can't display it natively, so double-clicking often does nothing.",
          "To just SEE the image: SammaPix Open PSD renders it in your browser instantly — no install, nothing uploaded — and exports PNG or JPG.",
          "To EDIT it: Photopea (free, browser) reopens the layers and feels like Photoshop; GIMP (free desktop) does too, with a learning curve.",
          "If a PSD opens blank or errors out, it was likely saved without 'Maximize Compatibility'. Re-save it with that option on.",
          "For client or confidential designs, prefer a tool that processes the file locally (in-browser) rather than uploading it to a server.",
        ]}
        heroImage={
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80"
              alt="Designer working on a laptop with a graphics file open"
              className="w-full rounded-lg"
              loading="eager"
            />
            <figcaption className="text-xs text-[#A3A3A3] mt-2 text-center">
              You received a .psd — but you don&apos;t have Photoshop. Here&apos;s how to open it for free.
            </figcaption>
          </figure>
        }
        ctaBlock={
          <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-md p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-[#E5E5E5] mb-2">
              Open your PSD right now, no install needed
            </h3>
            <p className="text-sm text-gray-600 dark:text-[#A3A3A3] mb-4">
              SammaPix Open PSD runs entirely in your browser. Drop your .psd file, see the image and
              layer count, and download it as PNG or JPG. Your file never leaves your device.
            </p>
            <Link
              href="/tools/open-psd"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-[#171717] text-sm font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
            >
              Open PSD Online, Free
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        }
      >
        {/* ── Quick Answer ──────────────────────────────────────────────── */}
        <div className="mb-8 p-4 bg-gray-50 dark:bg-[#1E1E1E] border-l-4 border-[#6366F1] rounded-r-md">
          <p className="text-xs font-semibold text-[#6366F1] mb-1.5 uppercase tracking-wide">Quick Answer</p>
          <p className="text-sm text-gray-700 dark:text-[#A3A3A3] leading-relaxed">
            To open a PSD without Photoshop, use a tool that reads the Photoshop format directly. If you
            only need to <strong>view or convert</strong> it, <Link href="/tools/open-psd" className="text-[#6366F1] hover:underline">SammaPix Open PSD</Link>{" "}
            renders it in your browser with no install and nothing uploaded, then exports PNG or JPG. If
            you need to <strong>edit layers</strong>, use the free browser editor Photopea or the free
            desktop app GIMP.
          </p>
        </div>

        <h2 id="what-is-psd">What a PSD file is (and why it won&apos;t just open)</h2>
        <p>
          A <strong>.psd</strong> is Adobe Photoshop&apos;s native document format. Unlike a JPG or PNG,
          it isn&apos;t a single flat image — it stores every <strong>layer</strong>, mask, text block,
          adjustment and effect separately so a designer can keep editing. That richness is exactly why
          your computer can&apos;t show it like a normal photo: Windows Photos and macOS Preview don&apos;t
          understand the layered structure, so double-clicking a .psd usually does nothing, opens the
          wrong app, or shows an error.
        </p>
        <p>
          The good news: most PSD files also store a <em>flattened composite</em> — a single baked image
          of what the design looks like. That&apos;s what lets a browser tool render the PSD instantly
          without rebuilding every layer. If you just need to <strong>see</strong> the design or hand it
          off as a PNG/JPG, you don&apos;t need Photoshop at all.
        </p>

        <h2 id="methods">4 ways to open a PSD without Photoshop, compared</h2>
        <p>Here&apos;s the honest trade-off between the four methods that actually work in 2026:</p>
        <div className="overflow-x-auto my-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#2A2A2A] text-left">
                <th className="py-2 pr-4 font-semibold">Method</th>
                <th className="py-2 pr-4 font-semibold">Best for</th>
                <th className="py-2 pr-4 font-semibold">Install?</th>
                <th className="py-2 font-semibold">Uploads file?</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 dark:text-[#A3A3A3]">
              <tr className="border-b border-gray-100 dark:border-[#1E1E1E]">
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">SammaPix Open PSD</strong></td>
                <td className="py-2 pr-4">Viewing &amp; converting, one-time files</td>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">No (in-browser)</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#1E1E1E]">
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">Photopea</strong></td>
                <td className="py-2 pr-4">Editing layers, Photoshop-like</td>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">No (in-browser)</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-[#1E1E1E]">
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">GIMP</strong></td>
                <td className="py-2 pr-4">Full free desktop editing</td>
                <td className="py-2 pr-4">Yes</td>
                <td className="py-2">No (local app)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><strong className="text-gray-900 dark:text-[#E5E5E5]">Online converters</strong></td>
                <td className="py-2 pr-4">Quick PSD→JPG</td>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">Usually yes ⚠️</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="method-sammapix">Method 1: SammaPix online (no install, private)</h2>
        <p>
          If you were sent a .psd and simply need to see it or turn it into a normal image, this is the
          fastest route. <Link href="/tools/open-psd" className="text-[#6366F1] hover:underline">SammaPix Open PSD</Link>{" "}
          opens the file in your browser: drop the .psd, it renders the composited image, shows how many
          layers it has, and gives you <strong>PNG</strong> (keeps transparency) or <strong>JPG</strong>{" "}
          download buttons. Nothing installs, and crucially the file is read <em>entirely on your device</em> —
          it&apos;s never uploaded to a server.
        </p>
        <p>
          <strong>Best for:</strong> a client sends you a mockup, a designer hands over a logo as .psd, or
          you find an old .psd and want to see what&apos;s inside without committing to a Photoshop
          subscription. <strong>Not for:</strong> re-editing individual layers (for that, see Photopea
          or GIMP below).
        </p>

        <h2 id="method-photopea">Method 2: Photopea (full editor in the browser)</h2>
        <p>
          Photopea is a free, browser-based image editor that reopens PSDs <strong>with their layers
          intact</strong> and looks and feels remarkably like Photoshop — same panels, same shortcuts.
          It&apos;s the closest free thing to actually running Photoshop, and it also runs client-side.
          The trade-offs: the interface is dense if you just want a quick look, it&apos;s ad-supported,
          and very large PSDs can be heavy in a browser tab.
        </p>
        <p>
          <strong>Best for:</strong> you need to edit text, move a layer, or tweak the design, not just
          view it.
        </p>

        <h2 id="method-gimp">Method 3: GIMP (free desktop editor)</h2>
        <p>
          <a href="https://www.gimp.org" target="_blank" rel="noopener noreferrer" className="text-[#6366F1] hover:underline">GIMP</a>{" "}
          is a free, open-source desktop image editor for Windows, macOS and Linux. It imports PSD files
          and keeps most layers, so you can do serious editing offline without paying for anything. The
          catch is that it&apos;s a full install and its interface is quite different from Photoshop, so
          there&apos;s a learning curve, and some advanced Photoshop features (certain adjustment layers,
          smart objects) may not translate perfectly.
        </p>
        <p>
          <strong>Best for:</strong> ongoing, serious editing where you want a permanent free tool and
          don&apos;t mind learning a new app.
        </p>

        <h2 id="method-convert">Method 4: Convert PSD to PNG or JPG</h2>
        <p>
          Sometimes you don&apos;t want to &quot;open&quot; the PSD at all — you just need a normal image
          to drop into an email, a document, or a website. That&apos;s a straight conversion: PSD → PNG
          (if you need transparency) or PSD → JPG (smaller, for photos and backgrounds).
        </p>
        <p>
          You can do this with SammaPix Open PSD in one step (open, then click PNG or JPG). Just be
          careful with generic &quot;PSD converter&quot; sites: <strong>most upload your file to their
          servers</strong> to do the conversion, which you probably don&apos;t want for a client&apos;s
          work. A browser-based tool that converts locally avoids that entirely.
        </p>

        <h2 id="no-preview">If your PSD shows an error or blank image</h2>
        <p>
          Browser viewers rely on the flattened composite saved inside the PSD. Photoshop saves this by
          default, but it can be turned off (&quot;Maximize Compatibility&quot;). If a file was exported
          without it, a viewer has nothing to show and may error or render blank.
        </p>
        <p>The fix is simple, if you (or the sender) have Photoshop:</p>
        <ol>
          <li>Open the PSD in Photoshop.</li>
          <li>Go to <strong>Preferences → File Handling</strong>.</li>
          <li>Set <strong>Maximize PSD and PSB File Compatibility</strong> to <em>Always</em>.</li>
          <li>Re-save the file. It will now contain a composite that any viewer can read.</li>
        </ol>
        <p>
          If you can&apos;t get a re-saved version, a full editor like Photopea or GIMP can still
          reconstruct the image from the layers.
        </p>

        <h2 id="layers">Do you actually need the layers?</h2>
        <p>
          This is the question that decides which method is right. Be honest about the goal:
        </p>
        <ul>
          <li><strong>&quot;I just need to see it / send it as an image.&quot;</strong> → SammaPix Open PSD. Done in seconds.</li>
          <li><strong>&quot;I need to change the text / swap a logo / edit the design.&quot;</strong> → Photopea (browser) or GIMP (desktop).</li>
          <li><strong>&quot;I need pixel-perfect Photoshop features for pro work.&quot;</strong> → That&apos;s the one case where Photoshop itself (or its free trial) is worth it.</li>
        </ul>
        <p>
          Most people who search &quot;open PSD without Photoshop&quot; are in the first bucket — they
          received a file and just want to look at it. For that, you genuinely don&apos;t need to install
          or pay for anything.
        </p>

        <h2 id="privacy">A note on privacy (client &amp; confidential files)</h2>
        <p>
          Design files are often confidential — an unreleased product, a client&apos;s branding, an
          internal mockup. Many &quot;free PSD viewer&quot; and &quot;PSD to JPG&quot; sites upload your
          file to their servers to process it, and you have no real control over what happens next.
        </p>
        <p>
          If that matters to you, choose a tool that states clearly it processes files <strong>in your
          browser</strong>. SammaPix Open PSD does exactly this — you can even open your browser&apos;s
          Network tab and confirm the file is never sent anywhere. It&apos;s also{" "}
          <a href="https://github.com/samma1997/sammapix" target="_blank" rel="noopener noreferrer" className="text-[#6366F1] hover:underline">open source</a>, so the behaviour is verifiable.
        </p>

        <h2 id="faq">FAQ</h2>
        <div className="space-y-5 mt-4">
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#E5E5E5]">Can I open a PSD on my phone?</p>
            <p>Yes — because SammaPix Open PSD runs in the browser, it works on a phone or tablet too. Drop the .psd and view or download the image, no app needed.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#E5E5E5]">Will I lose quality converting PSD to JPG?</p>
            <p>JPG is lossy and flattens transparency onto a white background, so it&apos;s best for photos and solid backgrounds. If the design has transparency or crisp edges (logos, UI), export PNG instead to keep full quality.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#E5E5E5]">Is Photopea the same as Photoshop?</p>
            <p>Not identical, but very close for everyday editing — it opens PSDs with layers and mirrors Photoshop&apos;s interface. For heavy professional work, some advanced features differ, but for most tasks it&apos;s more than enough.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#E5E5E5]">What about .psb files?</p>
            <p>.psb is Photoshop&apos;s &quot;large document&quot; format for very big canvases. It behaves like a PSD; Photopea and GIMP can open it. For simple viewing, convert or export it to PNG/JPG from one of those editors.</p>
          </div>
        </div>

        <p className="mt-8">
          <strong>Bottom line:</strong> you don&apos;t need Photoshop to open a .psd. To view or convert
          one, <Link href="/tools/open-psd" className="text-[#6366F1] hover:underline">open it in your browser with SammaPix</Link>{" "}
          in a couple of seconds. To edit the layers, reach for Photopea or GIMP. Keep Photoshop itself
          for when you genuinely need its pro features.
        </p>
      </BlogArticleLayout>
    </>
  );
}
