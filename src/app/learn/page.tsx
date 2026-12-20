"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge, ProgressBar } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { WORLDS } from "@/data/worlds";
import { LESSONS } from "@/data/lessons";
import { SkillGraph } from "@/components/learn/SkillGraph";
import { ArrowRight, Clock, Sparkles } from "lucide-react";

export default function LearnPage() {
  const { progress } = useCodeVerse();
  const [tab, setTab] = useState<"core" | "advanced">("core");

  const coreCount = WORLDS.filter((w) => w.category === "core").length;
  const advancedCount = WORLDS.filter((w) => w.category === "advanced").length;
  const visibleWorlds = WORLDS.filter((w) => w.category === tab);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="violet" className="mb-2">Skill Tree</Badge>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Learning Worlds</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Progress through structured worlds from Computer Fundamentals to Big Tech Teardowns &amp; Agentic AI.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
            <button
              onClick={() => setTab("core")}
              className={`rounded-lg px-4 py-1.5 transition ${
                tab === "core" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              Core ({coreCount})
            </button>
            <button
              onClick={() => setTab("advanced")}
              className={`rounded-lg px-4 py-1.5 transition ${
                tab === "advanced" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              Advanced &amp; Teardowns ({advancedCount})
            </button>
          </div>
        </div>

        <SkillGraph />

        <div className="grid gap-5 md:grid-cols-2">
          {visibleWorlds.map((world) => {
            const lessons = LESSONS.filter((l) => l.worldSlug === world.slug);
            const completed = lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
            const pct = lessons.length > 0 ? Math.round((completed / lessons.length) * 100) : 0;

            return (
              <Link
                key={world.id}
                href={`/learn/${world.slug}`}
                className={`cv-card group flex flex-col justify-between bg-gradient-to-br ${world.gradient} p-6 hover:border-[var(--border-strong)]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-semibold text-[var(--accent-text)]">
                      {world.category === "core" ? `WORLD ${String(world.order).padStart(2, "0")}` : "ADVANCED"}
                    </span>
                    <DifficultyBadge level={world.difficulty} />
                  </div>
                  <h2 className="mt-3 text-lg font-bold group-hover:text-[var(--accent-hover)]">{world.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {world.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {world.topics.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {world.estimatedHours}h · {world.topics.length} topics
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[var(--accent-text)]">
                      <Sparkles className="h-3.5 w-3.5" /> +{world.xpReward} XP
                    </span>
                  </div>
                  {lessons.length > 0 && (
                    <div className="flex items-center gap-3">
                      <ProgressBar value={pct} className="h-1.5" />
                      <span className="shrink-0 text-[11px] font-semibold text-[var(--text-secondary)]">
                        {completed}/{lessons.length}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-end gap-1 pt-1 text-xs font-semibold text-[var(--accent-text)]">
                    Enter World <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
