import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-base)] px-4 text-center">
      <div className="max-w-md space-y-3 rounded-2xl border-2 border-[#1d1b18] bg-[var(--bg-surface)] p-6 shadow-[4px_4px_0_#1d1b18]">
        <p className="font-mono-code text-xs font-bold uppercase text-[var(--accent-text)]">404</p>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Page not found</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          That route does not exist in CodeVerse. Jump back to your learning dashboard or explore all 23 worlds.
        </p>
        <div className="flex justify-center gap-2 pt-2">
          <Link href="/dashboard" className="cv-btn-primary px-4 py-2 text-xs font-semibold">
            Dashboard
          </Link>
          <Link href="/learn" className="rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold">
            Learn Worlds
          </Link>
        </div>
      </div>
    </div>
  );
}
