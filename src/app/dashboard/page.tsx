"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge, ProgressBar } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { LESSONS } from "@/data/lessons";
import { WORLDS } from "@/data/worlds";
import { ACHIEVEMENTS } from "@/data/gamification";
import { FLASHCARDS, REVISION_NOTES } from "@/data/revision";
import { REALWORLD_EXAMPLES } from "@/data/realworld-examples";
import { countDueFlashcards, loadSrsMap } from "@/lib/srs";
import { formatRelativeDate, getLevelInfo } from "@/lib/utils";
import {
  ArrowRight,
  Flame,
  Zap,
  Trophy,
  BookOpen,
  AlertCircle,
  BookMarked,
  CheckCircle2,
  Compass,
  Play,
} from "lucide-react";

export default function DashboardPage() {
  const { user, progress } = useCodeVerse();
  const [dueCards, setDueCards] = useState<number>(FLASHCARDS.length);

  useEffect(() => {
    setDueCards(countDueFlashcards(FLASHCARDS.map((c) => c.id), loadSrsMap()));
  }, []);
  const levelInfo = getLevelInfo(progress.xp);
  const completedCount = progress.completedLessonIds.length;
  const totalLessons = LESSONS.length;
  const overallPercent = Math.round((completedCount / Math.max(1, totalLessons)) * 100);
  const nextLesson = LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ?? LESSONS[0];
  const recentCompleted = LESSONS.filter((l) => progress.completedLessonIds.includes(l.id)).slice(-3).reverse();

  // Calculate weak topics from quiz attempts
  const topicStats = new Map<string, { right: number; total: number }>();
  for (const a of progress.quizAttempts) {
    const cur = topicStats.get(a.topic) ?? { right: 0, total: 0 };
    topicStats.set(a.topic, { right: cur.right + (a.correct ? 1 : 0), total: cur.total + 1 });
  }
  const weakTopics = Array.from(topicStats.entries())
    .map(([topic, s]) => ({ topic, accuracy: Math.round((s.right / s.total) * 100), total: s.total }))
    .filter((t) => t.accuracy < 80)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3);

  const upcomingRevisions = REVISION_NOTES.filter(
    (n) => !progress.understoodNoteIds.includes(n.id)
  ).slice(0, 3);

  const recentAchievements = ACHIEVEMENTS.filter((a) =>
    progress.unlockedAchievementIds.includes(a.id)
  ).slice(-3);

  const maxWeeklyXp = Math.max(100, ...progress.streak.weeklyHistory.map((d) => d.xp));
  const displayName = user?.name?.split(" ")[0] ?? "Learner";
  const activeLang = progress.settings.language ?? "en";

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <section className="cv-card relative overflow-hidden bg-[var(--bg-elevated)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[var(--accent-text)]">
                {completedCount === 0
                  ? "Day 1 · Start here"
                  : `Day ${Math.max(1, progress.streak.current)} · Level ${levelInfo.level} (${levelInfo.title})`}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
                {completedCount === 0
                  ? `Start lesson 1: ${nextLesson.title} (${nextLesson.durationMinutes} min)`
                  : `${displayName}, next up: ${nextLesson.title} (${nextLesson.durationMinutes} min)`}
              </h1>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {completedCount === 0
                  ? "Nothing here yet. Finish your first lesson and your progress, streak, and city will appear."
                  : `${completedCount} of ${totalLessons} lessons done · Predict, run code in your browser, and check recall.`}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/lesson/${nextLesson.id}`}
                  className="cv-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  <Play className="h-4 w-4" />{" "}
                  {completedCount === 0 ? "Start lesson 1" : "Continue Learning"}
                </Link>
                <Link
                  href="/reels"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-text)] hover:bg-[var(--bg-surface-hover)]"
                >
                  60s Concept Reels
                </Link>
                <Link
                  href="/arcade"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold hover:bg-[var(--bg-surface-hover)]"
                >
                  Build the City
                </Link>
                <Link
                  href="/mistakes"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold hover:bg-[var(--bg-surface-hover)]"
                >
                  Mistake Museum
                </Link>
              </div>
            </div>

            <div className="w-full max-w-xs rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 p-4 backdrop-blur-sm">
              <p className="text-[11px] font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                Recommended Next Lesson
              </p>
              <p className="mt-1.5 text-sm font-bold">{nextLesson.title}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {nextLesson.durationMinutes} min · +{nextLesson.xpReward} XP
              </p>
              <div className="mt-3 flex items-center justify-between">
                <DifficultyBadge level={nextLesson.level} />
                <Link
                  href={`/lesson/${nextLesson.id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:text-[var(--accent-hover)]"
                >
                  Start <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* KPI Cards */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="cv-card p-4 sm:p-5">
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span className="text-xs font-medium">Total XP</span>
              <Zap className="h-4 w-4 text-[var(--accent-text)]" />
            </div>
            <p className="mt-2 tabular-nums text-2xl font-bold">{progress.xp}</p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              {levelInfo.nextTitle ? `${Math.max(0, levelInfo.maxXp - progress.xp)} XP to ${levelInfo.nextTitle}` : "Master tier"}
            </p>
          </div>
          <div className="cv-card p-4 sm:p-5">
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span className="text-xs font-medium">Current Streak</span>
              <Flame className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-2 tabular-nums text-2xl font-bold">{progress.streak.current} days</p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              Best: {progress.streak.longest} days
            </p>
          </div>
          <div className="cv-card p-4 sm:p-5">
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span className="text-xs font-medium">Core Progress</span>
              <BookOpen className="h-4 w-4 text-[var(--accent-text)]" />
            </div>
            <p className="mt-2 tabular-nums text-2xl font-bold">{overallPercent}%</p>
            <ProgressBar value={overallPercent} className="mt-2 h-1.5" />
          </div>
          <div className="cv-card p-4 sm:p-5">
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span className="text-xs font-medium">Achievements</span>
              <Trophy className="h-4 w-4 text-[var(--status-ok)]" />
            </div>
            <p className="mt-2 tabular-nums text-2xl font-bold">
              {progress.unlockedAchievementIds.length} / {ACHIEVEMENTS.length}
            </p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              {progress.solvedChallengeIds.length} challenges solved
            </p>
          </div>
        </section>

        {/* Weekly Chart + Daily Mission */}
        <section className="grid gap-5 lg:grid-cols-3">
          <div className="cv-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold">Weekly Learning Activity</h2>
                <p className="text-xs text-[var(--text-muted)]">XP earned across the last 7 days</p>
              </div>
              <Badge variant="cyan">Goal: {progress.settings.dailyGoalXp} XP/day</Badge>
            </div>
            <div className="mt-6 flex h-44 items-end justify-between gap-2 sm:gap-4">
              {progress.streak.weeklyHistory.map((item) => {
                const heightPct = Math.max(8, Math.round((item.xp / maxWeeklyXp) * 100));
                return (
                  <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                    <span className="text-[10px] font-medium text-[var(--text-muted)]">{item.xp}</span>
                    <div className="flex h-32 w-full max-w-[44px] items-end rounded-lg bg-[var(--bg-surface)] p-1">
                      <div
                        className="w-full rounded-md bg-[var(--accent)] transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-[var(--text-secondary)]">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="cv-card flex flex-col justify-between p-5">
            <div>
              <h2 className="text-base font-bold">Daily Mission</h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Earn {progress.settings.dailyGoalXp} XP today to extend your streak.
              </p>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center gap-2.5 rounded-xl bg-[var(--bg-elevated)] p-3">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      progress.completedLessonIds.length > 0 ? "text-[var(--status-ok)]" : "text-slate-600"
                    }`}
                  />
                  <span className="text-xs">Complete 1 lesson</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[var(--bg-elevated)] p-3">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      progress.quizAttempts.some((q) => q.correct) ? "text-[var(--status-ok)]" : "text-slate-600"
                    }`}
                  />
                  <span className="text-xs">Pass 1 Practice quiz question</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[var(--bg-elevated)] p-3">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      progress.solvedChallengeIds.length > 0 ? "text-[var(--status-ok)]" : "text-slate-600"
                    }`}
                  />
                  <span className="text-xs">Run a coding challenge</span>
                </div>
              </div>
            </div>
            <Link
              href="/practice"
              className="mt-5 block rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] py-2.5 text-center text-xs font-semibold text-[var(--accent-text)] hover:brightness-95"
            >
              Go to Practice Arena
            </Link>
          </div>
        </section>

        {/* Daily Real-World Teardown Banner */}
        {(() => {
          const dayIdx = new Date().getDate() % REALWORLD_EXAMPLES.length;
          const featured = REALWORLD_EXAMPLES[dayIdx];
          return (
            <section className="cv-card flex flex-col gap-4 border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-[var(--text-primary)]/20 bg-[var(--sage)] px-2 py-0.5 font-mono-code text-[10px] font-bold uppercase text-[var(--sage-ink)]">
                    <Compass className="h-3 w-3" /> Daily Real-World Teardown
                  </span>
                  <span className="font-mono-code text-[11px] font-semibold text-[var(--accent-text)]">
                    {featured.brand} · {featured.metric}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-bold text-[var(--text-primary)]">{featured.title}</h2>
                <p className={`mt-1 text-xs leading-relaxed text-[var(--text-secondary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                  {activeLang === "te" ? featured.teluguExplanation : featured.englishSummary}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/examples"
                  className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                >
                  Open Lab ({REALWORLD_EXAMPLES.length}) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/learn/how-netflix-works"
                  className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                >
                  Netflix / Amazon / FB
                </Link>
              </div>
            </section>
          );
        })()}

        {/* Bottom 3 Cards: Weak Topics, Upcoming Revision, Recent Activity/Achievements */}
        <section className="grid gap-5 md:grid-cols-3">
          <div className="cv-card p-5">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-sm font-bold">Weak Topics</h2>
            </div>
            {weakTopics.length === 0 ? (
              <p className="mt-4 text-xs text-[var(--text-muted)]">
                No weak topics flagged yet. Take a quiz in Practice to get personalized focus recommendations.
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {weakTopics.map((t) => (
                  <div key={t.topic} className="rounded-xl bg-[var(--bg-elevated)] p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold">{t.topic}</span>
                      <span className="font-semibold text-[var(--accent-text)]">{t.accuracy}%</span>
                    </div>
                    <ProgressBar value={t.accuracy} className="mt-2 h-1.5" barClassName="from-amber-500 to-rose-500" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="cv-card p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookMarked className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="text-sm font-bold">Upcoming Revision</h2>
              </div>
              <span className="rounded-md border border-[var(--text-primary)]/25 bg-[var(--sage)] px-2 py-0.5 font-mono-code text-[10px] font-bold text-[var(--sage-ink)]">
                {dueCards} due
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              {upcomingRevisions.map((n) => (
                <Link
                  key={n.id}
                  href="/revision"
                  className="block rounded-xl bg-[var(--bg-elevated)] p-3 hover:bg-[var(--bg-surface-hover)]"
                >
                  <p className="text-xs font-semibold">{n.topic}</p>
                  <p className={`mt-0.5 line-clamp-1 text-[11px] text-[var(--text-muted)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                    {activeLang === "te" ? n.oneLineTelugu : n.englishDefinition}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="cv-card p-5">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-emerald-600" />
              <h2 className="text-sm font-bold">Recent Wins</h2>
            </div>
            {recentAchievements.length === 0 && recentCompleted.length === 0 && progress.recentActivity.length === 0 ? (
              <p className="mt-4 text-xs text-[var(--text-muted)]">
                Complete your first lesson to unlock badges and build your activity timeline!
              </p>
            ) : (
              <div className="mt-4 space-y-2.5 text-xs">
                {progress.recentActivity.slice(0, 4).map((act) => (
                  <div key={act.id} className="flex items-start justify-between gap-2 rounded-xl bg-[var(--bg-elevated)] p-2.5">
                    <span className="line-clamp-1 text-[var(--text-secondary)]">{act.label}</span>
                    <span className="shrink-0 text-[10px] font-semibold text-[var(--accent-text)]">
                      {formatRelativeDate(act.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Quick Worlds Strip */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold">Core Worlds (10 of {WORLDS.length})</h2>
            <Link href="/learn" className="text-xs font-semibold text-[var(--accent-text)] hover:underline">
              View all {WORLDS.length} worlds
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {WORLDS.slice(0, 10).map((w) => {
              const worldLessons = LESSONS.filter((l) => l.worldSlug === w.slug);
              const done = worldLessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
              return (
                <Link
                  key={w.id}
                  href={`/learn/${w.slug}`}
                  className="cv-card p-4 hover:border-[var(--border-strong)]"
                >
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    W{String(w.order).padStart(2, "0")}
                  </span>
                  <p className="mt-1 text-sm font-bold">{w.shortTitle}</p>
                  <p className="mt-2 text-[11px] text-[var(--text-muted)]">
                    {worldLessons.length > 0 ? `${done}/${worldLessons.length} ready` : `${w.topics.length} topics`}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
