"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge, EmptyState, ProgressBar } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { getWorldBySlug } from "@/data/worlds";
import { getLessonsByWorld } from "@/data/lessons";
import { BOSS_BATTLES } from "@/data/gamification";
import { TEACHING_LOCALES } from "@/lib/locales";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Swords, BookOpen, Headphones } from "lucide-react";

export default function WorldDetailPage() {
  const params = useParams<{ courseSlug: string }>();
  const slug = params?.courseSlug ?? "fundamentals";
  const world = getWorldBySlug(slug);
  const { progress } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const activeLocale = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];

  if (!world) {
    return (
      <AppShell>
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="World not found"
          description="We could not locate that learning world. Browse all available worlds instead."
          action={
            <Link href="/learn" className="cv-btn-primary px-5 py-2.5 text-sm">
              Back to Learning Worlds
            </Link>
          }
        />
      </AppShell>
    );
  }

  const lessons = getLessonsByWorld(world.slug);
  const completedCount = lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
  const pct = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;
  const boss = BOSS_BATTLES.find((b) => b.worldSlug === world.slug);

  return (
    <AppShell>
      <div className="space-y-6">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Learning Worlds
        </Link>

        <section className={`cv-card bg-gradient-to-br ${world.gradient} p-6 sm:p-8`}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="cyan">
              {world.category === "core" ? `WORLD ${String(world.order).padStart(2, "0")}` : "ADVANCED TRACK"}
            </Badge>
            <DifficultyBadge level={world.difficulty} />
            <Badge variant="violet">+{world.xpReward} XP</Badge>
          </div>
          <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{world.title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {world.description}
          </p>
          {lessons.length > 0 && (
            <div className="mt-5 max-w-md">
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-[var(--text-secondary)]">Interactive Lessons Progress</span>
                <span className="font-semibold text-[var(--accent-text)]">
                  {completedCount}/{lessons.length} ({pct}%)
                </span>
              </div>
              <ProgressBar value={pct} />
            </div>
          )}
        </section>

        {/* Interactive Lessons */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Interactive Lessons</h2>
          {lessons.length === 0 ? (
            <div className="cv-card p-6">
              <p className="text-sm font-semibold">Full Syllabus Roadmap Ready</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Interactive bilingual lessons for this world can be added directly via the{" "}
                <Link href="/admin/lessons" className="text-[var(--accent-text)] hover:underline">
                  Admin CMS
                </Link>{" "}
                or generated with the{" "}
                <Link href="/ai-tutor" className="text-[var(--accent-text)] hover:underline">
                  AI {activeLocale.name} Tutor
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {lessons.map((lesson) => {
                const done = progress.completedLessonIds.includes(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    href={`/lesson/${lesson.id}`}
                    className="cv-card flex flex-col justify-between gap-4 p-5 hover:border-[var(--border-strong)] sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                          done
                            ? "bg-emerald-500/20 text-[var(--status-ok)]"
                            : "bg-[var(--accent-soft)] text-[var(--accent-text)]"
                        }`}
                      >
                        {done ? <CheckCircle2 className="h-5 w-5" /> : lesson.order}
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-[var(--text-muted)]">
                          {lesson.moduleTitle}
                        </p>
                        <h3 className="text-base font-bold">{lesson.title}</h3>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-[var(--text-muted)]">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {lesson.durationMinutes} min
                          </span>
                          <span className="flex items-center gap-1 text-[var(--accent-text)]">
                            <Headphones className="h-3 w-3" /> {activeLocale.name} Audio
                          </span>
                          <span className="font-semibold text-[var(--accent-text)]">+{lesson.xpReward} XP</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <DifficultyBadge level={lesson.level} />
                      <span className="inline-flex items-center gap-1 rounded-xl bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-text)]">
                        {done ? "Review" : "Start"} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Boss Battle */}
        {boss && (
          <section className="cv-card border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-violet-500/10 to-transparent p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-[var(--status-warn)]">
                  <Swords className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--status-warn)] uppercase">World Boss Battle</p>
                  <h3 className="text-base font-bold">{boss.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{boss.description}</p>
                </div>
              </div>
              <Link
                href="/challenges"
                className="cv-btn-primary inline-flex shrink-0 items-center gap-2 px-5 py-2.5 text-xs"
              >
                Enter Battle (+{boss.xpReward} XP)
              </Link>
            </div>
          </section>
        )}

        {/* Complete Topic List */}
        <section className="cv-card p-6">
          <h2 className="text-base font-bold">Full Topic Coverage ({world.topics.length} topics)</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {world.topics.map((topic, i) => (
              <div
                key={topic}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
              >
                <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[var(--text-secondary)]">{topic}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
