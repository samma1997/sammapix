"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Barra sottile in alto mentre si apre la pagina successiva: il clic ha
 * sempre una risposta visibile, anche con la rete lenta. Appare solo se
 * l'attesa supera 120 ms, così le aperture immediate non lampeggiano.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);

  useEffect(() => {
    let show: ReturnType<typeof setTimeout>;
    let stop: ReturnType<typeof setTimeout>;
    setOn(false);

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      clearTimeout(show);
      clearTimeout(stop);
      show = setTimeout(() => setOn(true), 120);
      stop = setTimeout(() => setOn(false), 15000);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(show);
      clearTimeout(stop);
    };
  }, [pathname]);

  if (!on) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[4px] bg-ink" role="progressbar" aria-label="Loading page">
      <div className="nav-progress h-full origin-left bg-lime" />
    </div>
  );
}
