"use client";

import { useSession } from "next-auth/react";
import AdUnit from "@/components/ads/AdUnit";
import { AD_SLOTS } from "@/lib/ad-slots";

/**
 * Multiplex ("Related content") ad — a grid of native ad cards. High RPM and
 * non-intrusive, best at the bottom of a page. Anonymous-only (AdUnit gates it).
 *
 * Renders NOTHING until AD_SLOTS.multiplex is set, so we never show a broken /
 * empty grid before the AdSense unit exists. Create the unit in AdSense
 * (Ads → By ad unit → Multiplex), paste its slot into lib/ad-slots.ts, done.
 */
export default function MultiplexAd({ className = "" }: { className?: string }) {
  const { status } = useSession();

  // No multiplex unit configured yet → render nothing.
  if (!AD_SLOTS.multiplex) return null;
  // Only anonymous users see ads (AdUnit also enforces this + prod-only).
  if (status !== "unauthenticated") return null;

  return (
    <div className={`my-10 ${className}`}>
      <p className="text-[10px] uppercase tracking-wide text-[#A3A3A3] dark:text-[#525252] mb-1.5">
        Sponsored
      </p>
      <AdUnit adSlot={AD_SLOTS.multiplex} adFormat="autorelaxed" className="rounded-lg overflow-hidden" />
    </div>
  );
}
