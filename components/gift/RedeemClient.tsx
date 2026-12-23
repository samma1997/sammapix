"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Logo } from "@/components/brand/Brand";

type RedeemState = "loading" | "invalid" | "ready" | "redeeming" | "success";

interface GiftInfo {
  senderName: string;
  months: number;
  message?: string;
}

export default function RedeemClient({ code }: { code: string }) {
  const { data: session, status: sessionStatus } = useSession();
  const [state, setState] = useState<RedeemState>("loading");
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [giftInfo, setGiftInfo] = useState<GiftInfo | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const checkGift = useCallback(async () => {
    try {
      const res = await fetch(`/api/gift/check?code=${encodeURIComponent(code)}`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(
          data.error || "This gift code is invalid or has already been redeemed."
        );
        setState("invalid");
        return;
      }
      // Il server risponde { data: { valid, redeemed, senderName, ... } }
      const { data } = await res.json();
      if (!data?.valid || data.redeemed) {
        setErrorMessage(data?.redeemed ? "This gift has already been used." : "We can’t find this gift. Check that the link is complete.");
        setState("invalid");
        return;
      }
      setGiftInfo({
        senderName: data.senderName,
        months: data.months,
        message: data.message,
      });
      setState("ready");
    } catch {
      setErrorMessage("Something went wrong. Please try again later.");
      setState("invalid");
    }
  }, [code]);

  useEffect(() => {
    checkGift();
  }, [checkGift]);

  const handleRedeem = async () => {
    setIsRedeeming(true);
    try {
      const res = await fetch("/api/gift/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || "Failed to redeem gift. Please try again.");
        setIsRedeeming(false);
        setState("invalid");
        return;
      }
      setIsRedeeming(false);
      setState("success");
    } catch {
      setErrorMessage("Something went wrong. Please try again later.");
      setIsRedeeming(false);
      setState("invalid");
    }
  };

  const wrap = "mx-auto flex min-h-[60vh] w-full max-w-[560px] flex-col justify-center gap-6 px-4 py-12 text-ink";
  const btn = "inline-flex h-[52px] items-center justify-center rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[.97] disabled:opacity-50";
  const title = "m-0 font-display text-[34px] font-bold leading-none tracking-[-0.05em] md:text-[48px]";
  const long = (m: number) => (m === 12 ? "1 year" : `${m} month${m > 1 ? "s" : ""}`);

  if (state === "invalid") {
    return (
      <div className={wrap} role="alert">
        <h1 className={title}>This gift doesn’t open.</h1>
        <p className="m-0 text-base text-grey">{errorMessage}</p>
        <Link href="/" className={`${btn} self-start bg-ink text-white hover:bg-lime hover:text-ink`}>Go to SammaPix</Link>
      </div>
    );
  }

  if (!giftInfo) {
    return <div className={wrap}><p role="status" className="m-0 text-base text-grey">Opening your gift…</p></div>;
  }

  if (state === "success") {
    return (
      <div className={wrap}>
        <h1 className={title}>Done. You have Pro.</h1>
        <p className="m-0 text-base text-grey">{long(giftInfo.months)} of SammaPix Pro, from {giftInfo.senderName}.</p>
        <Link href="/dashboard" className={`${btn} self-start bg-lime text-ink shadow-[inset_0_0_0_2px_#0A0A0A] hover:bg-ink hover:text-lime`}>Open your dashboard</Link>
      </div>
    );
  }

  return (
    <div className={wrap}>
      <h1 className={title}>You got a gift.</h1>
      <div className="flex flex-col gap-5 rounded-[20px] bg-ink p-6 text-white md:p-[30px]">
        <div className="flex items-center gap-2.5"><Logo size={22} /><span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime">Gift</span></div>
        <span className="break-words text-[15px] text-[#A3A3A3]">From {giftInfo.senderName}</span>
        <span className="font-display text-[48px] font-bold leading-[.95] tracking-[-0.05em] md:text-[56px]">{long(giftInfo.months)}<br /><span className="text-lime">of Pro</span></span>
        {giftInfo.message && <p className="m-0 whitespace-pre-wrap break-words border-t border-[#333] pt-4 text-[15px] leading-normal">{giftInfo.message}</p>}
      </div>
      {sessionStatus === "authenticated" && session ? (
        <>
          <button type="button" onClick={handleRedeem} disabled={isRedeeming} className={`${btn} bg-lime text-ink shadow-[inset_0_0_0_2px_#0A0A0A] hover:bg-ink hover:text-lime`}>{isRedeeming ? "Opening…" : "Use your gift"}</button>
          <p className="m-0 text-center text-sm text-grey">Pro goes to {session.user?.email}</p>
        </>
      ) : (
        <>
          <Link href={`/auth/signin?callbackUrl=/gift/redeem/${encodeURIComponent(code)}`} className={`${btn} bg-lime text-ink shadow-[inset_0_0_0_2px_#0A0A0A] hover:bg-ink hover:text-lime`}>Sign in to use it</Link>
          <p className="m-0 text-center text-sm text-grey">A free account is enough. No card needed.</p>
        </>
      )}
    </div>
  );
}
