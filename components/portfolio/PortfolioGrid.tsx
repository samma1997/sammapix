"use client";

// Portfolio (rebrand 2026, tavola «Portfolio · A · Griglia»): covers three across and, below,
// the card of the trip you are pointing at. The covers are plain links to the trip.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export interface PortfolioTrip {
  slug: string;
  name: string;
  year: number;
  cover: string;
  photos: number;
  dates: string;
  excerpt: string;
}

export default function PortfolioGrid({ trips, photosWord, openLabel }: { trips: PortfolioTrip[]; photosWord: string; openLabel: string }) {
  const [on, setOn] = useState(0);
  const cur = trips[on];
  return (
    <>
      <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-3 md:gap-4">
        {trips.map((t, i) => (
          <li key={t.slug}>
            <Link
              href={`/about/${t.slug}`}
              aria-label={`${t.name}, ${t.photos} ${photosWord}`}
              onMouseEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-paper"
            >
              <Image
                src={t.cover}
                alt={`${t.name} ${t.name.includes(String(t.year)) ? "" : t.year}`.trim()}
                fill
                priority={i < 3}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.32,.72,0,1)] group-hover:scale-[1.03]"
                unoptimized
              />
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-[3px] bg-gradient-to-t from-[rgba(10,10,10,.85)] to-transparent px-3 pb-3 pt-10 text-white md:px-[18px] md:pb-4 md:pt-[50px]">
                <span className="font-display text-[17px] font-bold leading-tight tracking-[-0.02em] md:text-2xl">{t.name}</span>
                <span className="font-mono text-[10px] font-bold uppercase text-lime">{t.photos} {photosWord}</span>
              </span>
              <span className={`absolute left-2.5 top-2.5 hidden h-3.5 w-3.5 md:block ${i === on ? "bg-lime" : "bg-transparent"}`} aria-hidden="true" />
              <span
                className={`pointer-events-none absolute inset-0 hidden rounded-xl md:block ${i === on ? "shadow-[inset_0_0_0_4px_#0A0A0A]" : ""}`}
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 hidden min-h-[132px] items-center justify-between gap-7 rounded-[14px] bg-ink px-[26px] py-[22px] text-white md:flex">
        <div className="flex max-w-[860px] flex-col gap-1.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-lime">
            {cur.dates} · {cur.photos} {photosWord}
          </span>
          <span className="font-display text-[28px] font-bold leading-tight tracking-[-0.03em]">{cur.name}</span>
          <span className="text-[15px] leading-normal text-[#D4D4D4]">{cur.excerpt}</span>
        </div>
        <Link
          href={`/about/${cur.slug}`}
          className="inline-flex h-12 shrink-0 items-center rounded-[10px] bg-lime px-5 text-[15px] font-bold text-ink transition-[transform,background-color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-white active:scale-[.97]"
        >
          {openLabel}
        </Link>
      </div>
    </>
  );
}
