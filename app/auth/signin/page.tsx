"use client";

// Pagina di accesso (rebrand 2026, tavola «Accesso A · Scheda al centro»).
// Stessi bottoni veri di prima (Google, GitHub, dev-login solo in locale), stessa
// protezione sul callbackUrl. La frase e il link in alto cambiano in base al tool
// da cui arrivi (callbackUrl → nome dal catalogo di /tools).
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useQueryParams } from "@/lib/use-query-params";
import { getProviders, signIn, ClientSafeProvider } from "next-auth/react";
import { Logo, Wordmark } from "@/components/brand/Brand";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import { ALL_TOOLS } from "@/lib/all-tools";
import { AI_OPS_FREE_PER_DAY, MAX_FILES_FREE, MAX_FILES_REGISTERED } from "@/lib/constants";

// Whitelist of internal paths allowed as callbackUrl post-signin.
// Open-redirect protection: never trust the raw query string.
function safeCallback(raw: string | null): string {
  if (!raw) return "/dashboard";
  try {
    const decoded = decodeURIComponent(raw);
    if (!decoded.startsWith("/") || decoded.startsWith("//")) return "/dashboard";
    return decoded;
  } catch {
    return "/dashboard";
  }
}

function toolName(path: string): string | null {
  const clean = path.split(/[?#]/)[0].replace(/\/$/, "");
  return ALL_TOOLS.find((t) => t.href === clean)?.name ?? null;
}

const PERKS: { icon: PixelKind; title: string; sub: string }[] = [
  { icon: "img", title: `${MAX_FILES_REGISTERED} files at once`, sub: `instead of ${MAX_FILES_FREE} without an account` },
  { icon: "ai", title: "AI tools", sub: `${AI_OPS_FREE_PER_DAY} free credits every day` },
  { icon: "list", title: "Your dashboard", sub: "favourites and recently used tools" },
];

export default function SignInPage() {
  const searchParams = useQueryParams();
  const callbackUrl = safeCallback(searchParams.get("callbackUrl"));
  const fromTool = toolName(callbackUrl);
  const [providers, setProviders] = useState<Record<string, ClientSafeProvider> | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [devEmail, setDevEmail] = useState("");

  useEffect(() => {
    // Serve solo a sapere se c'è il dev-login: i bottoni veri non lo aspettano.
    getProviders().then(setProviders).catch(() => {});
  }, []);

  const handleSignIn = async (providerId: string) => {
    setLoading(providerId);
    setFailed(false);
    try {
      // Se il servizio di accesso non risponde lo diciamo qui, invece di
      // mandare la persona su una pagina di errore.
      const available = providers ?? (await getProviders());
      if (!available?.[providerId]) throw new Error("sign-in unavailable");
      await signIn(providerId, { callbackUrl });
    } catch {
      setLoading(null);
      setFailed(true);
    }
  };

  const btn =
    "inline-flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-white text-[15px] font-bold text-ink shadow-[inset_0_0_0_2px_#0A0A0A] transition-colors duration-150 ease-[cubic-bezier(.32,.72,0,1)] hover:bg-lime disabled:cursor-wait";
  const providerBtn = (id: string, label: string, mark: React.ReactNode) => (
    <button type="button" className={`${btn} ${loading === id ? "bg-lime" : ""}`} disabled={!!loading} onClick={() => handleSignIn(id)}>
      {mark}
      {loading === id ? `Opening ${label}…` : `Continue with ${label}`}
    </button>
  );

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="flex items-center justify-between px-4 py-4 md:px-11 md:py-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="SammaPix home">
          <Logo size={30} />
          <Wordmark size={13} />
        </Link>
        <Link href={fromTool ? callbackUrl : "/"} className="hidden text-sm font-bold text-ink hover:underline md:block">
          ← Back to {fromTool ?? "SammaPix"}
        </Link>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 pb-10 md:items-center md:pb-20">
        <div className="w-full max-w-[540px] rounded-2xl bg-white p-6 shadow-[inset_0_0_0_2px_#0A0A0A] md:p-10">
          <Logo size={48} />
          <h1 className="m-0 mt-5 font-display text-[30px] font-bold leading-none tracking-[-0.045em] md:text-[40px]">
            Sign in to SammaPix
          </h1>
          <p className="m-0 mt-3 text-[16px] leading-[1.35] text-grey">
            {fromTool ? (
              <>Continue with your account to use <strong className="font-bold text-ink/80">{fromTool}</strong></>
            ) : (
              "Continue with your account"
            )}
          </p>

          <div className="mt-6 flex flex-col gap-3">
            {providerBtn(
              "google",
              "Google",
              <span className="grid h-6 w-6 place-items-center rounded-full text-[12px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A]">G</span>
            )}
            {providerBtn(
              "github",
              "GitHub",
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-[9px] font-bold text-white">GH</span>
            )}
            {failed && (
              <p role="alert" className="m-0 text-[14px] leading-[1.45] text-[#B42318]">
                Sign in is not working right now. Try again in a minute. The free tools work without an account.
              </p>
            )}
          </div>

          {/* Dev-only login — appare solo in locale (provider dev-login assente in produzione) */}
          {providers?.["dev-login"] && (
            <div className="mt-4 rounded-xl border-2 border-dashed border-ink p-3">
              <p className="m-0 mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-grey">Dev login · solo locale</p>
              <input
                type="email"
                value={devEmail}
                onChange={(e) => setDevEmail(e.target.value)}
                placeholder="email@dev.local"
                className="mb-2 h-10 w-full rounded-lg bg-white px-3 text-sm text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] outline-none focus:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_3px_#CCFF4D]"
              />
              <button
                type="button"
                className="h-10 w-full rounded-lg bg-ink text-sm font-bold text-white hover:bg-lime hover:text-ink"
                disabled={!!loading}
                onClick={() => {
                  setLoading("dev-login");
                  signIn("dev-login", { email: devEmail, callbackUrl }).catch(() => setLoading(null));
                }}
              >
                Entra come {devEmail || "…"}
              </button>
            </div>
          )}

          <div className="mt-6 border-t border-hair pt-6">
            <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-grey">With a free account</p>
            <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
              {PERKS.map((p) => (
                <li key={p.title} className="flex items-center gap-3.5">
                  <span className="grid h-[42px] w-[42px] shrink-0 place-items-center bg-lime">
                    <PixelIcon kind={p.icon} size={20} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[16px] font-bold leading-tight">{p.title}</span>
                    <span className="text-[13px] text-grey">{p.sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="m-0 mt-6 text-[12px] leading-[1.55] text-grey">
            New here? The same buttons create your free account — no card, no password. By continuing you accept the{" "}
            <Link href="/terms" className="text-ink underline underline-offset-2">Terms</Link> and{" "}
            <Link href="/privacy" className="text-ink underline underline-offset-2">Privacy Policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
