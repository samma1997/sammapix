"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useFoundingStatus } from "@/lib/hooks/useFoundingStatus";

// Sticky-on-top banner shown to free users when the Founding coupon is still
// active. The whole point: never let an opportunity to upgrade go unnoticed —
// previously the only Founding mention lived on /dashboard/upgrade, which most
// users never visited until they clicked an external CTA.
const DISMISS_KEY = "sp-founding-banner-dismissed-at";
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

interface FoundingBannerProps {
  isPro: boolean;
}

export default function FoundingBanner({ isPro }: FoundingBannerProps) {
  const founding = useFoundingStatus();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (isPro) return;
    try {
      const last = Number(localStorage.getItem(DISMISS_KEY) ?? "0");
      setDismissed(Date.now() - last < DISMISS_COOLDOWN_MS);
    } catch {
      setDismissed(false);
    }
  }, [isPro]);

  if (isPro) return null;
  if (dismissed) return null;
  if (!founding?.active) return null;
  if (founding.spotsLeft <= 0) return null;

  const percentOff = founding.percentOff || 0;
  const monthlyPrice = percentOff > 0
    ? (9 * (1 - percentOff / 100)).toFixed(percentOff % 2 === 0 ? 0 : 2)
    : "9";

  const handleDismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* private mode quota — ignore */
    }
    setDismissed(true);
  };

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-ink px-5 py-4 text-white sm:flex-row sm:items-center sm:gap-5">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime">
          Founding price · {founding.spotsLeft} of {founding.totalSpots} left
        </span>
        <p className="m-0 text-[15px] font-bold">
          Pro at ${monthlyPrice} a month, for as long as you stay.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <Link href="/dashboard/upgrade" className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-xl bg-lime px-5 text-sm font-bold text-ink transition-colors duration-200 hover:bg-white">
          Get this price
        </Link>
        <button type="button" onClick={handleDismiss} className="text-[13px] text-[#A3A3A3] underline underline-offset-4 hover:text-white">Not now</button>
      </div>
    </div>
  );
}
