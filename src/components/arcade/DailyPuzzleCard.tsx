"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Copy, Share2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { QUIZ_QUESTIONS } from "@/data/quizzes";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";

function getDailyIndex(length: number): number {
  const now = new Date();
  const key = now.getUTCFullYear() * 10000 + (now.getUTCMonth() + 1) * 100 + now.getUTCDate();
  return Math.abs(key) % Math.max(1, length);
}

export function DailyPuzzleCard() {
  const { progress, recordQuizAttempt, pushToast } = useCodeVerse();
  const mcqList = useMemo(() => QUIZ_QUESTIONS.filter((q) => (q.options?.length ?? 0) >= 2), []);
  const puzzle = mcqList[getDailyIndex(mcqList.length)] ?? mcqList[0];

  const [picked, setPicked] = useState<string | null>(null);
  const [solved, setSolved] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  if (!puzzle) return null;

  const shareMessage = `I solved today's CodeVerse Daily Puzzle (${puzzle.topic})! Streak: ${progress.streak.current}d · XP: ${progress.xp}. Try it: https://codeverse-learn.vercel.app/arcade`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  const handleSubmit = (opt: string) => {
    setPicked(opt);
    const ok = opt === puzzle.correctAnswer;
    setSolved(ok);
    recordQuizAttempt(puzzle.id, puzzle.topic, ok, ok ? 25 : 0);
    if (ok) {
      pushToast("Daily Puzzle Solved!", "+25 XP added to your streak.", "success");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      pushToast("Share card copied", "Paste anywhere to share your progress.", "info");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast("Copy failed", "Please copy the share link manually.", "warning");
    }
  };

  return (
    <div className="cv-card space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--accent-text)]" />
          <h2 className="text-base font-bold">Daily Dabba · One Small Puzzle</h2>
        </div>
        <Badge variant="violet">{puzzle.topic} · +25 XP</Badge>
      </div>
      <p className="text-sm font-medium text-[var(--text-primary)]">{puzzle.prompt}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {puzzle.options?.map((opt) => {
          const isPicked = picked === opt;
          const isCorrect = opt === puzzle.correctAnswer;
          const tone =
            solved !== null
              ? isCorrect
                ? "border-emerald-500/60 bg-emerald-500/15"
                : isPicked
                  ? "border-rose-500/60 bg-rose-500/15"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] opacity-70"
              : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)]";
          return (
            <button
              key={opt}
              type="button"
              disabled={solved !== null}
              onClick={() => handleSubmit(opt)}
              className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${tone}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {solved !== null && (
        <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs">
          <p className={`inline-flex items-center gap-1.5 font-semibold ${solved ? "text-[var(--status-ok)]" : "text-[var(--status-err)]"}`}>
            <CheckCircle2 className="h-4 w-4" />
            {solved ? "Nailed it! Share your win:" : `Answer: ${String(puzzle.correctAnswer)}`}
          </p>
          <p className="text-[var(--text-secondary)]">{puzzle.englishExplanation}</p>
          <div className="flex flex-wrap gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs"
            >
              <Share2 className="h-3.5 w-3.5" /> Share on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
            >
              <Copy className="h-3.5 w-3.5" /> {copied ? "Copied!" : "Copy Share Text"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
