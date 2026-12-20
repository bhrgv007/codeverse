"use client";

import React, { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { SAMPLE_LEADERBOARD } from "@/data/gamification";
import { getLevelInfo } from "@/lib/utils";
import { Trophy, Flame, Lock } from "lucide-react";

export default function LeaderboardPage() {
  const { user, progress, updateSettings } = useCodeVerse();
  const [tab, setTab] = useState<"weekly" | "monthly" | "friends">("weekly");
  const levelInfo = getLevelInfo(progress.xp);

  const entries = useMemo(() => {
    const me = {
      id: "me",
      name: user?.name ?? "You",
      initials: user?.avatarInitials ?? "YO",
      levelTitle: levelInfo.title,
      weeklyXp: progress.streak.dailyXpToday + progress.xp,
      monthlyXp: progress.xp,
      streak: progress.streak.current,
      isFriend: true,
      isCurrentUser: true,
      location: "Hyderabad",
    };

    const list =
      progress.settings.leaderboardVisibility === "private"
        ? [...SAMPLE_LEADERBOARD]
        : [...SAMPLE_LEADERBOARD, me];

    const filtered = tab === "friends" ? list.filter((e) => e.isFriend) : list;
    return filtered.sort((a, b) =>
      tab === "monthly" ? b.monthlyXp - a.monthlyXp : b.weeklyXp - a.weeklyXp
    );
  }, [tab, user, progress, levelInfo.title]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="amber" className="mb-2">Community Rankings</Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Leaderboard</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Sample cohort rankings combined with your live progress. Privacy controls apply immediately.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
            {(["weekly", "monthly", "friends"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-lg px-3.5 py-1.5 capitalize ${
                  tab === t ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="cv-card flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
          <div className="flex items-center gap-2 text-[var(--text-secondary)]">
            <Lock className="h-4 w-4 text-[var(--accent-text)]" />
            <span>Your leaderboard visibility:</span>
          </div>
          <select
            value={progress.settings.leaderboardVisibility}
            onChange={(e) =>
              updateSettings({
                leaderboardVisibility: e.target.value as "public" | "friends" | "private",
              })
            }
            aria-label="Leaderboard privacy"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold"
          >
            <option value="public">Public (Visible to all)</option>
            <option value="friends">Friends Only</option>
            <option value="private">Private (Hidden)</option>
          </select>
        </div>

        <div className="cv-card overflow-hidden">
          <div className="divide-y divide-[var(--border-subtle)]">
            {entries.map((entry, idx) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between gap-4 px-5 py-4 ${
                  entry.isCurrentUser ? "bg-[var(--accent-soft)]" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono-code text-xs font-bold ${
                      idx === 0
                        ? "border border-[#d0683a]/40 bg-[#d0683a]/15 text-[#9c421a]"
                        : idx === 1
                          ? "border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                          : idx === 2
                            ? "border border-[#d8892b]/40 bg-[#d8892b]/15 text-[#8a510c]"
                            : "text-[var(--text-muted)]"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-bold text-[var(--text-primary)]">
                    {entry.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {entry.name}{" "}
                      {entry.isCurrentUser && (
                        <Badge variant="violet" className="ml-1">You</Badge>
                      )}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {entry.levelTitle} · {entry.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <span className="hidden items-center gap-1 text-xs text-[var(--status-warn)] sm:flex">
                    <Flame className="h-3.5 w-3.5" /> {entry.streak}d
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-code text-sm font-bold text-[var(--accent-text)]">
                    <Trophy className="h-3.5 w-3.5 text-amber-400" />
                    {tab === "monthly" ? entry.monthlyXp : entry.weeklyXp} XP
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
