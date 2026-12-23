"use client";

// Rebrand 2026 (tavola Pagina tool · B): tre passi a griglia con linee nere,
// numero in Space Grotesk, niente angoli tondi né viola.
import Link from "next/link";
import { useSession } from "next-auth/react";

interface Step {
  title: string;
  desc: string;
}

interface ProTip {
  text: string;
  linkLabel: string;
  linkHref: string;
}

interface HowToUseProps {
  steps: Step[];
  toolName: string;
  proTip?: ProTip;
}

export default function HowToUse({ steps, toolName, proTip }: HowToUseProps) {
  const { data: session } = useSession();
  const isPro = (session?.user as { plan?: string } | undefined)?.plan === "pro";

  // Hide pro-upgrade tips for Pro users (tips that link to upgrade pages)
  const visibleProTip =
    proTip && isPro && (proTip.linkHref.includes("/pricing") || proTip.linkHref.includes("/dashboard/upgrade"))
      ? undefined
      : proTip;

  return (
    <section className="bg-white px-[18px] py-9 text-ink md:px-14 md:py-16">
      <h2 className="m-0 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.045em] md:text-[40px]">
        How to use {toolName}
      </h2>
      <ol className="m-0 mt-4 grid list-none grid-cols-1 border-l border-t border-ink p-0 md:mt-7 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={i} className="flex flex-col gap-2 border-b border-r border-ink p-4 md:gap-3 md:p-6">
            <span className="inline-flex h-7 w-7 items-center justify-center font-display text-[15px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              {i + 1}
            </span>
            <p className="m-0 text-base font-bold leading-snug md:text-lg">{step.title}</p>
            <p className="m-0 text-[15px] leading-[1.6] text-grey">{step.desc}</p>
          </li>
        ))}
      </ol>
      {visibleProTip && (
        <p className="m-0 mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px] leading-[1.6] text-grey">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-ink">Tip</span>
          <span>
            {visibleProTip.text}{" "}
            <Link href={visibleProTip.linkHref} className="font-semibold text-ink underline underline-offset-4">
              {visibleProTip.linkLabel}
            </Link>
          </span>
        </p>
      )}
    </section>
  );
}
