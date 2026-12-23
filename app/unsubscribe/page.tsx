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

  const done = status === "done";
  const failed = status === "error";

  return (
    <main className="bg-white px-4 pb-12 pt-6 md:px-14 md:pb-24 md:pt-14">
      <div className={`flex flex-col gap-[22px] rounded-3xl p-6 transition-colors duration-300 md:p-16 ${done ? "bg-lime text-ink shadow-[inset_0_0_0_2px_#0A0A0A]" : "bg-ink text-white"}`} aria-live="polite">
        <span aria-hidden="true" className={`grid h-16 w-16 place-items-center rounded-[14px] font-mono text-[30px] font-bold text-ink shadow-[inset_0_0_0_2px_#0A0A0A] ${done ? "bg-lime" : failed ? "bg-white" : "bg-paper"}`}>
          {done ? "✓" : failed ? "!" : "@"}
        </span>
        <h1 className="m-0 font-display text-[44px] font-bold leading-none tracking-[-0.05em] text-inherit md:text-[88px]">
          {done ? "You’re unsubscribed." : failed ? "That didn’t work." : "Unsubscribe"}
        </h1>
        <p className={`m-0 max-w-[600px] text-[16px] leading-[1.55] md:text-[18px] ${done ? "" : "text-[#A3A3A3]"}`}>
          {done
            ? "You won’t get marketing emails from SammaPix anymore."
            : failed
              ? "Nothing changed yet. Try again, or write to support@sammapix.com."
              : "Enter your email to stop SammaPix marketing emails. You will still get essential account notifications."}
        </p>
        {done ? (
          <Link href="/" className="self-start text-[15px] font-bold underline underline-offset-4">Back to SammaPix →</Link>
        ) : (
          <form onSubmit={handleUnsubscribe} className="flex max-w-[620px] flex-col gap-2.5 md:flex-row">
            <label htmlFor="unsub-email" className="sr-only">Your email</label>
            <input
              id="unsub-email"
              type="email"
              required
              autoComplete="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 w-full min-w-0 shrink-0 rounded-xl md:w-auto md:flex-1 md:shrink bg-white px-4 text-[16px] text-ink outline-none placeholder:text-[#767676] focus:shadow-[0_0_0_3px_#CCFF4D]"
            />
            <button type="submit" disabled={status === "loading"} className="h-14 rounded-xl bg-lime px-[26px] text-[16px] font-bold text-ink transition-[background-color,transform] duration-150 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-white active:scale-[.98] disabled:opacity-60">
              {status === "loading" ? "One moment…" : "Unsubscribe"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
