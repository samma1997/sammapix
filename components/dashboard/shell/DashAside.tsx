"use client";

// Colonna di destra delle tavole dashboard: piano, Node Studio, invita un amico.
import Link from "next/link";
import PixelIcon from "@/components/brand/PixelIcon";
import {
  AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY, DAY_PASS_PRICE, MAX_FILES_PRO, MAX_FILES_REGISTERED,
  MAX_FILE_SIZE_FREE, MAX_FILE_SIZE_PRO, PRICE_PRO_MONTHLY,
} from "@/lib/constants";
import { useInviteLink, useIsPro } from "./dash-data";
import { BTN_ON_INK, CreditsBar, LINK, MONO, useCopy, useDayPass } from "./dash-ui";

export const mb = (bytes: number) => `${Math.round(bytes / 1048576)} MB`;
export const DAY_PASS = `$${(DAY_PASS_PRICE / 100).toFixed(2)}`;

export function PlanCard() {
  const pro = useIsPro();
  const [busy, dayPass] = useDayPass("dashboard_aside");
  const rows: [string, string | number, string | number][] = [
    ["Photos at once", MAX_FILES_REGISTERED, MAX_FILES_PRO],
    ["Size per photo", mb(MAX_FILE_SIZE_FREE), mb(MAX_FILE_SIZE_PRO)],
    ["AI credits a day", AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY],
    ["Node Studio steps", 3, "No limit"],
  ];
  return (
    <section className="flex flex-col gap-4 rounded-[18px] bg-ink p-[22px] text-white" aria-label="Your plan">
      <span className={`${MONO} text-lime`}>Your plan</span>
      <span className="font-display text-[30px] font-bold leading-none tracking-[-0.03em]">{pro ? "Pro" : "Free"}</span>
      <CreditsBar dark />
      <dl className="m-0 flex flex-col gap-2 border-t border-[#333] pt-3.5">
        {rows.map(([k, a, b]) => (
          <div key={k} className="flex justify-between text-[13px]">
            <dt className="text-[#A3A3A3]">{k}</dt>
            <dd className="m-0 font-bold">{pro ? b : `${a} → ${b}`}</dd>
          </div>
        ))}
      </dl>
      {pro ? (
        <Link href="/dashboard/settings" className={`${BTN_ON_INK} h-[50px]`}>Manage your plan</Link>
      ) : (
        <>
          <Link href="/dashboard/upgrade" className={`${BTN_ON_INK} h-[50px]`}>Go Pro · ${PRICE_PRO_MONTHLY} a month</Link>
          <button type="button" onClick={dayPass} disabled={busy} className="text-center text-[13px] text-[#A3A3A3] underline-offset-4 hover:text-white hover:underline disabled:opacity-60">
            {busy ? "Opening the payment page…" : `or a Day Pass, ${DAY_PASS} for 24 hours`}
          </button>
        </>
      )}
    </section>
  );
}

export function StudioCard() {
  return (
    <section className="flex flex-col gap-5 rounded-2xl bg-ink p-5 text-white">
      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center bg-lime"><PixelIcon kind="node" size={32} /></span>
      <span className="flex flex-col gap-1.5">
        <span className="font-display text-xl font-bold tracking-[-0.03em]">Node Studio</span>
        <span className="text-sm leading-normal text-[#A3A3A3]">Chain image tools in any order and run a whole batch of photos in one pass. Ready-made combos inside.</span>
      </span>
      <Link href="/dashboard/studio" className={`${BTN_ON_INK} h-[50px]`}>Open Node Studio</Link>
    </section>
  );
}

function InviteCard() {
  const inv = useInviteLink();
  const [copied, copy] = useCopy();
  return (
    <section className="flex flex-col items-start gap-2 rounded-xl p-[18px] shadow-[inset_0_0_0_1.5px_#0A0A0A]">
      <Link href="/dashboard/referral" className="text-[15px] font-bold hover:underline">Invite a friend</Link>
      <span className="text-[13px] text-grey">You get 25 AI credits, they get 50.</span>
      {inv ? (
        <button type="button" onClick={() => copy(inv.link)} className={LINK} aria-live="polite">{copied ? "Copied" : "Copy link"}</button>
      ) : (
        <Link href="/dashboard/referral" className={LINK}>Get your link</Link>
      )}
    </section>
  );
}

export default function DashAside() {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-4 lg:sticky lg:top-6 lg:w-[300px] xl:w-[340px]">
      <PlanCard />
      <StudioCard />
      <InviteCard />
    </aside>
  );
}

/** Contenuto a sinistra + colonna a destra: lo scheletro di tutte le pagine interne. */
export function DashPage({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1520px] flex-col gap-7 px-4 pb-10 pt-6 text-ink md:gap-10 md:px-8 md:pb-14 md:pt-9 lg:flex-row lg:items-start xl:px-11">
      <div className="flex w-full min-w-0 flex-1 flex-col gap-7 md:gap-10">{children}</div>
      {aside ?? <DashAside />}
    </div>
  );
}
