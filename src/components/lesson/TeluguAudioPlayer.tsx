"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Headphones, FileText, Loader2 } from "lucide-react";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { Badge } from "@/components/ui/primitives";

const SPEEDS = [0.75, 1, 1.25, 1.5] as const;

export function TeluguAudioPlayer({
  lessonId,
  paragraphs,
  activeIndex,
  onActiveIndexChange,
}: {
  lessonId: string;
  paragraphs: string[];
  activeIndex: number;
  onActiveIndexChange: (idx: number) => void;
}) {
  const { progress, updateSettings, saveAudioPosition } = useCodeVerse();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [engineLabel, setEngineLabel] = useState<"edge-tts" | "web-speech" | "text-only">("edge-tts");
  const [showTranscript, setShowTranscript] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cacheRef = useRef<Map<string, string>>(new Map());
  const playingRef = useRef(false);
  const idxRef = useRef(activeIndex);

  useEffect(() => {
    idxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const saved = progress.audioPositions[lessonId];
    if (typeof saved === "number" && saved > 0 && saved < paragraphs.length) {
      onActiveIndexChange(saved);
    }
    const cache = cacheRef.current;
    return () => {
      playingRef.current = false;
      audioRef.current?.pause();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const stopAll = () => {
    playingRef.current = false;
    setIsPlaying(false);
    setIsLoading(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const fallbackWebSpeech = (index: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setEngineLabel("text-only");
      stopAll();
      return;
    }
    setEngineLabel("web-speech");
    const u = new SpeechSynthesisUtterance(paragraphs[index]);
    u.lang = "te-IN";
    u.rate = progress.settings.playbackSpeed;
    const voices = window.speechSynthesis.getVoices();
    const teVoice = voices.find((v) => v.lang.toLowerCase().startsWith("te"));
    if (teVoice) u.voice = teVoice;
    u.onend = () => {
      if (playingRef.current) void playParagraph(index + 1);
    };
    u.onerror = () => stopAll();
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  const playParagraph = async (index: number) => {
    if (index >= paragraphs.length) {
      stopAll();
      onActiveIndexChange(0);
      saveAudioPosition(lessonId, 0);
      return;
    }

    onActiveIndexChange(index);
    saveAudioPosition(lessonId, index);

    const voicePref = progress.settings.preferredTeluguVoice;
    if (voicePref === "text-only") {
      setEngineLabel("text-only");
      stopAll();
      return;
    }

    if (voicePref === "te-IN") {
      fallbackWebSpeech(index);
      return;
    }

    const voice = voicePref.startsWith("te-IN-") ? voicePref : "te-IN-ShrutiNeural";
    const speed = progress.settings.playbackSpeed;
    const cacheKey = `${lessonId}-${index}-${voice}-${speed}`;

    try {
      let url = cacheRef.current.get(cacheKey);
      if (!url) {
        setIsLoading(true);
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: paragraphs[index], voice, speed }),
        });
        setIsLoading(false);
        if (!res.ok || !res.headers.get("content-type")?.includes("audio/")) {
          fallbackWebSpeech(index);
          return;
        }
        const blob = await res.blob();
        url = URL.createObjectURL(blob);
        cacheRef.current.set(cacheKey, url);
      }

      if (!playingRef.current) return;
      setEngineLabel("edge-tts");

      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        if (playingRef.current) void playParagraph(index + 1);
      };
      audio.onerror = () => fallbackWebSpeech(index);
      await audio.play();
    } catch {
      setIsLoading(false);
      fallbackWebSpeech(index);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying || isLoading) {
      stopAll();
      return;
    }
    playingRef.current = true;
    setIsPlaying(true);
    void playParagraph(idxRef.current >= 0 ? idxRef.current : 0);
  };

  const handleReplay = () => {
    stopAll();
    onActiveIndexChange(0);
    saveAudioPosition(lessonId, 0);
    playingRef.current = true;
    setIsPlaying(true);
    void playParagraph(0);
  };

  const activeVoiceName = progress.settings.preferredTeluguVoice.includes("Mohan")
    ? "Mohan"
    : "Shruti";

  return (
    <div className="cv-card border-violet-500/25 bg-gradient-to-r from-violet-500/10 via-[var(--bg-surface)] to-cyan-500/10 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={handleTogglePlay}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
            aria-label={isPlaying ? "Pause Telugu narration" : "Play Telugu narration"}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="ml-0.5 h-4 w-4" />
            )}
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Headphones className="h-3.5 w-3.5 text-cyan-300" />
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Telugu Audio ({activeVoiceName})
              </span>
              {engineLabel === "edge-tts" && <Badge variant="emerald">Edge Neural Voice</Badge>}
              {engineLabel === "web-speech" && <Badge variant="amber">Browser fallback</Badge>}
              {engineLabel === "text-only" && <Badge variant="default">Text-only</Badge>}
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              {isLoading
                ? "Synthesizing natural Telugu audio..."
                : isPlaying
                  ? `Reading paragraph ${activeIndex + 1} of ${paragraphs.length} · Auto-advances`
                  : "Powered by Microsoft Edge Neural Telugu (`te-IN-ShrutiNeural` / `MohanNeural`)."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5 text-[11px]">
            {SPEEDS.map((spd) => (
              <button
                key={spd}
                onClick={() => updateSettings({ playbackSpeed: spd })}
                className={`rounded-md px-2 py-1 font-semibold transition ${
                  progress.settings.playbackSpeed === spd
                    ? "bg-violet-600 text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
          <button
            onClick={handleReplay}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Replay from start"
          >
            <RotateCcw className="h-3 w-3" /> Replay
          </button>
          <button
            onClick={() => setShowTranscript((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <FileText className="h-3 w-3" /> Transcript
          </button>
        </div>
      </div>

      {showTranscript && (
        <div className="mt-3 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <p className="text-[11px] font-semibold text-cyan-300 uppercase">Full Telugu Transcript</p>
          {paragraphs.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                onActiveIndexChange(i);
                saveAudioPosition(lessonId, i);
                if (isPlaying) void playParagraph(i);
              }}
              className={`font-telugu block w-full rounded-lg p-2 text-left text-xs transition ${
                activeIndex === i
                  ? "bg-violet-500/15 text-[var(--text-primary)] ring-1 ring-violet-500/30"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
