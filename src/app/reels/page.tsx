"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { CONCEPT_CARDS } from "@/data/concept-cards";
import { LESSONS } from "@/data/lessons";
import { TEACHING_LOCALES } from "@/lib/locales";
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Lightbulb,
  Loader2,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from "lucide-react";

type ReelSource = "fundamentals" | "lessons";

interface MicroReel {
  id: string;
  lessonId?: string;
  badge: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  title: string;
  hook: string;
  analogy: string;
  code: string;
  output: string;
  mistake: string;
  whereItBreaks: string;
  takeaway: string;
  tryNext: string;
  usedIn?: string;
  status?: string;
}

const BEAT_META = [
  { id: "hook", label: "Hook", durationSec: 10, icon: Sparkles },
  { id: "predict", label: "Predict Output", durationSec: 20, icon: Code2 },
  { id: "mistake", label: "Common Bug", durationSec: 15, icon: AlertTriangle },
  { id: "rule", label: "60s Rule", durationSec: 15, icon: Lightbulb },
] as const;

const REELS_DONE_KEY = "cv_reels_done_v1";

export default function ReelsFeedPage() {
  const { progress, toggleBookmarkLesson, awardXp, pushToast } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const activeLocale = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];

  const [source, setSource] = useState<ReelSource>("fundamentals");
  const [index, setIndex] = useState(0);
  const [beat, setBeat] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [commuteMode, setCommuteMode] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [learnedIds, setLearnedIds] = useState<string[]>([]);
  const [translatedReelMap, setTranslatedReelMap] = useState<Record<string, { hook: string; analogy: string }>>({});
  const [translatingReel, setTranslatingReel] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(REELS_DONE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setLearnedIds(parsed.map(String));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const fundamentalReels: MicroReel[] = useMemo(
    () =>
      CONCEPT_CARDS.map((card) => {
        const pack = card.locales[activeLang] ?? card.locales.en;
        return {
          id: `cc-${card.id}`,
          badge: card.domain.toUpperCase(),
          level: card.skillLevel,
          title: card.usedInProduct,
          hook: pack?.hook ?? card.locales.en?.hook ?? "",
          analogy: pack?.analogy ?? card.locales.en?.analogy ?? "",
          code: card.code,
          output: card.expectedFirstLine,
          mistake: pack?.commonMistakeBeforeRule ?? card.locales.en?.commonMistakeBeforeRule ?? "",
          whereItBreaks: pack?.whereThisBreaks ?? card.locales.en?.whereThisBreaks ?? "",
          takeaway: pack?.analogy ?? card.locales.en?.analogy ?? "",
          tryNext: card.tryThisNext,
          usedIn: card.usedInProduct,
          status: pack?.status,
        };
      }),
    [activeLang]
  );

  const lessonReels: MicroReel[] = useMemo(
    () =>
      LESSONS.map((lesson) => ({
        id: lesson.id,
        lessonId: lesson.id,
        badge: lesson.worldSlug.toUpperCase(),
        level: lesson.level,
        title: lesson.title,
        hook:
          activeLang === "te"
            ? lesson.teluguExplanationParagraphs[0] ?? lesson.englishDefinition
            : lesson.englishDefinition,
        analogy:
          activeLang === "te"
            ? lesson.realLifeAnalogy.teluguStory
            : `${lesson.realLifeAnalogy.title}: ${lesson.realLifeAnalogy.mapping
                .map((m) => `${m.realWorld} → ${m.programming}`)
                .join(" · ")}`,
        code: lesson.codeExample.code,
        output: lesson.codeExample.output.split("\n")[0] ?? "",
        mistake:
          lesson.commonMistakes[0]
            ? `${lesson.commonMistakes[0].title}: ${
                activeLang === "te" ? lesson.commonMistakes[0].teluguWhy : lesson.commonMistakes[0].rightCode
              }`
            : "Read the code line by line before trusting the output.",
        whereItBreaks: lesson.quickRevision[0] ?? lesson.englishDefinition,
        takeaway: activeLang === "te" ? lesson.memoryNotes.oneLineTelugu : lesson.englishDefinition,
        tryNext: lesson.codingChallenge.title,
      })),
    [activeLang]
  );

  const reels = source === "fundamentals" ? fundamentalReels : lessonReels;
  const reel = reels[index % reels.length];
  const translatedOverride =
    source === "lessons" && activeLang !== "en" && activeLang !== "te"
      ? translatedReelMap[`${activeLang}:${reel.id}`]
      : undefined;
  const activeHook = translatedOverride?.hook ?? reel.hook;
  const activeAnalogy = translatedOverride?.analogy ?? reel.analogy;
  const isLearned = learnedIds.includes(reel.id);
  const bookmarked = reel.lessonId ? progress.bookmarkedLessonIds.includes(reel.lessonId) : false;
  const currentBeatMeta = BEAT_META[beat];
  const BeatIcon = currentBeatMeta.icon;

  const translateLessonReel = async () => {
    if (translatingReel || activeLang === "en" || activeLang === "te") return;
    const key = `${activeLang}:${reel.id}`;
    const cacheKey = `cv_reel_i18n_v1:${key}`;
    try {
      const cached = window.localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as { hook: string; analogy: string };
        setTranslatedReelMap((prev) => ({ ...prev, [key]: parsed }));
        return;
      }
    } catch {
      // ignore storage errors
    }
    setTranslatingReel(true);
    try {
      const r1 = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: reel.hook, targetLanguage: activeLocale.name }),
      });
      const d1 = await r1.json();
      const r2 = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: reel.analogy, targetLanguage: activeLocale.name }),
      });
      const d2 = await r2.json();
      if (r1.ok && d1.translated) {
        const payload = {
          hook: String(d1.translated),
          analogy: r2.ok && d2.translated ? String(d2.translated) : reel.analogy,
        };
        setTranslatedReelMap((prev) => ({ ...prev, [key]: payload }));
        try {
          window.localStorage.setItem(cacheKey, JSON.stringify(payload));
        } catch {
          // ignore quota
        }
      } else {
        pushToast("Translation unavailable", `Showing English for ${activeLocale.name} right now.`, "warning");
      }
    } catch {
      pushToast("Translation failed", "Check connection and try again.", "warning");
    } finally {
      setTranslatingReel(false);
    }
  };

  // Auto-advance beats during 60s playback mode
  useEffect(() => {
    if (!autoPlay) return;
    const ms = currentBeatMeta.durationSec * 1000;
    const timer = window.setTimeout(() => {
      if (beat < BEAT_META.length - 1) {
        setBeat((b) => b + 1);
      } else {
        setAutoPlay(false);
        setBeat(0);
        setRevealed(false);
        setIndex((i) => (i + 1) % reels.length);
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [autoPlay, beat, currentBeatMeta.durationSec, reels.length]);

  // Keyboard shortcuts: ←/→ change beat, ↑/↓ change reel, Space toggles autoplay
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        setBeat((b) => Math.min(BEAT_META.length - 1, b + 1));
      } else if (e.key === "ArrowLeft") {
        setBeat((b) => Math.max(0, b - 1));
      } else if (e.key === " ") {
        e.preventDefault();
        setAutoPlay((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const switchReel = (nextIdx: number) => {
    setPlayingId(null);
    setAutoPlay(false);
    setBeat(0);
    setRevealed(false);
    setIndex((nextIdx + reels.length) % reels.length);
  };

  const markLearned = () => {
    if (isLearned) return;
    const next = [...learnedIds, reel.id];
    setLearnedIds(next);
    try {
      window.localStorage.setItem(REELS_DONE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    awardXp(10, `60s Reel: ${reel.title}`);
    pushToast("Reel learned! +10 XP", "Short daily reps lock concepts in.", "success");
  };

  const spokenText = [
    activeHook,
    beat === 2 ? reel.mistake : activeAnalogy,
    beat === 3 ? reel.takeaway : "",
  ]
    .filter(Boolean)
    .join(" ");

  const playReelAudio = async () => {
    setLoadingAudio(true);
    setPlayingId(reel.id);
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: spokenText.slice(0, 1200),
          voice: activeLocale.edgeVoiceFemale,
          speed: progress.settings.playbackSpeed,
        }),
      });
      setLoadingAudio(false);
      if (res.ok && res.headers.get("content-type")?.includes("audio/")) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.onended = () => {
          URL.revokeObjectURL(url);
          setPlayingId(null);
          if (commuteMode) switchReel(index + 1);
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          setPlayingId(null);
        };
        await audio.play();
        return;
      }
    } catch {
      setLoadingAudio(false);
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(spokenText);
      u.lang = activeLocale.ttsLocale;
      u.onend = () => {
        setPlayingId(null);
        if (commuteMode) switchReel(index + 1);
      };
      u.onerror = () => setPlayingId(null);
      window.speechSynthesis.speak(u);
    } else {
      setPlayingId(null);
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Badge variant="violet" className="mb-1.5">
              <Sparkles className="h-3 w-3" /> 60-Second Active Micro-Learning
            </Badge>
            <h1 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">60s Concept Reels</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              4 fast beats: <strong>Hook → Predict → Common Bug → 60s Rule</strong> in {activeLocale.name}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCommuteMode((c) => !c)}
              aria-pressed={commuteMode}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                commuteMode
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              }`}
              title="Auto-advance to the next reel when audio finishes"
            >
              {commuteMode ? "Commute Audio: ON" : "Commute Audio"}
            </button>
            <span className="tabular-nums font-mono-code text-xs text-[var(--text-muted)]">
              {learnedIds.length} learned · {String((index % reels.length) + 1).padStart(2, "0")}/{String(reels.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Source Switcher: Core Fundamentals vs All Lessons */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setSource("fundamentals");
                setIndex(0);
                setBeat(0);
                setRevealed(false);
                setAutoPlay(false);
              }}
              className={`rounded-lg px-3 py-1.5 ${
                source === "fundamentals" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              Core Fundamentals ({fundamentalReels.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setSource("lessons");
                setIndex(0);
                setBeat(0);
                setRevealed(false);
                setAutoPlay(false);
              }}
              className={`rounded-lg px-3 py-1.5 ${
                source === "lessons" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              All Lessons ({lessonReels.length})
            </button>
          </div>
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            ← / → beat · Space play/pause
          </span>
        </div>

        {/* 60-Second Story Beat Progress */}
        <div className="grid grid-cols-4 gap-1.5">
          {BEAT_META.map((bm, i) => {
            const active = i === beat;
            const done = i < beat;
            return (
              <button
                key={bm.id}
                type="button"
                onClick={() => setBeat(i)}
                className="group space-y-1 text-left"
              >
                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                  <div
                    className={`h-full rounded-full transition-all ${
                      done || active ? "w-full bg-[var(--accent)]" : "w-0"
                    }`}
                  />
                </div>
                <span
                  className={`block truncate font-mono-code text-[10px] font-semibold ${
                    active ? "text-[var(--accent-text)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {bm.label} · {bm.durationSec}s
                </span>
              </button>
            );
          })}
        </div>

        {/* Main 60s Micro-Learning Reel Card */}
        <article className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-lg">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">
                <BeatIcon className="h-3 w-3" /> {currentBeatMeta.label} · {currentBeatMeta.durationSec}s
              </Badge>
              <span className="font-mono-code text-[11px] font-medium text-[var(--text-muted)]">
                {reel.badge}
              </span>
              <DifficultyBadge level={reel.level} />
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? "Pause 60s timer" : "Auto-play 60s reel"}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              {reel.lessonId && (
                <button
                  type="button"
                  onClick={() => toggleBookmarkLesson(reel.lessonId!)}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                  aria-label="Bookmark lesson"
                >
                  {bookmarked ? (
                    <BookmarkCheck className="h-4 w-4 text-[var(--accent-text)]" />
                  ) : (
                    <Bookmark className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          </div>

          <div className="min-h-[280px] space-y-4 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="text-xl font-bold leading-snug tracking-[-0.02em] sm:text-2xl">
                {reel.title}
              </h2>
              {reel.status && reel.status !== "published" && (
                <Badge variant="amber">{reel.status}</Badge>
              )}
            </div>

            {beat === 0 && (
              <div className="space-y-4">
                <p
                  className={`text-base leading-relaxed text-[var(--text-primary)] ${
                    activeLang === "te" ? "font-telugu" : ""
                  }`}
                >
                  {activeHook}
                </p>
                {source === "lessons" && activeLang !== "en" && activeLang !== "te" && !translatedOverride && (
                  <button
                    type="button"
                    onClick={translateLessonReel}
                    disabled={translatingReel}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--accent-text)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-60"
                  >
                    {translatingReel ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                    {translatingReel ? `Translating to ${activeLocale.name}...` : `Translate to ${activeLocale.nativeName}`}
                  </button>
                )}
                <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.08] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--status-warn)]">
                    <Lightbulb className="h-3.5 w-3.5" /> Everyday Analogy
                  </p>
                  <p
                    className={`mt-1 text-sm leading-relaxed text-[var(--text-primary)] ${
                      activeLang === "te" ? "font-telugu" : ""
                    }`}
                  >
                    {activeAnalogy}
                  </p>
                </div>
              </div>
            )}

            {beat === 1 && (
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  Predict the output before revealing
                </p>
                <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#070b14]">
                  <pre className="overflow-x-auto p-4 font-mono-code text-xs leading-6 text-slate-100">
                    {reel.code}
                  </pre>
                  {revealed ? (
                    <div className="border-t border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 font-mono-code text-xs text-emerald-300">
                      &gt; {reel.output}
                    </div>
                  ) : (
                    <div className="border-t border-slate-800 px-4 py-2.5">
                      <button
                        type="button"
                        onClick={() => setRevealed(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
                      >
                        <Eye className="h-3.5 w-3.5" /> Reveal Output
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {beat === 2 && (
              <div className="space-y-3">
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--status-err)]">
                    <AlertTriangle className="h-3.5 w-3.5" /> #1 Beginner Mistake
                  </p>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed text-[var(--text-primary)] ${
                      activeLang === "te" ? "font-telugu" : ""
                    }`}
                  >
                    {reel.mistake}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Where this breaks in real systems
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {reel.whereItBreaks}
                  </p>
                </div>
              </div>
            )}

            {beat === 3 && (
              <div className="space-y-4">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--status-ok)]">
                    Remember This Rule
                  </p>
                  <p
                    className={`mt-1 text-sm font-medium leading-relaxed text-[var(--text-primary)] ${
                      activeLang === "te" ? "font-telugu" : ""
                    }`}
                  >
                    {reel.takeaway}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  <strong>Try next:</strong> {reel.tryNext}
                </p>
                <button
                  type="button"
                  onClick={markLearned}
                  disabled={isLearned}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    isLearned
                      ? "border border-emerald-500/40 bg-emerald-500/15 text-[var(--status-ok)]"
                      : "cv-btn-primary"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isLearned ? "Learned (+10 XP)" : "Got it! Mark Learned (+10 XP)"}
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => switchReel(index - 1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
                aria-label="Previous reel"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  beat < BEAT_META.length - 1 ? setBeat((b) => b + 1) : switchReel(index + 1)
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
              >
                {beat < BEAT_META.length - 1 ? "Next beat" : "Next reel"}
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={playReelAudio}
                disabled={loadingAudio}
                className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60"
              >
                {loadingAudio ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
                {playingId === reel.id ? "Playing..." : `Listen (${activeLocale.name})`}
              </button>
              {reel.lessonId && (
                <Link
                  href={`/lesson/${reel.lessonId}`}
                  className="inline-flex items-center gap-1 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
                >
                  Full lesson <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </AppShell>
  );
}
