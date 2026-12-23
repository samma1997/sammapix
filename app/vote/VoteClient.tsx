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
    sub: "Word to PDF is already here: this is the way back",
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
    sub: "Length, weight, temp, speed...",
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
      className={`relative flex h-full w-full flex-col items-start rounded-2xl p-4 text-left shadow-[inset_0_0_0_1.5px_#0A0A0A] transition-[background-color,transform] duration-200 ease-[cubic-bezier(.32,.72,0,1)] active:scale-[0.98] disabled:opacity-60 ${selected ? "bg-lime" : "bg-white hover:bg-paper"}`}
    >
      <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-ink/60">{String(n).padStart(2, "0")}</span>
      <span className={`absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-[5px] text-[11px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A] ${selected ? "bg-ink text-lime" : "bg-white text-transparent"}`} aria-hidden="true">✓</span>
      <span className="mt-6 text-[15px] font-bold leading-tight">{tool.label}</span>
      <span className="mt-1 text-[12.5px] leading-snug text-ink/70">{tool.sub}</span>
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

  return (
    <main className="min-h-screen bg-white text-ink">
      <div className="mx-auto max-w-[880px] px-4 pb-20 pt-8 md:px-8 md:pt-14">
        <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-grey">Shape what we build</p>

        {phase === "vote" || phase === "submitting" ? (
          <>
            <h1 className="m-0 mt-3 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[60px]">
              What should we <span className="bg-lime px-1.5">build next?</span>
            </h1>
            <p className="m-0 mt-4 max-w-[560px] text-[16px] leading-[1.5] text-grey md:text-[18px]">
              You use these tools every day. Tell us what to build next. We actually build the winner.
            </p>

            <div className="mt-10 flex items-center justify-between">
              <p className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">Pick your favorites · more than one is fine</p>
              {selected.length > 0 && (
                <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-bold text-lime">{selected.length} selected</span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {TOOLS.map((tool, i) => (
                <ToolCard key={tool.key} tool={tool} n={i + 1} selected={selected.includes(tool.key)} onToggle={() => toggleTool(tool.key)} disabled={phase === "submitting"} />
              ))}
            </div>

            <p className="m-0 mt-4 text-[13px] text-grey">
              Already here:{" "}
              {ALREADY_HERE.map((t, i) => (
                <span key={t.href}>
                  {i > 0 && " · "}
                  <Link href={t.href} className="font-bold text-ink underline decoration-lime decoration-[3px] underline-offset-2">{t.label}</Link>
                </span>
              ))}
            </p>

            <div className="mt-10">
              <label htmlFor="suggestion" className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                Something else? Tell us what tool you wish existed
              </label>
              <textarea
                id="suggestion"
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                maxLength={300}
                rows={3}
                placeholder="e.g. A tool that converts HEIC to JPG in bulk..."
                disabled={phase === "submitting"}
                className="w-full resize-none rounded-xl bg-white px-4 py-3 text-[15px] text-ink shadow-[inset_0_0_0_1.5px_#0A0A0A] outline-none placeholder:text-grey/70 focus:shadow-[inset_0_0_0_2px_#0A0A0A,0_0_0_3px_#CCFF4D] disabled:opacity-50"
              />
              {suggestion.length > 240 && <p className="m-0 mt-1 text-right font-mono text-[11px] text-grey">{300 - suggestion.length} characters left</p>}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit || phase === "submitting"}
              className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-ink text-[16px] font-bold text-white transition-colors duration-150 hover:bg-lime hover:text-ink disabled:cursor-not-allowed disabled:bg-hair disabled:text-grey"
            >
              {phase === "submitting" ? "Sending…" : "Send my vote →"}
            </button>
            {!canSubmit && <p className="m-0 mt-2 text-center text-[12px] text-grey">Pick at least one tool or write a suggestion.</p>}
            {sendFailed && (
              <p role="alert" className="m-0 mt-3 rounded-lg bg-paper p-3 text-[14px] shadow-[inset_0_0_0_1.5px_#0A0A0A]">
                Your vote didn’t go through. Please try again.
              </p>
            )}
          </>
        ) : (
          <>
            <h1 className="m-0 mt-3 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.05em] md:text-[56px]">
              <span className="bg-lime px-1.5">Vote recorded</span>, thank you.
            </h1>
            <p className="m-0 mt-4 max-w-[560px] text-[16px] leading-[1.5] text-grey">We will share updates with subscribers first. The winning tool gets built next.</p>

            {previousSelections.length > 0 && (
              <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
                {previousSelections.map((key) => {
                  const tool = TOOLS.find((t) => t.key === key);
                  return tool ? <li key={key} className="rounded-full bg-lime px-3 py-1.5 text-[13px] font-bold shadow-[inset_0_0_0_1.5px_#0A0A0A]">{tool.label}</li> : null;
                })}
              </ul>
            )}

            <section className="mt-10 overflow-hidden rounded-2xl shadow-[inset_0_0_0_1.5px_#0A0A0A]" aria-labelledby="results">
              <div className="flex items-center justify-between bg-ink px-5 py-3 text-white">
                <p id="results" className="m-0 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                  Live results{!loadingVotes && total > 0 ? ` · ${total} vote${total !== 1 ? "s" : ""}` : ""}
                </p>
                <button type="button" onClick={refreshResults} disabled={loadingVotes} className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-lime disabled:opacity-50">
                  {loadingVotes ? "Loading…" : "Refresh"}
                </button>
              </div>
              <div className="divide-y divide-hair px-5 py-2">
                {votes ? (
                  sortedTools.map((tool, i) => (
                    <ResultBar key={tool.key} tool={tool} count={votes[tool.key] ?? 0} total={total} isWinner={maxCount > 0 && (votes[tool.key] ?? 0) === maxCount} wasVoted={previousSelections.includes(tool.key)} delay={i * 60} />
                  ))
                ) : (
                  <p className="m-0 py-8 text-center text-[14px] text-grey">Loading results…</p>
                )}
              </div>
            </section>

            <Link href="/tools" className="mt-8 inline-flex h-12 items-center rounded-xl bg-ink px-5 text-[15px] font-bold text-white hover:bg-lime hover:text-ink">
              Explore all SammaPix tools →
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
