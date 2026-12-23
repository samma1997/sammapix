// Pagine guida (rebrand 2026, tavola «Pagine SEO · B Misure in scala»): pezzi in comune
// a /resize, /image-size, /optimize-for, /crop, /compress-to, /convert, /passport-photo.
import Link from "@/components/ui/HoverLink";

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">
      {items.map((it, i) => (
        <span key={i}>
          {i > 0 && " / "}
          {it.href ? <Link href={it.href} className="hover:text-ink">{it.label}</Link> : <span className="text-ink">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

/** h1 with the last words on a lime box, like the board ("… Free Online"). */
export function SeoTitle({ main, mark }: { main: string; mark?: string }) {
  return (
    <h1 className="m-0 mt-3 font-display text-[36px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[52px]">
      <span className="relative z-[1]">{main}</span>
      {mark && (
        <>
          {" "}
          <span className="box-decoration-clone bg-[linear-gradient(#CCFF4D,#CCFF4D)] bg-[length:100%_84%] bg-bottom bg-no-repeat px-1.5">{mark}</span>
        </>
      )}
    </h1>
  );
}

function ratioLabel(w: number, h: number) {
  const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
  const d = g(w, h);
  const a = w / d, b = h / d;
  if (a <= 32 && b <= 32) return `${a}:${b}`;
  const r = w / h;
  return r >= 1 ? `${r.toFixed(2).replace(/\.?0+$/, "")}:1` : `1:${(1 / r).toFixed(2).replace(/\.?0+$/, "")}`;
}

/** The sizes drawn in proportion to each other, bottom-aligned. */
export function ScaleSizes({ sizes, box = 150 }: { sizes: { label: string; width: number; height: number }[]; box?: number }) {
  const max = Math.max(...sizes.flatMap((s) => [s.width, s.height]));
  const small = Math.round(box * 0.56);
  return (
    <ul className="m-0 flex list-none flex-wrap items-end gap-x-3 gap-y-5 p-0 [--box:var(--box-s)] md:gap-x-5 md:[--box:var(--box-l)]" style={{ ["--box-s" as string]: `${small}px`, ["--box-l" as string]: `${box}px` }}>
      {sizes.map((s) => (
        <li key={`${s.label}-${s.width}x${s.height}`} className="flex flex-col">
          <span
            className="grid place-items-center font-mono text-[9px] font-bold md:text-[10px] shadow-[inset_0_0_0_1.5px_#0A0A0A]"
            style={{ width: `max(26px, calc(var(--box) * ${(s.width / max).toFixed(4)}))`, height: `max(18px, calc(var(--box) * ${(s.height / max).toFixed(4)}))` }}
          >
            {ratioLabel(s.width, s.height)}
          </span>
          <span className="mt-2 max-w-[150px] text-[10px] font-bold leading-[1.2] md:text-[12px]">{s.label}</span>
          <span className="font-display text-[12px] font-bold tracking-[-0.03em] md:text-[17px]">{s.width}×{s.height}</span>
        </li>
      ))}
    </ul>
  );
}

export { ratioLabel };

export function QuickAnswer({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-xl bg-ink px-5 py-3.5 text-[14px] leading-[1.5] text-white md:flex-row md:items-baseline md:gap-4">
      <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-lime">Quick answer</span>
      <span className="[&_b]:text-lime">{children}</span>
    </div>
  );
}

export function StepsRow({ title, steps }: { title: string; steps: string[] }) {
  return (
    <section className="px-4 py-12 md:px-14 md:py-16" aria-label={title}>
      <h2 className="m-0 font-display text-[28px] font-bold tracking-[-0.045em] md:text-[40px]">{title}</h2>
      <ol className="m-0 mt-6 grid list-none gap-6 p-0 md:grid-cols-3 md:gap-4">
        {steps.map((s, i) => (
          <li key={i} className="border-t-[1.5px] border-ink pt-3">
            <span className="font-display text-[28px] font-bold tracking-[-0.04em]">{String(i + 1).padStart(2, "0")}</span>
            <p className="m-0 mt-2 text-[14px] leading-[1.55] text-ink/80">{s}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ChipCloud({ title, items }: { title: string; items: { label: string; href: string; hot?: boolean }[] }) {
  return (
    <section className="px-4 py-12 md:px-14 md:py-14" aria-label={title}>
      <h2 className="m-0 font-display text-[28px] font-bold tracking-[-0.045em] md:text-[40px]">{title}</h2>
      <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
        {items.map((it) => (
          <li key={it.href}>
            <Link
              href={it.href}
              className={`inline-block rounded-full px-3 py-1.5 text-[13px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 ${it.hot ? "bg-lime" : "bg-white hover:bg-paper"}`}
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
