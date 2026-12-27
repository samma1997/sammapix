"use client";

// Pagina prezzi (rebrand 2026, tavola «Pricing · C · Tabella»): una sola tabella con i 3 piani
// in alto (Free · Day Pass · Pro) e le 6 righe con icona; sul telefono 3 linguette, parte su Day Pass.
// Ogni numero viene dal codice: lib/constants.ts (limiti, Day Pass), lib/credits.ts (pacchetti),
// prezzi Pro come nel checkout ($9 / $65, €8,99 / €64,99), sconto «founding» se ancora attivo.
import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useQueryParams } from "@/lib/use-query-params";
import CheckoutButton from "@/components/ui/CheckoutButton";
import MetaAddToWishlist from "@/components/tracking/MetaAddToWishlist";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import ToolFaq from "@/components/tool-ui/ToolFaq";
import { useFoundingStatus, applyFoundingDiscount } from "@/lib/hooks/useFoundingStatus";
import { CREDIT_PACKAGES } from "@/lib/credits";
import {
  AI_OPS_FREE_PER_DAY,
  AI_OPS_PRO_PER_DAY,
  MAX_FILES_FREE,
  MAX_FILES_PRO,
  MAX_FILES_REGISTERED,
  MAX_FILE_SIZE_FREE,
  MAX_FILE_SIZE_PRO,
} from "@/lib/constants";

type PlanKey = "free" | "day" | "pro";

const MB = (b: number) => `${Math.round(b / 1024 / 1024)} MB`;

// ─── Day Pass checkout button ──────────────────────────────────────────────────

function DayPassButton({ isIt, pathname, label, className }: { isIt: boolean; pathname: string; label: string; className: string }) {
  const [loading, setLoading] = React.useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout/day-pass", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: pathname }),
      });
      const data = (await res.json()) as { url?: string; error?: string; code?: string };
      if (data.url) {
        window.location.href = data.url;
      } else if (data.code === "UNAUTHORIZED") {
        window.location.href = `/api/auth/signin?callbackUrl=${encodeURIComponent(pathname)}`;
      } else if (data.code === "DAY_PASS_ALREADY_ACTIVE") {
        window.location.href = "/dashboard?daypass=active";
      } else {
        alert(data.error ?? (isIt ? "Impossibile avviare il checkout. Riprova." : "Could not start checkout. Please try again."));
      }
    } catch {
      alert(isIt ? "Errore di rete. Riprova." : "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={className}
      aria-label={isIt ? "Acquista Day Pass per €2,99" : "Buy Day Pass for $2.99"}
    >
      {loading ? (isIt ? "Reindirizzamento…" : "Redirecting…") : label}
    </button>
  );
}

// ─── Payment banners ───────────────────────────────────────────────────────────

function PaymentBanners({ isIt }: { isIt: boolean }) {
  const searchParams = useQueryParams();
  const success = searchParams.get("success") === "true";
  const canceled = searchParams.get("canceled") === "true";

  useEffect(() => {
    if (!success) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const subEventId = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    if (typeof w.fbq === "function") w.fbq("track", "Subscribe", { value: 9.0, currency: "USD" }, { eventID: subEventId });
    if (typeof w.gtag === "function") w.gtag("event", "conversion", { send_to: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL, value: 9.0, currency: "USD" });
  }, [success]);

  if (!success && !canceled) return null;
  return (
    <p className={`m-0 mb-6 px-4 py-3 text-[15px] font-semibold shadow-[inset_0_0_0_1.5px_#0A0A0A] ${success ? "bg-lime text-ink" : "bg-paper text-ink"}`}>
      {success
        ? isIt ? "Benvenuto in Pro! Il tuo account è stato aggiornato." : "Welcome to Pro! Your account has been upgraded."
        : isIt ? "Pagamento annullato. Sei ancora sul piano gratuito." : "Payment canceled. You’re still on the free plan."}
    </p>
  );
}

// ─── Shared Pricing View ───────────────────────────────────────────────────────

export default function PricingView() {
  const pathname = usePathname() ?? "";
  const isIt = pathname.startsWith("/it");
  // «Start free» porta ad accedere; chi è già dentro va agli strumenti.
  const { status } = useSession();
  const home = isIt ? "/it" : "/tools";
  const curr = isIt ? "€" : "$";
  const num = (s: string) => (isIt ? s.replace(".", ",") : s);

  const [annual, setAnnual] = useState(true);
  const [tab, setTab] = useState<PlanKey>("day");

  // Founding deal: se il coupon è ancora attivo, il prezzo mostrato è quello scontato.
  const founding = useFoundingStatus();
  const monthlyCents = applyFoundingDiscount(isIt ? 899 : 900, founding);
  const annualCents = applyFoundingDiscount(isIt ? 6499 : 6500, founding);
  const fmt = (c: number) => num((c / 100).toFixed(c % 100 === 0 ? 0 : 2));
  const savePercent = Math.round((1 - 65 / (9 * 12)) * 100);
  const proPrice = `${curr}${fmt(annual ? annualCents : monthlyCents)}`;
  const proPeriod = annual ? (isIt ? "all’anno" : "per year") : isIt ? "al mese" : "per month";
  const fullCents = annual ? (isIt ? 6499 : 6500) : isIt ? 899 : 900;
  const nowCents = annual ? annualCents : monthlyCents;
  const offPercent = Math.round((1 - nowCents / fullCents) * 100);
  // Con lo sconto founding attivo si vede anche il prezzo pieno, altrimenti la cifra non si capisce.
  const proPer: React.ReactNode = nowCents < fullCents ? (
    <>
      {proPeriod} · <s>{curr}{fmt(fullCents)}</s>{" "}
      <b className="text-lime">{offPercent}% {isIt ? "di sconto" : "off"}</b>
    </>
  ) : proPeriod;

  const t = isIt
    ? {
        h1a: "Gratis per quasi tutto.", h1b: "Pro quando ti serve di più.",
        sub: "Ogni tool è gratis. Paghi solo per lotti grandi, più AI e download ZIP — per un giorno o ogni mese.",
        monthly: "Mensile", yearly: `Annuale · risparmi ${savePercent}%`,
        free: "Free", forever: "per sempre", day: "Day Pass", h24: "24 ore", pro: "Pro",
        startFree: "Inizia gratis", getIt: "Prendilo", getDay: "Prendi il Day Pass", goPro: "Passa a Pro",
        rows: ["File alla volta", "Dimensione file", "Crediti AI al giorno", "Scarica tutto in ZIP", "Pubblicità", "Durata"],
        yes: "Sì", none: "Nessuna", foreverV: "Per sempre", h24v: "24 ore", monthYear: "Mese o anno",
        tap: "Tocca un piano per vedere cosa include",
        note: `Con un account gratuito: ${MAX_FILES_REGISTERED} file alla volta. La maggior parte dei tool lavora nel browser, con ogni piano.`,
        moreAi: "Ti serve più AI?", moreAiSub: "Compri crediti una volta e li usi quando vuoi. 1 credito = 1 lavoro AI: rinomina, alt text, organizza.",
        credits: "crediti", perCredit: "a credito", faq: "Domande sui prezzi",
      }
    : {
        h1a: "Free for most things.", h1b: "Pro when you need more.",
        sub: "Every tool is free. Pay only for big batches, more AI and ZIP downloads — for one day or every month.",
        monthly: "Monthly", yearly: `Yearly · save ${savePercent}%`,
        free: "Free", forever: "forever", day: "Day Pass", h24: "24 hours", pro: "Pro",
        startFree: "Start free", getIt: "Get it", getDay: "Get the Day Pass", goPro: "Go Pro",
        rows: ["Files at once", "File size", "AI credits a day", "Download all as ZIP", "Ads", "How long"],
        yes: "Yes", none: "None", foreverV: "Forever", h24v: "24 hours", monthYear: "Month or year",
        tap: "Tap a plan to see what you get",
        note: `With a free account: ${MAX_FILES_REGISTERED} files at once. Most tools run in your browser, on every plan.`,
        moreAi: "Need more AI?", moreAiSub: "Buy credits once and use them when you want. 1 credit = 1 AI job: rename, alt text, organize.",
        credits: "credits", perCredit: "per credit", faq: "Questions about pricing",
      };

  const icons: PixelKind[] = ["img", "big", "ai", "arch", "ads", "clock"];
  // Il Day Pass dà 24 ore di accesso Pro pieno: stessi limiti del Pro.
  const values: Record<PlanKey, string[]> = {
    free: [String(MAX_FILES_FREE), MB(MAX_FILE_SIZE_FREE), String(AI_OPS_FREE_PER_DAY), "—", t.yes, t.foreverV],
    day: [String(MAX_FILES_PRO), MB(MAX_FILE_SIZE_PRO), String(AI_OPS_PRO_PER_DAY), t.yes, t.none, t.h24v],
    pro: [String(MAX_FILES_PRO), MB(MAX_FILE_SIZE_PRO), String(AI_OPS_PRO_PER_DAY), t.yes, t.none, t.monthYear],
  };

  const btn = "inline-flex h-12 w-full items-center justify-center rounded-[10px] px-4 text-[15px] font-bold transition-colors duration-150 ease-[cubic-bezier(.32,.72,0,1)] disabled:opacity-60";
  const plans: { key: PlanKey; name: string; price: string; per: React.ReactNode; head: string; cell: string; cta: React.ReactNode }[] = [
    {
      key: "free", name: t.free, price: `${curr}0`, per: t.forever, head: "bg-white text-ink", cell: "bg-white text-ink",
      cta: <Link href={status === "authenticated" ? home : `/auth/signin?callbackUrl=${encodeURIComponent(home)}`} className={`${btn} bg-ink text-white hover:bg-lime hover:text-ink`}>{t.startFree}</Link>,
    },
    {
      key: "day", name: t.day, price: `${curr}${num("2.99")}`, per: t.h24, head: "bg-lime text-ink", cell: "bg-[#F4FFDB] text-ink",
      cta: <DayPassButton isIt={isIt} pathname={pathname} label={t.getIt} className={`${btn} bg-ink text-lime hover:bg-white hover:text-ink`} />,
    },
    {
      key: "pro", name: t.pro, price: proPrice, per: proPer, head: "bg-ink text-white", cell: "bg-[#1C1C1C] text-white",
      cta: (
        <CheckoutButton plan={annual ? "annual" : "monthly"} className={`${btn} bg-white text-ink hover:bg-lime`}>
          {t.goPro}
        </CheckoutButton>
      ),
    },
  ];

  const toggle = (
    <div className="inline-flex shrink-0 rounded-full p-1 shadow-[inset_0_0_0_1.5px_#0A0A0A]" role="group" aria-label="Billing period">
      {[false, true].map((a) => (
        <button
          key={String(a)}
          type="button"
          aria-pressed={annual === a}
          onClick={() => setAnnual(a)}
          className={`h-10 whitespace-nowrap rounded-full px-4 text-sm font-bold transition-colors duration-150 ${annual === a ? "bg-ink text-white" : "bg-transparent text-ink hover:bg-lime"}`}
        >
          {a ? t.yearly : t.monthly}
        </button>
      ))}
    </div>
  );

  // Domande: stesse di prima, corrette dove dicevano cose non vere (upload, «priority support»).
  const faq = isIt
    ? [
        { q: "SammaPix è gratuito?", a: "Sì. Tutti i tool sono gratuiti per sempre e quasi tutti funzionano senza account. Il piano gratuito non è una prova: non scade." },
        { q: "Cosa sono i crediti?", a: "Acquisti una tantum per i tool AI. 1 credito = 1 azione AI (rinomina, alt text, organizza, categorizza o trascrivi). Funzionano con ogni piano, gratuito o Pro." },
        { q: "Cosa include il piano Pro?", a: `€8,99 al mese o €64,99 all’anno: ${AI_OPS_PRO_PER_DAY} crediti AI al giorno, fino a ${MAX_FILES_PRO} file alla volta, file fino a ${MB(MAX_FILE_SIZE_PRO)}, download ZIP e nessuna pubblicità.` },
        { q: "Cos’è il Day Pass?", a: "Un pagamento unico di €2,99 che ti dà 24 ore di Pro pieno. Nessun abbonamento." },
        { q: "Le mie immagini vengono caricate su un server?", a: "La maggior parte dei tool lavora nel browser e il file resta sul tuo dispositivo. I tool AI mandano una copia (per le foto, una miniatura) al nostro server e a Google Gemini. Le foto HEIC fino a 4,4 MB vengono convertite sul nostro server." },
        { q: "Posso disdire quando voglio?", a: "Sì. Disdici quando vuoi e tieni il Pro fino alla fine del periodo già pagato." },
      ]
    : [
        { q: "Is SammaPix free?", a: "Yes. Every tool is free forever and almost all of them work without an account. The free plan is not a trial: it never expires." },
        { q: "What are credits?", a: "One-time purchases for the AI tools. 1 credit = 1 AI action (rename, alt text, organize, categorize or transcribe). They work on any plan, Free or Pro." },
        { q: "What does Pro include?", a: `$9 a month or $65 a year: ${AI_OPS_PRO_PER_DAY} AI credits a day, up to ${MAX_FILES_PRO} files at once, files up to ${MB(MAX_FILE_SIZE_PRO)}, ZIP downloads and no ads.` },
        { q: "What is the Day Pass?", a: "A one-time $2.99 payment that gives you 24 hours of full Pro. No subscription." },
        { q: "Are my images uploaded to a server?", a: "Most tools work in your browser and the file stays on your device. AI tools send a copy (for photos, a small thumbnail) to our server and Google Gemini. HEIC photos up to 4.4 MB are converted on our server." },
        { q: "Can I cancel at any time?", a: "Yes. Cancel anytime and keep Pro until the end of the period you already paid for." },
      ];

  const planCard = (p: (typeof plans)[number]) => (
    <div className={`flex flex-col gap-3 rounded-2xl p-5 ${p.key === "day" ? "bg-lime" : p.key === "pro" ? "bg-ink text-white" : "bg-white shadow-[inset_0_0_0_1.5px_#0A0A0A]"}`}>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-[40px] font-bold leading-none tracking-[-0.05em]">{p.price}</span>
        <span className={`text-[13px] ${p.key === "pro" ? "text-[#B5B5B0]" : "text-grey"}`}>{p.per}</span>
      </div>
      <ul className="m-0 list-none p-0">
        {t.rows.map((r, i) => (
          <li key={r} className={`flex items-center gap-2.5 border-b py-2.5 text-[13px] ${p.key === "pro" ? "border-[#2E2E2E]" : "border-ink/15"}`}>
            <PixelIcon kind={icons[i]} size={16} className={p.key === "pro" ? "[&_path:first-child]:fill-white" : undefined} />
            <span className="flex-1">{r}</span>
            <span className="font-bold">{values[p.key][i]}</span>
          </li>
        ))}
      </ul>
      {p.cta}
    </div>
  );

  return (
    <main className="min-h-screen bg-white text-ink">
      <MetaAddToWishlist />

      <section className="px-4 pb-10 pt-7 md:px-14 md:pb-16 md:pt-14">
        <Suspense fallback={null}>
          <PaymentBanners isIt={isIt} />
        </Suspense>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col gap-3">
            <h1 className="m-0 font-display text-[34px] font-bold leading-[0.98] tracking-[-0.045em] md:text-[64px] md:tracking-[-0.05em]">
              {t.h1a}<br />{t.h1b}
            </h1>
            <p className="m-0 max-w-[640px] text-[15px] leading-[1.5] text-grey md:text-lg">{t.sub}</p>
          </div>
          <div className="hidden md:block">{toggle}</div>
        </div>

        {/* Perché il Pro costa meno del listino: condizioni vere del coupon founding su Stripe */}
        {nowCents < fullCents && founding && founding.spotsLeft > 0 && (
          <p className="m-0 mt-6 rounded-xl bg-lime px-4 py-3 text-[14px] leading-[1.45] text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] md:mt-8 md:px-5 md:text-[15px]">
            <b>{isIt ? `Prezzo founding: ${offPercent}% di sconto sul Pro.` : `Founding price: ${offPercent}% off Pro.`}</b>{" "}
            {isIt
              ? `Per i primi ${founding.totalSpots} iscritti, ne restano ${founding.spotsLeft}. Tieni questo prezzo finché resti abbonato.`
              : `For the first ${founding.totalSpots} members, ${founding.spotsLeft} spots left. You keep this price for as long as you stay subscribed.`}
          </p>
        )}

        <span id="day-pass" className="block scroll-mt-24" aria-hidden="true" />
        {/* Computer: una sola tabella */}
        <div className="mt-8 hidden overflow-hidden rounded-2xl border-[1.5px] border-ink md:grid md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="border-b-[1.5px] border-r-[1.5px] border-ink" />
          {plans.map((p, i) => (
            <div key={p.key} className={`flex flex-col gap-1 border-b-[1.5px] border-ink p-5 lg:p-6 ${i < 2 ? "border-r-[1.5px]" : ""} ${p.head}`}>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em]">{p.name}</span>
              <span className="font-display text-[44px] font-bold leading-none tracking-[-0.05em] lg:text-[52px]">{p.price}</span>
              <span className={`mb-3 text-[13px] ${p.key === "pro" ? "text-[#B5B5B0]" : "text-grey"}`}>{p.per}</span>
              {p.cta}
            </div>
          ))}
          {t.rows.map((r, ri) => (
            <React.Fragment key={r}>
              <div className={`flex items-center gap-2.5 border-r-[1.5px] border-ink px-5 py-3.5 text-[15px] font-semibold lg:px-6 ${ri ? "border-t border-t-hair" : ""}`}>
                <PixelIcon kind={icons[ri]} size={18} />
                {r}
              </div>
              {plans.map((p, i) => (
                <div key={p.key} className={`px-5 py-3.5 text-[17px] font-bold lg:px-6 ${p.cell} ${i < 2 ? "border-r-[1.5px] border-ink" : ""} ${ri ? (p.key === "pro" ? "border-t border-t-[#2E2E2E]" : "border-t border-t-hair") : ""}`}>
                  {values[p.key][ri]}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* Telefono: 3 linguette, parte su Day Pass */}
        <div className="mt-6 flex flex-col gap-3 md:hidden">
          <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">{t.tap}</p>
          <div className="grid grid-cols-3 overflow-hidden rounded-xl border-[1.5px] border-ink" role="tablist">
            {plans.map((p, i) => (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={tab === p.key}
                onClick={() => setTab(p.key)}
                className={`flex flex-col items-center py-2 text-[13px] font-bold ${i < 2 ? "border-r-[1.5px] border-ink" : ""} ${tab === p.key ? (p.key === "day" ? "bg-lime" : "bg-ink text-white") : "bg-white"}`}
              >
                {p.name}
                <span className="text-[11px] font-semibold">{p.price}</span>
              </button>
            ))}
          </div>
          {tab === "pro" && <div className="self-start">{toggle}</div>}
          {planCard(plans.find((p) => p.key === tab)!)}
        </div>

        <p className="m-0 mt-4 text-[13px] text-grey">{t.note}</p>
      </section>

      {/* Crediti AI: pacchetti veri di lib/credits.ts */}
      <section className="grid gap-5 bg-paper px-4 py-10 md:grid-cols-[1fr_1.6fr] md:items-center md:gap-10 md:px-14 md:py-14">
        <div className="flex flex-col gap-2">
          <h2 className="m-0 flex items-center gap-3 font-display text-[26px] font-bold leading-none tracking-[-0.045em] md:text-[34px]">
            <PixelIcon kind="ai" size={27} />
            {t.moreAi}
          </h2>
          <p className="m-0 text-[15px] leading-[1.6] text-grey">{t.moreAiSub}</p>
        </div>
        <div className="grid grid-cols-3 border-l-[1.5px] border-t-[1.5px] border-ink">
          {CREDIT_PACKAGES.map((c) => (
            <Link key={c.id} href="/dashboard/credits" className="flex flex-col gap-1 border-b-[1.5px] border-r-[1.5px] border-ink bg-white p-3 transition-colors duration-150 hover:bg-lime md:bg-transparent md:p-5">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-grey md:text-[11px]">
                {String(c.credits).replace(/\B(?=(\d{3})+(?!\d))/g, isIt ? "." : ",")} {t.credits}
              </span>
              <span className="font-display text-[26px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">{curr}{c.price / 100}</span>
              <span className="text-[11px] text-grey md:text-[13px]">
                {curr}{num(String(Math.round((c.price / 100 / c.credits) * 10000) / 10000))} {t.perCredit}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ToolFaq title={t.faq} items={faq} />

      {/* Product + Offer JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "SammaPix Pro",
            image: ["https://sammapix.com/og-image.png"],
            description: "Pro plan for SammaPix: 500 files at once, 200 AI credits a day, ZIP downloads and no ads.",
            brand: { "@type": "Brand", name: "SammaPix" },
            offers: [
              { name: "Monthly", price: isIt ? "8.99" : "9" },
              { name: "Yearly", price: isIt ? "64.99" : "65" },
              { name: "Day Pass", price: "2.99" },
              ...CREDIT_PACKAGES.map((c) => ({ name: `Credits ${c.name}`, price: String(c.price / 100), description: `${c.credits} AI operation credits.` })),
            ].map((o) => ({
              "@type": "Offer",
              ...o,
              priceCurrency: isIt ? "EUR" : "USD",
              priceValidUntil: "2027-12-31",
              availability: "https://schema.org/InStock",
              url: isIt ? "https://sammapix.com/it/prezzi" : "https://sammapix.com/pricing",
            })),
          }),
        }}
      />
      {/* FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </main>
  );
}
