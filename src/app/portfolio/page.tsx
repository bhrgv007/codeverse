"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { PROJECTS } from "@/data/projects";
import { ACHIEVEMENTS } from "@/data/gamification";
import { Award, CheckCircle2, FolderGit2, Printer, ShieldCheck } from "lucide-react";

function deterministicHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
}

export default function PortfolioPage() {
  const { user, progress } = useCodeVerse();
  const displayName = user?.name ?? "CodeVerse Learner";

  const completedProjects = useMemo(
    () => PROJECTS.filter((p) => progress.completedProjectIds.includes(p.id)),
    [progress.completedProjectIds]
  );
  const unlockedBadges = useMemo(
    () => ACHIEVEMENTS.filter((a) => progress.unlockedAchievementIds.includes(a.id)),
    [progress.unlockedAchievementIds]
  );

  const verifyCode = deterministicHash(
    `${displayName}:${progress.xp}:${progress.completedLessonIds.length}:${progress.completedProjectIds.length}`
  );

  return (
    <AppShell showRightPanel={false}>
      <div className="mx-auto max-w-4xl space-y-6 cv-spring-in">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge variant="emerald" className="mb-2">
              <ShieldCheck className="h-3 w-3" /> Local Verification Snapshot
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">{displayName}&apos;s Portfolio</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Proof of work generated from your completed lessons, projects, and earned badges.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs print:hidden"
          >
            <Printer className="h-3.5 w-3.5" /> Print / Save PDF
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          {[
            { label: "Total XP", value: progress.xp },
            { label: "Lessons Done", value: progress.completedLessonIds.length },
            { label: "Projects Built", value: completedProjects.length },
            { label: "Badges Earned", value: unlockedBadges.length },
          ].map((stat) => (
            <div key={stat.label} className="cv-card p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Certificate Snapshot */}
        <section className="cv-card flex flex-col gap-4 border-[var(--accent)]/40 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
              <Award className="h-4 w-4" /> Completion Snapshot ID
            </p>
            <p className="font-mono-code text-lg font-bold tracking-widest">CV-{verifyCode}</p>
            <p className="text-xs text-[var(--text-muted)]">
              Deterministic fingerprint of current browser progress. Cloud-signed QR verification activates once Supabase certificates are enabled.
            </p>
          </div>
          {/* Simple deterministic visual matrix preview */}
          <div
            aria-label={`Verification matrix for CV-${verifyCode}`}
            className="grid h-20 w-20 shrink-0 grid-cols-5 gap-0.5 rounded-xl border border-[var(--border-strong)] bg-white p-1.5"
          >
            {Array.from({ length: 25 }).map((_, i) => {
              const bit = (parseInt(verifyCode, 16) >> (i % 32)) & 1;
              return (
                <span
                  key={i}
                  className={bit || i === 0 || i === 4 || i === 20 ? "rounded-[1px] bg-slate-900" : "bg-transparent"}
                />
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-bold">
              <FolderGit2 className="h-4 w-4 text-[var(--accent-text)]" /> Completed Projects
            </h2>
            <Link href="/jobs" className="text-xs font-semibold text-[var(--accent-text)] hover:underline">
              Employer board →
            </Link>
            <Link href="/projects" className="text-xs font-semibold text-[var(--accent-text)] hover:underline">
              Browse projects →
            </Link>
          </div>
          {completedProjects.length === 0 ? (
            <div className="cv-card p-6 text-sm text-[var(--text-secondary)]">
              No projects completed yet. Complete a project in <Link href="/projects" className="font-semibold text-[var(--accent-text)] underline">/projects</Link> to feature it here.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {completedProjects.map((p) => (
                <div key={p.id} className="cv-card p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold">{p.title}</h3>
                    <CheckCircle2 className="h-4 w-4 text-[var(--status-ok)]" />
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{p.summary}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold">Unlocked Badges</h2>
          {unlockedBadges.length === 0 ? (
            <div className="cv-card p-5 text-sm text-[var(--text-secondary)]">
              Complete your first lesson or bug bounty to unlock your first badge.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              {unlockedBadges.map((b) => (
                <div key={b.id} className="cv-card p-4">
                  <p className="text-sm font-bold">{b.title}</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{b.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
