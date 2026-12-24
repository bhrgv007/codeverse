"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { BrandLogo, Badge, DifficultyBadge, EmptyState } from "@/components/ui/primitives";
import { ConceptDiagram } from "@/components/lesson/ConceptDiagram";
import { MicroLoopBlock } from "@/components/lesson/MicroLoopBlock";
import { GlossaryText } from "@/components/lesson/GlossaryText";
import { TeluguAudioPlayer } from "@/components/lesson/TeluguAudioPlayer";
import { ReelModeModal } from "@/components/lesson/ReelModeModal";
import { PythonEditor } from "@/components/playground/PythonEditor";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { getLessonById, LESSONS } from "@/data/lessons";
import { WORLDS } from "@/data/worlds";
import { getQuestionsByIds } from "@/data/quizzes";
import { REALWORLD_EXAMPLES } from "@/data/realworld-examples";
import { TEACHING_LOCALES, type SupportedTeachingLocale } from "@/lib/locales";
import { getUIStrings } from "@/lib/i18n";

type DeepTab = "practice" | "quiz" | "lines" | "mistakes" | "interview";

export default function LessonStudioPage() {
  const router = useRouter();
  const params = useParams<{ lessonId: string }>();
  const lesson = getLessonById(params?.lessonId ?? "");
  const {
    progress,
    updateSettings,
    completeLesson,
    toggleBookmarkLesson,
    recordQuizAttempt,
    markChallengeSolved,
  } = useCodeVerse();

  const [step, setStep] = useState(0);
  const [treeOpen, setTreeOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [deepTab, setDeepTab] = useState<DeepTab>("practice");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [translatedSteps, setTranslatedSteps] = useState<Record<number, string>>({});
  const [translating, setTranslating] = useState(false);

  const activeLang = progress.settings.language ?? "en";
  const activeLocaleMeta = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];
  const t = getUIStrings(activeLang);

  const handleTranslate = async () => {
    if (!lesson || translating || activeLang === "en" || activeLang === "te") return;
    setTranslating(true);
    try {
      const cacheKey = `cv_i18n_v1:${activeLang}:${lesson.id}`;
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: lesson.englishDefinition,
          targetLanguage: activeLocaleMeta.name,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.translated) {
        // Do NOT cache failed/unconfigured responses as lesson content
        setTranslatedText(null);
        return;
      }
      const hookOut = String(data.translated);
      setTranslatedText(hookOut);

      const stepSource = `${lesson.title}: ${lesson.objectives[step] ?? lesson.englishDefinition} ${
        lesson.realLifeAnalogy.mapping[step]
          ? `Think of it like ${lesson.realLifeAnalogy.mapping[step].realWorld} matching ${lesson.realLifeAnalogy.mapping[step].programming}.`
          : ""
      }`.trim();

      const res2 = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: stepSource,
          targetLanguage: activeLocaleMeta.name,
        }),
      });
      const d2 = await res2.json();
      if (res2.ok && d2.translated) {
        const stepOut = String(d2.translated);
        setTranslatedSteps((prev) => {
          const next = { ...prev, [step]: stepOut };
          try {
            window.localStorage.setItem(cacheKey, JSON.stringify({ hook: hookOut, steps: next }));
          } catch {
            // ignore quota
          }
          return next;
        });
      }
    } catch {
      setTranslatedText(null);
    } finally {
      setTranslating(false);
    }
  };

  // Load cached translations & auto-translate on language switch
  useEffect(() => {
    if (!lesson || activeLang === "en" || activeLang === "te") {
      setTranslatedText(null);
      setTranslatedSteps({});
      return;
    }
    const cacheKey = `cv_i18n_v1:${activeLang}:${lesson.id}`;
    try {
      const raw = window.localStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { hook?: string; steps?: Record<number, string> };
        setTranslatedText(parsed.hook ?? null);
        setTranslatedSteps(parsed.steps ?? {});
        if (parsed.hook && parsed.steps?.[step]) return;
      }
    } catch {
      // ignore parse errors
    }
    void handleTranslate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLang, lesson?.id, step]);

  // Build concise MLCrunch-style step cards from the lesson's Telugu explanations & analogy
  const steps = useMemo(() => {
    if (!lesson) return [];
    const list: { title: string; telugu: string; takeaway: string; interview: string }[] = [];

    lesson.teluguExplanationParagraphs.forEach((p, idx) => {
      list.push({
        title: idx === 0 ? "The idea" : lesson.stepByStep[idx - 1]?.title ?? `Concept ${idx + 1}`,
        telugu: p,
        takeaway: lesson.memoryNotes.oneLineTelugu,
        interview: lesson.englishDefinition,
      });
    });

    list.push({
      title: `Analogy: ${lesson.realLifeAnalogy.title}`,
      telugu: lesson.realLifeAnalogy.teluguStory,
      takeaway: lesson.memoryNotes.memoryTrick,
      interview:
        lesson.interviewQuestions[0]?.englishAnswer ?? lesson.englishDefinition,
    });

    return list;
  }, [lesson]);

  // Reset step when navigating between lessons
  useEffect(() => {
    setStep(0);
    setSelectedAnswers({});
    setSubmittedQuiz({});
  }, [lesson?.id]);

  // Keyboard navigation: ←/→ change step, ↑/↓ change lesson (disabled while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        setStep((s) => Math.min(Math.max(0, steps.length - 1), s + 1));
      } else if (e.key === "ArrowLeft") {
        setStep((s) => Math.max(0, s - 1));
      } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && lesson) {
        const idx = LESSONS.findIndex((l) => l.id === lesson.id);
        if (idx === -1) return;
        const target = e.key === "ArrowDown" ? LESSONS[idx + 1] : LESSONS[idx - 1];
        if (target) {
          e.preventDefault();
          router.push(`/lesson/${target.id}`);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length, lesson, router]);

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] p-8">
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Lesson not found"
          description={`This lesson could not be located. Browse all ${WORLDS.length} worlds instead.`}
          action={
            <Link href="/learn" className="cv-btn-primary px-5 py-2.5 text-sm">
              Browse Curriculum
            </Link>
          }
        />
      </div>
    );
  }

  const completed = progress.completedLessonIds.includes(lesson.id);
  const bookmarked = progress.bookmarkedLessonIds.includes(lesson.id);
  const currentStep = steps[Math.min(step, Math.max(0, steps.length - 1))];
  const quizItems = getQuestionsByIds(lesson.quizQuestionIds);
  const lessonIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = lessonIdx >= 0 && lessonIdx < LESSONS.length - 1 ? LESSONS[lessonIdx + 1] : null;
  const isLastStep = step >= steps.length - 1;

  const renderTree = () => (
    <div className="cv-scrollbar h-full overflow-y-auto p-3">
      <Link
        href="/dashboard"
        className="mb-3 flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> {t.backToDashboard}
      </Link>
      <div className="space-y-4">
        {WORLDS.map((w) => {
          const wLessons = LESSONS.filter((l) => l.worldSlug === w.slug);
          if (wLessons.length === 0) return null;
          return (
            <div key={w.id}>
              <p className="px-2.5 pb-1 font-mono-code text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                {String(w.order).padStart(2, "0")} · {w.shortTitle}
              </p>
              <div className="space-y-0.5">
                {wLessons.map((l) => {
                  const isCurrent = l.id === lesson.id;
                  const isDone = progress.completedLessonIds.includes(l.id);
                  return (
                    <Link
                      key={l.id}
                      href={`/lesson/${l.id}`}
                      onClick={() => setTreeOpen(false)}
                      className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs transition ${
                        isCurrent
                          ? "border border-[var(--text-primary)] bg-[var(--sage)] font-semibold text-[var(--sage-ink)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4f772d]" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 shrink-0 opacity-40" />
                      )}
                      <span className="truncate">{l.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Compact Studio Header */}
      <header className="cv-glass-bar sticky top-0 z-40 flex h-14 items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 sm:gap-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            onClick={() => setTreeOpen(true)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 lg:hidden"
            aria-label="Open course tree"
          >
            <Menu className="h-4 w-4" />
          </button>
          <Link href="/" className="hidden shrink-0 sm:block">
            <BrandLogo compact />
          </Link>
          <div className="min-w-0">
            <p className="truncate font-mono-code text-xs font-bold sm:text-sm">{lesson.title}</p>
            <p className="hidden truncate text-[10px] text-[var(--text-muted)] sm:block">
              {lesson.moduleTitle} · {lesson.durationMinutes} min · +{lesson.xpReward} XP
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <select
            value={progress.settings.language ?? "en"}
            onChange={(e) =>
              updateSettings({ language: e.target.value as SupportedTeachingLocale })
            }
            aria-label="Lesson explanation language"
            className="max-w-[116px] truncate rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1.5 font-mono-code text-[11px] font-semibold text-[var(--text-primary)] sm:max-w-none sm:px-2"
          >
            {TEACHING_LOCALES.map((loc) => (
              <option key={loc.code} value={loc.code}>
                {loc.code.toUpperCase()} · {loc.nativeName}
              </option>
            ))}
          </select>
          <button
            onClick={() => setReelOpen(true)}
            className="hidden items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono-code text-[11px] font-medium hover:bg-[var(--bg-surface-hover)] sm:inline-flex"
          >
            <Sparkles className="h-3 w-3 text-[var(--accent-text)]" /> {t.reelBtn}
          </button>
          <button
            onClick={() => toggleBookmarkLesson(lesson.id)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="Bookmark lesson"
          >
            {bookmarked ? (
              <BookmarkCheck className="h-4 w-4 text-[var(--accent-text)]" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={() =>
              updateSettings({ theme: progress.settings.theme === "light" ? "dark" : "light" })
            }
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="Toggle theme"
          >
            {progress.settings.theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* 3-Pane Studio Body */}
      <div className="flex flex-1">
        {/* Left Pane: Course Tree */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:block">
          {renderTree()}
        </aside>

        {/* Center + Right Panes */}
        <main id="main-content" className="flex min-w-0 flex-1 flex-col">
          <div className="grid flex-1 gap-5 p-4 sm:p-6 xl:grid-cols-12">
            {/* Center Stage: Diagram + Code + Stepper */}
            <div className="flex min-w-0 flex-col gap-4 xl:col-span-7">
              {/* MLCrunch-Style Top Pill Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono-code text-xs font-semibold text-[var(--text-primary)] shadow-xs">
                    {t.minBadge(Math.min(lesson.durationMinutes, 6))}
                  </span>
                  <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1 font-mono-code text-xs font-semibold text-[var(--accent-text)]">
                    {lesson.level}
                  </span>
                  <span className="rounded-full border border-[var(--border-strong)] bg-[var(--sage)] px-3 py-1 font-mono-code text-xs font-semibold text-[var(--sage-ink)]">
                    {t.stepsCount(steps.length)}
                  </span>
                  {completed && <Badge variant="emerald">{t.completed}</Badge>}
                </div>
                <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  ← / → step · ↑ / ↓ lesson
                </span>
              </div>

              {/* 5-Min Intuitive Hook (English default, native Telugu or live AI-translated language) */}
              <div className="cv-spring-in rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                  <span>{t.inOneLine} · {lesson.realLifeAnalogy.title}</span>
                  <span className="text-[var(--text-muted)]">
                    {activeLang === "te"
                      ? "Telugu + English"
                      : activeLang === "en"
                        ? "English · Switch language above for native"
                        : `${activeLocaleMeta.name} (Dynamic AI)`}
                  </span>
                </div>
                <p
                  className={`mt-1 text-sm font-medium leading-relaxed text-[var(--text-primary)] ${
                    activeLang === "te" ? "font-telugu" : ""
                  }`}
                >
                  {activeLang === "te"
                    ? lesson.memoryNotes.oneLineTelugu
                    : translatedText ?? lesson.englishDefinition}
                </p>
                {activeLang !== "en" && activeLang !== "te" && (
                  <button
                    type="button"
                    onClick={handleTranslate}
                    disabled={translating}
                    className="cv-press mt-2 inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[10px] font-semibold text-[var(--accent-text)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-60"
                  >
                    {translating ? t.translating : t.reExplainNative(activeLocaleMeta.nativeName)}
                  </button>
                )}
              </div>

              {/* 6-Step Micro-Loop: Predict → Spot Bug → Reorder BEFORE full explanation */}
              <MicroLoopBlock lesson={lesson} />

              {/* MLCrunch Isometric Diamond-Grid Diagram */}
              <ConceptDiagram
                type={lesson.diagramType}
                activeStep={step}
                onSelectStep={(i) => setStep(Math.min(steps.length - 1, i))}
                language={activeLang}
                nativeNote={translatedSteps[step] ?? translatedText ?? undefined}
              />

              {/* Compact Code & Output Preview */}
              <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0f172a] text-slate-100 shadow-sm">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono-code text-[11px] text-slate-400">
                  <span>example.{lesson.codeExample.language === "sql" ? "sql" : "py"}</span>
                  <span>{lesson.codeExample.language.toUpperCase()}</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono-code text-xs leading-6">
                  {lesson.codeExample.code}
                </pre>
                <div className="border-t border-white/10 bg-[#0b1120] px-4 py-2.5 font-mono-code text-xs text-teal-300">
                  &gt; {lesson.codeExample.output.replace(/\n/g, "  |  ")}
                </div>
              </div>

              {/* Clean Numbered Step Rail */}
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 text-[var(--text-primary)] shadow-xs">
                <div className="mb-2.5 flex items-center justify-between font-mono-code text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                  <span>{t.inThisLesson}</span>
                  <span>{t.stepOf(step + 1, steps.length)}</span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {steps.map((s, i) => {
                    const done = i < step;
                    const active = i === step;
                    return (
                      <button
                        key={s.title}
                        type="button"
                        onClick={() => setStep(i)}
                        title={s.title}
                        className="flex shrink-0 flex-col items-center gap-1 rounded-lg px-1.5 py-0.5 transition"
                      >
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg border font-mono-code text-xs font-bold ${
                            active
                              ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-xs"
                              : done
                                ? "border-[var(--status-ok)]/40 bg-[var(--sage)] text-[var(--sage-ink)]"
                                : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {done ? "✓" : i + 1}
                        </span>
                        <span className="max-w-[68px] truncate text-[9px] font-semibold text-[var(--text-muted)]">
                          {s.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Responsive Back / Next Bar */}
              <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="cv-press inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 font-mono-code text-xs font-semibold text-[var(--text-primary)] shadow-xs disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> {t.back}
                </button>

                {!isLastStep ? (
                  <button
                    onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
                    className="cv-press inline-flex min-w-0 flex-1 items-center justify-between gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 font-mono-code text-xs font-bold text-white shadow-sm hover:bg-[var(--accent-hover)]"
                  >
                    <span className="truncate">
                      {t.next}: {steps[step + 1]?.title ?? ""}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                ) : !completed ? (
                  <button
                    onClick={() => completeLesson(lesson.id, lesson.xpReward, lesson.title)}
                    className="cv-press inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--status-ok)] px-5 py-3 font-mono-code text-xs font-bold text-white shadow-sm"
                  >
                    {t.complete} (+{lesson.xpReward} XP)
                  </button>
                ) : nextLesson ? (
                  <Link
                    href={`/lesson/${nextLesson.id}`}
                    className="cv-press inline-flex flex-1 items-center justify-between gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 font-mono-code text-xs font-bold text-white shadow-sm"
                  >
                    <span>{t.nextLesson}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                ) : (
                  <span className="inline-flex flex-1 items-center justify-center rounded-xl bg-[var(--sage)] px-5 py-3 font-mono-code text-xs font-bold text-[var(--sage-ink)]">
                    {t.allDone}
                  </span>
                )}
              </div>
            </div>

            {/* Right Pane: Explanation + Audio + Takeaway + Interview + Checklist */}
            <aside className="flex min-w-0 flex-col gap-4 xl:col-span-5">
              <TeluguAudioPlayer
                lessonId={`${lesson.id}-${activeLang}`}
                voiceOverride={activeLocaleMeta.edgeVoiceFemale}
                langCode={activeLocaleMeta.ttsLocale}
                paragraphs={steps.map((s, idx) =>
                  activeLang === "te"
                    ? s.telugu
                    : activeLang === "en"
                      ? `${s.title}. ${lesson.objectives[idx] ?? s.interview}`
                      : translatedSteps[idx] ?? translatedText ?? s.interview
                )}
                activeIndex={step}
                onActiveIndexChange={(i) => setStep(Math.min(steps.length - 1, i))}
              />

              {currentStep && (
                <div className="cv-card cv-spring-in space-y-4 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono-code text-[11px] font-semibold text-[var(--accent-text)] uppercase">
                        {currentStep.title}
                      </p>
                      <span className="font-mono-code text-[10px] text-[var(--text-muted)] uppercase">
                        {activeLocaleMeta.nativeName}
                      </span>
                    </div>
                    <GlossaryText
                      text={
                        activeLang === "te"
                          ? currentStep.telugu
                          : activeLang === "en"
                            ? `${lesson.objectives[step] ?? lesson.englishDefinition} ${lesson.realLifeAnalogy.mapping[step] ? `Analogy: ${lesson.realLifeAnalogy.mapping[step].realWorld} maps to ${lesson.realLifeAnalogy.mapping[step].programming}.` : ""}`
                            : translatedSteps[step] ?? translatedText ?? (translating ? `Translating into ${activeLocaleMeta.nativeName}...` : lesson.englishDefinition)
                      }
                      className={`mt-2 text-[15px] leading-relaxed text-[var(--text-primary)] ${
                        activeLang === "te" ? "font-telugu" : ""
                      }`}
                    />
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--sage)]/30 p-3.5">
                    <p className="font-mono-code text-[10px] font-bold text-[var(--text-primary)] uppercase">
                      {t.takeaway}
                    </p>
                    <p className={`mt-1 text-xs leading-relaxed text-[var(--text-primary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                      {activeLang === "te"
                        ? currentStep.takeaway
                        : activeLang === "en"
                          ? lesson.quickRevision[step] ?? lesson.englishDefinition
                          : translatedText ?? lesson.quickRevision[step] ?? lesson.englishDefinition}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
                    <p className="font-mono-code text-[10px] font-bold text-[var(--text-muted)] uppercase">
                      If an interviewer asks
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {currentStep.interview}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={async () => {
                        const note = window.prompt(
                          `Report a confusing line or error in "${currentStep.title}":`
                        );
                        if (!note || note.trim().length < 3) return;
                        try {
                          await fetch("/api/report", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              lessonId: lesson.id,
                              lineRef: currentStep.title,
                              lang: activeLang,
                              note: note.trim(),
                            }),
                          });
                          window.alert("Thanks — added to the review queue.");
                        } catch {
                          window.alert("Could not send report right now.");
                        }
                      }}
                      className="font-mono-code text-[10px] font-semibold text-[var(--text-muted)] underline-offset-2 hover:text-[var(--accent-text)] hover:underline"
                    >
                      Report this line
                    </button>
                  </div>
                </div>
              )}

              {/* Auto-ticking "You'll learn" checklist */}
              <div className="cv-card p-4">
                <p className="font-mono-code text-[11px] font-bold uppercase text-[var(--text-muted)]">
                  You&apos;ll learn
                </p>
                <ul className="mt-2.5 space-y-2 text-xs">
                  {lesson.objectives.map((obj, idx) => {
                    const ticked = completed || step >= idx;
                    return (
                      <li key={obj} className="flex items-start gap-2">
                        {ticked ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4f772d]" />
                        ) : (
                          <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--border-strong)]" />
                        )}
                        <span className={ticked ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"}>
                          {obj}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>

          {/* Deep Practice Tabs below the 3-pane studio */}
          <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap gap-2">
              {(
                [
                  ["practice", "Coding Challenge"],
                  ["quiz", `Quick Quiz (${quizItems.length})`],
                  ["lines", "Line-by-Line Breakdown"],
                  ["mistakes", "Common Mistakes"],
                  ["interview", "Interview Q&As"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setDeepTab(id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono-code text-xs font-semibold transition ${
                    deepTab === id
                      ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {deepTab === "practice" && (
              <div className="space-y-3">
                <p className="text-sm font-semibold">{lesson.codingChallenge.title}</p>
                <p className="text-xs text-[var(--text-secondary)]">{lesson.codingChallenge.instructions}</p>
                {activeLang === "te" && (
                  <p className="font-telugu text-xs text-[var(--accent-text)]">
                    Hint: {lesson.codingChallenge.teluguHint}
                  </p>
                )}
                <PythonEditor
                  initialCode={lesson.codingChallenge.starterCode}
                  expectedOutput={lesson.codingChallenge.expectedOutput}
                  solutionCode={lesson.codingChallenge.solutionCode}
                  title={lesson.codingChallenge.title}
                  onSuccess={() =>
                    markChallengeSolved(`${lesson.id}-ch`, 35, lesson.codingChallenge.title)
                  }
                />
              </div>
            )}

            {deepTab === "quiz" && (
              <div className="space-y-4">
                {quizItems.map((q) => {
                  const picked = selectedAnswers[q.id];
                  const checked = submittedQuiz[q.id];
                  const isCorrect =
                    typeof q.correctAnswer === "string" &&
                    picked?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
                  return (
                    <div key={q.id} className="cv-card p-4">
                      <p className="text-sm font-semibold">{q.prompt}</p>
                      {q.options ? (
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }));
                                setSubmittedQuiz((prev) => ({ ...prev, [q.id]: true }));
                                recordQuizAttempt(q.id, q.topic, opt === q.correctAnswer, q.xp);
                              }}
                              className={`rounded-xl border px-3 py-2 text-left text-xs font-medium ${
                                picked === opt
                                  ? opt === q.correctAnswer
                                    ? "border-[#5d8233] bg-[#cfe3b2] text-[#1d1b18]"
                                    : "border-[#b5483a] bg-[#f4d3cd] text-[#1d1b18]"
                                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : null}
                      {checked && (
                        <div className="mt-3 rounded-lg bg-[var(--bg-surface)] p-3 text-xs">
                          <p className="font-bold">{isCorrect ? "Correct!" : `Answer: ${String(q.correctAnswer)}`}</p>
                          <p className={activeLang === "te" ? "font-telugu mt-1" : "mt-1 text-[var(--text-secondary)]"}>
                            {activeLang === "te" ? q.teluguExplanation : q.englishExplanation}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {deepTab === "lines" && (
              <div className="grid gap-2.5 md:grid-cols-2">
                {lesson.lineByLine.map((lb) => (
                  <div key={lb.line} className="cv-card p-3.5">
                    <div className="flex items-center gap-2 font-mono-code text-[11px]">
                      <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-bold">
                        L{lb.line}
                      </span>
                      <code className="truncate text-[var(--accent-text)]">{lb.code}</code>
                    </div>
                    <p className={`mt-1.5 text-xs text-[var(--text-secondary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                      {activeLang === "te" ? lb.telugu : `${lb.code} — step ${lb.line}`}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {deepTab === "mistakes" && (
              <div className="grid gap-4 md:grid-cols-2">
                {lesson.commonMistakes.map((m) => (
                  <div key={m.title} className="cv-card p-4">
                    <p className="text-sm font-semibold">{m.title}</p>
                    <div className="mt-2.5 space-y-2 font-mono-code text-[11px]">
                      <div className="rounded-lg border border-[#d6958b] bg-[#f4d3cd]/60 p-2 text-[#7c271c]">
                        ✗ {m.wrongCode}
                      </div>
                      <div className="rounded-lg border border-[#8eb060] bg-[#cfe3b2]/60 p-2 text-[#1f2d14]">
                        ✓ {m.rightCode}
                      </div>
                    </div>
                    <p className={`mt-2 text-xs text-[var(--text-secondary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                      {activeLang === "te" ? m.teluguWhy : m.title}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {deepTab === "interview" && (
              <div className="grid gap-3 md:grid-cols-2">
                {lesson.interviewQuestions.map((iq) => (
                  <div key={iq.question} className="cv-card p-4 text-xs">
                    <p className="font-bold">Q: {iq.question}</p>
                    <p className="mt-1.5 text-[var(--text-secondary)]">A: {iq.englishAnswer}</p>
                    {activeLang === "te" && (
                      <p className="font-telugu mt-1.5 text-[var(--accent-text)]">Tip: {iq.teluguTip}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-[11px] text-[var(--text-muted)]">
              <span>
                Reviewed status: <strong className="text-[var(--text-primary)]">Draft · Pending native-speaker review</strong>
              </span>
              <a
                href={`https://github.com/bhrgv007/codeverse/issues/new?title=${encodeURIComponent(`Lesson feedback: ${lesson.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--accent-text)] hover:underline"
              >
                Propose a fix on GitHub →
              </a>
            </div>

            {/* Dynamic Real-World Applications for this World */}
            {(() => {
              const related = REALWORLD_EXAMPLES.filter((ex) =>
                ex.worldSlugs.includes(lesson.worldSlug)
              ).slice(0, 3);
              if (related.length === 0) return null;
              return (
                <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                      Used in Real-World Systems
                    </span>
                    <Link
                      href="/examples"
                      className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      Explore all {REALWORLD_EXAMPLES.length} blueprints <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {related.map((ex) => (
                      <Link
                        key={ex.id}
                        href="/examples"
                        className="cv-card block p-3.5 transition hover:border-[var(--accent)]"
                      >
                        <div className="flex items-center justify-between gap-1 font-mono-code text-[10px]">
                          <span className="font-bold text-[var(--accent-text)]">{ex.brand}</span>
                          <span className="text-[var(--text-muted)]">{ex.genre}</span>
                        </div>
                        <p className="mt-1 text-xs font-bold text-[var(--text-primary)]">{ex.title}</p>
                        <p className={`mt-1 line-clamp-2 text-[11px] text-[var(--text-secondary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                          {activeLang === "te" ? ex.teluguExplanation : ex.englishSummary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })()}
          </section>
        </main>
      </div>

      {/* Mobile Course Tree Drawer */}
      {treeOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setTreeOpen(false)}
        >
          <div
            className="h-full w-72 border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
              <span className="font-mono-code text-xs font-bold">Course Tree ({WORLDS.length} Worlds)</span>
              <button onClick={() => setTreeOpen(false)} aria-label="Close course tree">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="h-[calc(100%-3rem)]">{renderTree()}</div>
          </div>
        </div>
      )}

      <ReelModeModal lesson={lesson} open={reelOpen} onClose={() => setReelOpen(false)} />
    </div>
  );
}
