"use client";

import React, { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { PythonEditor } from "@/components/playground/PythonEditor";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { QUIZ_QUESTIONS } from "@/data/quizzes";
import type { QuestionDifficulty, QuizQuestion } from "@/types/codeverse";
import { Shuffle, RotateCcw, ArrowUp, ArrowDown, CheckCircle2, XCircle, Sparkles, Loader2 } from "lucide-react";

export default function PracticePage() {
  const { progress, recordQuizAttempt } = useCodeVerse();
  const [difficulty, setDifficulty] = useState<"all" | QuestionDifficulty>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [generatedQuestions, setGeneratedQuestions] = useState<QuizQuestion[]>([]);
  const [generating, setGenerating] = useState(false);
  const [weakDrillIds, setWeakDrillIds] = useState<string[] | null>(null);
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [arranged, setArranged] = useState<string[] | null>(null);
  const [checked, setChecked] = useState<{ correct: boolean } | null>(null);

  const allQuestions = useMemo(
    () => [...generatedQuestions, ...QUIZ_QUESTIONS],
    [generatedQuestions]
  );

  const topics = useMemo(
    () => Array.from(new Set(allQuestions.map((q) => q.topic))).sort(),
    [allQuestions]
  );

  const pool = useMemo(() => {
    if (weakDrillIds && weakDrillIds.length > 0) {
      return allQuestions.filter((q) => weakDrillIds.includes(q.id));
    }
    const filtered = allQuestions.filter(
      (q) =>
        (difficulty === "all" || q.difficulty === difficulty) &&
        (topicFilter === "all" || q.topic === topicFilter)
    );
    if (seed === 0) return filtered;
    const copy = [...filtered];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + seed * 13) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [allQuestions, difficulty, topicFilter, seed, weakDrillIds]);

  const handleStartWeakDrill = () => {
    if (weakDrillIds) {
      setWeakDrillIds(null);
      setIndex(0);
      resetCurrent();
      return;
    }
    const stats = new Map<string, { right: number; total: number }>();
    for (const a of progress.quizAttempts) {
      const cur = stats.get(a.topic) ?? { right: 0, total: 0 };
      stats.set(a.topic, { right: cur.right + (a.correct ? 1 : 0), total: cur.total + 1 });
    }
    const weakTopics = Array.from(stats.entries())
      .map(([topic, s]) => ({ topic, acc: s.right / s.total }))
      .filter((t) => t.acc < 0.85)
      .sort((a, b) => a.acc - b.acc)
      .map((t) => t.topic);

    let picks = allQuestions.filter((q) => weakTopics.includes(q.topic)).slice(0, 5);
    if (picks.length < 5) {
      const realworldFallback = allQuestions.filter(
        (q) =>
          ["how-netflix-works", "how-amazon-works", "how-facebook-works"].includes(q.worldSlug) &&
          !picks.some((p) => p.id === q.id)
      );
      picks = [...picks, ...realworldFallback].slice(0, 5);
    }
    if (picks.length > 0) {
      setWeakDrillIds(picks.map((p) => p.id));
      setIndex(0);
      resetCurrent();
    }
  };

  const handleGenerateFresh = async () => {
    if (generating) return;
    setGenerating(true);
    try {
      const targetTopic = topicFilter === "all" ? "Python & System Design" : topicFilter;
      const targetDiff: QuestionDifficulty = difficulty === "all" ? "Medium" : difficulty;
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: targetTopic, difficulty: targetDiff }),
      });
      const data = await res.json();
      if (res.ok && data?.question) {
        setGeneratedQuestions((prev) => [data.question as QuizQuestion, ...prev]);
        setIndex(0);
        setAnswer("");
        setArranged(null);
        setChecked(null);
      }
    } finally {
      setGenerating(false);
    }
  };

  const current = pool[index % Math.max(1, pool.length)];

  if (!current) return null;

  const lines = arranged ?? current.arrangeLines ?? [];

  const resetCurrent = () => {
    setAnswer("");
    setArranged(null);
    setChecked(null);
  };

  const evaluate = (val?: string) => {
    let ok = false;
    if (current.type === "arrange_code" && Array.isArray(current.correctAnswer)) {
      ok = JSON.stringify(lines) === JSON.stringify(current.correctAnswer);
    } else if (typeof current.correctAnswer === "string") {
      const submitted = (val ?? answer).trim().toLowerCase();
      ok = submitted === current.correctAnswer.trim().toLowerCase();
    }
    setChecked({ correct: ok });
    recordQuizAttempt(current.id, current.topic, ok, current.xp);
  };

  const moveLine = (i: number, dir: -1 | 1) => {
    const next = [...lines];
    const target = i + dir;
    if (target < 0 || target >= next.length) return;
    [next[i], next[target]] = [next[target], next[i]];
    setArranged(next);
  };

  const totalAttempts = progress.quizAttempts.length;
  const correctAttempts = progress.quizAttempts.filter((a) => a.correct).length;
  const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="violet" className="mb-2">8 Question Formats</Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Practice Arena</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              MCQ, True/False, Fill in the Blank, Output Prediction, Find the Bug, Arrange Code, Write Code, and Scenario questions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value);
                setIndex(0);
                resetCurrent();
              }}
              aria-label="Filter topic"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium"
            >
              <option value="all">All Topics</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as "all" | QuestionDifficulty);
                setIndex(0);
                resetCurrent();
              }}
              aria-label="Filter difficulty"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium"
            >
              <option value="all">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <button
              onClick={() => {
                setSeed((s) => s + 1);
                setIndex(0);
                resetCurrent();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
            >
              <Shuffle className="h-3.5 w-3.5 text-[var(--accent-text)]" /> Shuffle
            </button>
            <button
              onClick={handleStartWeakDrill}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                weakDrillIds
                  ? "border-[var(--text-primary)] bg-[var(--accent)] text-white"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
              }`}
            >
              {weakDrillIds ? "Exit Weak Drill" : "Drill Weak Spots (5)"}
            </button>
            <button
              onClick={handleGenerateFresh}
              disabled={generating}
              className="cv-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs disabled:opacity-60"
            >
              {generating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              {generating ? "Generating..." : "Fresh Question"}
            </button>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-3 gap-3">
          <div className="cv-card p-4">
            <p className="text-[11px] text-[var(--text-muted)]">Attempts</p>
            <p className="mt-1 text-xl font-bold">{totalAttempts}</p>
          </div>
          <div className="cv-card p-4">
            <p className="text-[11px] text-[var(--text-muted)]">Correct</p>
            <p className="mt-1 text-xl font-bold text-[var(--status-ok)]">{correctAttempts}</p>
          </div>
          <div className="cv-card p-4">
            <p className="text-[11px] text-[var(--text-muted)]">Accuracy</p>
            <p className="mt-1 text-xl font-bold text-[var(--accent-text)]">{accuracy}%</p>
          </div>
        </div>

        {/* Active Question Card */}
        <section className="cv-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">{current.type.replace("_", " ").toUpperCase()}</Badge>
              <DifficultyBadge level={current.difficulty} />
              <Badge variant="default">{current.topic}</Badge>
            </div>
            <span className="text-xs font-semibold text-[var(--accent-text)]">
              Question {(index % pool.length) + 1} / {pool.length} · +{current.xp} XP
            </span>
          </div>

          <h2 className="mt-4 text-lg font-bold">{current.prompt}</h2>

          {current.codeSnippet && (
            <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-[#070b14] p-4 font-mono-code text-xs leading-6 text-cyan-200">
              {current.codeSnippet}
            </pre>
          )}

          {/* Render based on question type */}
          <div className="mt-5">
            {current.type === "write_code" && current.starterCode ? (
              <PythonEditor
                key={current.id}
                initialCode={current.starterCode}
                expectedOutput={current.expectedOutput}
                onSuccess={() => {
                  setChecked({ correct: true });
                  recordQuizAttempt(current.id, current.topic, true, current.xp);
                }}
              />
            ) : current.type === "arrange_code" ? (
              <div className="space-y-2">
                {lines.map((line, i) => (
                  <div
                    key={`${line}-${i}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono-code text-xs"
                  >
                    <pre className="text-[var(--text-primary)]">{line}</pre>
                    <div className="flex gap-1">
                      <button
                        onClick={() => moveLine(i, -1)}
                        className="rounded-lg border border-[var(--border-subtle)] p-1 hover:bg-[var(--bg-surface-hover)]"
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => moveLine(i, 1)}
                        className="rounded-lg border border-[var(--border-subtle)] p-1 hover:bg-[var(--bg-surface-hover)]"
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                <button onClick={() => evaluate()} className="cv-btn-primary mt-3 px-5 py-2 text-xs">
                  Check Order
                </button>
              </div>
            ) : current.options ? (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {current.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setAnswer(opt);
                      evaluate(opt);
                    }}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                      answer === opt
                        ? opt === current.correctAnswer
                          ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                          : "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer..."
                  className="flex-1 min-w-[200px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                <button onClick={() => evaluate()} className="cv-btn-primary px-5 py-2.5 text-sm">
                  Check Answer
                </button>
              </div>
            )}
          </div>

          {checked && (
            <div
              className={`mt-5 space-y-2 rounded-xl border p-4 text-sm ${
                checked.correct
                  ? "border-emerald-500/30 bg-emerald-500/10"
                  : "border-rose-500/30 bg-rose-500/10"
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {checked.correct ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    <span className="text-[var(--text-primary)]">Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-[var(--accent)]" />
                    <span className="text-[var(--accent-text)]">
                      Not quite — Expected:{" "}
                      {Array.isArray(current.correctAnswer)
                        ? current.correctAnswer.join(" | ")
                        : current.correctAnswer}
                    </span>
                  </>
                )}
              </div>
              <p className="font-telugu text-sm text-[var(--text-primary)]">{current.teluguExplanation}</p>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong>English:</strong> {current.englishExplanation}
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <button
              onClick={resetCurrent}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Retry Question
            </button>
            <button
              onClick={() => {
                setIndex((i) => i + 1);
                resetCurrent();
              }}
              className="cv-btn-primary px-5 py-2 text-xs"
            >
              Next Question
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
