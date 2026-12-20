"use client";

import React from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, ProgressBar } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { ACHIEVEMENTS } from "@/data/gamification";
import { getLevelInfo, LEVEL_LADDER } from "@/lib/utils";
import { Award, CheckCircle2, Lock } from "lucide-react";

export default function AchievementsPage() {
  const { progress } = useCodeVerse();
  const levelInfo = getLevelInfo(progress.xp);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Badge variant="violet" className="mb-2">Badges &amp; Tiers</Badge>
          <h1 className="text-2xl font-bold sm:text-3xl">Achievements</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Unlocked {progress.unlockedAchievementIds.length} of {ACHIEVEMENTS.length} badges through real learning milestones.
          </p>
        </div>

        <section className="cv-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs text-[var(--text-muted)]">Level Progression Ladder</p>
              <h2 className="text-lg font-bold">
                Level {levelInfo.level}: {levelInfo.title} ({progress.xp} XP)
              </h2>
            </div>
            <Badge variant="cyan">{levelInfo.progressPercent}% to next tier</Badge>
          </div>
          <ProgressBar value={levelInfo.progressPercent} className="mt-4" />
          <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
            {LEVEL_LADDER.map((tier) => {
              const reached = progress.xp >= tier.minXp;
              return (
                <div
                  key={tier.level}
                  className={`rounded-xl border p-2.5 text-center text-[10px] ${
                    reached
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                  }`}
                >
                  <p className="font-mono-code font-bold">L{tier.level}</p>
                  <p className="mt-0.5 truncate font-medium">{tier.title}</p>
                  <p className="mt-0.5 opacity-75">{tier.minXp}</p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = progress.unlockedAchievementIds.includes(a.id);
            return (
              <div
                key={a.id}
                className={`cv-card p-5 ${
                  unlocked ? "border-emerald-500/40 bg-emerald-500/5" : "opacity-80"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      unlocked
                        ? "bg-emerald-500/20 text-[var(--status-ok)]"
                        : "bg-[var(--bg-surface)] text-[var(--text-muted)]"
                    }`}
                  >
                    {unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </div>
                  <Badge variant={unlocked ? "emerald" : "default"}>
                    {unlocked ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" /> Unlocked
                      </>
                    ) : (
                      `+${a.xpBonus} XP`
                    )}
                  </Badge>
                </div>
                <h3 className="mt-4 text-base font-bold">{a.title}</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{a.description}</p>
                <p className="mt-3 text-[11px] font-medium text-[var(--accent-text)]">{a.conditionLabel}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
