"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { UserSession } from "@/types/user";

const LIMIT_HITS_KEY = "sammapix-limit-hits";
const DISMISSED_KEY = "sammapix-trial-prompt-dismissed";
const HITS_THRESHOLD = 3;
const DISMISS_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// ── Helpers ───────────────────────────────────────────────────────────────────

function getLimitHits(): number {
  try {
    return parseInt(localStorage.getItem(LIMIT_HITS_KEY) ?? "0", 10) || 0;
  } catch {
    return 0;
  }
}

function isDismissed(): boolean {
  try {
    const raw = localStorage.getItem(DISMISSED_KEY);
    if (!raw) return false;
    const ts = parseInt(raw, 10);
    return !isNaN(ts) && Date.now() - ts < DISMISS_DURATION_MS;
  } catch {
    return false;
  }
}

// ── Public API- call this wherever a limit is hit ────────────────────────────

export function recordLimitHit(): void {
  try {
    const current = getLimitHits();
    localStorage.setItem(LIMIT_HITS_KEY, String(current + 1));
    // Dispatch a custom event so the component can react without a re-render loop
    window.dispatchEvent(new Event("sammapix:limit-hit"));
  } catch {
    // ignore
  }
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function SmartTrialPrompt() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const checkShouldShow = useCallback(() => {
    // Never show inside the dashboard
    if (pathname.startsWith("/dashboard")) return;
    if (status !== "authenticated") return;
    const typedSession = session as UserSession | null;
    if (typedSession?.user?.plan !== "free") return;
    if (isDismissed()) return;
    if (getLimitHits() >= HITS_THRESHOLD) {
      setOpen(true);
    }
  }, [status, session, pathname]);

  useEffect(() => {
    checkShouldShow();
  }, [checkShouldShow]);

  // Also re-check whenever a limit-hit event fires
  useEffect(() => {
    window.addEventListener("sammapix:limit-hit", checkShouldShow);
    return () => window.removeEventListener("sammapix:limit-hit", checkShouldShow);
  }, [checkShouldShow]);

  function dismiss() {
    setOpen(false);
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {
      // ignore
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(v) => { if (!v) dismiss(); }}>
      <Dialog.Portal>
        {/* Overlay */}
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgba(10,10,10,0.5)] backdrop-blur-[4px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        {/* Content */}
        <Dialog.Content
          className={[
            "fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-[400px] -translate-x-1/2 -translate-y-1/2",
            "rounded-2xl bg-white p-6 shadow-[inset_0_0_0_1.5px_#0A0A0A,0_24px_60px_-20px_rgba(10,10,10,0.45)]",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
            "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
            "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
            "duration-200",
          ].join(" ")}
          aria-describedby="trial-prompt-description"
        >
          {/* Close button */}
          <Dialog.Close asChild>
            <button
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors hover:bg-lime focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
              aria-label="Close"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </Dialog.Close>

          {/* Headline */}
          <Dialog.Title className="pr-8 font-display text-[22px] font-bold leading-[1.15] tracking-tight text-ink mb-2">
            You&apos;re hitting your limits
          </Dialog.Title>

          {/* Body */}
          <p
            id="trial-prompt-description"
            className="text-sm text-grey mb-6 leading-relaxed"
          >
            You&apos;ve used all your free AI renames {HITS_THRESHOLD} times this week. Pro gives
            you 200 AI credits a day.
          </p>

          {/* Primary CTA */}
          <Link href="/pricing" onClick={dismiss}>
            <span className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-lime hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:opacity-60 mb-3">
              Try Pro free
            </span>
          </Link>

          {/* Fine print */}
          <p className="text-center font-mono text-[11px] text-grey mb-2">
            7-day free trial &middot; Cancel anytime
          </p>

          {/* Secondary CTA */}
          <div className="flex justify-center">
            <button
              onClick={dismiss}
              className="min-h-[40px] px-4 text-sm text-ink underline underline-offset-2 hover:no-underline"
            >
              Maybe later
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
