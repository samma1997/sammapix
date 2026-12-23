import { Metadata } from "next";
import Link from "next/link";
import { TOOL_COUNT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Welcome to SammaPix for Chrome",
  description: "You're all set. Pin SammaPix so the image toolbox is always one click away.",
  robots: { index: false, follow: false },
};

function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0A0A0A" />
      <g fill="#fff">
        <rect x="8" y="6" width="4" height="4" /><rect x="12" y="6" width="4" height="4" /><rect x="16" y="6" width="4" height="4" /><rect x="20" y="6" width="4" height="4" />
        <rect x="8" y="10" width="4" height="4" />
        <rect x="8" y="14" width="4" height="4" /><rect x="12" y="14" width="4" height="4" /><rect x="16" y="14" width="4" height="4" /><rect x="20" y="14" width="4" height="4" />
        <rect x="20" y="18" width="4" height="4" />
        <rect x="8" y="22" width="4" height="4" /><rect x="12" y="22" width="4" height="4" /><rect x="16" y="22" width="4" height="4" /><rect x="20" y="22" width="4" height="4" />
      </g>
    </svg>
  );
}

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <style>{`
        @keyframes wbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
        @keyframes wpulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(10,10,10,.35)}50%{transform:scale(1.06);box-shadow:0 0 0 8px rgba(10,10,10,0)}}
        @keyframes wfade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        .w-arrow{animation:wbob 1.8s ease-in-out infinite}
        .w-pin{animation:wpulse 2s ease-in-out infinite}
        .w-in{opacity:0;animation:wfade .7s cubic-bezier(.2,.7,.2,1) forwards}
        @media (prefers-reduced-motion:reduce){.w-arrow,.w-pin,.w-in{animation:none;opacity:1}}
      `}</style>

      {/* Clean top-right hint: the extensions area is up in the browser toolbar */}
      <div className="hidden md:flex fixed top-2.5 right-5 z-40 items-center gap-2 w-arrow pointer-events-none text-ink">
        <div className="rounded-full bg-ink text-white text-[13px] font-bold px-3.5 py-2 whitespace-nowrap">
          Find the <span className="align-middle">🧩</span> up here → pin SammaPix
        </div>
        <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true">
          <path d="M12 26 V5 M5 12 L12 5 L19 12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* HERO */}
      <section className="px-4 sm:px-6 pt-20 sm:pt-24 pb-10 text-center">
        <div className="max-w-2xl mx-auto w-in">
          <div className="inline-flex items-center justify-center h-16 w-16 bg-lime mb-6 shadow-[inset_0_0_0_1.5px_#0A0A0A]">
            <Mark size={34} />
          </div>
          <h1 className="font-display text-[42px] sm:text-[64px] font-bold tracking-[-0.045em] text-ink leading-[1]">
            You&apos;re in. Now <span className="bg-lime px-2">pin it</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-grey">
            Pin SammaPix to your toolbar so the whole image toolbox is always one click away — no more digging through menus.
          </p>
        </div>
      </section>

      {/* PIN STEP — the star, with a live-looking Chrome bar */}
      <section className="px-4 sm:px-6 pb-6">
        <div className="max-w-3xl mx-auto rounded-2xl bg-paper p-6 sm:p-8 shadow-[inset_0_0_0_1.5px_#0A0A0A] w-in" style={{ animationDelay: "80ms" }}>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">3 seconds · one time</span>
              <h2 className="font-display mt-2 text-[28px] font-bold tracking-[-0.04em] text-ink">
                Pin SammaPix
              </h2>
              <ol className="mt-4 space-y-3.5">
                <li className="flex gap-3 text-[15px] text-ink">
                  <span className="flex-none h-7 w-7 bg-lime text-ink font-mono text-xs font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] inline-flex items-center justify-center">1</span>
                  <span>Click the <b>puzzle icon</b> <span className="align-middle">🧩</span> at the top-right of Chrome.</span>
                </li>
                <li className="flex gap-3 text-[15px] text-ink">
                  <span className="flex-none h-7 w-7 bg-lime text-ink font-mono text-xs font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] inline-flex items-center justify-center">2</span>
                  <span>Click the <b>pin</b> next to <b>SammaPix — Image Tools</b>.</span>
                </li>
              </ol>
            </div>

            <div className="rounded-xl border-[1.5px] border-ink bg-white overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2.5 border-b border-hair">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-hair" /><span className="h-2.5 w-2.5 rounded-full bg-hair" /><span className="h-2.5 w-2.5 rounded-full bg-hair" />
                </div>
                <div className="flex-1 h-6 rounded-full bg-paper" />
                <div className="h-7 w-7 rounded-lg bg-lime inline-flex items-center justify-center text-sm ring-2 ring-ink">🧩</div>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-ink bg-lime px-3 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mark size={20} />
                    <span className="text-[13px] font-medium text-ink truncate">SammaPix — Image Tools</span>
                  </div>
                  <span className="w-pin flex-none h-7 w-7 rounded-md bg-ink text-white inline-flex items-center justify-center text-sm" title="Pin"><svg width="14" height="14" viewBox="0 0 14 14" fill="#CCFF4D" aria-hidden="true"><path d="M4 0h6v2H9v4h2v2H8v6H6V8H3V6h2V2H4z" /></svg></span>
                </div>
                {[0, 1].map((i) => (
                  <div key={i} className="mt-2 flex items-center gap-2.5 rounded-lg px-3 py-2.5 opacity-35">
                    <div className="h-5 w-5 rounded bg-hair" />
                    <div className="h-3 w-24 rounded bg-hair" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GOT — product preview */}
      <section className="px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-center w-in" style={{ animationDelay: "160ms" }}>
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">This is what you got</span>
            <h2 className="font-display mt-2 text-[30px] sm:text-[40px] font-bold leading-[1.05] tracking-[-0.045em] text-ink">
              Click the icon, the toolbox opens
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-grey">
              Everything lives in the side panel. Try one right now:
            </p>
            <ul className="mt-4 space-y-2.5">
              {[
                { t: "Compress a photo — watch the size drop live" },
                { t: "Open a RAR or 7z, no software needed" },
                { t: "Grab every image on a page, in bulk" },
              ].map((c) => (
                <li key={c.t} className="flex items-center gap-3 text-sm text-ink">
                  <span className="h-2 w-2 flex-none bg-ink" aria-hidden="true" />{c.t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-grey">
              100% in your browser, nothing uploaded. Prefer the web?{" "}
              <Link href="/" className="text-ink font-medium hover:underline">All {TOOL_COUNT} tools are on sammapix.com</Link>.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[280px]">
            <div className="relative rounded-2xl border-[1.5px] border-ink bg-white overflow-hidden">
              <div className="flex gap-1.5 px-3.5 py-2.5 border-b border-hair bg-paper">
                <span className="h-2.5 w-2.5 rounded-full bg-hair" /><span className="h-2.5 w-2.5 rounded-full bg-hair" /><span className="h-2.5 w-2.5 rounded-full bg-hair" />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/chrome/panel-home.png" alt="SammaPix toolbox" loading="lazy" className="block w-full h-auto" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
