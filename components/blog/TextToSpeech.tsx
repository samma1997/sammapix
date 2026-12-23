"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause } from "lucide-react";

type TTSState = "idle" | "playing" | "paused" | "error";

interface TimingSegment {
  start: number;
  end: number;
  text: string;
}

interface TextToSpeechProps {
  slug: string;
  articleRef: React.RefObject<HTMLElement | null>;
  locale?: "en" | "it";
}

export default function TextToSpeech({ slug, articleRef, locale = "en" }: TextToSpeechProps) {
  const L = locale === "it"
    ? { listen: "Ascolta l’articolo", unavailable: "Audio non disponibile", stop: "Ferma", play: "Riproduci", pause: "Pausa" }
    : { listen: "Listen to article", unavailable: "Audio unavailable", stop: "Stop", play: "Play", pause: "Pause" };
  const [state, setState] = useState<TTSState>("idle");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [exists, setExists] = useState<boolean | null>(null);
  const timingRef = useRef<TimingSegment[]>([]);
  const elementsRef = useRef<Element[]>([]);
  const prevHighlightRef = useRef<Element | null>(null);

  const audioUrl = `/blog/audio/${slug}.mp3`;
  const timingUrl = `/blog/audio/${slug}.json`;

  // Check if audio + timing files exist, load timing
  useEffect(() => {
    Promise.all([
      fetch(audioUrl, { method: "HEAD" }),
      fetch(timingUrl).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([audioRes, timingData]) => {
        setExists(audioRes.ok && timingData !== null);
        if (timingData) timingRef.current = timingData;
      })
      .catch(() => setExists(false));
  }, [audioUrl, timingUrl]);

  const clearHighlight = useCallback(() => {
    if (prevHighlightRef.current) {
      prevHighlightRef.current.classList.remove("tts-active");
      prevHighlightRef.current = null;
    }
  }, []);

  const updateHighlight = useCallback(
    (time: number) => {
      const timing = timingRef.current;
      const els = elementsRef.current;
      if (timing.length === 0 || els.length === 0) return;

      // Find which segment we're in based on actual timestamps
      let segIdx = -1;
      for (let i = timing.length - 1; i >= 0; i--) {
        if (time >= timing[i].start) {
          segIdx = i;
          break;
        }
      }

      if (segIdx < 0 || segIdx >= els.length) return;

      const el = els[segIdx];
      if (el && el !== prevHighlightRef.current) {
        clearHighlight();
        el.classList.add("tts-active");
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        prevHighlightRef.current = el;
      }
    },
    [clearHighlight],
  );

  // Setup audio element
  useEffect(() => {
    if (!exists) return;

    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));

    audio.addEventListener("timeupdate", () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration > 0) {
        setProgress((audio.currentTime / audio.duration) * 100);
        updateHighlight(audio.currentTime);
      }
    });

    audio.addEventListener("ended", () => {
      setState("idle");
      setProgress(0);
      setCurrentTime(0);
      clearHighlight();
    });

    audio.addEventListener("error", () => {
      setState("error");
      clearHighlight();
    });

    return () => {
      audio.pause();
      audio.src = "";
      clearHighlight();
    };
  }, [exists, audioUrl, updateHighlight, clearHighlight]);

  // Build element list on play — skip elements inside [data-tts-skip]
  const buildElementMap = useCallback(() => {
    if (!articleRef.current) return;
    elementsRef.current = Array.from(
      articleRef.current.querySelectorAll("h2, h3, p, li"),
    ).filter((el) => !el.closest("[data-tts-skip]"));
  }, [articleRef]);

  function handlePlayPause() {
    const audio = audioRef.current;
    if (!audio) return;

    if (state === "idle" || state === "error") {
      buildElementMap();
      audio.play().then(() => setState("playing")).catch(() => setState("error"));
    } else if (state === "playing") {
      audio.pause();
      setState("paused");
    } else if (state === "paused") {
      audio.play().then(() => setState("playing")).catch(() => setState("error"));
    }
  }

  function handleStop() {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setState("idle");
    setProgress(0);
    setCurrentTime(0);
    clearHighlight();
  }

  function handleSeek(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = pct * duration;
  }

  function formatTime(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  if (exists === null || exists === false) return null;

  return (
    <div className="mt-5">
      <div className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 shadow-[inset_0_0_0_1.5px_#0A0A0A]">

        <button
          onClick={handlePlayPause}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-lime transition-transform duration-150 ease-[cubic-bezier(.32,.72,0,1)] active:scale-95"
          aria-label={state === "playing" ? L.pause : L.play}
        >
          {state === "playing" ? (
            <Pause size={16} strokeWidth={2.5} fill="currentColor" />
          ) : (
            <Play size={16} strokeWidth={2.5} fill="currentColor" className="ml-0.5" />
          )}
        </button>

        {state === "idle" && (
          <span className="text-[13px] font-bold">{L.listen}</span>
        )}

        {(state === "playing" || state === "paused") && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#A3A3A3] tabular-nums w-8">
              {formatTime(currentTime)}
            </span>
            <div
              onClick={handleSeek}
              className="w-24 sm:w-48 h-1.5 bg-hair rounded-full overflow-hidden cursor-pointer"
            >
              <div
                className="h-full bg-ink rounded-full transition-[width] duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] text-[#A3A3A3] tabular-nums w-8">
              {formatTime(duration)}
            </span>
            <button
              onClick={handleStop}
              className="text-[11px] text-[#A3A3A3] hover:text-[#525252] transition-colors ml-1"
            >
              {L.stop}
            </button>
          </div>
        )}

        {state === "error" && (
          <span className="text-[13px] text-[#A3A3A3]">{L.unavailable}</span>
        )}
      </div>
    </div>
  );
}
