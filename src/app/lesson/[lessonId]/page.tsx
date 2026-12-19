"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge, EmptyState } from "@/components/ui/primitives";
import { TeluguAudioPlayer } from "@/components/lesson/TeluguAudioPlayer";
import { ReelModeModal } from "@/components/lesson/ReelModeModal";
import { ConceptDiagram } from "@/components/lesson/ConceptDiagram";
import { PythonEditor } from "@/components/playground/PythonEditor";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { getLessonById, LESSONS } from "@/data/lessons";
import { getQuestionsByIds } from "@/data/quizzes";
import { getWorldBySlug } from "@/data/worlds";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Lightbulb,
  AlertTriangle,
  Briefcase,
  Sparkles,
  BookOpen,
} from "lucide-react";

export default function LessonPage() {
  const params = useParams<{ lessonId: string }>();
  const lesson = getLessonById(params?.lessonId ?? "");
  const {
    progress,
    completeLesson,
    toggleBookmarkLesson,
    recordQuizAttempt,
    markChallengeSolved,
  } = useCodeVerse();

  const [activePara, setActivePara] = useState(0);
  const [reelOpen, setReelOpen] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});

  if (!lesson) {
    return (
      <AppShell>
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Lesson not found"
          description="This lesson may have been moved or is not yet published."
          action={
            <Link href="/learn" className="cv-btn-primary px-5 py-2.5 text-sm">
              Browse Curriculum
            </Link>
          }
        />
      </AppShell>
    );
  }

  const world = getWorldBySlug(lesson.worldSlug);
  const completed = progress.completedLessonIds.includes(lesson.id);
  const bookmarked = progress.bookmarkedLessonIds.includes(lesson.id);
  const quizItems = getQuestionsByIds(lesson.quizQuestionIds);
  const currentIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = currentIdx >= 0 && currentIdx < LESSONS.length - 1 ? LESSONS[currentIdx + 1] : null;

  return (
    <AppShell>
      <article className="space-y-6 pb-8">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={world ? `/learn/${world.slug}` : "/learn"}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {world?.shortTitle ?? "Curriculum"}
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setReelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:opacity-95"
            >
              <Sparkles className="h-3.5 w-3.5" /> 60s Reel Mode
            </button>
            <button
              onClick={() => toggleBookmarkLesson(lesson.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {bookmarked ? (
                <>
                  <BookmarkCheck className="h-3.5 w-3.5 text-cyan-400" /> Bookmarked
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5" /> Bookmark
                </>
              )}
            </button>
          </div>
        </div>

        {/* Lesson Header */}
        <header className="cv-card bg-gradient-to-br from-violet-600/15 via-[var(--bg-surface)] to-cyan-500/10 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="violet">{lesson.moduleTitle}</Badge>
            <DifficultyBadge level={lesson.level} />
            <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} min
            </span>
            <Badge variant="cyan">+{lesson.xpReward} XP</Badge>
            {completed && <Badge variant="emerald">Completed</Badge>}
          </div>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">{lesson.title}</h1>
          <div className="mt-4">
            <p className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Learning Objectives
            </p>
            <ul className="mt-2 grid gap-1.5 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
              {lesson.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Telugu Audio Player */}
        <TeluguAudioPlayer
          lessonId={lesson.id}
          paragraphs={lesson.teluguExplanationParagraphs}
          activeIndex={activePara}
          onActiveIndexChange={setActivePara}
        />

        {/* Telugu Explanation + English Technical Definition */}
        <section className="grid gap-5 lg:grid-cols-3">
          <div className="cv-card p-6 lg:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold">Telugu Explanation (Simple &amp; Conversational)</h2>
              <Badge variant="violet">~80% Telugu / 20% English</Badge>
            </div>
            <div className="space-y-3">
              {lesson.teluguExplanationParagraphs.map((para, i) => (
                <p
                  key={i}
                  onClick={() => setActivePara(i)}
                  className={`font-telugu cursor-pointer rounded-xl p-3 text-sm leading-relaxed transition sm:text-base ${
                    activePara === i
                      ? "border border-violet-500/40 bg-violet-500/10 text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="cv-card flex flex-col justify-between border-cyan-500/25 bg-cyan-500/5 p-6">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                English Technical Definition
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
                &ldquo;{lesson.englishDefinition}&rdquo;
              </p>
              <p className="mt-3 text-[11px] text-[var(--text-muted)]">
                Memorize this concise English definition for technical interviews and documentation.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
              <p className="text-[10px] font-semibold text-amber-300 uppercase">Memory Trick</p>
              <p className="font-telugu mt-1 text-xs text-[var(--text-secondary)]">
                {lesson.memoryNotes.memoryTrick}
              </p>
            </div>
          </div>
        </section>

        {/* Real-Life Analogy + Visual Diagram */}
        <section className="cv-card p-6">
          <div className="mb-3 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-400" />
            <h2 className="text-base font-bold">Real-Life Analogy: {lesson.realLifeAnalogy.title}</h2>
          </div>
          <p className="font-telugu text-sm text-[var(--text-secondary)]">
            {lesson.realLifeAnalogy.teluguStory}
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.realLifeAnalogy.mapping.map((m) => (
              <div key={m.realWorld} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs">
                <p className="text-[var(--text-muted)]">{m.realWorld}</p>
                <p className="mt-1 font-semibold text-cyan-300">→ {m.programming}</p>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <ConceptDiagram type={lesson.diagramType} />
          </div>
        </section>

        {/* Step by Step */}
        <section className="cv-card p-6">
          <h2 className="text-base font-bold">Step-by-Step Breakdown</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {lesson.stepByStep.map((s) => (
              <div key={s.step} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <span className="font-mono-code text-xs font-bold text-violet-300">STEP {s.step}</span>
                <p className="mt-1 text-sm font-semibold">{s.title}</p>
                <p className="font-telugu mt-1 text-xs text-[var(--text-secondary)]">{s.telugu}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Code Example & Line-by-Line Telugu */}
        <section className="cv-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold">Code Example &amp; Line-by-Line Telugu Explanation</h2>
            <Badge variant="blue">{lesson.codeExample.language.toUpperCase()}</Badge>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div>
              <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070b14] p-4 font-mono-code text-xs leading-6 text-slate-100">
                {lesson.codeExample.code}
              </pre>
              <div className="mt-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3">
                <p className="text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">Output</p>
                <pre className="mt-1 whitespace-pre-wrap font-mono-code text-xs text-emerald-200">
                  {lesson.codeExample.output}
                </pre>
              </div>
            </div>
            <div className="space-y-2.5">
              {lesson.lineByLine.map((lb) => (
                <div key={lb.line} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                  <div className="flex items-center gap-2 font-mono-code text-[11px]">
                    <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-violet-300">L{lb.line}</span>
                    <code className="truncate text-cyan-300">{lb.code}</code>
                  </div>
                  <p className="font-telugu mt-1.5 text-xs text-[var(--text-secondary)]">{lb.telugu}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Common Beginner Mistakes */}
        <section className="cv-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-400" />
            <h2 className="text-base font-bold">Common Beginner Mistakes</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {lesson.commonMistakes.map((m) => (
              <div key={m.title} className="rounded-xl border border-rose-500/20 bg-[var(--bg-elevated)] p-4">
                <p className="text-sm font-semibold">{m.title}</p>
                <div className="mt-2.5 space-y-2 font-mono-code text-[11px]">
                  <div className="rounded-lg bg-rose-500/10 p-2 text-rose-300">✗ {m.wrongCode}</div>
                  <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-300">✓ {m.rightCode}</div>
                </div>
                <p className="font-telugu mt-2 text-xs text-[var(--text-secondary)]">{m.teluguWhy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Coding Challenge */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Try It: {lesson.codingChallenge.title}</h2>
            <Badge variant="violet">+35 XP</Badge>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">{lesson.codingChallenge.instructions}</p>
          <p className="font-telugu text-xs text-cyan-300">Hint: {lesson.codingChallenge.teluguHint}</p>
          <PythonEditor
            initialCode={lesson.codingChallenge.starterCode}
            expectedOutput={lesson.codingChallenge.expectedOutput}
            solutionCode={lesson.codingChallenge.solutionCode}
            title={lesson.codingChallenge.title}
            onSuccess={() =>
              markChallengeSolved(lesson.id + "-ch", 35, lesson.codingChallenge.title)
            }
          />
        </section>

        {/* Inline Quick Quiz */}
        {quizItems.length > 0 && (
          <section className="cv-card p-6">
            <h2 className="text-base font-bold">Quick Knowledge Check</h2>
            <div className="mt-4 space-y-5">
              {quizItems.map((q) => {
                const picked = selectedAnswers[q.id];
                const checked = submittedQuiz[q.id];
                const isCorrect =
                  typeof q.correctAnswer === "string" &&
                  picked?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

                return (
                  <div key={q.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                    <p className="text-sm font-semibold">{q.prompt}</p>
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
                            onClick={() => {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }));
                              setSubmittedQuiz((prev) => ({ ...prev, [q.id]: true }));
                              const ok = opt === q.correctAnswer;
                              recordQuizAttempt(q.id, q.topic, ok, q.xp);
                            }}
                            className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                              picked === opt
                                ? opt === q.correctAnswer
                                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-200"
                                  : "border-rose-500 bg-rose-500/15 text-rose-200"
                                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-violet-500/40"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-3 flex gap-2">
                        <input
                          type="text"
                          value={picked ?? ""}
                          onChange={(e) => setSelectedAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                          placeholder="Type your answer..."
                          className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs"
                        />
                        <button
                          onClick={() => {
                            setSubmittedQuiz((prev) => ({ ...prev, [q.id]: true }));
                            const ok =
                              typeof q.correctAnswer === "string" &&
                              (picked ?? "").trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
                            recordQuizAttempt(q.id, q.topic, ok, q.xp);
                          }}
                          className="cv-btn-primary px-4 py-2 text-xs"
                        >
                          Check
                        </button>
                      </div>
                    )}
                    {checked && (
                      <div className="mt-3 space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                        <p className={`font-bold ${isCorrect ? "text-emerald-400" : "text-rose-400"}`}>
                          {isCorrect ? "Correct!" : `Not quite — Correct answer: ${String(q.correctAnswer)}`}
                        </p>
                        <p className="font-telugu text-[var(--text-primary)]">{q.teluguExplanation}</p>
                        <p className="text-[var(--text-muted)]">{q.englishExplanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Memory Notes, Quick Revision, Interview Questions & Practical App */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="cv-card p-6">
            <h2 className="text-base font-bold">Memory Notes &amp; Quick Revision</h2>
            <p className="font-telugu mt-2 text-sm font-semibold text-cyan-300">
              {lesson.memoryNotes.oneLineTelugu}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
              {lesson.quickRevision.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>
          <div className="cv-card p-6">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-violet-400" />
              <h2 className="text-base font-bold">Interview Preparation</h2>
            </div>
            <div className="mt-3 space-y-3">
              {lesson.interviewQuestions.map((iq) => (
                <div key={iq.question} className="rounded-xl bg-[var(--bg-elevated)] p-3 text-xs">
                  <p className="font-semibold text-[var(--text-primary)]">Q: {iq.question}</p>
                  <p className="mt-1 text-[var(--text-secondary)]">A: {iq.englishAnswer}</p>
                  <p className="font-telugu mt-1 text-cyan-300">Tip: {iq.teluguTip}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Practical Application */}
        <section className="cv-card p-6">
          <h2 className="text-base font-bold">Real-World Application: {lesson.practicalApplication.title}</h2>
          <p className="font-telugu mt-2 text-sm text-[var(--text-secondary)]">
            {lesson.practicalApplication.telugu}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {lesson.practicalApplication.examples.map((ex) => (
              <Badge key={ex} variant="default">{ex}</Badge>
            ))}
          </div>
        </section>

        {/* Completion Action Bar */}
        <footer className="cv-card flex flex-wrap items-center justify-between gap-4 border-violet-500/30 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-5">
          <div>
            <p className="text-sm font-bold">
              {completed ? "Lesson Completed!" : "Finished reading & practicing?"}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              {completed ? "You already earned XP for this lesson." : `Mark complete to earn +${lesson.xpReward} XP and update your streak.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {!completed && (
              <button
                onClick={() => completeLesson(lesson.id, lesson.xpReward, lesson.title)}
                className="cv-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
              >
                <Sparkles className="h-4 w-4" /> Mark Complete (+{lesson.xpReward} XP)
              </button>
            )}
            {nextLesson && (
              <Link
                href={`/lesson/${nextLesson.id}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold hover:bg-[var(--bg-surface-hover)]"
              >
                Next Lesson <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </footer>
      </article>
      <ReelModeModal lesson={lesson} open={reelOpen} onClose={() => setReelOpen(false)} />
    </AppShell>
  );
}
