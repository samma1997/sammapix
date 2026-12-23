"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SignupPrompt from "@/components/ui/SignupPrompt";
import SmartTrialPrompt from "@/components/ui/SmartTrialPrompt";
import PWAInstallPrompt from "@/components/ui/PWAInstallPrompt";
import ReferralHeroBanner from "@/components/referral/ReferralHeroBanner";
import ReferralWelcomeModal from "@/components/referral/ReferralWelcomeModal";
import ExtensionAhaPrompt from "@/components/ExtensionAhaPrompt";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = pathname.startsWith("/it") ? "it" : "en";
  const htmlLang = pathname.match(/^\/(it|de|fr|es)(\/|$)/)?.[1] ?? "en";

  // Keep <html lang> in sync with the locale (root layout renders lang="en" by
  // default; the /it, /de, /fr and /es layouts correct it before paint, this
  // keeps it right while moving between pages).
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = htmlLang;
    }
  }, [htmlLang]);

  const isDashboard = pathname.startsWith("/dashboard");
  const isGrowthLogin = pathname.startsWith("/growth-login");
  const isExtWelcome = pathname === "/chrome/welcome"; // focused onboarding, no site chrome
  const isSignIn = pathname === "/auth/signin"; // rebrand: own top bar (board «Accesso A»)
  const isAdminPanel =
    pathname === "/admin" ||
    pathname.startsWith("/admin/seo") ||
    pathname.startsWith("/admin/directory");

  // These areas bring their own chrome (or none).
  if (isDashboard || isGrowthLogin || isAdminPanel || isExtWelcome || isSignIn) {
    return <>{children}</>;
  }

  return (
    <>
      <ReferralHeroBanner />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
      <SignupPrompt />
      <SmartTrialPrompt />
      <PWAInstallPrompt />
      <ReferralWelcomeModal />
      <ExtensionAhaPrompt />
    </>
  );
}
