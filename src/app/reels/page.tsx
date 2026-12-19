"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { LESSONS } from "@/data/lessons";
import {
  Sparkles,
  Volume2,
  Loader2,
  ChevronUp,
  ChevronDown,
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

  const lesson = LESSONS[index % LESSONS.length];
  const bookmarked = progress.bookmarkedLessonIds.includes(lesson.id);

  const playReelAudio = async () => {
    const script = `${lesson.teluguExplanationParagraphs[0]} ${lesson.realLifeAnalogy.teluguStory}`;
    setLoadingAudio(true);
    setPlayingId(lesson.id);
    try {
      const voice = progress.settings.preferredTeluguVoice.startsWith("te-IN-")
        ? progress.settings.preferredTeluguVoice
        : "te-IN-ShrutiNeural";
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
      u.lang = "te-IN";
      u.onend = () => setPlayingId(null);
      u.onerror = () => setPlayingId(null);
      window.speechSynthesis.speak(u);
    } else {
      setPlayingId(null);
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Badge variant="violet" className="mb-2">
              <Sparkles className="h-3 w-3" /> 60-Second Telugu Micro-Lessons
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Concept Reels</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Fast, reel-style Telugu explanations with everyday analogies, 3-line code, and neural voiceover.
            </p>
          </div>
          <span className="font-mono-code text-xs text-[var(--text-muted)]">
            Reel {(index % LESSONS.length) + 1} / {LESSONS.length}
          </span>
        </div>

        <div className="flex flex-col items-center gap-4 md:flex-row md:items-stretch md:justify-center">
          {/* Vertical Reel Card */}
          <div className="relative flex w-full max-w-md flex-col justify-between overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-b from-violet-600/20 via-[#0a1020] to-cyan-500/15 p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="cyan">{lesson.worldSlug.toUpperCase()}</Badge>
                <div className="flex items-center gap-2">
                  <DifficultyBadge level={lesson.level} />
                  <button
                    onClick={() => toggleBookmarkLesson(lesson.id)}
                    className="rounded-lg p-1.5 text-[var(--text-muted)] hover:text-cyan-300"
                    aria-label="Bookmark lesson"
                  >
                    {bookmarked ? (
                      <BookmarkCheck className="h-4 w-4 text-cyan-400" />
                    ) : (
                      <Bookmark className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white">
                {lesson.title}
              </h2>

              <p className="font-telugu mt-4 text-base leading-relaxed text-slate-100">
                {lesson.teluguExplanationParagraphs[0]}
              </p>

              <div className="mt-4 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 uppercase">
                  <Lightbulb className="h-3.5 w-3.5" /> Everyday Analogy
                </p>
                <p className="font-telugu mt-1 text-xs leading-relaxed text-slate-200">
                  {lesson.realLifeAnalogy.teluguStory}
                </p>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-[#050811]">
                <pre className="overflow-x-auto p-3.5 font-mono-code text-[11px] leading-5 text-cyan-200">
                  {lesson.codeExample.code}
                </pre>
                <div className="border-t border-slate-800 px-3.5 py-2 font-mono-code text-[11px] text-emerald-300">
                  &gt; {lesson.codeExample.output.split("\n")[0]}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-cyan-500/25 bg-cyan-500/10 p-3 text-xs text-cyan-100">
                <strong className="text-cyan-300">Interview Definition:</strong> &ldquo;{lesson.englishDefinition}&rdquo;
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <button
                onClick={playReelAudio}
                disabled={loadingAudio}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 py-2.5 text-xs font-bold text-white shadow-lg disabled:opacity-60"
              >
                {loadingAudio ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
                {playingId === lesson.id ? "Playing Telugu..." : "Play Telugu Voice"}
              </button>
              <Link
                href={`/lesson/${lesson.id}`}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                Full Lesson <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Vertical Navigation Controls */}
          <div className="flex flex-row items-center justify-center gap-3 md:flex-col">
            <button
              onClick={() => {
                setPlayingId(null);
                setIndex((i) => (i - 1 + LESSONS.length) % LESSONS.length);
              }}
              className="cv-card flex h-12 w-12 items-center justify-center rounded-full hover:border-cyan-400/50"
              aria-label="Previous reel"
            >
              <ChevronUp className="h-5 w-5" />
            </button>
            <button
              onClick={() => {
                setPlayingId(null);
                setIndex((i) => (i + 1) % LESSONS.length);
              }}
              className="cv-card flex h-12 w-12 items-center justify-center rounded-full hover:border-cyan-400/50"
              aria-label="Next reel"
            >
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
