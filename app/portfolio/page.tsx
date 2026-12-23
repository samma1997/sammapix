import React from "react";
import type { Metadata } from "next";
import { getAllTrips } from "@/lib/destinations";
import { APP_URL } from "@/lib/constants";
import PortfolioView from "@/components/portfolio/PortfolioPage";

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
      name: `${t.destination} ${new Date(t.startDate).getFullYear()}`,
      description: t.excerpt,
      url: `${APP_URL}/about/${t.slug}`,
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

      <PortfolioView />
    </>
  );
}
