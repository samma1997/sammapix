"use client";

// Dopo il pagamento di un regalo: il link da mandare.
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { BTN_ON_INK, LINK, MONO, PageHead, useCopy } from "@/components/dashboard/shell/dash-ui";
import { APP_URL } from "@/lib/constants";

export default function GiftSuccessPage() {
  const code = useSearchParams().get("code");
  const url = code ? `${APP_URL}/gift/redeem/${code}` : "";
  const [copied, copy] = useCopy();
  return (
    <DashPage>
      <PageHead crumb="Gifts" title="Your gift is ready" sub="Send them this link. They sign in, and Pro starts. It works for one year." />
      {code && (
        <section className="flex flex-col gap-3.5 rounded-[20px] bg-ink p-5 text-white md:p-8">
          <span className={`${MONO} text-lime`}>Gift link</span>
          <div className="flex flex-col gap-2.5 md:flex-row">
            <input readOnly value={url} aria-label="Gift link" onClick={(e) => e.currentTarget.select()} className="h-[52px] w-full min-w-0 shrink-0 rounded-xl md:w-auto md:flex-1 md:shrink bg-[#1F1F1F] px-4 font-mono text-sm text-white shadow-[inset_0_0_0_2px_#333] outline-none" />
            <button type="button" onClick={() => copy(url)} className={`${BTN_ON_INK} h-[52px]`} aria-live="polite">{copied ? "Copied" : "Copy link"}</button>
          </div>
          <span className="text-[13px] text-[#A3A3A3]">You find it again under Gift Pro, in “Your gifts”.</span>
        </section>
      )}
      <div className="flex flex-wrap gap-6">
        <Link href="/dashboard/gift" className={LINK}>See your gifts</Link>
        <Link href="/dashboard" className={LINK}>Back to the dashboard</Link>
      </div>
    </DashPage>
  );
}
