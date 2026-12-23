import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APP_URL } from "@/lib/constants";
import { getAllPassportPresets, getPassportPresetByCountry } from "@/lib/passport-presets";
import PassportPhotoClient from "@/components/tools/PassportPhotoClient";
import ToolStage from "@/components/tool-ui/ToolStage";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { toolKind, stageText } from "@/lib/tool-kind";
import { Crumbs, SeoTitle, ScaleSizes, QuickAnswer, ChipCloud } from "@/components/seo/SeoParts";
import MetaViewContent from "@/components/tracking/MetaViewContent";

// ---------------------------------------------------------------------------
// Static params
// ---------------------------------------------------------------------------

// Countries with their own full guide.
const COUNTRY_GUIDES: Record<string, { label: string; href: string }[]> = {
  us: [
    { label: "US passport photo rules 2026", href: "/blog/us-passport-photo-requirements-2026" },
    { label: "DV lottery photo rules", href: "/blog/dv-lottery-photo-requirements" },
  ],
  "us-visa": [{ label: "DV lottery photo rules", href: "/blog/dv-lottery-photo-requirements" }],
  uk: [{ label: "UK passport photo rules 2026", href: "/blog/uk-passport-photo-requirements-2026" }],
  canada: [{ label: "Canada passport photo rules 2026", href: "/blog/canada-passport-photo-requirements-2026" }],
  india: [{ label: "UPSC photo and signature size 2026", href: "/blog/upsc-photo-signature-size-2026" }],
  germany: [{ label: "Biometrisches Passbild (Deutsch)", href: "/de/blog/biometrisches-passbild-bewerbungsfoto" }],
  france: [{ label: "Photo d'identité (Français)", href: "/fr/blog/photo-identite-taille-regles" }],
  spain: [{ label: "Foto para DNI y pasaporte (Español)", href: "/es/blog/foto-dni-pasaporte-tamano" }],
  italy: [{ label: "Foto tessera a casa (Italiano)", href: "/it/blog/come-fare-una-foto-tessera-a-casa" }],
};

export async function generateStaticParams() {
  return getAllPassportPresets().map((p) => ({ country: p.country }));
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

function countryTitle(label: string): string {
  // Extract country name from label like "US Passport (2×2″)" → "US"
  // or "Germany (35×45 mm)" → "Germany"
  return label.replace(/\s*\(.*\)/, "").trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const preset = getPassportPresetByCountry(country);
  if (!preset) return {};

  const name = countryTitle(preset.label);
  const dims = preset.label.match(/\(([^)]+)\)/)?.[1] || "";

  const base = name.replace(/ passport$/i, "");
  const visa = /visa$/i.test(name);
  const title = `${visa ? `${name} Photo` : `${base} Passport Photo`} Online Free — ${dims}`;
  const description = `Create a ${visa ? `${name} photo` : `${base} passport photo`} (${dims}, ${preset.widthPx}×${preset.heightPx}px). Auto background removal & smart crop. 100% free, browser-based — your photo stays private.`;

  return {
    title,
    description,
    keywords: [
      `${name.toLowerCase()} passport photo`,
      `${name.toLowerCase()} passport photo online`,
      `${name.toLowerCase()} visa photo`,
      `${name.toLowerCase()} passport photo size`,
      `${dims} passport photo`,
      `${name.toLowerCase()} passport photo maker free`,
      `${name.toLowerCase()} id photo`,
      "passport photo online free",
      "passport photo maker",
    ],
    alternates: {
      canonical: `${APP_URL}/passport-photo/${country}`,
    },
    openGraph: {
      title,
      description,
      url: `${APP_URL}/passport-photo/${country}`,
      siteName: "SammaPix",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default async function PassportPhotoCountryPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  const preset = getPassportPresetByCountry(country);
  if (!preset) return notFound();

  const name = countryTitle(preset.label);
  // "US Passport" / "China Visa" already say what the photo is for: don't repeat "Passport".
  const what = /visa$/i.test(name) ? `${name} photo` : `${name.replace(/ passport$/i, "")} passport photo`;
  const What = what.charAt(0).toUpperCase() + what.slice(1);
  const dims = preset.label.match(/\(([^)]+)\)/)?.[1] || "";
  const widthMm = Math.round(preset.widthPx / 11.81);
  const heightMm = Math.round(preset.heightPx / 11.81);

  // Related countries (same region or popular)
  const allPresets = getAllPassportPresets();

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `SammaPix ${what.replace(/ photo$/, " Photo").replace(/ passport /, " Passport ")} Maker`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (browser-based)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: `Create a ${what} (${dims}) online for free. Auto background removal, smart crop, exact dimensions.`,
    url: `${APP_URL}/passport-photo/${country}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What size is a ${what}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `A ${what} must be ${dims} (${preset.widthPx}×${preset.heightPx} pixels at 300 DPI). SammaPix automatically crops and resizes your photo to these exact dimensions.`,
        },
      },
      {
        "@type": "Question",
        name: `Does a ${what} need a white background?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Most countries ask for a plain white or off-white background; check the official rules for your ${what}. SammaPix automatically removes the background and replaces it with pure white.`,
        },
      },
      {
        "@type": "Question",
        name: `Can I make a ${what} at home?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Take a photo with your phone against any background, upload it to SammaPix, and the AI will remove the background, center your face, and resize to the exact ${what} dimensions. No need to visit a photo studio.`,
        },
      },
      {
        "@type": "Question",
        name: "Is this passport photo tool free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, SammaPix passport photo maker is 100% free with no watermarks. The processing happens entirely in your browser — your photo never leaves your device.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MetaViewContent contentName={`Passport Photo ${name}`} contentCategory="tool" />

      <main className="min-h-screen bg-white text-ink">
        <section className="grid gap-8 px-4 pb-8 pt-7 md:px-14 md:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div>
            <Crumbs items={[{ label: "Tools", href: "/tools" }, { label: "Passport photo", href: "/tools/passport-photo" }, { label: name }]} />
            <SeoTitle main={`${What.replace(/ photo$/, " Photo").replace(/ passport /, " Passport ")} Maker`} mark="Free" />
            <p className="m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] text-grey">
              Make a {what} ({dims}) in your browser: background removal, crop and the exact size.
            </p>
          </div>
          <ScaleSizes sizes={[{ label: `${preset.flag ?? ""} ${dims}`.trim(), width: preset.widthPx, height: preset.heightPx }]} box={130} />
        </section>

        <div className="px-4 md:px-14">
          <QuickAnswer>
            A {what} is <b>{dims}</b>, <b>{preset.widthPx}×{preset.heightPx} px</b> at 300 DPI, on a plain white background.
          </QuickAnswer>
        </div>

        <div className="px-[18px] pt-6 md:px-14 md:pt-8">
          <ToolStage kind={toolKind("passport-photo")} text={stageText("passport-photo")}>
            <PassportPhotoClient defaultCountry={country} />
          </ToolStage>
        </div>

        <section className="px-4 py-12 md:px-14 md:py-16" aria-labelledby="req">
          <h2 id="req" className="m-0 font-display text-[28px] font-bold tracking-[-0.045em] md:text-[40px]">{What} requirements</h2>
          <div className="mt-6 overflow-hidden rounded-xl border-[1.5px] border-ink">
            <table className="w-full border-collapse text-left text-[15px]">
              <tbody>
                {[
                  ["Size", dims],
                  ["Pixels", `${preset.widthPx} × ${preset.heightPx} px (300 DPI)`],
                  ["Background", "Plain white"],
                  ["Format", "JPEG (95% quality)"],
                  ["Use for", preset.description],
                ].map(([k, v], i) => (
                  <tr key={k} className={i ? "border-t border-hair" : ""}>
                    <th scope="row" className="w-1/3 bg-paper px-4 py-3 font-medium text-grey">{k}</th>
                    <td className="px-4 py-3 font-bold">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="bg-paper [&>section]:bg-paper">
          <ToolFaq title="Questions" items={faqSchema.mainEntity.map((f) => ({ q: f.name, a: f.acceptedAnswer.text }))} />
        </div>

        <ChipCloud
          title="Other countries"
          items={allPresets.filter((p) => p.country !== country).map((p) => ({ label: countryTitle(p.label), href: `/passport-photo/${p.country}` }))}
        />
        <ChipCloud
          title="You may also need"
          items={[
            ...(COUNTRY_GUIDES[country] ?? []),
            { label: "Passport photo requirements 2026", href: "/blog/passport-photo-requirements-2026" },
            { label: "Remove the background", href: "/tools/remove-bg" },
            { label: "Resize to passport size", href: "/resize/passport" },
            { label: "Compress to 200KB", href: "/compress-to/200kb" },
            { label: "All countries", href: "/passport-photo" },
          ]}
        />
      </main>
    </>
  );
}
