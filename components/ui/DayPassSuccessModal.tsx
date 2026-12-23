"use client";

/**
 * DayPassSuccessModal — momento celebrativo post-acquisto Day Pass.
 *
 * Globale: montato nei Providers, si attiva su QUALSIASI pagina quando l'URL ha
 * ?daypass=active (il checkout ora riporta l'utente al TOOL che stava usando).
 * - Celebra + mostra cosa ha sbloccato.
 * - Rinfresca la sessione (il JWT prende subito il piano Pro).
 * - Rassicura (il pass è salvato, niente più "anonimo e basta").
 * - "Continua" → chiude e resta sul tool per usarlo subito.
 */
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Sparkles, Package, Layers, Zap, Ban, Clock, ArrowRight } from "lucide-react";

const PERKS = [
  { icon: Layers, text: "Fino a 500 file insieme in quasi tutti i tool" },
  { icon: Package, text: "Download ZIP di tutti i risultati" },
  { icon: Zap, text: "200 operazioni AI al giorno" },
  { icon: Ban, text: "Niente pubblicità" },
];

const PERKS_EN = [
  { icon: Layers, text: "Up to 500 files at once on most tools" },
  { icon: Package, text: "ZIP download of all your results" },
  { icon: Zap, text: "200 AI operations per day" },
  { icon: Ban, text: "No ads" },
];

export default function DayPassSuccessModal() {
  const [open, setOpen] = useState(false);
  const [isIt, setIsIt] = useState(false);
  const { update } = useSession();

  // Apre la modale + rinfresca il piano Pro. Chiamato sia dal param URL (flusso
  // redirect) sia da un evento custom (flusso Express inline, che NON ricarica la
  // pagina così l'utente non perde i file che aveva caricato).
  function celebrate() {
    if (typeof window === "undefined") return;
    setIsIt(window.location.pathname.startsWith("/it"));
    setOpen(true);
    update().catch(() => {}); // JWT prende subito il piano Pro
    // Segna che l'utente ha comprato un Day Pass: alla scadenza l'upsell diventa
    // un re-sell a caldo ("le tue 24h sono finite, riprendi").
    try {
      localStorage.setItem("sammapix_daypass_had", String(Date.now()));
      // Scadenza (24h dal grant) per il badge "Pro · Xh rimaste".
      localStorage.setItem("sammapix_daypass_expires", String(Date.now() + 24 * 60 * 60 * 1000));
      window.dispatchEvent(new Event("daypass:started"));
    } catch { /* storage off */ }
  }

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1) Flusso redirect: ?daypass=active nell'URL.
    const params = new URLSearchParams(window.location.search);
    if (params.get("daypass") === "active") {
      celebrate();
      params.delete("daypass");
      const q = params.toString();
      window.history.replaceState({}, "", window.location.pathname + (q ? `?${q}` : "") + window.location.hash);
    }

    // 2) Flusso Express inline: evento custom, niente reload (stato preservato).
    const onEvt = () => celebrate();
    window.addEventListener("daypass:success", onEvt);
    return () => window.removeEventListener("daypass:success", onEvt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const perks = isIt ? PERKS : PERKS_EN;
  const t = (it: string, en: string) => (isIt ? it : en);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgba(10,10,10,0.5)] backdrop-blur-[4px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby="daypass-success-desc"
          className={[
            "fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2",
            "max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-[inset_0_0_0_1.5px_#0A0A0A,0_24px_60px_-20px_rgba(10,10,10,0.45)]",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
            "data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-top-[48%]",
            "duration-300",
          ].join(" ")}
        >
          {/* Icona celebrativa */}
          <div className="flex h-12 w-12 items-center justify-center bg-lime text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] mb-4">
            <Sparkles className="h-6 w-6" strokeWidth={2} />
          </div>

          <Dialog.Title className="font-display text-[22px] font-bold leading-[1.15] tracking-tight text-ink mb-2">
            {t("Sei Pro per 24 ore.", "You're Pro for 24 hours.")}
          </Dialog.Title>
          <p id="daypass-success-desc" className="mt-1.5 text-sm text-grey leading-relaxed">
            {t(
              "Pagamento riuscito. Ecco cosa puoi fare adesso:",
              "Payment successful. Here's what you can do now:",
            )}
          </p>

          {/* Cosa ha sbloccato */}
          <div className="mt-5 divide-y divide-hair border-y-[1.5px] border-ink text-left">
            {perks.map((p, i) => (
              <div key={i} className="flex items-center gap-3 py-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-lime shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                  <p.icon className="h-4 w-4 text-ink" strokeWidth={1.75} />
                </div>
                <span className="text-sm font-medium text-ink">{p.text}</span>
              </div>
            ))}
          </div>

          {/* Rassicurazione: pass salvato + scadenza */}
          <div className="mt-5 flex items-start gap-2 bg-paper px-3 py-3 text-left">
            <Clock className="h-4 w-4 shrink-0 mt-0.5 text-grey" strokeWidth={1.5} />
            <p className="text-xs text-grey leading-relaxed">
              {t(
                "Il tuo pass è attivo e salvato: continui dove avevi lasciato. Ti avvisiamo prima che scada.",
                "Your pass is active and saved, pick up right where you left off. We'll remind you before it expires.",
              )}
            </p>
          </div>

          {/* CTA: torna a usare il tool (sei già sulla pagina giusta) */}
          <button
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-lime hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:opacity-60"
          >
            {t("Inizia a usarlo", "Start using it")}
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
