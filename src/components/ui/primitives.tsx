"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { Difficulty, QuestionDifficulty } from "@/types/codeverse";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "violet" | "cyan" | "blue" | "emerald" | "amber" | "rose";
  className?: string;
}) {
  const styles: Record<string, string> = {
    default: "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]",
    violet: "bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent)]/30",
    cyan: "bg-[#cfe3b2]/55 text-[#2d3b1b] border-[#a5bf80]",
    blue: "bg-[var(--bg-surface-hover)] text-[var(--text-primary)] border-[var(--border-strong)]",
    emerald: "bg-[#cfe3b2]/65 text-[#1f2d14] border-[#8eb060]",
    amber: "bg-[#f5e3bf] text-[#6d4506] border-[#d9b66f]",
    rose: "bg-[#f4d3cd] text-[#7c271c] border-[#d6958b]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-code text-[11px] font-medium tracking-wide",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function DifficultyBadge({ level }: { level: Difficulty | QuestionDifficulty }) {
  if (level === "Beginner" || level === "Easy") {
    return <Badge variant="emerald">{level}</Badge>;
  }
  if (level === "Intermediate" || level === "Medium") {
    return <Badge variant="amber">{level}</Badge>;
  }
  return <Badge variant="rose">{level}</Badge>;
}

export function ProgressBar({
  value,
  max = 100,
  className,
  barClassName,
}: {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
}) {
  const pct = Math.min(100, Math.max(0, max > 0 ? (value / max) * 100 : 0));
  return (
    <div
      className={cn(
        "h-2 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)]",
        className
      )}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out",
          barClassName
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="cv-card flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-text)]">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[var(--text-primary)]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="cv-card animate-pulse p-5">
      <div className="h-4 w-1/3 rounded bg-[var(--border-subtle)]" />
      <div className="mt-3 h-3 w-full rounded bg-[var(--border-subtle)]" />
      <div className="mt-2 h-3 w-2/3 rounded bg-[var(--border-subtle)]" />
    </div>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        className="h-9 w-9 shrink-0"
        fill="none"
        role="img"
        aria-label="CodeVerse logo"
      >
        <rect x="6" y="7" width="52" height="52" rx="14" fill="#1D1B18" />
        <rect x="3" y="4" width="52" height="52" rx="14" fill="#F9F2E8" stroke="#1D1B18" strokeWidth="2.6" />
        <path d="M17 5.3H12C7.8 5.3 4.3 8.7 4.3 13V47C4.3 51.3 7.8 54.7 12 54.7H17V5.3Z" fill="#CFE3B2" stroke="#1D1B18" strokeWidth="2.2" />
        <path d="M27.5 23L21.5 30L27.5 37" stroke="#1D1B18" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M41.5 23L47.5 30L41.5 37" stroke="#1D1B18" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M36.5 20.5L32.5 39.5" stroke="#D0683A" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="47.5" cy="13.5" r="4" fill="#D0683A" stroke="#1D1B18" strokeWidth="1.8" />
      </svg>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-mono-code text-base font-bold tracking-tight text-[var(--text-primary)]">
            Code<span className="text-[var(--accent-text)]">Verse</span>
          </span>
          <span className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
            Multilingual CS &amp; AI
          </span>
        </div>
      )}
    </div>
  );
}
