"use client";

import { useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import AdUnit from "@/components/ads/AdUnit";
import { AD_SLOTS } from "@/lib/ad-slots";

/**
 * Annuncio a fine articolo del blog.
 * Solo utenti anonimi: AdUnit gia' fa il gate, qui gatiamo anche il messaggio
 * "registrati per togliere gli ads", che trasforma l'annuncio in una leva di
 * conversione alla registrazione.
 *
 * Se AdSense non riempie lo spazio (es. sito non ancora approvato, o nessun
 * annuncio disponibile), nascondiamo tutto il blocco per non lasciare un buco
 * bianco. Riappare da solo appena c'e' un annuncio vero.
 */
export default function ArticleAd() {
  const { status } = useSession();
  const it = (usePathname() ?? "").startsWith("/it");
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (status !== "unauthenticated") return;
    const t = setTimeout(() => {
      const ins = ref.current?.querySelector("ins.adsbygoogle");
      // AdSense imposta data-ad-status="filled" quando serve un annuncio,
      // "unfilled" quando non ne ha. Se non e' filled, nascondi il blocco.
      if (ins?.getAttribute("data-ad-status") !== "filled") setHidden(true);
    }, 4000);
    return () => clearTimeout(t);
  }, [status]);

  if (status !== "unauthenticated" || hidden) return null;

  return (
    <div ref={ref} className="my-10">
      <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">
        {it ? "Pubblicità" : "Ad"}
      </p>
      <AdUnit adSlot={AD_SLOTS.inArticle} layout="in-article" className="rounded-lg overflow-hidden" />
      <p className="mt-2 text-xs text-grey">
        {it ? "Vedi questa pubblicità perché non hai un account. " : "You see this ad because you're not signed in. "}
        <a href="/auth/signin" className="font-bold text-ink underline decoration-lime decoration-[3px] underline-offset-2">
          {it ? "Registrati gratis" : "Sign up free"}
        </a>{" "}
        {it ? "per navigare senza annunci." : "to browse without ads."}
      </p>
    </div>
  );
}
