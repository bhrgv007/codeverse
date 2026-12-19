"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { PROJECTS } from "@/data/projects";
import type { Difficulty, ProjectItem } from "@/types/codeverse";
import { CheckCircle2, Clock, Rocket, Sparkles } from "lucide-react";

export default function ProjectsPage() {
  const { progress, completeProject } = useCodeVerse();
  const [filter, setFilter] = useState<"all" | Difficulty>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(PROJECTS[0]);

  const visible = PROJECTS.filter((p) => filter === "all" || p.difficulty === filter);

  return (
    <AppShell showRightPanel={false}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="violet" className="mb-2">Portfolio Builder</Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Project-Based Learning</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Build real Beginner, Intermediate, and Advanced software &amp; AI projects with step-by-step Telugu guides.
            </p>
          </div>
          <div className="flex gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
            {(["all", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilter(lvl)}
                className={`rounded-lg px-3 py-1.5 capitalize ${
                  filter === lvl ? "bg-violet-600 text-white" : "text-[var(--text-secondary)]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {visible.map((p) => {
              const done = progress.completedProjectIds.includes(p.id);
              const active = selected?.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={`cv-card block w-full p-4 text-left transition ${
                    active ? "border-violet-500/60 bg-violet-500/10" : "hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <DifficultyBadge level={p.difficulty} />
                    {done && <Badge variant="emerald">Completed</Badge>}
                  </div>
                  <h2 className="mt-2.5 text-sm font-bold">{p.title}</h2>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">{p.summary}</p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {p.estimatedHours}h
                    </span>
                    <span className="font-semibold text-cyan-300">+{p.xpReward} XP</span>
                  </div>
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="cv-card space-y-5 p-6 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <DifficultyBadge level={selected.difficulty} />
                  <h2 className="mt-2 text-xl font-bold">{selected.title}</h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{selected.summary}</p>
                </div>
                <button
                  onClick={() => completeProject(selected.id, selected.xpReward, selected.title)}
                  disabled={progress.completedProjectIds.includes(selected.id)}
                  className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {progress.completedProjectIds.includes(selected.id)
                    ? "Completed"
                    : `Complete (+${selected.xpReward} XP)`}
                </button>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">Requirements</h3>
                <ul className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                  {selected.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                  Architecture Flow
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  {selected.architecture.map((step, i, arr) => (
                    <React.Fragment key={step}>
                      <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1">
                        {step}
                      </span>
                      {i < arr.length - 1 && <span className="text-cyan-400">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  Step-by-Step Telugu Instructions
                </h3>
                <ol className="font-telugu mt-2 list-inside list-decimal space-y-1.5 text-xs text-[var(--text-primary)]">
                  {selected.teluguSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Starter Code</h3>
                <pre className="mt-2 overflow-x-auto rounded-xl border border-slate-800 bg-[#070b14] p-4 font-mono-code text-xs leading-6 text-slate-100">
                  {selected.starterCode}
                </pre>
              </div>

              <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
                  <Rocket className="h-3.5 w-3.5" /> Final Takeaway (Telugu)
                </div>
                <p className="font-telugu mt-1.5 text-xs text-[var(--text-primary)]">
                  {selected.finalExplanationTelugu}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
