"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PublicNavbar, PublicFooter } from "@/components/layout/PublicChrome";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { WORLDS } from "@/data/worlds";
import { ArrowRight, Clock, Search, Sparkles } from "lucide-react";
import type { Difficulty } from "@/types/codeverse";

const ZERO_TO_HERO_PHASES = [
  {
    phase: "Phase 1 · Zero to First Program",
    weeks: "Weeks 1–3",
    hours: 22,
    milestone: "Build CLI calculators, loops, and clean Python scripts from scratch.",
    orders: [1, 2, 3],
  },
  {
    phase: "Phase 2 · Core Engineering & DSA",
    weeks: "Weeks 4–8",
    hours: 38,
    milestone: "Solve array, hash map, binary search & graph problems with Big-O confidence.",
    orders: [4, 5, 6],
  },
  {
    phase: "Phase 3 · Backend, Databases & System Teardowns",
    weeks: "Weeks 9–13",
    hours: 35,
    milestone: "Design resilient APIs, SQL joins, Redis caches, and understand Netflix/Amazon/Facebook at scale.",
    orders: [7, 8, 9, 21, 22, 23],
  },
  {
    phase: "Phase 4 · Applied AI, RAG, LLMs & Agents",
    weeks: "Weeks 14–19",
    hours: 42,
    milestone: "Ship RAG pipelines, tool-calling agents, prompt caching & structured evals.",
    orders: [10, 11, 12, 13, 14, 15],
  },
  {
    phase: "Phase 5 · Production AI, vLLM & Certifications",
    weeks: "Weeks 20–24",
    hours: 30,
    milestone: "Optimize inference (PagedAttention/quantization), pass mock exam labs & deploy.",
    orders: [16, 17, 18, 19, 20],
  },
];

export default function CurriculumPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | "core" | "advanced">("all");
  const [difficulty, setDifficulty] = useState<"all" | Difficulty>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORLDS.filter((w) => {
      if (category !== "all" && w.category !== category) return false;
      if (difficulty !== "all" && w.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        w.title.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        w.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category, difficulty]);

  return (
    <div className="cv-ambient min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <PublicNavbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Badge variant="cyan" className="mb-3">Complete Syllabus</Badge>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          CodeVerse Curriculum Roadmap
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          23 structured worlds taking you from absolute zero to production AI &amp; system design hero — <strong>~167 guided hours</strong> across 24 weeks (~7 hrs/week).
        </p>

        {/* Zero-to-Hero 5-Phase Study Plan */}
        <section className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {ZERO_TO_HERO_PHASES.map((p) => (
            <div
              key={p.phase}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-code text-[10px] font-bold uppercase text-[var(--accent-text)]">
                  <span>{p.weeks}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5">
                    <Clock className="h-3 w-3" /> {p.hours}h
                  </span>
                </div>
                <h2 className="mt-2 text-sm font-bold leading-snug text-[var(--text-primary)]">{p.phase}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{p.milestone}</p>
              </div>
              <div className="mt-3 flex items-center gap-1.5 border-t border-[var(--border-subtle)] pt-2.5 font-mono-code text-[10px] font-semibold text-[var(--status-ok)]">
                <Sparkles className="h-3 w-3" />
                <span>{p.orders.length} worlds included</span>
              </div>
            </div>
          ))}
        </section>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter worlds or topics (e.g., RAG, SQL, Loops)..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-9 text-sm focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as "all" | "core" | "advanced")}
            aria-label="Filter category"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm focus:outline-none"
          >
            <option value="all">All Worlds ({WORLDS.length})</option>
            <option value="core">Core 10 Worlds</option>
            <option value="advanced">Optional Advanced (13)</option>
          </select>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as "all" | Difficulty)}
            aria-label="Filter difficulty"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm focus:outline-none"
          >
            <option value="all">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((world) => (
            <div key={world.id} className="cv-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs font-semibold text-[var(--accent-text)]">
                    {world.category === "core" ? `WORLD ${String(world.order).padStart(2, "0")}` : "ADVANCED TRACK"}
                  </span>
                  <DifficultyBadge level={world.difficulty} />
                </div>
                <h2 className="mt-3 text-lg font-bold">{world.title}</h2>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{world.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {world.topics.slice(0, 8).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                  {world.topics.length > 8 && (
                    <span className="rounded-md px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                      +{world.topics.length - 8} more
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs">
                <span className="text-[var(--text-muted)]">
                  ~{world.estimatedHours} hrs · +{world.xpReward} XP
                </span>
                <Link
                  href={`/learn/${world.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-text)] hover:text-[var(--accent-hover)]"
                >
                  Open World <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
