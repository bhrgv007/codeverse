"use client";

import React, { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { PythonEditor } from "@/components/playground/PythonEditor";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { BOSS_BATTLES } from "@/data/gamification";
import { getQuestionsByIds } from "@/data/quizzes";
import type { BossBattle } from "@/types/codeverse";
import { Swords, Timer, Trophy, CheckCircle2 } from "lucide-react";

export default function ChallengesPage() {
  const { progress, completeBossBattle } = useCodeVerse();
  const [active, setActive] = useState<BossBattle | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [codePassed, setCodePassed] = useState(false);
  const [finished, setFinished] = useState<{ score: number; total: number } | null>(null);

  useEffect(() => {
    if (!active || finished) return;
    if (timeLeft <= 0) {
      finishBattle(active);
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, timeLeft, finished]);

  const startBattle = (battle: BossBattle) => {
    setActive(battle);
    setTimeLeft(battle.durationSeconds);
    setAnswers({});
    setCodePassed(false);
    setFinished(null);
  };

  const finishBattle = (battle: BossBattle) => {
    const qs = getQuestionsByIds(battle.questionIds);
    let score = 0;
    qs.forEach((q) => {
      const a = answers[q.id];
      if (typeof q.correctAnswer === "string" && a?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
        score += 1;
      }
    });
    const hasCodeRound = Boolean(battle.challengeCode);
    const total = qs.length + (hasCodeRound ? 1 : 0);
    const finalScore = score + (hasCodeRound && codePassed ? 1 : 0);
    setFinished({ score: finalScore, total });
    if (finalScore >= Math.ceil(total * 0.6)) {
      completeBossBattle(battle.id, battle.xpReward, battle.title);
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Badge variant="amber" className="mb-2">Timed Assessments</Badge>
          <h1 className="text-2xl font-bold sm:text-3xl">Boss Battles</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Beat end-of-module timed challenges to earn massive XP bonuses and prove true mastery.
          </p>
        </div>

        {!active ? (
          <div className="grid gap-5 md:grid-cols-3">
            {BOSS_BATTLES.map((b) => {
              const cleared = progress.completedBossBattleIds.includes(b.id);
              return (
                <div key={b.id} className="cv-card flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <DifficultyBadge level={b.difficulty} />
                      {cleared && <Badge variant="emerald">Defeated</Badge>}
                    </div>
                    <h2 className="mt-3 text-lg font-bold">{b.title}</h2>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{b.description}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-[var(--text-muted)]">
                      <span className="flex items-center gap-1">
                        <Timer className="h-3.5 w-3.5" /> {Math.round(b.durationSeconds / 60)} min
                      </span>
                      <span className="font-semibold text-[var(--status-warn)]">+{b.xpReward} XP</span>
                    </div>
                  </div>
                  <button
                    onClick={() => startBattle(b)}
                    className="cv-btn-primary mt-5 flex w-full items-center justify-center gap-2 py-2.5 text-xs"
                  >
                    <Swords className="h-4 w-4" /> {cleared ? "Rematch" : "Start Battle"}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <section className="cv-card space-y-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <h2 className="text-lg font-bold">{active.title}</h2>
                <p className="text-xs text-[var(--text-muted)]">Pass 60% or higher to defeat this boss.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 font-mono-code text-xs font-bold text-[var(--status-warn)]">
                  <Timer className="h-3.5 w-3.5" /> {formatTime(timeLeft)}
                </span>
                <button
                  onClick={() => setActive(null)}
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  Exit
                </button>
              </div>
            </div>

            {getQuestionsByIds(active.questionIds).map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <p className="text-sm font-semibold">
                  {idx + 1}. {q.prompt}
                </p>
                {q.codeSnippet && (
                  <pre className="mt-2 rounded-lg bg-[#070b14] p-3 font-mono-code text-xs text-cyan-200">
                    {q.codeSnippet}
                  </pre>
                )}
                {q.options ? (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        disabled={Boolean(finished)}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                          answers[q.id] === opt
                            ? "border-[var(--text-primary)] bg-[var(--sage)] font-semibold text-[var(--sage-ink)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    disabled={Boolean(finished)}
                    value={answers[q.id] ?? ""}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Type your answer..."
                    className="mt-3 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs"
                  />
                )}
                {finished && (
                  <div className="mt-3 rounded-lg bg-[var(--bg-surface)] p-2.5 text-xs">
                    <p className="font-semibold text-[var(--accent-text)]">Answer: {String(q.correctAnswer)}</p>
                    <p className="font-telugu mt-1 text-[var(--text-secondary)]">{q.teluguExplanation}</p>
                  </div>
                )}
              </div>
            ))}

            {active.challengeCode && (
              <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    Bonus Coding Round: {active.challengeCode.title}
                  </p>
                  {codePassed && <Badge variant="emerald">Code Passed</Badge>}
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {active.challengeCode.instructions}
                </p>
                <PythonEditor
                  key={active.id}
                  initialCode={active.challengeCode.starterCode}
                  expectedOutput={active.challengeCode.expectedOutput}
                  onSuccess={() => setCodePassed(true)}
                  title={`boss_${active.id}.py`}
                />
              </div>
            )}

            {finished ? (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--text-primary)]/30 bg-[var(--sage)]/60 p-4">
                <div className="flex items-center gap-3">
                  {finished.score >= Math.ceil(finished.total * 0.6) ? (
                    <Trophy className="h-6 w-6 text-[var(--accent)]" />
                  ) : (
                    <CheckCircle2 className="h-6 w-6 text-[var(--accent-text)]" />
                  )}
                  <div>
                    <p className="text-sm font-bold">
                      Score: {finished.score} / {finished.total}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {finished.score >= Math.ceil(finished.total * 0.6)
                        ? `Boss defeated! +${active.xpReward} XP awarded.`
                        : "Review the Telugu explanations above and try a rematch."}
                    </p>
                  </div>
                </div>
                <button onClick={() => setActive(null)} className="cv-btn-primary px-5 py-2 text-xs">
                  Back to Battles
                </button>
              </div>
            ) : (
              <button onClick={() => finishBattle(active)} className="cv-btn-primary px-6 py-2.5 text-sm">
                Submit Boss Battle
              </button>
            )}
          </section>
        )}
      </div>
    </AppShell>
  );
}
