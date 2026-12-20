"use client";

import React, { useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { PROJECTS } from "@/data/projects";
import { getProjectE2EGuide } from "@/data/project-guides";
import type { Difficulty, ProjectItem } from "@/types/codeverse";
import {
  ArrowDown,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FolderTree,
  Rocket,
  Sparkles,
  Terminal,
} from "lucide-react";

export default function ProjectsPage() {
  const { progress, completeProject } = useCodeVerse();
  const [filter, setFilter] = useState<"all" | Difficulty>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(PROJECTS[0]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const detailRef = useRef<HTMLDivElement>(null);

  const visible = PROJECTS.filter((p) => filter === "all" || p.difficulty === filter);
  const activeProject =
    selected && visible.some((p) => p.id === selected.id) ? selected : visible[0] ?? null;

  const guide = useMemo(
    () => (activeProject ? getProjectE2EGuide(activeProject) : null),
    [activeProject]
  );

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

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="min-w-0">
            <Badge variant="violet" className="mb-2">Portfolio Builder</Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Project-Based Learning</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              End-to-end build guides from scratch with folder setup, Telugu steps, starter code, tests, and 100% free open-source resources.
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
          {/* Project List */}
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

          {/* Detailed E2E Build Guide */}
          {activeProject && guide && (
            <div
              ref={detailRef}
              className="cv-card min-w-0 scroll-mt-20 space-y-6 overflow-hidden p-4 sm:p-6 lg:col-span-7"
            >
              {/* Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <DifficultyBadge level={activeProject.difficulty} />
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      ~{activeProject.estimatedHours} hrs
                    </span>
                  </div>
                  <h2 className="mt-2 break-words text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {activeProject.title}
                  </h2>
                  <p className="mt-1 break-words text-sm text-[var(--text-secondary)]">
                    {activeProject.summary}
                  </p>
                  {activeProject.skills.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {activeProject.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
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

              {/* Setup Commands & Folder Tree */}
              <div className="grid min-w-0 gap-3 md:grid-cols-2">
                <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase text-[var(--accent-text)]">
                      <Terminal className="h-3 w-3" /> Start From Scratch
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(`${activeProject.id}-cmd`, guide.setupCommands.join("\n"))}
                      className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      {copiedKey === `${activeProject.id}-cmd` ? <Check className="h-3 w-3 text-[var(--status-ok)]" /> : <Copy className="h-3 w-3" />}
                      {copiedKey === `${activeProject.id}-cmd` ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="max-w-full overflow-x-auto rounded-lg bg-[#0f172a] p-2.5 font-mono-code text-[10px] leading-5 text-slate-100">
                    <code>{guide.setupCommands.join("\n")}</code>
                  </pre>
                </div>

                <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
                  <span className="mb-2 inline-flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase text-[var(--accent-text)]">
                    <FolderTree className="h-3 w-3" /> Recommended Structure
                  </span>
                  <pre className="max-w-full overflow-x-auto rounded-lg bg-[#0f172a] p-2.5 font-mono-code text-[10px] leading-5 text-teal-300">
                    <code>{guide.folderTree}</code>
                  </pre>
                </div>
              </div>

              {/* 4-Phase E2E Build Roadmap */}
              <div className="min-w-0 space-y-2.5">
                <h3 className="font-mono-code text-xs font-bold tracking-wider text-[var(--accent-text)] uppercase">
                  End-to-End Build Plan (4 Phases)
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {guide.phases.map((phase) => (
                    <div key={phase.title} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                      <p className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
                        {phase.title}
                      </p>
                      <p className="font-telugu mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {phase.telugu}
                      </p>
                      <ul className="mt-2 space-y-1 text-[11px] text-[var(--text-secondary)]">
                        {phase.tasks.map((t) => (
                          <li key={t} className="flex items-start gap-1.5">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span className="min-w-0 break-words">{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Flow */}
              <div className="min-w-0">
                <h3 className="font-mono-code text-xs font-bold tracking-wider text-[var(--accent-text)] uppercase">
                  Architecture Flow
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  {activeProject.architecture.map((step, i, arr) => (
                    <React.Fragment key={step}>
                      <span className="max-w-full break-words rounded-lg border border-[var(--text-primary)]/35 bg-[var(--sage)]/55 px-2.5 py-1 font-medium text-[var(--text-primary)]">
                        {step}
                      </span>
                      {i < arr.length - 1 && (
                        <span className="shrink-0 font-mono-code text-[var(--accent-text)]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Telugu Step-by-Step Instructions */}
              <div className="min-w-0">
                <h3 className="font-mono-code text-xs font-bold tracking-wider text-[var(--accent-text)] uppercase">
                  Step-by-Step Telugu Instructions
                </h3>
                <ol className="font-telugu mt-2 list-inside list-decimal space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  {activeProject.teluguSteps.map((s) => (
                    <li key={s} className="break-words">{s}</li>
                  ))}
                </ol>
              </div>

              {/* Starter Code */}
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono-code text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                    Starter Code
                  </h3>
                  <button
                    type="button"
                    onClick={() => copyText(`${activeProject.id}-code`, activeProject.starterCode)}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[10px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {copiedKey === `${activeProject.id}-code` ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--status-ok)]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2 max-w-full overflow-x-auto rounded-xl border border-slate-800 bg-[#0f172a] p-3.5 font-mono-code text-[11px] leading-6 text-slate-100 sm:p-4 sm:text-xs">
                  <code>{activeProject.starterCode}</code>
                </pre>
              </div>

              {/* Interactive Testing Checklist & Stretch Challenges */}
              <div className="grid gap-4 sm:grid-cols-2">
                {activeProject.testingChecklist.length > 0 && (
                  <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                    <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--status-ok)]">
                      Testing Checklist
                    </h3>
                    <div className="mt-2 space-y-1.5">
                      {activeProject.testingChecklist.map((item) => {
                        const key = `${activeProject.id}-test-${item}`;
                        const on = Boolean(checkedItems[key]);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleCheck(key)}
                            className="flex w-full items-start gap-2 text-left text-xs text-[var(--text-secondary)]"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                on ? "text-[var(--status-ok)]" : "text-[var(--border-strong)]"
                              }`}
                            />
                            <span className={`min-w-0 break-words ${on ? "line-through opacity-75" : ""}`}>
                              {item}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeProject.challenges.length > 0 && (
                  <div className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                    <h3 className="font-mono-code text-[11px] font-bold uppercase text-[var(--accent-text)]">
                      Stretch Challenges
                    </h3>
                    <div className="mt-2 space-y-1.5">
                      {activeProject.challenges.map((ch) => {
                        const key = `${activeProject.id}-ch-${ch}`;
                        const on = Boolean(checkedItems[key]);
                        return (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => toggleCheck(key)}
                            className="flex w-full items-start gap-2 text-left text-xs text-[var(--text-secondary)]"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                on ? "text-[var(--accent)]" : "text-[var(--border-strong)]"
                              }`}
                            />
                            <span className={`min-w-0 break-words ${on ? "line-through opacity-75" : ""}`}>
                              {ch}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Free Open-Source Resources */}
              <div className="min-w-0 space-y-2.5">
                <h3 className="font-mono-code text-xs font-bold tracking-wider text-[var(--accent-text)] uppercase">
                  Free Resources to Build &amp; Deploy This Project
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {guide.freeResources.map((res) => (
                    <a
                      key={res.url}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 transition hover:border-[var(--accent)]"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-[var(--sage)] px-1.5 py-0.5 font-mono-code text-[9px] font-bold uppercase text-[var(--sage-ink)]">
                            {res.kind}
                          </span>
                          <span className="truncate text-xs font-bold text-[var(--text-primary)]">
                            {res.label}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[var(--text-secondary)]">{res.note}</p>
                      </div>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Final Takeaway */}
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
