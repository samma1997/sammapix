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

const PRO_ROWS = [
  ["AI credits a day", "10", "200"],
  ["Files at once", "50", "500"],
  ["File size", "20 MB", "50 MB"],
  ["Node Studio steps", "3", "No limit"],
  ["API free units a day", "25", "500"],
];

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

  const btn = "inline-flex h-[60px] w-full items-center justify-center rounded-xl bg-lime px-7 text-[17px] font-bold text-ink shadow-[inset_0_0_0_2px_#0A0A0A] transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-ink hover:text-lime active:scale-[.98] disabled:opacity-50";
  const long = (m: number) => `${m} month${m > 1 ? "s" : ""}`;
  const signedIn = sessionStatus === "authenticated" && !!session;
  const opening = state !== "invalid" && !giftInfo;

  const heading = opening ? "Opening your gift…" : state === "invalid" ? "This gift code doesn’t work." : state === "success" ? "Your Pro is on." : "You got a gift.";

  return (
    <main className="bg-white text-ink">
      <section className="grid gap-[18px] px-4 pb-8 pt-6 md:px-14 md:py-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-14" aria-live="polite">
        <div className="flex flex-col gap-3 lg:order-2 lg:gap-[22px]">
          <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">SammaPix gift</p>
          <h1 className="m-0 font-display text-[38px] font-bold leading-[.95] tracking-[-0.055em] md:text-[64px] xl:text-[76px]">{heading}</h1>
          <div className="hidden lg:block">{action()}</div>
        </div>

        <div className="lg:order-1">
          {state === "invalid" ? (
            <div role="alert" className="flex flex-col gap-2.5 rounded-[20px] p-[22px] shadow-[inset_0_0_0_2px_#0A0A0A] md:p-[34px]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Gift code not valid</span>
              <span className="font-display text-[24px] font-bold leading-[1.15] tracking-[-0.03em] md:text-[34px]">{errorMessage}</span>
            </div>
          ) : (
            <div className="flex flex-col gap-4 rounded-[20px] bg-ink p-[22px] text-white md:gap-[22px] md:p-[34px]">
              <div className="flex items-center gap-2"><Logo size={22} /><span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime">Gift</span></div>
              <span className="break-words text-[15px] text-[#A3A3A3]">{giftInfo ? <>A gift from <b className="text-white">{giftInfo.senderName}</b></> : "One moment"}</span>
              <span className="font-display text-[44px] font-bold leading-[.95] tracking-[-0.05em] md:text-[60px]">{giftInfo ? long(giftInfo.months) : "Months"}<br /><span className="text-lime">of Pro</span></span>
              {giftInfo?.message && <p className="m-0 whitespace-pre-wrap break-words border-t border-[#333] pt-3.5 text-[16px] leading-[1.5] text-[#E5E5E5] md:text-[19px]">“{giftInfo.message}”</p>}
            </div>
          )}
        </div>

        <div className="lg:hidden">{action()}</div>
      </section>

      <section className="flex flex-col gap-5 px-4 py-10 md:gap-7 md:px-14 md:py-[72px]" aria-labelledby="pro-gives">
        <h2 id="pro-gives" className="m-0 font-display text-[28px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">What Pro gives you</h2>
        <div className="overflow-hidden rounded-[14px] shadow-[inset_0_0_0_1.5px_#0A0A0A]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-ink font-mono text-[11px] uppercase tracking-[0.06em]">
                <th scope="col" className="w-[44%] px-3.5 py-3 md:px-[18px]"><span className="sr-only">What</span></th>
                <th scope="col" className="px-3.5 py-3 font-bold text-[#A3A3A3] md:px-[18px]">Free</th>
                <th scope="col" className="px-3.5 py-3 font-bold text-lime md:px-[18px]">Pro</th>
              </tr>
            </thead>
            <tbody>
              {PRO_ROWS.map(([what, free, pro]) => (
                <tr key={what} className="border-t border-ink first:border-t-0">
                  <th scope="row" className="px-3.5 py-3.5 text-[15px] font-normal md:px-[18px] md:py-4">{what}</th>
                  <td className="px-3.5 text-[15px] text-grey md:px-[18px] md:text-[16px]">{free}</td>
                  <td className="px-3.5 font-display text-[17px] font-bold md:px-[18px] md:text-[20px]">{pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 text-[13px] text-grey">Every tool works on Free too.</p>
      </section>

      <section className="flex flex-col gap-5 bg-paper px-4 py-10 md:gap-7 md:px-14 md:py-[72px]" aria-labelledby="good">
        <h2 id="good" className="m-0 font-display text-[28px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">Good to know</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["No card needed", "You only sign in. Pro turns on for the months in your gift."],
            ["Valid for a year", "The code works for one year from the day it was bought."],
            ["Want to give one?", "From your account: 1 month $9 or 1 year $65, paid once."],
          ].map(([h, t]) => (
            <div key={h} className="flex flex-col gap-1.5 border-t-2 border-ink pt-3.5">
              <h3 className="m-0 font-display text-[20px] font-bold md:text-[22px]">{h}</h3>
              <p className="m-0 text-[15px] leading-[1.5] text-grey">{t}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );

  function action() {
    if (opening) return null;
    let msg: string;
    let sub = "";
    let control: React.ReactNode;
    if (state === "invalid") {
      msg = "Ask the person who sent it to check the link.";
      control = <Link href="/" className={btn}>Go to homepage</Link>;
    } else if (state === "success") {
      msg = `Gift redeemed! You now have ${long(giftInfo!.months)} of SammaPix Pro.`;
      control = <Link href="/dashboard" className={btn}>Go to dashboard</Link>;
    } else if (signedIn) {
      msg = `Signed in as ${session?.user?.email}`;
      control = <button type="button" onClick={handleRedeem} disabled={isRedeeming} className={btn}>{isRedeeming ? "Opening…" : "Redeem your gift"}</button>;
    } else {
      msg = "Sign in to your account to redeem this gift.";
      sub = "No card needed.";
      control = <Link href={`/auth/signin?callbackUrl=/gift/redeem/${encodeURIComponent(code)}`} className={btn}>Sign in to redeem your gift</Link>;
    }
    return (
      <div className="flex flex-col gap-3.5">
        <p className="m-0 break-words text-[16px] leading-[1.5] md:text-[18px]">{msg}</p>
        {control}
        {sub && <p className="m-0 text-[14px] text-grey">{sub}</p>}
      </div>
    );
  }
}
