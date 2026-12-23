"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

// ── Constants ─────────────────────────────────────────────────────────────────

// Spring easing — Emil Kowalski standard
const SPRING = "cubic-bezier(0.32,0.72,0,1)";

const STORAGE_KEY = "sx_voted";

// ── Tool definitions ──────────────────────────────────────────────────────────

type Tool = {
  key: string;
  label: string;
  sub: string;
};

const TOOLS: Tool[] = [
  {
    key: "audio-converter",
    label: "Audio Converter",
    sub: "MP3, WAV, M4A, FLAC",
  },
  {
    key: "text-diff",
    label: "Text Diff",
    sub: "Compare two texts or code files",
  },
  {
    key: "word-pdf",
    label: "PDF to Word",
    sub: "Turn a PDF back into an editable document",
  },
  {
    key: "csv-cleaner",
    label: "CSV Viewer and Cleaner",
    sub: "Filter, sort, clean spreadsheets",
  },
  {
    key: "markdown-pdf",
    label: "Markdown to PDF",
    sub: "Also exports to HTML",
  },
  {
    key: "unit-converter",
    label: "Unit Converter",
    sub: "Length, weight, temp, speed",
  },
  {
    key: "step-stl",
    label: "STEP to STL",
    sub: "3D and CAD file converter",
  },
  {
    key: "epoch",
    label: "Timestamp Converter",
    sub: "Epoch, ISO 8601, timezone",
  },
];

const ALLOWED_KEYS = new Set(TOOLS.map((t) => t.key));

// Asked for here before, now real tools: link to them instead of asking for votes.
const ALREADY_HERE = [
  { href: "/tools/image-to-text", label: "Image to Text (OCR)" },
  { href: "/tools/color-picker", label: "Color Picker" },
  { href: "/tools/word-to-pdf", label: "Word to PDF" },
];

// ── Types ─────────────────────────────────────────────────────────────────────

type Votes = Record<string, number>;
type Phase = "vote" | "submitting" | "thanks";

// ── localStorage helpers ──────────────────────────────────────────────────────

function getStoredVote(): string[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter((s): s is string => typeof s === "string");
    // Legacy: single string vote
    if (typeof parsed === "string") return [parsed];
    return null;
  } catch {
    return null;
  }
}

function storeVote(keys: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
  } catch {
    // ignore
  }
}

async function fetchVotes(): Promise<Votes> {
  try {
    const res = await fetch("/api/vote", { cache: "no-store" });
    if (!res.ok) return {};
    const data = (await res.json()) as { votes: Votes };
    return data.votes ?? {};
  } catch {
    return {};
  }
}

// ── Result bar: grows to its width ───────────────────────────────────────────

function ResultBar({ tool, count, total, isWinner, wasVoted, delay }: { tool: Tool; count: number; total: number; isWinner: boolean; wasVoted: boolean; delay: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    bar.style.width = "0%";
    const id = setTimeout(() => {
      bar.style.width = `${pct}%`;
    }, delay);
    return () => clearTimeout(id);
  }, [pct, delay]);

  return (
    <div className="py-3">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-[15px] font-bold">{tool.label}</span>
          {wasVoted && <span className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.06em] shadow-[inset_0_0_0_1px_#0A0A0A]">Your pick</span>}
          {isWinner && <span className="shrink-0 rounded-full bg-lime px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-ink shadow-[inset_0_0_0_1px_#0A0A0A]">Winning</span>}
        </div>
        <span className="shrink-0 font-mono text-[13px] font-bold tabular-nums">{pct}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-[4px] bg-paper shadow-[inset_0_0_0_1px_#E5E5E0]">
        <div ref={barRef} className={`h-full ${isWinner ? "bg-lime shadow-[inset_0_0_0_1.5px_#0A0A0A]" : "bg-ink"}`} style={{ width: "0%", transition: `width 700ms ${SPRING}` }} />
      </div>
    </div>
  );
}

// ── Selection card ────────────────────────────────────────────────────────────

function ToolCard({ tool, n, selected, onToggle, disabled }: { tool: Tool; n: number; selected: boolean; onToggle: () => void; disabled: boolean }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-pressed={selected}
      className={`flex min-h-[120px] w-full flex-col items-start gap-2.5 rounded-2xl p-3.5 text-left transition-[background-color,transform] duration-200 ease-[cubic-bezier(.32,.72,0,1)] enabled:active:scale-[0.98] md:min-h-[168px] md:p-5 ${selected ? "bg-lime shadow-[inset_0_0_0_2px_#0A0A0A]" : "bg-white shadow-[inset_0_0_0_1.5px_#0A0A0A] enabled:hover:bg-paper"}`}
    >
      <span className="flex w-full items-center justify-between">
        <span className={`font-mono text-[12px] ${selected ? "text-ink" : "text-grey"}`}>{String(n).padStart(2, "0")}</span>
        <span aria-hidden="true" className={`grid h-6 w-6 place-items-center rounded-md font-mono text-[16px] font-bold leading-none shadow-[inset_0_0_0_2px_#0A0A0A] ${selected ? "bg-lime" : "bg-white"}`}>{selected ? "✓" : ""}</span>
      </span>
      <span className="mt-auto font-display text-[17px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[22px]">{tool.label}</span>
      <span className={`text-[12px] leading-[1.4] md:text-[14px] ${selected ? "text-ink" : "text-grey"}`}>{tool.sub}</span>
    </button>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function VoteClient() {
  const [selected, setSelected] = useState<string[]>([]);
  const [suggestion, setSuggestion] = useState("");
  const [phase, setPhase] = useState<Phase>("vote");
  const [votes, setVotes] = useState<Votes | null>(null);
  const [loadingVotes, setLoadingVotes] = useState(false);
  const [previousSelections, setPreviousSelections] = useState<string[]>([]);
  const [sendFailed, setSendFailed] = useState(false);

  // On mount: check localStorage for prior vote
  useEffect(() => {
    const prior = getStoredVote();
    if (prior && prior.length > 0) {
      const valid = prior.filter((k) => ALLOWED_KEYS.has(k));
      setPreviousSelections(valid);
      setPhase("thanks");
      setLoadingVotes(true);
      fetchVotes()
        .then(setVotes)
        .finally(() => setLoadingVotes(false));
    }
  }, []);

  const toggleTool = useCallback((key: string) => {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }, []);

  const canSubmit = selected.length > 0 || suggestion.trim().length > 0;

  const handleSubmit = useCallback(async () => {
    if (!canSubmit || phase !== "vote") return;
    setPhase("submitting");

    setSendFailed(false);
    let ok = false;
    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tools: selected,
          suggestion: suggestion.trim() || undefined,
        }),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }
    // Don't say "Vote recorded" when it wasn't: stay on the form with a message.
    if (!ok) {
      setSendFailed(true);
      setPhase("vote");
      return;
    }
    if (selected.length > 0) {
      storeVote(selected);
      setPreviousSelections(selected);
    }

    // Fetch live results
    setLoadingVotes(true);
    const v = await fetchVotes();
    setVotes(v);
    setLoadingVotes(false);
    setPhase("thanks");
  }, [canSubmit, phase, selected, suggestion]);

  const refreshResults = useCallback(async () => {
    setLoadingVotes(true);
    const v = await fetchVotes();
    setVotes(v);
    setLoadingVotes(false);
  }, []);

  // ── Derived values ───────────────────────────────────────────────────────
  // Only the tools on the list count: old keys (tools that now exist) stay out of the %.

  const total = votes ? TOOLS.reduce((sum, t) => sum + (votes[t.key] ?? 0), 0) : 0;
  const maxCount = votes ? Math.max(...TOOLS.map((t) => votes[t.key] ?? 0), 0) : 0;
  const sortedTools = votes ? [...TOOLS].sort((a, b) => (votes[b.key] ?? 0) - (votes[a.key] ?? 0)) : TOOLS;

  const sent = phase === "thanks";
  const picked = sent ? previousSelections : selected;
  const names = picked.map((k) => TOOLS.find((t) => t.key === k)?.label).filter(Boolean).join(", ");

  return (
    <main className="min-h-screen bg-white text-ink">
      <section className="flex flex-col gap-5 px-4 pb-8 pt-6 md:gap-8 md:p-14 md:pt-16">
        <header className="flex flex-col gap-4">
          <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Vote · next free tool</p>
          <h1 className="m-0 font-display text-[38px] font-bold leading-[.95] tracking-[-0.055em] md:text-[76px]">What should we build next?</h1>
          <p className="m-0 max-w-[560px] text-[16px] leading-[1.5] text-grey md:text-[19px]">Pick the tools you want. You can choose more than one, or tell us your own idea.</p>
        </header>

        <div className="grid grid-cols-2 gap-2.5 md:gap-3.5 lg:grid-cols-4">
          {TOOLS.map((tool, i) => (
            <ToolCard key={tool.key} tool={tool} n={i + 1} selected={picked.includes(tool.key)} onToggle={() => toggleTool(tool.key)} disabled={phase !== "vote"} />
          ))}
        </div>

        {!sent ? (
          <div className="flex flex-col gap-5 rounded-[18px] bg-ink p-5 text-white md:flex-row md:items-end md:justify-between md:p-7">
            <div className="flex max-w-[620px] flex-1 flex-col gap-2.5">
              <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime" aria-live="polite">
                {selected.length ? `${selected.length} tool${selected.length > 1 ? "s" : ""} picked` : "Nothing picked yet"}
              </p>
              <label htmlFor="suggestion" className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime">Something else?</label>
              <textarea
                id="suggestion"
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                maxLength={300}
                rows={3}
                placeholder="Tell us the tool you wish existed"
                disabled={phase === "submitting"}
                className="h-24 w-full resize-none rounded-xl bg-transparent p-3.5 text-[16px] text-white shadow-[inset_0_0_0_1.5px_#FFFFFF] outline-none placeholder:text-[#A3A3A3] focus:shadow-[inset_0_0_0_2px_#CCFF4D] disabled:opacity-60 md:text-[15px]"
              />
              <span className="self-end font-mono text-[11px] text-[#A3A3A3]">{suggestion.length} / 300</span>
            </div>
            <div className="flex flex-col gap-2.5">
              {sendFailed && <p role="alert" className="m-0 text-[14px] font-bold">Your vote didn’t go through. Please try again.</p>}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit || phase === "submitting"}
                className="flex h-[60px] items-center justify-center rounded-xl bg-lime px-7 text-[17px] font-bold text-ink transition-[background-color,transform] duration-150 ease-[cubic-bezier(.32,.72,0,1)] enabled:hover:bg-white enabled:active:scale-[.98] disabled:cursor-not-allowed disabled:bg-hair"
              >
                {phase === "submitting" ? "Sending…" : canSubmit ? "Send my vote" : "Pick at least one tool"}
              </button>
              <p className="m-0 text-[14px] text-[#A3A3A3]">One vote per tool a day. Ideas are never shown in public.</p>
            </div>
          </div>
        ) : (
          <>
            <div role="status" className="flex flex-col gap-3.5 rounded-[18px] bg-lime p-6 shadow-[inset_0_0_0_2px_#0A0A0A] md:p-8">
              <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Thank you</p>
              <p className="m-0 font-display text-[32px] font-bold leading-none tracking-[-0.04em] md:text-[40px]">{names ? "Vote recorded." : "Idea sent."}</p>
              {names && <p className="m-0 text-[16px]">You voted for {names}.</p>}
              <Link href="/tools" className="self-start text-[15px] font-bold underline underline-offset-4">Explore all SammaPix tools →</Link>
            </div>

            <section className="overflow-hidden rounded-[18px] shadow-[inset_0_0_0_1.5px_#0A0A0A]" aria-labelledby="results">
              <div className="flex items-center justify-between bg-ink px-5 py-3 text-white">
                <h2 id="results" className="m-0 text-white font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                  Live results{!loadingVotes && total > 0 ? ` · ${total} vote${total !== 1 ? "s" : ""}` : ""}
                </h2>
                <button type="button" onClick={refreshResults} disabled={loadingVotes} className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime disabled:opacity-60">
                  {loadingVotes ? "Loading…" : "Refresh"}
                </button>
              </div>
              <div className="grid gap-x-10 px-5 py-2 md:grid-cols-2">
                {votes ? (
                  sortedTools.map((tool, i) => (
                    <ResultBar key={tool.key} tool={tool} count={votes[tool.key] ?? 0} total={total} isWinner={maxCount > 0 && (votes[tool.key] ?? 0) === maxCount} wasVoted={previousSelections.includes(tool.key)} delay={i * 60} />
                  ))
                ) : (
                  <p className="m-0 py-8 text-[14px] text-grey">Loading results…</p>
                )}
              </div>
            </section>
          </>
        )}
      </section>

      <section className="flex flex-col gap-3 px-4 pb-14 md:px-14 md:pb-16" aria-labelledby="here">
        <h2 id="here" className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Already on SammaPix</h2>
        <div className="flex flex-wrap gap-2.5">
          {ALREADY_HERE.map((t) => (
            <Link key={t.href} href={t.href} className="inline-flex flex-wrap items-center gap-x-2 rounded-full px-4 py-2.5 text-[15px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-colors duration-150 hover:bg-lime">
              {t.label} <span className="font-mono text-[12px] font-normal text-grey">{t.href}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
