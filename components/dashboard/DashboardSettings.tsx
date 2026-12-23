"use client";

import React, { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import {
  User,
  Crown,
  CreditCard,
  LogOut,
  ArrowRight,
  Shield,
  Palette,
  BarChart2,
  Coins,
} from "lucide-react";
import type { Persona } from "@/types/persona";

const LS_PERSONA_KEY = "sammapix-persona";

// ─── UsageBar sub-component ───────────────────────────────────────────────────

function UsageBar({
  label,
  used,
  max,
  unlimited,
}: {
  label: string;
  used: number;
  max: number;
  unlimited: boolean;
}) {
  const pct = unlimited ? 0 : Math.min(100, (used / max) * 100);
  const isAtLimit = !unlimited && used >= max;

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-grey">{label}</span>
        {unlimited ? (
          <span className="text-xs text-ink font-medium">Unlimited</span>
        ) : (
          <span
            className={`text-xs font-medium ${
              isAtLimit ? "text-[#DC2626]" : "text-grey"
            }`}
          >
            {used}/{max}
          </span>
        )}
      </div>
      {!unlimited && (
        <div className="h-1.5 bg-paper rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isAtLimit ? "bg-[#DC2626]" : "bg-ink"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
    </div>
  );
}

const PERSONA_LABELS: Record<Persona, string> = {
  photographer: "Photographer",
  blogger: "Blogger / Content Creator",
  ecommerce: "E-commerce Seller",
  developer: "Developer",
  social: "Social Media Manager",
};

interface DashboardSettingsProps {
  userName: string | null;
  userEmail: string | null;
  userImage: string | null;
  userPlan: string;
}

export default function DashboardSettings({
  userName,
  userEmail,
  userImage,
  userPlan,
}: DashboardSettingsProps) {
  const isPro = userPlan === "pro";

  const [persona, setPersona] = useState<Persona | "skipped" | null>(null);
  const [portalLoading, setPortalLoading] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);
  const [aiUsage, setAiUsage] = useState<{ used: number; limit: number } | null>(null);
  const [creditBalance, setCreditBalance] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedPersona = localStorage.getItem(LS_PERSONA_KEY) as Persona | "skipped" | null;
    setPersona(storedPersona);

    // Fetch real AI usage from Redis-backed endpoint
    fetch("/api/ai/usage", { credentials: "include" })
      .then((r) => r.json())
      .then((data: { used?: number; limit?: number }) => {
        setAiUsage({ used: data.used ?? 0, limit: data.limit ?? 10 });
      })
      .catch(() => setAiUsage({ used: 0, limit: 10 }));

    fetch("/api/credits/balance")
      .then((r) => r.json())
      .then((data: { credits?: number }) => {
        setCreditBalance(data.credits ?? 0);
      })
      .catch(() => setCreditBalance(0));
  }, []);

  const [showPersonaSelect, setShowPersonaSelect] = useState(false);

  const handleClearPersona = () => {
    setShowPersonaSelect(true);
  };

  const handleSelectPersona = (p: Persona) => {
    localStorage.setItem(LS_PERSONA_KEY, p);
    setPersona(p);
    setShowPersonaSelect(false);
  };



  const handleOpenPortal = async () => {
    setPortalLoading(true);
    setPortalError(null);
    try {
      const res = await fetch("/api/billing/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setPortalError(data.error ?? "Could not open billing portal.");
      }
    } catch {
      setPortalError("Network error. Please try again.");
    } finally {
      setPortalLoading(false);
    }
  };

  // Detect provider from email domain heuristic is unreliable;
  // we show "Google" / "GitHub" based on the image URL instead.
  const isGithubUser =
    userImage?.includes("avatars.githubusercontent.com") ?? false;
  const providerLabel = isGithubUser ? "GitHub" : "Google";

  const personaLabel =
    persona && persona !== "skipped"
      ? PERSONA_LABELS[persona as Persona] ?? persona
      : null;


  return (
    <div className="py-10 px-4 sm:px-8">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-display text-xl font-semibold text-ink tracking-tight">
            Settings
          </h1>
          <p className="text-sm text-grey mt-0.5">
            Manage your profile, subscription and preferences.
          </p>
        </div>

        {/* ── Section 1: Profile ─────────────────────────────────── */}
        <section className="border border-hair rounded-md bg-white">
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-hair">
            <User className="h-4 w-4 text-grey" strokeWidth={1.5} />
            <h2 className="font-display text-sm font-semibold text-ink">
              Profile
            </h2>
          </div>

          <div className="px-5 py-4 space-y-4">
            {/* Avatar + name */}
            <div className="flex items-center gap-4">
              {userImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={userImage}
                  alt={userName ?? ""}
                  className="h-12 w-12 rounded-full border border-hair shrink-0"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-paper border border-hair flex items-center justify-center shrink-0">
                  <User className="h-5 w-5 text-grey" strokeWidth={1.5} />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink truncate">
                  {userName ?? " - "}
                </p>
                <p className="text-xs text-grey truncate">{userEmail ?? " - "}</p>
              </div>
              <div
                className={[
                  "flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold shrink-0",
                  isPro
                    ? "bg-ink text-white"
                    : "bg-paper text-grey border border-hair",
                ].join(" ")}
              >
                {isPro && <Crown className="h-3 w-3" />}
                {isPro ? "Pro" : "Free"}
              </div>
            </div>

            {/* Meta rows */}
            <div className="divide-y divide-hair">
              <Row label="Signed in with" value={providerLabel} />
              <Row label="Email" value={userEmail ?? " - "} />
            </div>
          </div>
        </section>

        {/* ── Section 2: Subscription ────────────────────────────── */}
        <section className="border border-hair rounded-md bg-white">
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-hair">
            <CreditCard className="h-4 w-4 text-grey" strokeWidth={1.5} />
            <h2 className="font-display text-sm font-semibold text-ink">
              Subscription
            </h2>
          </div>

          <div className="px-5 py-4 space-y-4">
            {isPro ? (
              <>
                <div className="divide-y divide-hair">
                  <Row label="Current plan" value="Pro" />
                  <Row label="Status" value="Active" />
                  <Row label="Billing" value="Managed via Stripe" />
                </div>

                {portalError && (
                  <p className="text-xs text-[#DC2626]">{portalError}</p>
                )}

                <button
                  onClick={handleOpenPortal}
                  disabled={portalLoading}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-hair rounded-md text-sm font-medium text-grey bg-white hover:bg-paper transition-colors disabled:opacity-60"
                >
                  {portalLoading ? (
                    <div className="h-4 w-4 rounded-full border-2 border-ink border-t-transparent animate-spin" />
                  ) : (
                    <CreditCard className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  Manage subscription
                </button>

                <p className="text-[11px] text-grey/70">
                  Cancel anytime- you keep Pro access until the end of the billing period.
                </p>
              </>
            ) : (
              <>
                <div className="divide-y divide-hair">
                  <Row label="Current plan" value="Free" />
                  <Row label="AI Renames" value="10 / day" />
                  <Row label="Batch limit" value="20 files" />
                </div>

                <Link
                  href="/dashboard/upgrade"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-ink text-white text-sm font-medium rounded-md hover:bg-ink/85 transition-colors"
                >
                  <Crown className="h-4 w-4" strokeWidth={1.5} />
                  Upgrade to Pro- $9/mo
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </>
            )}
          </div>
        </section>

        {/* ── Section 3: Usage ───────────────────────────────────── */}
        <section className="border border-hair rounded-md bg-white">
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-hair">
            <BarChart2 className="h-4 w-4 text-grey" strokeWidth={1.5} />
            <h2 className="font-display text-sm font-semibold text-ink">
              Usage today
            </h2>
          </div>

          <div className="px-5 py-4 space-y-4">
            {aiUsage === null ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-ink border-t-transparent animate-spin" />
                <span className="text-xs text-grey/70">Loading usage...</span>
              </div>
            ) : (
              <UsageBar label="AI Usage" used={aiUsage.used} max={aiUsage.limit} unlimited={isPro} />
            )}

            {/* Credit balance row */}
            <div className="pt-1 border-t border-hair">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Coins className="h-3.5 w-3.5 text-grey/70" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-grey">Credits</span>
                </div>
                {creditBalance === null ? (
                  <span className="text-xs text-grey/70">…</span>
                ) : creditBalance === 0 ? (
                  <Link
                    href="/dashboard/credits"
                    className="text-xs text-ink hover:underline underline-offset-2"
                  >
                    Buy credits
                  </Link>
                ) : (
                  <Link
                    href="/dashboard/credits"
                    className="text-xs font-medium text-grey hover:text-ink transition-colors"
                  >
                    {creditBalance.toLocaleString()} remaining
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 5: Persona / Preferences ──────────────────── */}
        <section className="border border-hair rounded-md bg-white">
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-hair">
            <Palette className="h-4 w-4 text-grey" strokeWidth={1.5} />
            <h2 className="font-display text-sm font-semibold text-ink">
              Preferences
            </h2>
          </div>

          <div className="px-5 py-4 space-y-4">
            {/* Role */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-grey">Role</span>
                <button
                  onClick={handleClearPersona}
                  className="text-xs text-ink hover:underline"
                >
                  {showPersonaSelect ? "Cancel" : "Change"}
                </button>
              </div>
              {showPersonaSelect ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(Object.entries(PERSONA_LABELS) as [Persona, string][]).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => handleSelectPersona(key)}
                      className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors text-left ${
                        persona === key
                          ? "border-ink bg-lime/50 text-ink"
                          : "border-hair text-grey hover:bg-paper"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-ink">
                  {personaLabel ?? "Not set"}
                </p>
              )}
            </div>

          </div>
        </section>

        {/* ── Section 4: Data & Privacy ──────────────────────────── */}
        <section className="border border-hair rounded-md bg-white">
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-hair">
            <Shield className="h-4 w-4 text-grey" strokeWidth={1.5} />
            <h2 className="font-display text-sm font-semibold text-ink">
              Data &amp; Privacy
            </h2>
          </div>

          <div className="px-5 py-4 space-y-3">
            <PrivacyItem
              icon="lock"
              text="Your images never leave your browser. All processing is done locally."
            />
            <PrivacyItem
              icon="ai"
              text="AI Rename sends thumbnails to Google Gemini for analysis. No images are stored."
            />

            <div className="pt-2 border-t border-hair">
              <p className="text-xs text-grey">
                To delete your account, contact{" "}
                <a
                  href="mailto:support@sammapix.com"
                  className="text-grey underline underline-offset-2 hover:text-ink transition-colors"
                >
                  support@sammapix.com
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* ── Section 6: Sign Out ────────────────────────────────── */}
        <section className="border border-hair rounded-md bg-white">
          <div className="px-5 py-4">
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-2 text-sm text-grey hover:text-[#DC2626] transition-colors"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.5} />
              Sign out
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ── Sub-components ───────────────────────────────────────────── */

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 gap-4">
      <span className="text-xs text-grey shrink-0">{label}</span>
      <span className="text-xs text-ink text-right truncate">
        {value}
      </span>
    </div>
  );
}

function PrivacyItem({ icon, text }: { icon: "lock" | "ai"; text: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="h-5 w-5 rounded bg-paper border border-hair flex items-center justify-center shrink-0 mt-0.5">
        {icon === "lock" ? (
          <svg
            width="10"
            height="10"
            viewBox="0 0 12 12"
            fill="none"
            className="text-grey"
          >
            <rect
              x="2"
              y="5"
              width="8"
              height="6"
              rx="1"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M4 5V3.5a2 2 0 0 1 4 0V5"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        ) : (
          <svg
            width="10"
            height="10"
            viewBox="0 0 12 12"
            fill="none"
            className="text-grey"
          >
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.2" />
            <path
              d="M6 4v2.5l1.5 1"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
      <p className="text-xs text-grey leading-relaxed">{text}</p>
    </div>
  );
}
