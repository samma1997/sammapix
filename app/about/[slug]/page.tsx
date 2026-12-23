import React from "react";
import Link from "next/link";
import { Crumbs } from "@/components/seo/SeoParts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllTrips } from "@/lib/destinations";
import { getEnrichedTrip } from "@/lib/portfolio-data";
import { GalleryGrid } from "@/components/portfolio/GalleryGrid";
import { getPhotoBook } from "@/lib/photobooks";
import PhotoBookSection from "@/components/portfolio/PhotoBookSection";

// ---------------------------------------------------------------------------
// Static params
// ---------------------------------------------------------------------------
export const revalidate = 60; // ISR: refresh every 60s

export async function generateStaticParams() {
  return getAllTrips().map((t) => ({ slug: t.slug }));
}

// ---------------------------------------------------------------------------
// Dynamic metadata
// ---------------------------------------------------------------------------
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = await getEnrichedTrip(slug);
  if (!trip) return {};

  const year = new Date(trip.startDate).getFullYear();

  return {
    title: `${trip.destination} ${year}- Travel Photography`,
    description: trip.description.slice(0, 155),
    alternates: {
      canonical: `https://www.sammapix.com/about/${trip.slug}`,
    },
    openGraph: {
      title: `${trip.destination} ${year}- Travel Photography`,
      description: trip.description.slice(0, 155),
      url: `https://www.sammapix.com/about/${trip.slug}`,
      type: "website",
      images: [{ url: trip.coverSrc, width: 1200, height: 630 }],
    },
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);

  const sDay = s.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const eDay = e.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const eYear = e.getFullYear();

  // Stesso anno: "6 Mar – 20 Mar 2025"
  if (s.getFullYear() === e.getFullYear()) {
    return `${sDay} – ${eDay} ${eYear}`;
  }

  // Anni diversi: "25 Mar 2023 – 15 Apr 2024"
  return `${formatDate(start)} – ${formatDate(end)}`;
}

// ---------------------------------------------------------------------------
// Page component (server component)
// ---------------------------------------------------------------------------
export default async function TripPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = await getEnrichedTrip(slug);
  if (!trip) notFound();

  const year = new Date(trip.startDate).getFullYear();
  const book = getPhotoBook(slug);

  // Schema JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${trip.destination} Photography- ${year}`,
    description: trip.description.slice(0, 200),
    url: `https://www.sammapix.com/about/${trip.slug}`,
    author: {
      "@type": "Person",
      name: "Luca Sammarco",
      url: "https://sammapix.com",
    },
    about: {
      "@type": "Place",
      name: trip.destination,
      containedInPlace: {
        "@type": "Country",
        name: trip.country,
      },
    },
    image: trip.photos.map((p) => ({
      "@type": "ImageObject",
      contentUrl: p.src,
      thumbnailUrl: p.srcThumb,
      description: p.description,
      name: p.caption,
      about: {
        "@type": "Place",
        name: p.location,
      },
      dateCreated: p.date,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Header minimal                                                      */}
      {/* ------------------------------------------------------------------ */}
      <header className="mx-auto max-w-6xl px-4 pb-8 pt-8 text-ink sm:px-6 md:pt-12">
        <Crumbs items={[{ label: "Portfolio", href: "/portfolio" }, { label: trip.destination }]} />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="m-0 font-display text-[44px] font-bold leading-none tracking-[-0.05em] md:text-[72px]">{trip.destination}</h1>
          <p className="m-0 font-mono text-[12px] font-bold uppercase tracking-[0.06em]">
            {formatDateRange(trip.startDate, trip.endDate)} · <span className="bg-lime px-1.5 py-0.5">{trip.photos.length} photos</span>
          </p>
        </div>
        <p className="m-0 mt-4 max-w-xl text-[14px] leading-[1.5] text-grey">
          Free for personal use: print it or set it as your wallpaper. © Luca Sammarco · Not for commercial use.
        </p>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Printed photo book — in alto, prima delle foto (solo trip col libro) */}
      {/* ------------------------------------------------------------------ */}
      {book && <PhotoBookSection book={book} />}

      {/* ------------------------------------------------------------------ */}
      {/* Gallery grid- 3 colonne desktop, 2 tablet, 1 mobile              */}
      {/* ------------------------------------------------------------------ */}
      <section
        aria-label={`${trip.destination} travel photographs`}
        className="max-w-6xl mx-auto px-4 sm:px-6 pb-16"
      >
        <GalleryGrid photos={trip.photos} />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Back link                                                           */}
      {/* ------------------------------------------------------------------ */}
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <Link href="/portfolio" className="inline-flex h-11 items-center rounded-[10px] bg-ink px-5 text-[15px] font-bold text-white hover:bg-lime hover:text-ink">
          ← All trips
        </Link>
      </div>
    </>
  );
}
