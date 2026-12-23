"use client";

import { useFoundingStatus } from "@/lib/hooks/useFoundingStatus";

export default function FoundingSpotsCounter() {
  const data = useFoundingStatus();
  if (!data || !data.active) return null;

  const percentage = ((data.totalSpots - data.spotsLeft) / data.totalSpots) * 100;
  const urgent = data.spotsLeft < 50;

  return (
    <div className="text-center mt-3">
      <div className="inline-flex items-center gap-2 text-xs font-medium text-grey">
        <span className={`inline-block w-2 h-2 rounded-full animate-pulse ${urgent ? "bg-[#B42318]" : "bg-lime"}`} />
        <span className="tabular-nums">
          <span className={`font-bold ${urgent ? "text-[#B42318]" : "text-ink"}`}>
            {data.spotsLeft}
          </span>{" "}
          of {data.totalSpots} founding spots left
        </span>
      </div>
      <div className="mt-1.5 w-48 mx-auto h-1.5 bg-[#E5E5E5] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${urgent ? "bg-[#B42318]" : "bg-ink"}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
