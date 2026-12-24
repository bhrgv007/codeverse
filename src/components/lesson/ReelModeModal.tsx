"use client";

import React, { useState } from "react";
import type { Lesson } from "@/types/codeverse";
import { X, ChevronLeft, ChevronRight, Sparkles, Volume2, Code2, Lightbulb, Briefcase, Eye } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { TEACHING_LOCALES } from "@/lib/locales";

export function ReelModeModal({
  lesson,
  open,
  onClose,
}: {
  lesson: Lesson;
  open: boolean;
  onClose: () => void;
}) {
  const { progress } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const activeLocale = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];
  const [step, setStep] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [revealed, setRevealed] = useState(false);

  if (!open) return null;

  const cards = [
    {
      label: "HOOK · 10s",
      icon: Sparkles,
      accent: "from-violet-600/30 via-blue-600/20 to-slate-950",
      title: lesson.title,
      telugu: lesson.teluguExplanationParagraphs[0],
      sub: lesson.memoryNotes.oneLineTelugu,
    },
    {
      label: "REAL-LIFE ANALOGY · 15s",
      icon: Lightbulb,
      accent: "from-amber-500/25 via-violet-600/15 to-slate-950",
      title: lesson.realLifeAnalogy.title,
      telugu: lesson.realLifeAnalogy.teluguStory,
      sub: lesson.realLifeAnalogy.mapping.map((m) => `${m.realWorld} → ${m.programming}`).join("  •  "),
    },
    {
      label: "CODE SNAPSHOT · 20s",
      icon: Code2,
      accent: "from-cyan-500/25 via-blue-600/20 to-slate-950",
      title: `Quick ${lesson.codeExample.language.toUpperCase()} Example`,
      code: lesson.codeExample.code,
      output: lesson.codeExample.output,
      telugu: lesson.lineByLine[0]?.telugu ?? lesson.memoryNotes.oneLineTelugu,
    },
    {
      label: "INTERVIEW TAKEAWAY · 15s",
      icon: Briefcase,
      accent: "from-emerald-500/25 via-cyan-600/15 to-slate-950",
      title: "Remember This One-Liner",
      telugu: lesson.memoryNotes.memoryTrick,
      sub: `"${lesson.englishDefinition}"`,
    },
  ];

  const current = cards[step];
  const Icon = current.icon;

  const playCardVoice = async () => {
    const text = current.telugu;
    if (!text || speaking) return;
    setSpeaking(true);
    try {
      const voice = activeLocale.edgeVoiceFemale;
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice, speed: progress.settings.playbackSpeed }),
      });
      if (res.ok && res.headers.get("content-type")?.includes("audio/")) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.onended = () => {
          URL.revokeObjectURL(url);
          setSpeaking(false);
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          setSpeaking(false);
        };
        await audio.play();
        return;
      }
    } catch {
      // fall through to Web Speech
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = activeLocale.ttsLocale;
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    } else {
      setSpeaking(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="60-Second Telugu Reel Mode"
      onClick={onClose}
    >
      <div
        className={`relative flex h-[min(640px,88vh)] w-full max-w-sm flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b ${current.accent} p-5 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Progress Bars */}
        <div>
          <div className="mb-4 flex gap-1.5">
            {cards.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className="h-1 flex-1 overflow-hidden rounded-full bg-white/20"
                aria-label={`Slide ${i + 1}`}
              >
                <div
                  className={`h-full rounded-full bg-cyan-300 transition-all ${
                    i <= step ? "w-full" : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <Badge variant="cyan">
              <Icon className="h-3 w-3" /> {current.label}
            </Badge>
            <button
              onClick={onClose}
              className="rounded-full bg-black/40 p-1.5 text-slate-200 hover:bg-black/60"
              aria-label="Close Reel Mode"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Center Content */}
        <div className="my-auto space-y-4 py-4">
          <h2 className="text-xl font-extrabold leading-tight text-white">{current.title}</h2>
          {"code" in current && current.code && (
            <div className="space-y-2">
              <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050811] p-3.5 font-mono-code text-[11px] leading-5 text-cyan-200">
                {current.code}
              </pre>
              {revealed ? (
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 font-mono-code text-[11px] text-emerald-200">
                  &gt; {current.output}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500"
                >
                  <Eye className="h-3.5 w-3.5" /> Predict &amp; Reveal Output
                </button>
              )}
            </div>
          )}
          <p className="font-telugu text-base font-medium leading-relaxed text-slate-100">
            {current.telugu}
          </p>
          {current.sub && (
            <p className="rounded-xl border border-white/10 bg-black/30 p-3 text-xs leading-relaxed text-slate-200">
              {current.sub}
            </p>
          )}
        </div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-between gap-2 pt-2">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white disabled:opacity-30"
            aria-label="Previous card"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={playCardVoice}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-indigo-500"
          >
            <Volume2 className="h-4 w-4" />
            {speaking ? `Speaking ${activeLocale.name}...` : `Listen (${activeLocale.name})`}
          </button>

          <button
            onClick={() =>
              step === cards.length - 1 ? onClose() : setStep((s) => Math.min(cards.length - 1, s + 1))
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white"
            aria-label={step === cards.length - 1 ? "Finish Reel" : "Next card"}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
