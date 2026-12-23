"use client";

import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import DayPassSuccessModal from "@/components/ui/DayPassSuccessModal";
import DayPassBadge from "@/components/ui/DayPassBadge";
import NavProgress from "@/components/layout/NavProgress";
import CombosPromo from "@/components/ui/CombosPromo";
import CombosLaunchModal from "@/components/ui/CombosLaunchModal";

export function Providers({ children }: { children: React.ReactNode }) {
  // Growth area (own subdomain): no site pop-ups, badges or promos.
  const pathname = usePathname();
  if (pathname.startsWith("/growth-login") || pathname.startsWith("/dashboard/growth")) {
    return <SessionProvider>{children}</SessionProvider>;
  }

  return (
    <SessionProvider>
      {/* Riscontro visivo al clic mentre si apre la pagina successiva */}
      <NavProgress />
      {children}
      {/* Momento celebrativo post-acquisto Day Pass (globale, si attiva su ?daypass=active) */}
      <DayPassSuccessModal />
      {/* Badge "Pro · Xh rimaste" durante il Day Pass attivo */}
      <DayPassBadge />
      {/* Popup visivo "28 combo" alla prima visita (desktop, 1 volta) */}
      <CombosLaunchModal />
      {/* Nudge discreto alle combo al momento del download */}
      <CombosPromo />
    </SessionProvider>
  );
}
