import React from "react";
import type { Metadata } from "next";
import { getAllTrips } from "@/lib/destinations";
import { APP_URL } from "@/lib/constants";
import PortfolioView from "@/components/portfolio/PortfolioPage";

const EN_URL = `${APP_URL}/portfolio`;
const IT_URL = `${APP_URL}/it/portfolio`;

export const metadata: Metadata = {
  title: "Portfolio - Fotografia di Luca Sammarco",
  description:
    "Portfolio fotografico organizzato per destinazione di viaggio. Fotografie di viaggio curate da Sri Lanka, Bali, Giappone e altri paesi, con una storia per ogni viaggio.",
  alternates: {
    canonical: IT_URL,
    languages: { en: EN_URL, it: IT_URL, "x-default": EN_URL },
  },
  openGraph: {
    title: "Portfolio - Fotografia di Luca Sammarco",
    description:
      "Portfolio fotografico organizzato per destinazione di viaggio. Fotografie di viaggio curate da tutto il mondo.",
    url: IT_URL,
    type: "website",
    locale: "it_IT",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SammaPix" }],
  },
};

export default function PortfolioItPage() {
  const trips = getAllTrips();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Portfolio di fotografia di viaggio - Luca Sammarco",
    description:
      "Una raccolta curata di fotografie di viaggio organizzate per destinazione, tra Asia e non solo.",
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
        containedInPlace: { "@type": "Country", name: t.country },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PortfolioView lang="it" />
    </>
  );
}
