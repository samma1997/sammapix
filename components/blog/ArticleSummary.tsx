"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface ArticleSummaryProps {
  summaryPoints: string[];
  children: React.ReactNode;
}

export default function ArticleSummary({ summaryPoints, children }: ArticleSummaryProps) {
  const [mode, setMode] = useState<"full" | "tldr">("full");

  return (
    <div>
      {/* Toggle */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => setMode("full")}
          className={`px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors ${
            mode === "full"
              ? "bg-ink text-white"
              : "border border-hair text-grey hover:text-grey"
          }`}
        >
          Full Article
        </button>
        <button
          onClick={() => setMode("tldr")}
          className={`px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors ${
            mode === "tldr"
              ? "bg-ink text-white"
              : "border border-hair text-grey hover:text-grey"
          }`}
        >
          Summary
        </button>
      </div>

      {/* Content */}
      {mode === "tldr" ? (
        <div className="bg-[#F6F6F1] border border-[#E5E5E0] rounded-[6px] p-5">
          <ul className="space-y-3">
            {summaryPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={18}
                  strokeWidth={1.5}
                  className="text-ink shrink-0 mt-0.5"
                />
                <span className="text-[14px] text-ink leading-relaxed">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>{children}</>
      )}
    </div>
  );
}
