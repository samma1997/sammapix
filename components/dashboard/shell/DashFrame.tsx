"use client";

// Cornice della dashboard (rebrand 2026, tavola "Dash · B · Banco"): riga in alto con ricerca,
// Node Studio, tutti i tool e profilo; sul telefono, quattro voci fisse in basso.
import { setOwnKey } from "@/lib/own-key-client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Logo, Wordmark } from "@/components/brand/Brand";
import PixelIcon, { type PixelKind } from "@/components/brand/PixelIcon";
import NavSearch from "@/components/layout/NavSearch";
import { ADMIN_EMAILS, TOOL_COUNT } from "@/lib/constants";
import { dashHref } from "@/lib/dashboard/dash-href";
import { DashUserProvider, initials, type DashUser } from "./dash-data";
import { MONO } from "./dash-ui";

function AccountMenu({ user }: { user: DashUser }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("mousedown", down);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("mousedown", down); window.removeEventListener("keydown", key); };
  }, [open]);

  const pro = user.plan === "pro";
  const items: [string, string][] = [
    ["Settings", "/dashboard/settings"],
    ["AI credits", "/dashboard/credits"],
    ["AI tools", "/dashboard/ai-tools"],
    ["API & MCP", "/dashboard/api"],
    ["Gift Pro", "/dashboard/gift"],
    ["Invite a friend", "/dashboard/referral"],
    ["Help", "/glossary"],
  ];
  if (user.email && ADMIN_EMAILS.includes(user.email)) items.push(["Admin", "/dashboard/growth"]);
  const row = "flex w-full items-center px-4 py-2.5 text-left text-sm font-semibold hover:bg-lime focus-visible:bg-lime focus-visible:outline-none";

  return (
    <div ref={box} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Your account"
        className="inline-flex h-[34px] w-[34px] items-center justify-center bg-ink font-display text-xs font-bold text-lime transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:h-[38px] md:w-[38px] md:text-[13px]"
      >
        {initials(user.name, user.email)}
      </button>
      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[248px] overflow-hidden rounded-2xl bg-white py-1 shadow-[0_0_0_2px_#0A0A0A,0_18px_40px_rgba(0,0,0,0.12)]">
          <div className="border-b border-hair px-4 py-3">
            <p className="m-0 truncate text-sm font-bold">{user.name ?? "Your account"}</p>
            <p className="m-0 truncate text-xs text-grey">{user.email}</p>
            <p className={`m-0 mt-1.5 text-grey ${MONO}`}>{pro ? "Pro" : "Free"} plan</p>
          </div>
          {items.map(([t, h]) => <Link key={h} href={h} className={row}>{t}</Link>)}
          {!pro && <Link href="/dashboard/upgrade" className="flex w-full items-center bg-lime px-4 py-2.5 text-left text-sm font-bold text-ink hover:bg-ink hover:text-lime focus-visible:bg-ink focus-visible:text-lime focus-visible:outline-none">Go Pro</Link>}
          <button type="button" onClick={() => { setOwnKey(null); signOut({ callbackUrl: "/" }); }} className={`${row} border-t border-hair`}>Sign out</button>
        </div>
      )}
    </div>
  );
}

const TABS: { label: string; href: string; icon: PixelKind; on: (p: string) => boolean }[] = [
  { label: "Home", href: "/dashboard", icon: "app", on: (p) => p === "/dashboard" },
  { label: "Tools", href: "/dashboard/tools", icon: "list", on: (p) => p.startsWith("/dashboard/tools") || p === "/dashboard/ai-tools" },
  { label: "Studio", href: "/dashboard/studio", icon: "node", on: (p) => p === "/dashboard/studio" },
  { label: "Account", href: "/dashboard/settings", icon: "user", on: (p) => /\/(settings|credits|upgrade|api|gifts?|referral)$/.test(p) },
];

export default function DashFrame({ user, children }: { user: DashUser; children: React.ReactNode }) {
  const path = usePathname() || "/dashboard";
  // Le pagine /dashboard/growth sono lo strumento interno: niente barra in basso.
  const growth = path.startsWith("/dashboard/growth");
  const link = (href: string, label: string) => (
    <Link
      href={href}
      aria-current={path === href ? "page" : undefined}
      className={`hidden whitespace-nowrap text-sm font-bold underline-offset-[6px] hover:underline md:inline ${path === href ? "underline decoration-lime decoration-[3px]" : ""}`}
    >
      {label}
    </Link>
  );
  return (
    <DashUserProvider user={user}>
      <div className="flex min-h-[100dvh] flex-col bg-white text-ink">
        <header className="relative z-40 flex shrink-0 items-center justify-between gap-6 border-b border-ink bg-white px-4 py-3.5 md:px-8 md:py-4 xl:px-11">
          <Link href="/dashboard" aria-label="Dashboard home" className="flex shrink-0 items-center gap-2.5">
            <Logo size={30} /><Wordmark size={13} className="md:hidden lg:block" />
          </Link>
          <div className="hidden flex-1 md:block">
            <NavSearch variant="dash" placeholder={`Search ${TOOL_COUNT} tools`} toHref={dashHref} />
          </div>
          {link("/dashboard/studio", "Node Studio")}
          {link("/dashboard/tools", "All tools")}
          <AccountMenu user={user} />
        </header>
        <main className={`flex min-h-0 flex-1 flex-col ${growth ? "" : "pb-[68px] md:pb-0"}`}>{children}</main>
        {!growth && (
          <nav aria-label="Dashboard" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-ink bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
            {TABS.map((t) => {
              const on = t.on(path);
              return (
                <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={`flex flex-col items-center gap-1 pb-3 pt-2.5 text-[11px] font-bold ${on ? "text-ink" : "text-grey"}`}>
                  <PixelIcon kind={t.icon} size={20} className={on ? "" : "opacity-55"} />{t.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </DashUserProvider>
  );
}
