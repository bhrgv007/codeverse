"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Headphones, VolumeX, FileText } from "lucide-react";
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
  const [showTranscript, setShowTranscript] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [hasTeluguVoice, setHasTeluguVoice] = useState<boolean | null>(null);
  const idxRef = useRef(activeIndex);
  const playingRef = useRef(false);

  useEffect(() => {
    idxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeechSupported(false);
      return;
    }
    const checkVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const te = voices.some((v) => v.lang.toLowerCase().startsWith("te"));
        setHasTeluguVoice(te);
      }
    };
    checkVoices();
    window.speechSynthesis.onvoiceschanged = checkVoices;
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Restore saved paragraph index
  useEffect(() => {
    const saved = progress.audioPositions[lessonId];
    if (typeof saved === "number" && saved > 0 && saved < paragraphs.length) {
      onActiveIndexChange(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const stopSpeech = () => {
    playingRef.current = false;
    setIsPlaying(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakParagraph = (index: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeechSupported(false);
      return;
    }
    if (index >= paragraphs.length) {
      stopSpeech();
      onActiveIndexChange(0);
      saveAudioPosition(lessonId, 0);
      return;
    }

    onActiveIndexChange(index);
    saveAudioPosition(lessonId, index);

    const utterance = new SpeechSynthesisUtterance(paragraphs[index]);
    utterance.rate = progress.settings.playbackSpeed;
    utterance.lang = "te-IN";
    const voices = window.speechSynthesis.getVoices();
    const teVoice =
      voices.find((v) => v.lang.toLowerCase() === "te-in") ??
      voices.find((v) => v.lang.toLowerCase().startsWith("te"));
    if (teVoice) utterance.voice = teVoice;

    utterance.onend = () => {
      if (playingRef.current) {
        speakParagraph(index + 1);
      }
    };
    utterance.onerror = () => {
      stopSpeech();
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeech();
      return;
    }
    if (!speechSupported) return;
    playingRef.current = true;
    setIsPlaying(true);
    speakParagraph(idxRef.current >= 0 ? idxRef.current : 0);
  };

  const handleReplay = () => {
    stopSpeech();
    onActiveIndexChange(0);
    saveAudioPosition(lessonId, 0);
    if (speechSupported) {
      playingRef.current = true;
      setIsPlaying(true);
      speakParagraph(0);
    }
  };

  return (
    <div className="cv-card border-violet-500/25 bg-gradient-to-r from-violet-500/10 via-[var(--bg-surface)] to-cyan-500/10 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={handleTogglePlay}
            disabled={!speechSupported}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500 disabled:opacity-40"
            aria-label={isPlaying ? "Pause Telugu narration" : "Play Telugu narration"}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>
          <div>
            <div className="flex items-center gap-2">
              <Headphones className="h-3.5 w-3.5 text-cyan-300" />
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Telugu Audio Explanation
              </span>
              {!speechSupported ? (
                <Badge variant="amber">
                  <VolumeX className="h-3 w-3" /> Text-only mode
                </Badge>
              ) : hasTeluguVoice === false ? (
                <Badge variant="amber">Browser voice fallback</Badge>
              ) : (
                <Badge variant="emerald">Web Speech ready</Badge>
              )}
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              {isPlaying
                ? `Reading paragraph ${activeIndex + 1} of ${paragraphs.length} · Read along below`
                : "Provider abstraction ready for cloud Telugu TTS (`TTS_API_KEY`) or device voice."}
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

      {hasTeluguVoice === false && speechSupported && (
        <p className="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200/90">
          Your browser does not currently expose an Indian Telugu (`te-IN`) voice pack. Text-only reading remains fully highlighted below, and natural server TTS can be enabled via `TTS_API_KEY`.
        </p>
      )}

      {showTranscript && (
        <div className="mt-3 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <p className="text-[11px] font-semibold text-cyan-300 uppercase">Full Telugu Transcript</p>
          {paragraphs.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                onActiveIndexChange(i);
                saveAudioPosition(lessonId, i);
                if (isPlaying) speakParagraph(i);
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
