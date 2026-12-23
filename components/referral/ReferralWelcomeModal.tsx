"use client";

import React, { useState, useEffect, useCallback } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Sparkles, X, ArrowRight } from "lucide-react";

// ── Constants ────────────────────────────────────────────────────────────────

const LS_KEY = "referral_welcome_shown";

// ── Component ────────────────────────────────────────────────────────────────

export default function ReferralWelcomeModal() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (status !== "authenticated") return;

    // Check if already shown
    if (localStorage.getItem(LS_KEY)) return;

    // Check if user was referred (ref cookie exists)
    const hasRefCookie = document.cookie.split(";").some((c) => c.trim().startsWith("ref="));
    if (!hasRefCookie) return;

    // Small delay to avoid showing immediately on page load
    const timer = setTimeout(() => {
      setOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, [status]);

  const handleClose = useCallback(() => {
    setOpen(false);
    localStorage.setItem(LS_KEY, "1");
  }, []);

  const handleExplore = useCallback(() => {
    handleClose();
    router.push("/dashboard");
  }, [handleClose, router]);

  return (
    <Dialog.Root open={open} onOpenChange={(v) => { if (!v) handleClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgba(10,10,10,0.5)] backdrop-blur-[4px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-[inset_0_0_0_1.5px_#0A0A0A,0_24px_60px_-20px_rgba(10,10,10,0.45)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200"
          aria-describedby="referral-welcome-desc"
        >
          <Dialog.Close asChild>
            <button
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors hover:bg-lime focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
              aria-label="Close"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </Dialog.Close>

          {/* Sparkle icon */}
          <div className="flex h-12 w-12 items-center justify-center bg-lime text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] mb-4">
            <Sparkles className="h-6 w-6" strokeWidth={1.5} />
          </div>

          <Dialog.Title className="pr-8 font-display text-[22px] font-bold leading-[1.15] tracking-tight text-ink mb-2">
            You&apos;re in, with 50 bonus AI credits
          </Dialog.Title>

          <p
            id="referral-welcome-desc"
            className="text-sm text-grey mb-5 leading-relaxed"
          >
            Welcome to SammaPix! Your referral bonus has been applied. Use AI Rename, Alt Text, Transcribe, and more: 50 operations on us.
          </p>

          <button
            onClick={handleExplore}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-lime hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:opacity-60"
          >
            Explore tools
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
