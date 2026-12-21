"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { LESSONS } from "@/data/lessons";
import { TEACHING_LOCALES } from "@/lib/locales";
import {
  Volume2,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Lightbulb,
} from "lucide-react";

export default function ReelsFeedPage() {
  const { progress, toggleBookmarkLesson } = useCodeVerse();
  const [index, setIndex] = useState(0);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [commuteMode, setCommuteMode] = useState(false);

  const lesson = LESSONS[index % LESSONS.length];
  const bookmarked = progress.bookmarkedLessonIds.includes(lesson.id);
  const activeLang = progress.settings.language ?? "en";
  const activeLocale = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];

  const englishReelScript = `${lesson.englishDefinition} Analogy: ${lesson.realLifeAnalogy.title}. ${lesson.quickRevision[0] ?? ""}`.trim();
  const displayReelScript =
    activeLang === "te"
      ? `${lesson.teluguExplanationParagraphs[0]} ${lesson.realLifeAnalogy.teluguStory}`
      : englishReelScript;

  const playReelAudio = async () => {
    const script = displayReelScript;
    setLoadingAudio(true);
    setPlayingId(lesson.id);
    try {
      const voice = activeLocale.edgeVoiceFemale;
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: script.slice(0, 1200),
          voice,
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
          if (commuteMode) setIndex((i) => (i + 1) % LESSONS.length);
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
      const u = new SpeechSynthesisUtterance(script);
      u.lang = activeLocale.ttsLocale;
      u.onend = () => {
        setPlayingId(null);
        if (commuteMode) setIndex((i) => (i + 1) % LESSONS.length);
      };
      u.onerror = () => setPlayingId(null);
      window.speechSynthesis.speak(u);
    } else {
      setPlayingId(null);
    }
  };

  const go = (delta: number) => {
    setPlayingId(null);
    setIndex((i) => (i + delta + LESSONS.length) % LESSONS.length);
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">Concept Reels</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Short, intuitive explanations in {activeLocale.name} with everyday analogies, code snippets, and native voiceover.
            </p>
          </div>
          <div className="flex items-center gap-2">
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
              {String((index % LESSONS.length) + 1).padStart(2, "0")} / {String(LESSONS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Progress Track */}
        <div className="flex gap-1">
          {LESSONS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => {
                setPlayingId(null);
                setIndex(i);
              }}
              aria-label={`Open reel ${i + 1}: ${l.title}`}
              className={`h-1.5 flex-1 rounded-full transition ${
                i === index ? "bg-[var(--accent)]" : "bg-[var(--border-subtle)] hover:bg-[var(--border-strong)]"
              }`}
            />
          ))}
        </div>

        {/* Main Reel Card */}
        <article className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl shadow-black/40">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-code text-[11px] font-medium text-[var(--text-muted)] uppercase">
                {lesson.worldSlug}
              </span>
              <DifficultyBadge level={lesson.level} />
            </div>
            <button
              onClick={() => toggleBookmarkLesson(lesson.id)}
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              aria-label="Bookmark lesson"
            >
              {bookmarked ? (
                <BookmarkCheck className="h-4 w-4 text-[var(--accent-text)]" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <h2 className="text-xl font-bold leading-snug tracking-[-0.02em] sm:text-2xl">
              {lesson.title}
            </h2>

            <p className={`text-[15px] leading-relaxed text-[var(--text-primary)] sm:text-base ${activeLang === "te" ? "font-telugu" : ""}`}>
              {activeLang === "te" ? lesson.teluguExplanationParagraphs[0] : lesson.englishDefinition}
            </p>

            <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.07] p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--status-warn)]">
                <Lightbulb className="h-3.5 w-3.5" /> {lesson.realLifeAnalogy.title}
              </p>
              <p className={`mt-1.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm ${activeLang === "te" ? "font-telugu" : ""}`}>
                {activeLang === "te"
                  ? lesson.realLifeAnalogy.teluguStory
                  : lesson.realLifeAnalogy.mapping
                      .map((m) => `${m.realWorld} → ${m.programming}`)
                      .join(" · ")}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#07090e]">
              <pre className="overflow-x-auto p-4 font-mono-code text-xs leading-5 text-slate-200">
                {lesson.codeExample.code}
              </pre>
              <div className="border-t border-white/5 px-4 py-2 font-mono-code text-[11px] text-[var(--status-ok)]">
                &gt; {lesson.codeExample.output.split("\n")[0]}
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-4">
              <p className="text-[11px] font-medium text-[var(--text-muted)]">
                Interview definition (English)
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {lesson.englishDefinition}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => go(-1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
                aria-label="Previous reel"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => go(1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
                aria-label="Next reel"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-end gap-2">
              <button
                onClick={playReelAudio}
                disabled={loadingAudio}
                className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60"
              >
                {loadingAudio ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
                {playingId === lesson.id ? "Playing..." : "Listen (Telugu)"}
              </button>
              <Link
                href={`/lesson/${lesson.id}`}
                className="inline-flex items-center gap-1 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
              >
                Full lesson <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </AppShell>
  );
}
