import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getAllTrips } from "@/lib/destinations";
import { APP_URL } from "@/lib/constants";

// Counted from the data, so the description stays true when a trip is added.
const ALL_TRIPS = getAllTrips();
const PHOTO_TOTAL = ALL_TRIPS.reduce((n, t) => n + t.photoCount, 0);
const PLACES = Array.from(new Set(ALL_TRIPS.map((t) => t.country))).join(", ");
const DESCRIPTION = `Travel photography by Luca Sammarco: ${PHOTO_TOTAL} photographs from ${ALL_TRIPS.length} trips (${PLACES}), with the story of each journey.`;

export const metadata: Metadata = {
  title: "Portfolio - Luca Sammarco Photography",
  description:
    DESCRIPTION,
  alternates: {
    canonical: `${APP_URL}/portfolio`,
    languages: {
      en: `${APP_URL}/portfolio`,
      it: `${APP_URL}/it/portfolio`,
      "x-default": `${APP_URL}/portfolio`,
    },
  },
  openGraph: {
    title: "Portfolio - Luca Sammarco Photography",
    description:
      DESCRIPTION,
    url: `${APP_URL}/portfolio`,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
};

export default function PortfolioPage() {
  const trips = ALL_TRIPS;

  // Schema JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Travel Photography Portfolio - Luca Sammarco",
    description:
      "A curated collection of travel photographs organized by destination, covering Asia and beyond.",
    author: {
      "@type": "Person",
      name: "Luca Sammarco",
      url: "https://sammapix.com",
    },
    hasPart: trips.map((t) => ({
      "@type": "ImageGallery",
      name: `${t.destination}- ${new Date(t.startDate).getFullYear()}`,
      description: t.excerpt,
      url: `https://sammapix.com/portfolio/${t.slug}`,
      about: {
        "@type": "Place",
        name: t.destination,
        containedInPlace: {
          "@type": "Country",
          name: t.country,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-[1200px] bg-white px-4 pb-16 pt-8 text-ink md:px-14 md:pt-14">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Travel photography · Luca Sammarco</p>
            <h1 className="m-0 mt-3 font-display text-[44px] font-bold leading-none tracking-[-0.05em] md:text-[72px]">Portfolio</h1>
          </div>
          <p className="m-0 font-mono text-[12px] font-bold uppercase tracking-[0.06em]">
            <span className="bg-lime px-1.5 py-0.5">{trips.length} trips</span> · {PHOTO_TOTAL} photos
          </p>
        </header>

        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-4">
          {trips.map((trip) => (
            <TripCard key={trip.slug} trip={trip} />
          ))}
        </div>
      </main>
    </>
  );
}

// -----------------------------------------------------------------------------
// TripCard- solo foto di copertina con testo sovrapposto
// -----------------------------------------------------------------------------
interface TripCardProps {
  trip: {
    slug: string;
    destination: string;
    startDate: string;
    coverSrc: string;
    photoCount: number;
  };
}

function TripCard({ trip }: TripCardProps) {
  const year = new Date(trip.startDate).getFullYear();

  return (
    <Link href={`/about/${trip.slug}`} aria-label={`${trip.destination}, ${year}, ${trip.photoCount} photos`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-paper shadow-[0_0_0_1.5px_#0A0A0A]">
        <Image
          src={trip.coverSrc}
          alt={`${trip.destination} travel photography ${year}`}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.32,.72,0,1)] group-hover:scale-[1.03]"
          unoptimized
        />
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <p className="m-0 text-[15px] font-bold leading-tight md:text-[17px]">{trip.destination}</p>
        <p className="m-0 shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">{trip.photoCount} photos</p>
      </div>
    </Link>
  );
}
