"use client";

// 404 (rebrand 2026, tavola «404 · C Snake a tutto schermo»): la pagina intera è il gioco.
// Griglia 20×11; i pixel lime disegnano «404». Frecce o WASD (o i tasti a schermo).
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

const W = 20, H = 11;
const FOOD = [62, 65, 82, 85, 102, 103, 104, 105, 125, 145, 68, 69, 70, 71, 88, 91, 108, 111, 128, 131, 148, 149, 150, 151, 74, 77, 94, 97, 114, 115, 116, 117, 137, 157];
const TOOLS = [
  { href: "/tools/compress", label: "Compress" },
  { href: "/tools/webp", label: "WebP Convert" },
  { href: "/tools/heic", label: "HEIC Converter" },
  { href: "/tools/ai-rename", label: "AI Rename" },
  { href: "/tools/exif", label: "EXIF Remover" },
  { href: "/tools/croproatio", label: "Crop & Ratio" },
];
type P = [number, number];
type S = { sn: P[]; d: P; nd: P; eaten: number[]; run: boolean; won: boolean; crash: boolean };
const START = (): S => ({ sn: [[4, 9], [3, 9], [2, 9]], d: [1, 0], nd: [1, 0], eaten: [], run: false, won: false, crash: false });

export default function Snake404() {
  const [s, setS] = useState<S>(START);
  const ref = useRef(s);
  ref.current = s;

  const dir = useCallback((dx: number, dy: number) => {
    const c = ref.current;
    if (c.won || c.crash) {
      setS({ ...START(), run: true, nd: [dx, dy], d: dx === -1 ? [1, 0] : [dx, dy] });
      return;
    }
    if (dx === -c.d[0] && dy === -c.d[1]) return;
    setS({ ...c, nd: [dx, dy], run: true });
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const iv = setInterval(() => {
      const c = ref.current;
      if (!c.run) return;
      const d = c.nd, h = c.sn[0];
      const nh: P = [(h[0] + d[0] + W) % W, (h[1] + d[1] + H) % H];
      const idx = nh[0] + nh[1] * W;
      if (c.sn.slice(0, -1).some((p) => p[0] === nh[0] && p[1] === nh[1])) {
        setS({ ...c, run: false, crash: true });
        return;
      }
      const ate = FOOD.includes(idx) && !c.eaten.includes(idx);
      const sn: P[] = [nh, ...c.sn];
      if (!ate) sn.pop();
      const eaten = ate ? [...c.eaten, idx] : c.eaten;
      setS({ ...c, sn, d, eaten, won: eaten.length === FOOD.length, run: eaten.length !== FOOD.length });
    }, reduce ? 260 : 150);
    const kh = (e: KeyboardEvent) => {
      const k = ({ ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] } as Record<string, P>)[e.key];
      const t = e.target as HTMLElement | null;
      if (!k || (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable))) return;
      e.preventDefault();
      dir(k[0], k[1]);
    };
    window.addEventListener("keydown", kh);
    return () => {
      clearInterval(iv);
      window.removeEventListener("keydown", kh);
    };
  }, [dir]);

  const body = new Set(s.sn.map((p) => p[0] + p[1] * W));
  const hd = s.sn[0][0] + s.sn[0][1] * W;
  const hint = s.won
    ? "You ate the whole 404. The page still isn’t here."
    : s.crash
    ? "You bit yourself. Press an arrow to play again."
    : s.run
    ? "Use the arrows to steer."
    : "Eat the 404: press an arrow to start.";

  const Pad = ({ className = "" }: { className?: string }) => (
    <div className={`grid grid-cols-3 gap-1.5 ${className}`} aria-label="Controls">
      {([["", 0, 0], ["▲", 0, -1], ["", 0, 0], ["◀", -1, 0], ["▼", 0, 1], ["▶", 1, 0]] as [string, number, number][]).map(([l, x, y], i) =>
        l ? (
          <button
            key={i}
            type="button"
            onClick={() => dir(x, y)}
            aria-label={{ "▲": "Up", "▼": "Down", "◀": "Left", "▶": "Right" }[l]}
            className="grid h-11 w-11 place-items-center rounded-lg bg-[#1A1A1A] text-[14px] text-white shadow-[inset_0_0_0_1px_#333] transition-transform duration-100 ease-[cubic-bezier(.32,.72,0,1)] active:scale-95 active:bg-lime active:text-ink"
          >
            {l}
          </button>
        ) : (
          <span key={i} />
        )
      )}
    </div>
  );

  return (
    <main data-nf className="flex min-h-[calc(100svh-64px)] flex-col bg-ink px-4 pb-8 pt-6 text-white md:px-14 md:pt-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#A3A3A3]">Error 404 · Page not found</p>
          <h1 className="m-0 mt-1 text-[14px] font-normal leading-[1.4] text-[#D4D4D4] md:text-[15px]">The page you’re looking for doesn’t exist or has been moved.</h1>
        </div>
        <Link href="/" className="shrink-0 rounded-[10px] bg-lime px-4 py-2.5 text-[14px] font-bold text-ink">
          <span className="hidden md:inline">Back to home</span><span className="md:hidden">Home</span> →
        </Link>
      </div>

      <div className="mx-auto mt-8 w-full max-w-[880px] md:mt-12 md:flex-1">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
          <span className="text-lime">Pixels eaten {String(s.eaten.length).padStart(2, "0")} / {FOOD.length}</span>
          <span className="text-[#A3A3A3] normal-case tracking-normal" aria-live="polite">{hint}</span>
        </div>
        <div className="mt-2 grid gap-[3px] rounded-xl bg-[#111] p-2 shadow-[inset_0_0_0_1px_#2A2A2A] md:p-3" style={{ gridTemplateColumns: `repeat(${W}, 1fr)` }} role="img" aria-label="Snake game: the lime pixels spell 404">
          {Array.from({ length: W * H }, (_, i) => (
            <span
              key={i}
              className="aspect-square rounded-[2px]"
              style={{ background: i === hd ? "#FFFFFF" : body.has(i) ? "#A3A3A3" : FOOD.includes(i) && !s.eaten.includes(i) ? "#CCFF4D" : "#1A1A1A" }}
            />
          ))}
        </div>
        <Pad className="mx-auto mt-5 w-fit md:hidden" />
      </div>

      <div className="mt-8 flex items-end justify-between gap-6">
        <div>
          <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#A3A3A3]">Or start with a tool</p>
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
            {TOOLS.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="inline-block rounded-full px-3 py-1.5 text-[13px] font-bold shadow-[inset_0_0_0_1px_#525252] transition-colors duration-150 hover:bg-lime hover:text-ink">
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Pad className="hidden md:grid" />
      </div>
    </main>
  );
}
