import { Metadata } from "next";
import { ArrowLeft, ScanLine, Shield, MapPin, Download, ShieldOff, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import ExifClient from "@/components/tools/ExifClient";
import HowToUse from "@/components/tools/HowToUse";
import RelatedTools from "@/components/tools/RelatedTools";
import { APP_URL } from "@/lib/constants";
import MetaViewContent from "@/components/tracking/MetaViewContent";
import ToolHero from "@/components/tool-ui/ToolHero";
import { toolKind, stageText } from "@/lib/tool-kind";
import dynamic from "next/dynamic";
const ToolStage = dynamic(() => import("@/components/tool-ui/ToolStage"));


export const metadata: Metadata = {
  title: "Remove EXIF Data Online — Free, No Upload [2026]",
  description:
    "Strip GPS coordinates, camera info & timestamps from JPG, PNG, HEIC photos. Batch EXIF remover, no upload, no signup, no watermark. Free forever.",
  keywords: [
    "remove exif data",
    "remove exif data online",
    "exif remover",
    "exif data remover",
    "exif remover online",
    "remove exif online",
    "strip exif",
    "delete exif",
    "clear exif",
    "remove gps from photos",
    "remove location from photo",
    "metadata remover",
    "privacy tool",
  ],
  alternates: { canonical: `${APP_URL}/tools/exif` },
  openGraph: {
    title: "Remove EXIF Data Online — Free, No Upload [2026]",
    description:
      "Strip GPS coordinates, camera info & timestamps from JPG, PNG, HEIC photos. Batch EXIF remover, no upload, no signup, no watermark. Free forever.",
    url: `${APP_URL}/tools/exif`,
    siteName: "SammaPix",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SammaPix EXIF Remover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Remove EXIF Data Online — Free, No Upload [2026]",
    description:
      "Strip GPS coordinates, camera info & timestamps from JPG, PNG, HEIC photos. Batch EXIF remover, no upload, no signup, no watermark. Free forever.",
  },
};

const features = [
  {
    icon: <ScanLine className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "View all metadata",
    description:
      "See every EXIF field in your photo: GPS coordinates, camera make and model, lens, ISO, shutter speed, aperture, focal length, date, and software.",
  },
  {
    icon: <MapPin className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Remove GPS for privacy",
    description:
      "Photos taken with a smartphone contain precise GPS coordinates. One click removes location data only, keeping all other metadata intact.",
  },
  {
    icon: <Shield className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Strip all EXIF",
    description:
      "Remove every piece of metadata from a photo in one step. Camera model, timestamps, software, all gone. Ideal before sharing images publicly.",
  },
  {
    icon: <Download className="h-5 w-5 text-ink" strokeWidth={1.5} />,
    title: "Batch processing",
    description:
      "Upload multiple photos at once. Remove GPS or strip EXIF from all files simultaneously, then download everything as a single ZIP.",
  },
];

const steps = [
  {
    n: "1",
    title: "Drop your photos",
    desc: "Select or drag JPG, HEIC, or PNG files. All metadata is read instantly in your browser.",
  },
  {
    n: "2",
    title: "See all metadata",
    desc: "Location, camera, settings, and date are displayed for each file. GPS is highlighted as a privacy risk.",
  },
  {
    n: "3",
    title: "Remove & download",
    desc: "Strip GPS only or all EXIF with one click per file- or use the action bar to process all at once. Download as ZIP.",
  },
];

const faqs = [
  {
    q: "Will this work on iPhone HEIC photos?",
    a: "Yes - EXIF Lens reads full metadata from HEIC files, including GPS coordinates, camera model, and capture settings. However, EXIF removal is only supported for JPEG files. To strip metadata from a HEIC photo, convert it to JPG first (any standard photo app can do this), then run it through EXIF Lens.",
  },
  {
    q: "Is my GPS actually removed?",
    a: "Yes. When you click 'Remove GPS', the GPS IFD block is deleted from the EXIF structure using piexifjs, a well-tested library. The resulting file contains zero GPS fields. You can verify this by reloading the cleaned file, the GPS section will show 'No data'.",
  },
  {
    q: "What metadata does EXIF contain?",
    a: "EXIF (Exchangeable Image File Format) is a standard embedded in photo files. It can contain: GPS coordinates (latitude, longitude, altitude), camera make and model, lens model, ISO sensitivity, aperture (f-number), shutter speed, focal length, date and time of capture, software used to edit the photo, and more. This data is added automatically by cameras and smartphones.",
  },
  {
    q: "Are my photos uploaded to a server?",
    a: "No. Everything happens entirely in your browser. The files are never sent to any server. EXIF is read using the exifr library running locally, and metadata is removed using piexifjs, both run 100% client-side. Your photos stay on your device.",
  },
];

export default function ExifPage() {
  return (
    <main>
      <MetaViewContent contentName="EXIF Viewer" contentId="exif" />

      {/* Hero — Split layout: text left, animated demo right */}
      <section className="flex flex-col gap-3 bg-white px-4 pb-7 pt-5 text-ink md:gap-5 md:px-14 md:pb-16 md:pt-10">
        <ToolHero
          kind={toolKind("exif")}
          name="EXIF Viewer"
          title="Remove EXIF Data Online."
          sub={"View every metadata field in your photos: GPS coordinates, camera model, capture date, ISO settings. Remove GPS only or strip all EXIF with one click before sharing online. 100% browser-based, your photos never leave your device."}
          chips={["GPS removal", "Strip all EXIF", "HEIC support", "No upload"]}
        />
        <ToolStage kind={toolKind("exif")} text={stageText("exif")}>
          <ExifClient />
        </ToolStage>
      </section>

      <HowToUse
        toolName="EXIF Lens"
        steps={[
          {
            title: "Drop your photos",
            desc: "Upload JPG or HEIC photos. All EXIF metadata is read instantly in your browser - GPS, camera model, lens, ISO, shutter speed, date.",
          },
          {
            title: "View all metadata",
            desc: "See every EXIF field per photo. GPS coordinates are highlighted as a privacy risk with a clear warning.",
          },
          {
            title: "Download clean files",
            desc: "Strip GPS only or remove all EXIF with one click. Download individual files or the full batch as a ZIP.",
          },
        ]}
        proTip={{
          text: "After removing EXIF, use GeoSort to organize photos that still have GPS into country folders.",
          linkLabel: "Try GeoSort",
          linkHref: "/tools/geosort",
        }}
      />

      {/* How it works */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  <span className="text-[13px] md:text-sm font-semibold text-grey">{s.n}</span>
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{s.title}</h3>
                <p className="text-[13px] md:text-sm text-grey leading-[1.65]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">What EXIF Lens does</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center bg-lime">
                  {f.icon}
                </div>
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{f.title}</h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <h2 className="m-0 mb-4 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.04em] text-ink md:mb-6 md:text-[36px]">Common questions</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="pb-5 border-b border-hair last:border-0">
                <h3 className="m-0 mb-2 mt-6 font-display text-lg font-bold tracking-[-0.02em] text-ink md:text-xl">{faq.q}</h3>
                <p className="text-[15px] md:text-base text-grey leading-[1.65]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guide */}
      <section className="border-t border-ink bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
        <div className="[&>*:not(.grid)]:max-w-[760px]">
          <div className="rounded-2xl bg-paper p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey mb-1">📖 Related guide</p>
            <a href="/blog/remove-exif-protect-privacy" className="text-[15px] md:text-base font-bold text-ink flex items-center gap-1">
              How to Remove EXIF Data from Photos (Protect Your Privacy) →
            </a>
          </div>
        </div>
      </section>

      <RelatedTools toolId="exif" />

      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${APP_URL}` },
                  { "@type": "ListItem", position: 2, name: "Tools", item: `${APP_URL}/tools` },
                  { "@type": "ListItem", position: 3, name: "EXIF Viewer", item: `${APP_URL}/tools/exif` },
                ],
              },
              {
                "@type": "HowTo",
                name: "How to Remove EXIF Data from Photos",
                step: [
                  { "@type": "HowToStep", position: 1, name: "Drop your photos", text: "Drop one or more photos on the tool. The metadata is read in your browser." },
                  { "@type": "HowToStep", position: 2, name: "View all metadata", text: "See location, camera, settings and date for each file. GPS is highlighted as a privacy risk." },
                  { "@type": "HowToStep", position: 3, name: "Remove and download", text: "Remove GPS only or all EXIF data from your JPEG photos, then download the clean files." },
                ],
              },
              {
                "@type": "SoftwareApplication",
                name: "SammaPix EXIF Lens",
                description:
                  "Remove GPS, EXIF data and all metadata from photos online free. Strip location, camera info, timestamps. Privacy-focused, browser-based tool.",
                url: `${APP_URL}/tools/exif`,
                applicationCategory: "PhotographyApplication",
                operatingSystem: "Web Browser",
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
                  url: `${APP_URL}`,
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "4.8",
                  ratingCount: "110",
                },
                featureList: [
                  "Remove GPS coordinates",
                  "Strip EXIF metadata",
                  "Remove camera info",
                  "Batch processing",
                  "ZIP download",
                  "Privacy-focused",
                ],
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is EXIF data in a photo?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "EXIF (Exchangeable Image File Format) is metadata automatically embedded in digital photos by cameras and smartphones. It includes: GPS coordinates (latitude, longitude, altitude), camera make and model, lens, ISO, aperture, shutter speed, focal length, date and time of capture, and software used. This data is invisible but can be read by image viewers and online tools."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can someone track my location from a photo?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes, if a photo contains GPS coordinates in its EXIF data. When you upload a geotagged photo to social media, blogs, or share it online, anyone can extract those precise coordinates and determine exactly where you were when the photo was taken. This is a significant privacy risk, especially for your home address or frequent locations."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Does removing EXIF data reduce image quality?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "No. EXIF data is metadata stored separately from the actual image pixels. Removing it does not affect image quality, visual appearance, or file size. The photo looks identical, only the hidden metadata is removed. SammaPix removes EXIF without re-encoding the image."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do social media sites strip EXIF data?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Most major social media platforms (Facebook, Instagram, Twitter) automatically strip EXIF data from photos you upload for privacy reasons. However, less common platforms may not, and direct photo sharing via email or messaging apps often preserves EXIF. To be safe, remove EXIF yourself before sharing."
                    }
                  }
                ]
              }
            ],
          }),
        }}
      />
    </main>
  );
}
