"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[dashboard] Error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <p className="text-6xl font-bold text-[#E5E5E5] mb-4">
        Oops
      </p>
      <h2 className="font-display text-xl font-semibold text-ink mb-2">
        Something went wrong
      </h2>
      <p className="text-sm text-grey mb-6 text-center max-w-md">
        An unexpected error occurred in your dashboard. You can try again
        or head back to browse all tools.
      </p>
      <div className="flex items-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink text-white text-sm font-medium rounded-md hover:bg-ink/85 transition-colors"
        >
          Try again
        </button>
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-grey border border-hair rounded-md hover:bg-paper transition-colors"
        >
          Back to tools
        </Link>
      </div>
    </div>
  );
}
