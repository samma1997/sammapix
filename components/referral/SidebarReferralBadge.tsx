"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Gift, Star } from "lucide-react";

interface SidebarReferralBadgeProps {
  className?: string;
}

export default function SidebarReferralBadge({ className }: SidebarReferralBadgeProps) {
  const [referralCount, setReferralCount] = useState<number | null>(null);

  useEffect(() => {
    async function fetchCount() {
      try {
        const res = await fetch("/api/referral/stats");
        if (res.ok) {
          const data = await res.json();
          setReferralCount(data.totalReferrals ?? 0);
        } else {
          setReferralCount(0);
        }
      } catch {
        setReferralCount(0);
      }
    }
    fetchCount();
  }, []);

  if (referralCount === null) return null;

  return (
    <Link
      href="/dashboard/referral"
      className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors duration-150 text-grey hover:bg-paper hover:text-ink ${className ?? ""}`}
    >
      {referralCount > 0 ? (
        <>
          <Star className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.5} />
          <span className="flex-1">{referralCount} referral{referralCount !== 1 ? "s" : ""}</span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-ink bg-lime/50 px-1.5 py-0.5 rounded">
            {referralCount >= 5 ? "PRO" : "NEW"}
          </span>
        </>
      ) : (
        <>
          <Gift className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.5} />
          <span className="flex-1">Invite &amp; earn</span>
        </>
      )}
    </Link>
  );
}
