"use client";

// Menu in alto (rebrand 2026, tavola canvas "Home · navbar v2 — ricerca intelligente").
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { counterpartPath, localeFromPath } from "@/lib/i18n-routes";
import { Logo, Wordmark } from "@/components/brand/Brand";
import NavSearch from "@/components/layout/NavSearch";
import { TOOL_COUNT as TOOL_TOTAL } from "@/lib/constants";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setMobileOpen(false), [pathname]); // anche quando si cambia pagina dalla ricerca
  const isIt = localeFromPath(pathname) === "it";
  const alt = counterpartPath(pathname);
  const t = (en: string, it: string) => (isIt ? it : en);
  const pricingHref = isIt ? "/it/prezzi" : "/pricing";
  const signedIn = status === "authenticated" && !!session;
  const isPro = (session?.user as { plan?: string } | undefined)?.plan === "pro";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hair bg-white text-ink">
      <div className="flex h-14 items-center gap-6 px-4 lg:h-[72px] lg:px-8">
        <Link href="/" aria-label="SammaPix home" className="flex shrink-0 items-center gap-3">
          <Logo size={34} className="h-7 w-7 lg:h-[34px] lg:w-[34px]" />
          <Wordmark size={16} className="h-3 w-auto lg:h-4" />
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <NavSearch placeholder={t(`Search ${TOOL_TOTAL} tools or drop a file`, `Cerca tra ${TOOL_TOTAL} strumenti o trascina un file`)} />
        </div>

        <nav className="ml-auto hidden items-center gap-[22px] text-sm font-semibold md:flex">
          <Link href="/tools" className="hover:underline">{t("All tools", "Tutti gli strumenti")}</Link>
          <Link href={pricingHref} className="hover:underline">{t("Pricing", "Prezzi")}</Link>
          {alt && (
            <Link href={alt.href} className="font-mono text-xs font-bold text-grey hover:text-ink" aria-label={alt.locale === "it" ? "Passa all'italiano" : "Switch to English"}>
              {alt.locale.toUpperCase()}
            </Link>
          )}
          {signedIn ? (
            <Link href="/dashboard" className="hover:underline">
              Dashboard{isPro && <span className="ml-1.5 bg-lime px-1 font-mono text-[10px] font-bold">PRO</span>}
            </Link>
          ) : (
            <Link href="/auth/signin" className="hover:underline">{t("Sign in", "Accedi")}</Link>
          )}
          {!isPro && (
            <Link href={`${pricingHref}#day-pass`} className="inline-flex h-10 items-center rounded-[10px] bg-lime px-4 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
              Day Pass
            </Link>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="ml-auto flex h-10 w-10 flex-col items-center justify-center gap-1 md:hidden"
        >
          <span className={`h-0.5 w-[18px] bg-ink transition-transform ${mobileOpen ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`h-0.5 w-[18px] bg-ink transition-transform ${mobileOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-hair px-4 pb-5 pt-3 md:hidden">
          <NavSearch placeholder={t("Search tools", "Cerca strumenti")} />
          <nav className="mt-3 flex flex-col text-[17px] font-bold" onClick={() => setMobileOpen(false)}>
            <Link href="/tools" className="border-b border-hair py-3">{t("All tools", "Tutti gli strumenti")}</Link>
            <Link href={pricingHref} className="border-b border-hair py-3">{t("Pricing", "Prezzi")}</Link>
            <Link href="/blog" className="border-b border-hair py-3">Blog</Link>
            {signedIn ? (
              <Link href="/dashboard" className="border-b border-hair py-3">Dashboard</Link>
            ) : (
              <Link href="/auth/signin" className="border-b border-hair py-3">{t("Sign in", "Accedi")}</Link>
            )}
            {alt && <Link href={alt.href} className="border-b border-hair py-3 font-mono text-sm">{alt.locale.toUpperCase()}</Link>}
            {!isPro && (
              <Link href={`${pricingHref}#day-pass`} className="mt-4 flex h-12 items-center justify-center rounded-xl bg-lime shadow-[inset_0_0_0_2px_#0A0A0A]">
                Day Pass
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
