import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  maxXp: number;
  nextTitle: string | null;
  progressPercent: number;
  accent: string;
}

export const LEVEL_LADDER = [
  { level: 1, title: "Beginner", minXp: 0, maxXp: 250, accent: "#38bdf8" },
  { level: 2, title: "Explorer", minXp: 250, maxXp: 600, accent: "#818cf8" },
  { level: 3, title: "Coder", minXp: 600, maxXp: 1100, accent: "#a78bfa" },
  { level: 4, title: "Developer", minXp: 1100, maxXp: 1800, accent: "#60a5fa" },
  { level: 5, title: "Problem Solver", minXp: 1800, maxXp: 2700, accent: "#22d3ee" },
  { level: 6, title: "Engineer", minXp: 2700, maxXp: 3800, accent: "#c084fc" },
  { level: 7, title: "AI Explorer", minXp: 3800, maxXp: 5200, accent: "#38bdf8" },
  { level: 8, title: "AI Engineer", minXp: 5200, maxXp: 7000, accent: "#8b5cf6" },
  { level: 9, title: "Master", minXp: 7000, maxXp: 10000, accent: "#f59e0b" },
] as const;

export function getLevelInfo(xp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  let idx = 0;
  for (let i = 0; i < LEVEL_LADDER.length; i++) {
    if (safeXp >= LEVEL_LADDER[i].minXp) idx = i;
  }
  const current = LEVEL_LADDER[idx];
  const next = LEVEL_LADDER[idx + 1] ?? null;
  const span = Math.max(1, current.maxXp - current.minXp);
  const progressPercent = next
    ? Math.min(100, Math.max(0, Math.round(((safeXp - current.minXp) / span) * 100)))
    : 100;

  return {
    level: current.level,
    title: current.title,
    minXp: current.minXp,
    maxXp: current.maxXp,
    nextTitle: next ? next.title : null,
    progressPercent,
    accent: current.accent,
  };
}

export function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Just now";
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}
