"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { FLASHCARDS, REVISION_NOTES } from "@/data/revision";
import { computeNextSrs, countDueFlashcards, loadSrsMap, saveSrsMap, type SrsMap } from "@/lib/srs";
import { TEACHING_LOCALES } from "@/lib/locales";
import { Bookmark, BookmarkCheck, CheckCircle2, Download, Search, RotateCw } from "lucide-react";

export default function RevisionPage() {
  const { progress, toggleBookmarkNote, toggleUnderstoodNote, reviewFlashcard, pushToast } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const activeLocale = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];
  const [tab, setTab] = useState<"notes" | "flashcards">("notes");
  const [query, setQuery] = useState("");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [srsMap, setSrsMap] = useState<SrsMap>({});

  useEffect(() => {
    setSrsMap(loadSrsMap());
  }, []);

  const dueCount = useMemo(
    () => countDueFlashcards(FLASHCARDS.map((c) => c.id), srsMap),
    [srsMap]
  );

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REVISION_NOTES.filter((n) => {
      if (onlyBookmarked && !progress.bookmarkedNoteIds.includes(n.id)) return false;
      if (!q) return true;
      return (
        n.topic.toLowerCase().includes(q) ||
        n.englishDefinition.toLowerCase().includes(q) ||
        n.oneLineTelugu.toLowerCase().includes(q)
      );
    });
  }, [query, onlyBookmarked, progress.bookmarkedNoteIds]);

  const activeCard = FLASHCARDS[cardIdx % FLASHCARDS.length];

  const handleDownloadSheet = () => {
    const md = [
      "# CodeVerse Quick Revision Sheet",
      "",
      ...filteredNotes.map(
        (n) =>
          `## ${n.topic} (${n.difficulty})\n- **Telugu Summary:** ${n.oneLineTelugu}\n- **English Definition:** ${n.englishDefinition}\n- **Memory Trick:** ${n.memoryTrick}\n- **Interview Q:** ${n.interviewQuestion}\n\n\`\`\`python\n${n.syntaxExample}\n\`\`\`\n`
      ),
    ].join("\n");

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "codeverse-revision-sheet.md";
    a.click();
    URL.revokeObjectURL(url);
    pushToast("Revision sheet downloaded", "codeverse-revision-sheet.md saved.", "success");
  };

  return (
    <AppShell>
      <div className="min-w-0 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">Revision Center</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              2-minute memory notes, {activeLocale.name} summaries, interview definitions, bookmarks, and spaced-repetition flashcards.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold sm:w-auto">
              <button
                onClick={() => setTab("notes")}
                className={`flex-1 rounded-lg px-3.5 py-2 sm:flex-none sm:py-1.5 ${
                  tab === "notes"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Memory Notes
              </button>
              <button
                onClick={() => setTab("flashcards")}
                className={`flex-1 rounded-lg px-3.5 py-2 sm:flex-none sm:py-1.5 ${
                  tab === "flashcards"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Flashcards ({FLASHCARDS.length})
              </button>
            </div>
            <button
              onClick={handleDownloadSheet}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)] sm:w-auto"
            >
              <Download className="h-3.5 w-3.5" /> Export Sheet
            </button>
          </div>
        </div>

        {tab === "notes" ? (
          <>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search revision notes..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-9 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <button
                onClick={() => setOnlyBookmarked((v) => !v)}
                className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold sm:w-auto ${
                  onlyBookmarked
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" /> Bookmarked ({progress.bookmarkedNoteIds.length})
              </button>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="cv-card p-8 text-center text-sm text-[var(--text-muted)]">
                No matching revision notes. Try clearing the search or bookmark filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredNotes.map((n) => {
                  const bookmarked = progress.bookmarkedNoteIds.includes(n.id);
                  const understood = progress.understoodNoteIds.includes(n.id);
                  return (
                    <div key={n.id} className="cv-card flex min-w-0 flex-col justify-between p-4 sm:p-5">
                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            <h2 className="break-words text-sm font-bold sm:text-base">{n.topic}</h2>
                            <DifficultyBadge level={n.difficulty} />
                          </div>
                          <button
                            onClick={() => toggleBookmarkNote(n.id)}
                            className="shrink-0 rounded-lg p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            aria-label="Bookmark note"
                          >
                            {bookmarked ? (
                              <BookmarkCheck className="h-4 w-4 text-[var(--accent-text)]" />
                            ) : (
                              <Bookmark className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        <p className={`mt-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs text-[var(--text-primary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                          {activeLang === "te" ? n.oneLineTelugu : n.englishDefinition}
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {n.englishDefinition}
                        </p>
                        <pre className="mt-3 max-w-full overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[#07090e] p-3 font-mono-code text-[11px] leading-5 text-slate-200">
                          {n.syntaxExample}
                        </pre>
                        <p className="font-telugu mt-2.5 text-[11px] text-[var(--status-warn)]">
                          Memory trick: {n.memoryTrick}
                        </p>
                        <p className="mt-2 text-[11px] text-[var(--text-muted)]">
                          <strong className="text-[var(--text-secondary)]">Interview Q:</strong>{" "}
                          {n.interviewQuestion}
                        </p>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                        <span className="text-[11px] text-[var(--text-muted)]">
                          {understood ? "Mastered" : "Needs review"}
                        </span>
                        <button
                          onClick={() => toggleUnderstoodNote(n.id)}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                            understood
                              ? "bg-emerald-500/15 text-[var(--status-ok)]"
                              : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />{" "}
                          {understood ? "Understood" : "Mark Understood"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="mx-auto max-w-xl space-y-5">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="cv-card flex min-h-[260px] w-full flex-col items-center justify-center border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 text-center transition hover:border-[var(--accent)] sm:p-8"
            >
              <Badge variant="blue" className="mb-4">{activeCard.topic}</Badge>
              {!flipped ? (
                <>
                  <p className="text-lg font-bold sm:text-xl">{activeCard.front}</p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <RotateCw className="h-3.5 w-3.5" /> Tap card to reveal {activeLocale.name} + English answer
                  </p>
                </>
              ) : (
                <div className="space-y-3">
                  {activeLang === "te" && (
                    <p className="font-telugu text-sm font-medium text-[var(--text-primary)] sm:text-base">
                      {activeCard.backTelugu}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {activeCard.backEnglish}
                  </p>
                  {activeCard.codeHint && (
                    <code className="inline-block max-w-full overflow-x-auto rounded-lg bg-[#07090e] px-3 py-1 font-mono-code text-xs text-slate-200">
                      {activeCard.codeHint}
                    </code>
                  )}
                </div>
              )}
            </button>

            <div className="grid grid-cols-3 gap-2.5">
              {(["again", "good", "easy"] as const).map((q) => {
                const preview = computeNextSrs(srsMap[activeCard.id], q);
                const label =
                  q === "again"
                    ? "Again (10m)"
                    : q === "good"
                      ? `Good (${preview.intervalDays}d)`
                      : `Easy (${preview.intervalDays}d)`;
                return (
                  <button
                    key={q}
                    onClick={() => {
                      reviewFlashcard(activeCard.id, q);
                      const nextMap = { ...srsMap, [activeCard.id]: preview };
                      setSrsMap(nextMap);
                      saveSrsMap(nextMap);
                      setFlipped(false);
                      setCardIdx((i) => i + 1);
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      q === "again"
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)] hover:brightness-95"
                        : q === "good"
                          ? "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                          : "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)] hover:brightness-95"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <p className="tabular-nums text-center text-xs text-[var(--text-muted)]">
              Card {(cardIdx % FLASHCARDS.length) + 1} of {FLASHCARDS.length} ·{" "}
              <span className="font-semibold text-[var(--accent-text)]">{dueCount} due for review</span>
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
