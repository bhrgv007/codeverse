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
    default: "bg-slate-800/80 text-slate-300 border-slate-700/70",
    violet: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    blue: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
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
        "h-2 w-full overflow-hidden rounded-full bg-slate-800/80",
        className
      )}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 transition-all duration-500 ease-out",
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
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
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
      <div className="h-4 w-1/3 rounded bg-slate-800" />
      <div className="mt-3 h-3 w-full rounded bg-slate-800/70" />
      <div className="mt-2 h-3 w-2/3 rounded bg-slate-800/70" />
    </div>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-400 shadow-lg shadow-violet-600/25">
        <span className="font-mono-code text-sm font-bold text-white">&lt;/&gt;</span>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
            Code<span className="cv-gradient-text">Verse</span>
          </span>
          <span className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
            Telugu-First CS & AI
          </span>
        </div>
      )}
    </div>
  );
}
