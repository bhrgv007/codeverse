"use client";

import React from "react";
import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="max-w-md space-y-3 rounded-2xl border-2 border-[#1d1b18] bg-[var(--bg-surface)] p-6 shadow-[4px_4px_0_#1d1b18]">
        <h1 className="text-xl font-bold text-[var(--text-primary)]">Something went wrong</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          {error.message || "An unexpected error occurred while rendering this page."}
        </p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={reset}
            className="cv-btn-primary px-4 py-2 text-xs font-semibold"
          >
            Try Again
          </button>
          <Link href="/dashboard" className="rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
