"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Gift, Users, ArrowRight, Copy, Check, Trophy, Zap } from "lucide-react";
import { APP_URL } from "@/lib/constants";

// ── Types ────────────────────────────────────────────────────────────────────

interface ReferralCardStats {
  totalReferrals: number;
  opsEarned: number;
  conversions: number;
}

interface ReferralLink {
  code: string;
  link: string;
}

// ── Props ────────────────────────────────────────────────────────────────────

interface DashboardReferralCardProps {
  userPlan: string;
}

// ── Main component ───────────────────────────────────────────────────────────

export default function DashboardReferralCard({ userPlan }: DashboardReferralCardProps) {
  const [stats, setStats] = useState<ReferralCardStats | null>(null);
  const [linkData, setLinkData] = useState<ReferralLink | null>(null);
  const [toolUses, setToolUses] = useState(0);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Read tool uses from localStorage
    const uses = parseInt(localStorage.getItem("sammapix_total_tool_uses") ?? "0", 10);
    setToolUses(uses);

    // Fetch referral data
    async function fetchData() {
      try {
        const [statsRes, linkRes] = await Promise.all([
          fetch("/api/referral/stats"),
          fetch("/api/referral/generate"),
        ]);
        if (statsRes.ok) {
          const data = await statsRes.json();
          setStats({
            totalReferrals: data.totalReferrals ?? 0,
            opsEarned: data.opsEarned ?? 0,
            conversions: data.conversions ?? 0,
          });
        } else {
          setStats({ totalReferrals: 0, opsEarned: 0, conversions: 0 });
        }
        if (linkRes.ok) {
          setLinkData(await linkRes.json());
        }
      } catch {
        setStats({ totalReferrals: 0, opsEarned: 0, conversions: 0 });
      }
    }
    fetchData();
  }, []);

  const handleCopy = useCallback(async () => {
    if (!linkData) return;
    await navigator.clipboard.writeText(linkData.link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [linkData]);

  if (!mounted || !stats) return null;

  // State A: < 5 tool uses - don't render
  if (toolUses < 5) return null;

  const totalReferrals = stats.totalReferrals;

  // State D: 5+ referrals - compact achievement badge
  if (totalReferrals >= 5) {
    return (
      <Link
        href="/dashboard/referral"
        className="flex items-center gap-3 px-4 py-3 border border-hair bg-lime/50 rounded-xl hover:bg-lime/50 transition-colors"
      >
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-ink text-white shrink-0">
          <Trophy className="h-4.5 w-4.5" strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-ink">
            {totalReferrals} referrals
          </p>
          <p className="text-xs text-ink">{stats.opsEarned} credits earned</p>
        </div>
        <ArrowRight className="h-4 w-4 text-ink shrink-0" strokeWidth={1.5} />
      </Link>
    );
  }

  // State C: 1-4 referrals - progress card
  if (totalReferrals >= 1) {
    const nextMilestone = 5;
    const progress = (totalReferrals / nextMilestone) * 100;

    return (
      <div className="border border-hair rounded-xl p-4 bg-white">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-ink" strokeWidth={1.5} />
            <p className="text-sm font-medium text-ink">
              {totalReferrals} referral{totalReferrals !== 1 ? "s" : ""}
            </p>
          </div>
          <Link
            href="/dashboard/referral"
            className="text-xs text-ink hover:text-ink transition-colors"
          >
            View all
          </Link>
        </div>

        {/* Progress to next milestone */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-grey/70 mb-1.5">
            <span>{totalReferrals}/{nextMilestone} for free Pro month</span>
            <span>{stats.opsEarned} credits earned</span>
          </div>
          <div className="w-full h-1.5 bg-paper rounded-full overflow-hidden">
            <div
              className="h-full bg-ink rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {linkData && (
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-medium text-ink bg-lime/50 hover:bg-lime/50 rounded-lg transition-colors"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" strokeWidth={2} />
            ) : (
              <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            {copied ? "Link copied!" : "Copy referral link"}
          </button>
        )}
      </div>
    );
  }

  // State B: >= 5 uses, 0 referrals - full invite card
  return (
    <div className="border border-hair rounded-xl p-5 bg-white">
      <div className="flex items-start gap-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-lime/50 shrink-0">
          <Gift className="h-5 w-5 text-ink" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold text-ink mb-0.5">
            Invite friends, earn AI credits
          </h3>
          <p className="text-xs text-grey leading-relaxed">
            Share your link. They get 50 free AI credits, you earn 25 for each signup.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {linkData ? (
          <>
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 flex-1 px-3 py-2 bg-ink hover:bg-[#0A0A0A] text-white text-sm font-medium rounded-lg transition-colors"
            >
              {copied ? (
                <Check className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Copy className="h-4 w-4" strokeWidth={1.5} />
              )}
              {copied ? "Copied!" : "Copy link"}
            </button>
            <Link
              href="/dashboard/referral"
              className="px-3 py-2 border border-hair rounded-lg text-sm text-grey hover:bg-paper transition-colors"
            >
              Details
            </Link>
          </>
        ) : (
          <Link
            href="/dashboard/referral"
            className="flex items-center justify-center gap-2 flex-1 px-3 py-2 bg-ink hover:bg-[#0A0A0A] text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Gift className="h-4 w-4" strokeWidth={1.5} />
            Start inviting
          </Link>
        )}
      </div>
    </div>
  );
}
