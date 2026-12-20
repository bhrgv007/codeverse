"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WORLDS } from "@/data/worlds";
import { LESSONS } from "@/data/lessons";
import { REALWORLD_EXAMPLES } from "@/data/realworld-examples";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";

const TRACKS: { title: string; subtitle: string; slugs: string[] }[] = [
  {
    title: "01 · Foundations",
    subtitle: "Computers, Python & functional code",
    slugs: ["fundamentals", "python", "functional-programming", "software-engineering"],
  },
  {
    title: "02 · Core CS & DSA",
    subtitle: "OOP, DSA, OS & CPU architecture",
    slugs: ["oop", "dsa", "computer-architecture", "operating-systems", "concurrency"],
  },
  {
    title: "03 · Data & Systems",
    subtitle: "SQL, APIs, cloud & distributed scale",
    slugs: ["databases", "web-backend", "computer-networks", "cloud-architecture", "distributed-systems", "data-engineering", "system-design-pro"],
  },
  {
    title: "04 · Big Tech Teardowns",
    subtitle: "Netflix, Amazon & Facebook internals",
    slugs: ["how-netflix-works", "how-amazon-works", "how-facebook-works"],
  },
  {
    title: "05 · AI, RAG & Agents",
    subtitle: "Math, ML, LLMs & Google ADK",
    slugs: ["math-for-ai", "ai-ml", "genai", "agentic-adk"],
  },
];

export function SkillGraph() {
  const { progress } = useCodeVerse();

  return (
    <section className="cv-card cv-dot-grid space-y-4 overflow-hidden p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="cv-stamp inline-block rounded px-2 py-0.5 text-[10px]">
            Mastery Roadmap
          </span>
          <h2 className="mt-2 text-base font-bold text-[var(--text-primary)] sm:text-lg">
            Interactive Skill Graph ({WORLDS.length} Worlds)
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Follow the 5 tracks left to right or jump straight into any Big Tech teardown or AI world.
          </p>
        </div>
        <Link
          href="/examples"
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
        >
          {REALWORLD_EXAMPLES.length} Real-World Blueprints <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        {TRACKS.map((track) => (
          <div
            key={track.title}
            className="min-w-0 space-y-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 p-3"
          >
            <div>
              <p className="font-mono-code text-[11px] font-bold text-[var(--accent-text)]">
                {track.title}
              </p>
              <p className="text-[10px] text-[var(--text-muted)]">{track.subtitle}</p>
            </div>
            <div className="space-y-1.5">
              {track.slugs.map((slug) => {
                const world = WORLDS.find((w) => w.slug === slug);
                if (!world) return null;
                const worldLessons = LESSONS.filter((l) => l.worldSlug === slug);
                const doneCount = worldLessons.filter((l) =>
                  progress.completedLessonIds.includes(l.id)
                ).length;
                const pct =
                  worldLessons.length > 0
                    ? Math.round((doneCount / worldLessons.length) * 100)
                    : 0;
                const mastered = worldLessons.length > 0 && doneCount === worldLessons.length;
                return (
                  <Link
                    key={slug}
                    href={`/learn/${slug}`}
                    className={`block rounded-lg border px-2.5 py-2 text-[11px] transition ${
                      mastered
                        ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate font-semibold">{world.shortTitle}</span>
                      {mastered ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <span className="shrink-0 font-mono-code text-[10px] text-[var(--text-muted)]">
                          {pct}%
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
