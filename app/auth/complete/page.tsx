"use client";

/**
 * /auth/complete — Auto-login dopo un checkout Stripe riuscito.
 *
 * Stripe reindirizza qui con ?session_id=cs_... dopo il pagamento.
 * Questa pagina chiama signIn("stripe-checkout") che verifica server-side
 * la checkout session e crea la sessione NextAuth, poi redireziona al dest.
 *
 * Sicurezza: la verifica avviene nel CredentialsProvider.authorize()
 * server-side via Stripe API — il client non può falsificare nulla.
 */

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

const TEXT = {
  en: {
    badLink: "This payment link is not valid.",
    unverified: "We could not verify the payment. If you just paid, wait a few seconds and try again.",
    generic: "Something went wrong while signing you in.",
    offline: "Connection error. Try again, or sign in yourself.",
    errorTitle: "We couldn't sign you in", signIn: "Sign in", paid: "Paid and still can't get in?", write: "Write to us",
    loading: "Setting up your account…", wait: "Keep this page open.",
  },
  it: {
    badLink: "Questo link di pagamento non è valido.",
    unverified: "Non siamo riusciti a verificare il pagamento. Se hai appena pagato, aspetta qualche secondo e riprova.",
    generic: "Qualcosa è andato storto durante l'accesso.",
    offline: "Errore di connessione. Riprova, oppure accedi tu.",
    errorTitle: "Accesso non riuscito", signIn: "Accedi", paid: "Hai pagato e non riesci a entrare?", write: "Scrivici",
    loading: "Prepariamo il tuo account…", wait: "Non chiudere questa pagina.",
  },
};

function Card({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-paper px-4 py-16">
      <div className="w-full max-w-[400px] rounded-2xl bg-white p-7 shadow-[inset_0_0_0_1.5px_#0A0A0A] md:p-9">{children}</div>
    </div>
  );
}

const Spinner = () => (
  <div className="h-11 w-11 bg-lime p-2.5 shadow-[inset_0_0_0_1.5px_#0A0A0A]" role="status" aria-label="Loading">
    <div className="h-6 w-6 animate-spin rounded-full border-[3px] border-ink border-t-transparent" />
  </div>
);

function CompleteInner() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const sessionId = searchParams.get("session_id") ?? "";
  const rawDest = searchParams.get("dest") ?? "/dashboard";
  // Only allow internal relative paths (block open redirect to //evil.com etc).
  const dest = rawDest.startsWith("/") && !rawDest.startsWith("//") ? rawDest : "/dashboard";

  const t = /^\/it(\/|$)/.test(dest) ? TEXT.it : TEXT.en;

  const [status, setStatus] = useState<"loading" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState<string>("");

  useEffect(() => {
    if (!sessionId.startsWith("cs_")) {
      setErrorMsg(t.badLink);
      setStatus("error");
      return;
    }

    let cancelled = false;

    async function complete() {
      try {
        const result = await signIn("stripe-checkout", {
          session_id: sessionId,
          redirect: false,
        });

        if (cancelled) return;

        if (result?.ok && !result.error) {
          // Login riuscito — redirect verso la destinazione
          router.push(dest);
        } else {
          // Sessione già usata, non pagata, o errore interno
          setErrorMsg(
            result?.error === "CredentialsSignin"
              ? t.unverified
              : t.generic
          );
          setStatus("error");
        }
      } catch {
        if (!cancelled) {
          setErrorMsg(t.offline);
          setStatus("error");
        }
      }
    }

    complete();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (status === "error") {
    return (
      <Card>
        <h1 className="m-0 font-display text-[28px] font-bold leading-[1.05] tracking-[-0.04em]">{t.errorTitle}</h1>
        <p className="m-0 mt-3 text-[15px] leading-[1.55] text-grey">{errorMsg}</p>
        <a
          href="/auth/signin"
          className="mt-6 flex h-12 items-center justify-center rounded-[10px] bg-ink text-[15px] font-bold text-white transition-transform duration-150 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[0.98]"
        >
          {t.signIn}
        </a>
        <p className="m-0 mt-5 text-[13px] text-grey">
          {t.paid}{" "}
          <a href="mailto:support@sammapix.com" className="font-bold text-ink underline underline-offset-2">{t.write}</a>
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <Spinner />
      <h1 className="m-0 mt-5 font-display text-[28px] font-bold leading-[1.05] tracking-[-0.04em]">{t.loading}</h1>
      <p className="m-0 mt-3 text-[15px] text-grey">{t.wait}</p>
    </Card>
  );
}

export default function AuthCompletePage() {
  return (
    <Suspense fallback={<Card><Spinner /></Card>}>
      <CompleteInner />
    </Suspense>
  );
}
