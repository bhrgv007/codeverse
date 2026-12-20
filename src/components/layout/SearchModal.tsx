"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, BookOpen, Compass, FileText, Code2, ArrowRight } from "lucide-react";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { WORLDS } from "@/data/worlds";
import { LESSONS } from "@/data/lessons";
import { REVISION_NOTES } from "@/data/revision";
import { PROJECTS } from "@/data/projects";
import { REALWORLD_EXAMPLES } from "@/data/realworld-examples";
import { DifficultyBadge } from "@/components/ui/primitives";
import type { Difficulty } from "@/types/codeverse";

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useCodeVerse();
  const [query, setQuery] = useState("");
  const [worldFilter, setWorldFilter] = useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | Difficulty>("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchWorld = (slug: string) => worldFilter === "all" || slug === worldFilter;
    const matchDiff = (d: Difficulty) => difficultyFilter === "all" || d === difficultyFilter;

    const worlds = WORLDS.filter(
      (w) =>
        matchWorld(w.slug) &&
        matchDiff(w.difficulty) &&
        (!q || w.title.toLowerCase().includes(q) || w.topics.some((t) => t.toLowerCase().includes(q)))
    ).slice(0, 4);

    const lessons = LESSONS.filter(
      (l) =>
        matchWorld(l.worldSlug) &&
        matchDiff(l.level) &&
        (!q ||
          l.title.toLowerCase().includes(q) ||
          l.englishDefinition.toLowerCase().includes(q) ||
          l.teluguExplanationParagraphs.some((p) => p.toLowerCase().includes(q)))
    ).slice(0, 6);

    const notes = REVISION_NOTES.filter(
      (n) =>
        matchWorld(n.worldSlug) &&
        matchDiff(n.difficulty) &&
        (!q || n.topic.toLowerCase().includes(q) || n.englishDefinition.toLowerCase().includes(q))
    ).slice(0, 4);

    const projects = PROJECTS.filter(
      (p) =>
        matchWorld(p.worldSlug) &&
        matchDiff(p.difficulty) &&
        (!q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q))
    ).slice(0, 4);

    const blueprints = REALWORLD_EXAMPLES.filter(
      (b) =>
        (worldFilter === "all" || b.worldSlugs.includes(worldFilter)) &&
        (!q ||
          b.brand.toLowerCase().includes(q) ||
          b.title.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.conceptsUsed.some((c) => c.toLowerCase().includes(q)) ||
          b.teluguExplanation.toLowerCase().includes(q))
    ).slice(0, 4);

    return { worlds, lessons, notes, projects, blueprints };
  }, [query, worldFilter, difficultyFilter]);

  if (!searchOpen) return null;

  const hasAny =
    results.worlds.length +
      results.lessons.length +
      results.notes.length +
      results.projects.length +
      results.blueprints.length >
    0;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--accent-text)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts, Python lessons, DSA, AI, Telugu notes, projects..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] px-4 py-2.5 text-xs">
          <select
            value={worldFilter}
            onChange={(e) => setWorldFilter(e.target.value)}
            aria-label="Filter by world"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-secondary)] focus:outline-none"
          >
            <option value="all">All Worlds</option>
            {WORLDS.map((w) => (
              <option key={w.slug} value={w.slug}>
                {w.shortTitle}
              </option>
            ))}
          </select>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as "all" | Difficulty)}
            aria-label="Filter by difficulty"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-secondary)] focus:outline-none"
          >
            <option value="all">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <span className="ml-auto text-[11px] text-[var(--text-muted)]">ESC to close</span>
        </div>

        <div className="cv-scrollbar max-h-[60vh] overflow-y-auto p-3">
          {!hasAny ? (
            <p className="py-10 text-center text-sm text-[var(--text-muted)]">
              No results found for &ldquo;{query}&rdquo;. Try searching &ldquo;variable&rdquo;, &ldquo;loops&rdquo;, &ldquo;Big O&rdquo;, or &ldquo;RAG&rdquo;.
            </p>
          ) : (
            <div className="space-y-4">
              {results.lessons.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Lessons
                  </p>
                  <div className="space-y-1">
                    {results.lessons.map((l) => (
                      <Link
                        key={l.id}
                        href={`/lesson/${l.id}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-[var(--bg-surface-hover)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[var(--text-primary)]">{l.title}</p>
                            <p className="truncate text-xs text-[var(--text-muted)]">{l.moduleTitle}</p>
                          </div>
                        </div>
                        <DifficultyBadge level={l.level} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.worlds.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Worlds
                  </p>
                  <div className="space-y-1">
                    {results.worlds.map((w) => (
                      <Link
                        key={w.id}
                        href={`/learn/${w.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--bg-surface-hover)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Compass className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                          <p className="truncate text-sm font-medium text-[var(--text-primary)]">{w.title}</p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.notes.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Revision Notes
                  </p>
                  <div className="space-y-1">
                    {results.notes.map((n) => (
                      <Link
                        key={n.id}
                        href="/revision"
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-[var(--bg-surface-hover)]"
                      >
                        <FileText className="h-4 w-4 shrink-0 text-blue-400" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[var(--text-primary)]">{n.topic}</p>
                          <p className="font-telugu truncate text-xs text-[var(--text-muted)]">{n.oneLineTelugu}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.projects.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Projects
                  </p>
                  <div className="space-y-1">
                    {results.projects.map((p) => (
                      <Link
                        key={p.id}
                        href="/projects"
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--bg-surface-hover)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Code2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          <p className="truncate text-sm font-medium text-[var(--text-primary)]">{p.title}</p>
                        </div>
                        <DifficultyBadge level={p.difficulty} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.blueprints.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Real-World Blueprints
                  </p>
                  <div className="space-y-1">
                    {results.blueprints.map((b) => (
                      <Link
                        key={b.id}
                        href="/examples"
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-[var(--bg-surface-hover)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Compass className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                              {b.brand}: {b.title}
                            </p>
                            <p className="truncate text-xs text-[var(--text-muted)]">{b.metric}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
