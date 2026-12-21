"use client";

import React, { useMemo, useState } from "react";
import type { Lesson } from "@/types/codeverse";
import { ArrowDown, ArrowUp, CheckCircle2, HelpCircle, Play, Sparkles } from "lucide-react";

/**
 * 6-Step Interactive Micro-Loop Block (Section 8.1 & 8.2):
 * 1. Hook (real-life situation)
 * 2. Predict the output BEFORE reading the answer
 * 3. Memory View step-through
 * 4. Spot the Bug (click the wrong line)
 * 5. Parsons Puzzle (reorder shuffled lines)
 */
export function MicroLoopBlock({
  lesson,
  onCompleteLoop,
}: {
  lesson: Lesson;
  onCompleteLoop?: () => void;
}) {
  const [stage, setStage] = useState<"predict" | "bug" | "parsons">("predict");

  // --- Stage 1: Predict the output ---
  const expectedLine = useMemo(
    () => (lesson.codeExample.output.split("\n")[0] || "Done").trim(),
    [lesson.codeExample.output]
  );
  const predictOptions = useMemo(() => {
    const distractors = ["Error: NameError", "None", "0", expectedLine === "True" ? "False" : "undefined"];
    const unique = [expectedLine, ...distractors.filter((d) => d !== expectedLine)].slice(0, 4);
    // Stable deterministic shuffle based on lesson.id length
    const shift = lesson.id.length % unique.length;
    return [...unique.slice(shift), ...unique.slice(0, shift)];
  }, [expectedLine, lesson.id]);

  const [pickedOutput, setPickedOutput] = useState<string | null>(null);

  // --- Stage 2: Spot the Bug ---
  const mistake = lesson.commonMistakes[0];
  const bugLines = useMemo(() => {
    if (!mistake) return [];
    return [
      "# Check every line carefully",
      mistake.wrongCode.split("\n")[0] || mistake.wrongCode,
      `# Expected fix: ${mistake.title}`,
    ];
  }, [mistake]);
  const [clickedBugLine, setClickedBugLine] = useState<number | null>(null);

  // --- Stage 3: Parsons Puzzle (reorder first 3 non-empty lines) ---
  const targetLines = useMemo(
    () =>
      lesson.codeExample.code
        .split("\n")
        .map((l) => l.trimEnd())
        .filter((l) => l.trim().length > 0 && !l.trim().startsWith("#"))
        .slice(0, 4),
    [lesson.codeExample.code]
  );
  const [order, setOrder] = useState<string[]>(() => {
    if (targetLines.length < 2) return targetLines;
    return [targetLines[1], targetLines[0], ...targetLines.slice(2)];
  });
  const [parsonsDone, setParsonsDone] = useState(false);

  const moveLine = (idx: number, delta: -1 | 1) => {
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= order.length) return;
    const copy = [...order];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setOrder(copy);
    if (copy.every((line, i) => line === targetLines[i])) {
      setParsonsDone(true);
      onCompleteLoop?.();
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-xs sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Play className="h-4 w-4 text-[var(--accent-text)]" />
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            Try First: Predict · Spot Bug · Reorder
          </h3>
        </div>
        <div className="flex gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5 text-[11px] font-semibold">
          {(
            [
              ["predict", "1. Predict"],
              ["bug", "2. Spot Bug"],
              ["parsons", "3. Reorder"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setStage(id)}
              className={`rounded-md px-2.5 py-1 transition ${
                stage === id
                  ? "bg-[var(--accent)] text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Stage 1: Predict the Output */}
      {stage === "predict" && (
        <div className="space-y-3">
          <p className="text-xs text-[var(--text-secondary)]">
            Before reading the answer: what will the <strong>first line</strong> of output be?
          </p>
          <pre className="overflow-x-auto rounded-xl bg-[#0f172a] p-3.5 font-mono-code text-xs leading-6 text-slate-100">
            {lesson.codeExample.code}
          </pre>
          <div className="grid gap-2 sm:grid-cols-2">
            {predictOptions.map((opt) => {
              const selected = pickedOutput === opt;
              const isCorrect = opt === expectedLine;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPickedOutput(opt)}
                  className={`rounded-xl border px-3 py-2 text-left font-mono-code text-xs transition ${
                    !pickedOutput
                      ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:border-[var(--accent)]"
                      : isCorrect
                        ? "border-[var(--status-ok)] bg-[var(--sage)] font-bold text-[var(--sage-ink)]"
                        : selected
                          ? "border-[var(--status-err)] bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                          : "border-[var(--border-subtle)] opacity-60"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {pickedOutput && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--status-ok)]" />
              {pickedOutput === expectedLine
                ? "Spot on! Now try Spot the Bug or step into the diagram."
                : `Close! Expected: ${expectedLine}. Try step-through below to see why.`}
            </p>
          )}
        </div>
      )}

      {/* Stage 2: Spot the Bug */}
      {stage === "bug" && (
        <div className="space-y-3">
          {mistake ? (
            <>
              <p className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                <HelpCircle className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                Click the broken line in this snippet:
              </p>
              <div className="space-y-1.5 rounded-xl bg-[#0f172a] p-3 font-mono-code text-xs">
                {bugLines.map((line, i) => {
                  const isBug = i === 1;
                  const clicked = clickedBugLine === i;
                  return (
                    <button
                      key={`${i}-${line}`}
                      type="button"
                      onClick={() => setClickedBugLine(i)}
                      className={`block w-full rounded-lg px-2.5 py-1.5 text-left transition ${
                        clicked && isBug
                          ? "bg-emerald-900/60 text-emerald-200 ring-1 ring-emerald-400"
                          : clicked
                            ? "bg-rose-900/60 text-rose-200"
                            : "text-slate-100 hover:bg-white/10"
                      }`}
                    >
                      <span className="mr-2 text-slate-500">L{i + 1}</span>
                      {line}
                    </button>
                  );
                })}
              </div>
              {clickedBugLine !== null && (
                <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-xs text-[var(--text-primary)]">
                  {clickedBugLine === 1
                    ? `Found it! Fix: ${mistake.rightCode}`
                    : "Not that line — look at the code line without a # comment."}
                </p>
              )}
            </>
          ) : (
            <p className="text-xs text-[var(--text-muted)]">No bug-hunt snippet for this lesson yet.</p>
          )}
        </div>
      )}

      {/* Stage 3: Parsons Puzzle */}
      {stage === "parsons" && (
        <div className="space-y-3">
          <p className="text-xs text-[var(--text-secondary)]">
            Reorder these shuffled lines into valid execution order:
          </p>
          <div className="space-y-1.5">
            {order.map((line, i) => (
              <div
                key={`${line}-${i}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 font-mono-code text-xs"
              >
                <code className="min-w-0 flex-1 overflow-x-auto text-[var(--text-primary)]">
                  {line}
                </code>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => moveLine(i, -1)}
                    disabled={i === 0}
                    aria-label="Move line up"
                    className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveLine(i, 1)}
                    disabled={i === order.length - 1}
                    aria-label="Move line down"
                    className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {parsonsDone && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--status-ok)]">
              <Sparkles className="h-4 w-4" /> Exact match! Structure mastered.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
