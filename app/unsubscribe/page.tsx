"use client";

import { useState } from "react";
import Link from "next/link";

export default function UnsubscribePage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      if (res.ok) {
        setStatus("done");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="flex min-h-[calc(100svh-64px)] items-center justify-center bg-paper px-4 py-16 text-ink">
      <div className="w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-8">
        <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">Emails · SammaPix</p>
        {status === "done" ? (
          <>
            <h1 className="m-0 mt-3 font-display text-[34px] font-bold leading-none tracking-[-0.05em]">
              <span className="bg-lime px-1.5">Unsubscribed</span>
            </h1>
            <p className="m-0 mt-4 text-[15px] leading-[1.5] text-grey">
              You have been removed from our mailing list. You will no longer receive marketing emails from SammaPix.
            </p>
            <Link href="/" className="mt-6 inline-flex h-10 items-center rounded-lg bg-ink px-4 text-sm font-bold text-white hover:bg-lime hover:text-ink">
              Back to SammaPix →
            </Link>
          </>
        ) : (
          <>
            <h1 className="m-0 mt-3 font-display text-[34px] font-bold leading-none tracking-[-0.05em]">Unsubscribe</h1>
            <p className="m-0 mt-4 text-[15px] leading-[1.5] text-grey">
              Enter your email to unsubscribe from SammaPix marketing emails. You will still receive essential account notifications.
            </p>
            <form onSubmit={handleUnsubscribe} className="mt-6 flex flex-col gap-3">
              <label htmlFor="unsub-email" className="font-mono text-[10px] font-bold uppercase tracking-[0.06em]">Your email</label>
              <input
                id="unsub-email"
                type="email"
                required
                autoComplete="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-lg bg-white px-3 text-[15px] text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] outline-none placeholder:text-grey/70 focus:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_3px_#CCFF4D]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="h-11 w-full rounded-lg bg-ink text-sm font-bold text-white transition-colors duration-150 hover:bg-lime hover:text-ink disabled:opacity-50"
              >
                {status === "loading" ? "Unsubscribing…" : "Unsubscribe"}
              </button>
              {status === "error" && (
                <p role="alert" className="m-0 rounded-lg bg-paper p-3 text-sm shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  Something went wrong. Please try again or email support@sammapix.com.
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </main>
  );
}
