"use client";

import React, { useRef, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { PROJECTS } from "@/data/projects";
import type { Difficulty, ProjectItem } from "@/types/codeverse";
import { ArrowDown, CheckCircle2, Clock, Rocket, Sparkles } from "lucide-react";

export default function ProjectsPage() {
  const { progress, completeProject } = useCodeVerse();
  const [filter, setFilter] = useState<"all" | Difficulty>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(PROJECTS[0]);
  const detailRef = useRef<HTMLDivElement>(null);

  const visible = PROJECTS.filter((p) => filter === "all" || p.difficulty === filter);
  const activeProject =
    selected && visible.some((p) => p.id === selected.id) ? selected : visible[0] ?? null;

  const handleFilterChange = (lvl: "all" | Difficulty) => {
    setFilter(lvl);
    const nextVisible = PROJECTS.filter((p) => lvl === "all" || p.difficulty === lvl);
    if (!selected || !nextVisible.some((p) => p.id === selected.id)) {
      setSelected(nextVisible[0] ?? null);
    }
  };

  const handleSelectProject = (project: ProjectItem) => {
    setSelected(project);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="min-w-0">
            <Badge variant="violet" className="mb-2">Portfolio Builder</Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Project-Based Learning</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Build real Beginner, Intermediate, and Advanced software &amp; AI projects with step-by-step Telugu guides.
            </p>
          </div>
          <div className="flex w-full max-w-full flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold sm:w-auto sm:flex-nowrap">
            {(["all", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => handleFilterChange(lvl)}
                className={`flex-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 capitalize transition sm:flex-none sm:px-3 ${
                  filter === lvl
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid min-w-0 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-5">
            {visible.map((p) => {
              const done = progress.completedProjectIds.includes(p.id);
              const active = activeProject?.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectProject(p)}
                  className={`cv-card block w-full min-w-0 p-4 text-left transition ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]/30"
                      : "hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <DifficultyBadge level={p.difficulty} />
                    {done && <Badge variant="emerald">Completed</Badge>}
                  </div>
                  <h2 className="mt-2.5 break-words text-sm font-bold text-[var(--text-primary)]">
                    {p.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">{p.summary}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 shrink-0" /> {p.estimatedHours}h
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--accent-text)]">+{p.xpReward} XP</span>
                      <span className="inline-flex items-center gap-0.5 text-[var(--text-muted)] lg:hidden">
                        View <ArrowDown className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeProject && (
            <div
              ref={detailRef}
              className="cv-card min-w-0 scroll-mt-20 space-y-5 overflow-hidden p-4 sm:p-6 lg:col-span-7"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <DifficultyBadge level={activeProject.difficulty} />
                  <h2 className="mt-2 break-words text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {activeProject.title}
                  </h2>
                  <p className="mt-1 break-words text-sm text-[var(--text-secondary)]">
                    {activeProject.summary}
                  </p>
                </div>
                <button
                  onClick={() =>
                    completeProject(activeProject.id, activeProject.xpReward, activeProject.title)
                  }
                  disabled={progress.completedProjectIds.includes(activeProject.id)}
                  className="cv-btn-primary inline-flex w-full shrink-0 items-center justify-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60 sm:w-auto"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {progress.completedProjectIds.includes(activeProject.id)
                    ? "Completed"
                    : `Complete (+${activeProject.xpReward} XP)`}
                </button>
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                  Requirements
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {activeProject.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      <span className="min-w-0 break-words">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                  Architecture Flow
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  {activeProject.architecture.map((step, i, arr) => (
                    <React.Fragment key={step}>
                      <span className="max-w-full break-words rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-primary)]">
                        {step}
                      </span>
                      {i < arr.length - 1 && (
                        <span className="shrink-0 text-[var(--accent-text)]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                  Step-by-Step Telugu Instructions
                </h3>
                <ol className="font-telugu mt-2 list-inside list-decimal space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  {activeProject.teluguSteps.map((s) => (
                    <li key={s} className="break-words">{s}</li>
                  ))}
                </ol>
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  Starter Code
                </h3>
                <pre className="mt-2 max-w-full overflow-x-auto rounded-xl border border-[#2a2723] bg-[#1d1b18] p-3.5 font-mono-code text-[11px] leading-6 text-[#f4ebe0] sm:p-4 sm:text-xs">
                  <code>{activeProject.starterCode}</code>
                </pre>
              </div>

              <div className="min-w-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]">
                  <Rocket className="h-3.5 w-3.5 shrink-0" /> Final Takeaway (Telugu)
                </div>
                <p className="font-telugu mt-1.5 break-words text-xs leading-relaxed text-[var(--text-primary)]">
                  {activeProject.finalExplanationTelugu}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
