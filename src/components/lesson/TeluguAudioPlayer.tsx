"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Square, RotateCcw, Headphones, FileText, Loader2 } from "lucide-react";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { Badge } from "@/components/ui/primitives";

const SPEEDS = [0.75, 1, 1.25, 1.5] as const;

function fmtSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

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
  const [status, setStatus] = useState<"idle" | "loading" | "playing" | "paused">("idle");
  const [engineLabel, setEngineLabel] = useState<"sarvam" | "elevenlabs" | "edge-tts" | "web-speech" | "text-only">("edge-tts");
  const [showTranscript, setShowTranscript] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cacheRef = useRef<Map<string, { url: string; provider: string }>>(new Map());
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
      cache.forEach((entry) => URL.revokeObjectURL(entry.url));
      cache.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const stopAll = (resetIndex = false) => {
    playingRef.current = false;
    setStatus("idle");
    setCurrentTime(0);
    setDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (resetIndex) {
      onActiveIndexChange(0);
      saveAudioPosition(lessonId, 0);
    }
  };

  const pauseAll = () => {
    playingRef.current = false;
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setStatus("paused");
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setStatus("paused");
      return;
    }
    setStatus("idle");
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
    setStatus("playing");
    window.speechSynthesis.speak(u);
  };

  const playParagraph = async (index: number) => {
    if (index >= paragraphs.length) {
      stopAll(true);
      return;
    }

    onActiveIndexChange(index);
    saveAudioPosition(lessonId, index);
    setCurrentTime(0);
    setDuration(0);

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
      let cached = cacheRef.current.get(cacheKey);
      if (!cached) {
        setStatus("loading");
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: paragraphs[index], voice, speed }),
        });
        if (!res.ok || !res.headers.get("content-type")?.includes("audio/")) {
          fallbackWebSpeech(index);
          return;
        }
        const provider = res.headers.get("x-tts-provider") || "edge-tts";
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        cached = { url, provider };
        cacheRef.current.set(cacheKey, cached);
      }

      if (!playingRef.current) return;
      if (cached.provider === "sarvam") setEngineLabel("sarvam");
      else if (cached.provider === "elevenlabs") setEngineLabel("elevenlabs");
      else setEngineLabel("edge-tts");

      const audio = new Audio(cached.url);
      audioRef.current = audio;
      audio.ontimeupdate = () => setCurrentTime(audio.currentTime);
      audio.onloadedmetadata = () => setDuration(audio.duration);
      audio.onended = () => {
        if (playingRef.current) void playParagraph(index + 1);
      };
      audio.onerror = () => fallbackWebSpeech(index);
      setStatus("playing");
      await audio.play();
    } catch {
      fallbackWebSpeech(index);
    }
  };

  const handlePlayResume = () => {
    if (status === "playing") {
      pauseAll();
      return;
    }
    if (status === "paused") {
      playingRef.current = true;
      if (audioRef.current) {
        setStatus("playing");
        void audioRef.current.play();
        return;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.paused) {
        setStatus("playing");
        window.speechSynthesis.resume();
        return;
      }
    }
    playingRef.current = true;
    void playParagraph(idxRef.current >= 0 ? idxRef.current : 0);
  };

  const handleReplay = () => {
    stopAll(true);
    playingRef.current = true;
    void playParagraph(0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (audioRef.current) audioRef.current.currentTime = val;
  };

  const badgeText =
    engineLabel === "sarvam"
      ? "Sarvam Native TE"
      : engineLabel === "elevenlabs"
        ? "ElevenLabs Neural"
        : engineLabel === "edge-tts"
          ? "Edge Neural TE"
          : engineLabel === "web-speech"
            ? "Browser fallback"
            : "Text-only";

  return (
    <div className="cv-card border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            onClick={handlePlayResume}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white transition hover:bg-[var(--accent-hover)]"
            aria-label={
              status === "playing"
                ? "Pause Telugu narration"
                : status === "paused"
                  ? "Resume Telugu narration"
                  : "Play Telugu narration"
            }
            title={status === "playing" ? "Pause" : status === "paused" ? "Resume" : "Play"}
          >
            {status === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : status === "playing" ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="ml-0.5 h-4 w-4" />
            )}
          </button>

          <button
            onClick={() => stopAll(false)}
            disabled={status === "idle"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] disabled:opacity-35"
            aria-label="Stop narration"
            title="Stop"
          >
            <Square className="h-3.5 w-3.5" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Headphones className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Telugu Narration
              </span>
              <Badge variant={engineLabel === "sarvam" || engineLabel === "elevenlabs" || engineLabel === "edge-tts" ? "emerald" : "amber"}>
                {badgeText}
              </Badge>
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              {status === "loading"
                ? "Synthesizing natural Telugu voice..."
                : status === "playing"
                  ? `Paragraph ${activeIndex + 1} of ${paragraphs.length} · Tap pause to resume anytime`
                  : status === "paused"
                    ? `Paused at paragraph ${activeIndex + 1} · Tap play to resume`
                    : "Supports Play, Pause, Resume, Stop & speed control."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[11px]">
            {SPEEDS.map((spd) => (
              <button
                key={spd}
                onClick={() => updateSettings({ playbackSpeed: spd })}
                className={`rounded-md px-2 py-1 font-semibold transition ${
                  progress.settings.playbackSpeed === spd
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
          <button
            onClick={handleReplay}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            title="Replay from paragraph 1"
          >
            <RotateCcw className="h-3 w-3" /> Replay
          </button>
          <button
            onClick={() => setShowTranscript((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <FileText className="h-3 w-3" /> Transcript
          </button>
        </div>
      </div>

      {/* Seek Scrubber Bar */}
      {duration > 0 && (
        <div className="mt-3 flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
          <span className="tabular-nums font-mono-code">{fmtSec(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Audio progress"
            className="h-1 flex-1 cursor-pointer accent-[#5b6ef5]"
          />
          <span className="tabular-nums font-mono-code">{fmtSec(duration)}</span>
        </div>
      )}

      {showTranscript && (
        <div className="mt-3 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
          <p className="text-[11px] font-semibold text-[var(--accent-text)] uppercase">
            Full Telugu Transcript
          </p>
          {paragraphs.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                onActiveIndexChange(i);
                saveAudioPosition(lessonId, i);
                if (status === "playing") void playParagraph(i);
              }}
              className={`font-telugu block w-full rounded-lg p-2 text-left text-xs transition ${
                activeIndex === i
                  ? "bg-[var(--accent-soft)] text-[var(--text-primary)] ring-1 ring-[var(--accent)]/40"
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
