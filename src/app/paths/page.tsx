"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, ProgressBar } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { CAREER_PATHS, type CareerPath } from "@/data/career-paths";
import { LESSONS } from "@/data/lessons";
import { PROJECTS } from "@/data/projects";
import { WORLDS } from "@/data/worlds";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FolderGit2,
  Sparkles,
} from "lucide-react";

export default function CareerPathsPage() {
  const { progress } = useCodeVerse();
  const [selectedId, setSelectedId] = useState<string>(CAREER_PATHS[0].id);
  const detailRef = useRef<HTMLDivElement>(null);

  const active: CareerPath =
    CAREER_PATHS.find((p) => p.id === selectedId) ?? CAREER_PATHS[0];

  const getPathStats = (path: CareerPath) => {
    const lessons = path.lessonIds
      .map((id) => LESSONS.find((l) => l.id === id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));
    const completed = lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
    const pct = lessons.length > 0 ? Math.round((completed / lessons.length) * 100) : 0;
    const nextLesson = lessons.find((l) => !progress.completedLessonIds.includes(l.id)) ?? lessons[0];
    return { lessons, completed, pct, nextLesson };
  };

  const activeStats = useMemo(() => getPathStats(active), [active, progress.completedLessonIds]);
  const linkedProjects = useMemo(
    () =>
      active.projectIds
        .map((id) => PROJECTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [active]
  );

  const selectPath = (id: string) => {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6">
        <div className="cv-card cv-dot-grid p-5 sm:p-6">
          <Badge variant="violet" className="mb-2">
            Role-Based Roadmaps
          </Badge>
          <h1 className="text-2xl font-bold sm:text-3xl">Career Paths</h1>
          <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
            Choose by the work you want to own every week—AI Engineering, ML Engineering, MLOps, DevOps, Full-Stack, or Backend &amp; System Design. Every path links directly to interactive lessons, projects, and free resources.
          </p>
        </div>

        {/* Career Path Cards Grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CAREER_PATHS.map((path) => {
            const stats = getPathStats(path);
            const isSel = active.id === path.id;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => selectPath(path.id)}
                className={`cv-card block min-w-0 p-4 text-left transition ${
                  isSel
                    ? "border-[var(--text-primary)] bg-[var(--sage)]/35 ring-1 ring-[var(--text-primary)]/30"
                    : "hover:border-[var(--accent)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono-code text-[10px] font-bold uppercase text-[var(--accent-text)]">
                    <Briefcase className="h-3 w-3" /> {path.shortTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--text-muted)]">
                    <Clock className="h-3 w-3" /> {path.estimatedWeeks}w
                  </span>
                </div>
                <h2 className="mt-2 text-base font-bold text-[var(--text-primary)]">{path.title}</h2>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">{path.tagline}</p>
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
                    <span>
                      {stats.completed}/{stats.lessons.length} core lessons
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">{stats.pct}%</span>
                  </div>
                  <ProgressBar value={stats.pct} className="h-1.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Path Deep View */}
        <div
          ref={detailRef}
          className="cv-card min-w-0 scroll-mt-20 space-y-6 overflow-hidden p-4 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="cv-stamp rounded px-2 py-0.5 text-[10px]">{active.level}</span>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  ~{active.estimatedWeeks} weeks
                </span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {active.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{active.fitSummary}</p>
              {(progress.settings.language ?? "en") === "te" && (
                <p className="font-telugu mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                  {active.teluguFit}
                </p>
              )}
            </div>
            {activeStats.nextLesson && (
              <Link
                href={`/lesson/${activeStats.nextLesson.id}`}
                className="cv-btn-primary inline-flex w-full shrink-0 items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:w-auto"
              >
                {activeStats.completed > 0 ? "Continue Path" : "Start Path"}{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {/* What You Own + Portfolio Proof */}
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--accent-text)]">
                What You Own Every Week
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {active.weeklyWork.map((w) => (
                  <li key={w} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span className="min-w-0 break-words">{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--status-ok)]">
                Portfolio Proof to Ship
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {active.portfolioProof.map((proof) => (
                  <li key={proof} className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                    <span className="min-w-0 break-words">{proof}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Linked Worlds */}
          <div>
            <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--text-muted)]">
              Linked Learning Worlds
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {active.worldSlugs.map((slug) => {
                const world = WORLDS.find((w) => w.slug === slug);
                if (!world) return null;
                return (
                  <Link
                    key={slug}
                    href={`/learn/${slug}`}
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    {world.shortTitle}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Interactive Lesson Checklist */}
          <div className="min-w-0">
            <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--accent-text)]">
              Interactive Lesson Sequence ({activeStats.completed}/{activeStats.lessons.length} done)
            </h3>
            <div className="mt-2 grid min-w-0 gap-2 sm:grid-cols-2">
              {activeStats.lessons.map((lesson, idx) => {
                const done = progress.completedLessonIds.includes(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    href={`/lesson/${lesson.id}`}
                    className={`flex w-full min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border p-3 text-xs transition ${
                      done
                        ? "border-[var(--text-primary)]/40 bg-[var(--sage)]/45 text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--status-ok)]" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-[var(--border-strong)]" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-mono-code text-[10px] text-[var(--text-muted)]">
                          Step {idx + 1} · {lesson.durationMinutes} min
                        </p>
                        <p className="truncate font-semibold">{lesson.title}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Capstone Projects + Free Resources */}
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            {linkedProjects.length > 0 && (
              <div className="min-w-0 space-y-2">
                <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--text-muted)]">
                  Recommended Projects
                </h3>
                {linkedProjects.map((p) => (
                  <Link
                    key={p.id}
                    href="/projects"
                    className="flex w-full min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs hover:border-[var(--accent)]"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      <FolderGit2 className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                      <span className="min-w-0 truncate font-semibold text-[var(--text-primary)]">{p.title}</span>
                    </div>
                    <span className="shrink-0 font-mono-code text-[10px] text-[var(--text-muted)]">
                      {p.estimatedHours}h
                    </span>
                  </Link>
                ))}
              </div>
            )}

            <div className="min-w-0 space-y-2">
              <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--text-muted)]">
                Free Open-Source Starters
              </h3>
              {active.freeResources.map((res) => (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs hover:border-[var(--accent)]"
                >
                  <span className="min-w-0 flex-1 break-words font-semibold text-[var(--text-primary)]">{res.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
