"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import type { ChatMessage } from "@/types/codeverse";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { TEACHING_LOCALES } from "@/lib/locales";
import { Bot, Mic, MicOff, Send, Sparkles, ThumbsDown, ThumbsUp, Volume2, User } from "lucide-react";

const SUGGESTED_PROMPTS = [
  "Explain variables with a UPI example.",
  "Give me a real-life example of OOP.",
  "Explain this Python code line by line: for i in range(5): print(i)",
  "Ask me five questions about inheritance.",
  "Help me understand recursion.",
  "Prepare me for a Python interview.",
];

export default function AiTutorPage() {
  const { progress } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const activeLocale = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I am your CodeVerse tutor. Ask any programming, DSA, SQL, or AI question.\n\nI follow a Hint Ladder: first a nudge, then a hint, and then a worked step — so you learn instead of copying.",
      timestamp: "2026-01-01T00:00:00.000Z",
      provider: "local-fallback",
    },
  ]);
  const [input, setInput] = useState("");
  const [level, setLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [hintCount, setHintCount] = useState(0);
  const [duckMode, setDuckMode] = useState(false);
  const [listening, setListening] = useState(false);
  const [ratings, setRatings] = useState<Record<string, "up" | "down">>({});
  const [loading, setLoading] = useState(false);

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SR =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;
    if (!SR) {
      setInput((prev) => prev || "Voice input is not supported in this browser.");
      return;
    }
    const rec = new SR();
    rec.lang = activeLocale.ttsLocale;
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? "";
      if (transcript) setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const speakTelugu = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = activeLocale.ttsLocale;
    u.rate = progress.settings.playbackSpeed || 1;
    window.speechSynthesis.speak(u);
  };

  const sendMessage = async (text?: string) => {
    const prompt = (text ?? input).trim();
    if (!prompt || loading) return;
    setInput("");

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: prompt,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          level,
          locale: activeLang,
          hintCount,
          duckMode,
        }),
      });
      setHintCount((c) => Math.min(3, c + 1));
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to reach AI Tutor.");
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toISOString(),
          provider: data.provider,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: err instanceof Error ? err.message : "Something went wrong. Please retry.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="flex h-[calc(100vh-8rem)] min-h-[540px] flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="violet" className="mb-1.5">
              <Sparkles className="h-3 w-3" /> Conversational {activeLocale.name} Mentor
            </Badge>
            <h1 className="text-xl font-bold sm:text-2xl">
              {activeLang === "en" ? "AI Coding Tutor" : `AI ${activeLocale.name} Teacher`}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDuckMode((d) => !d)}
              aria-pressed={duckMode}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                duckMode
                  ? "border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-200"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              }`}
              title="Pair with a Duck: tutor asks guiding questions only"
            >
              {duckMode ? "Duck Mode: Questions Only" : "Pair with a Duck"}
            </button>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as "Beginner" | "Intermediate" | "Advanced")}
              aria-label="Student knowledge level"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium"
            >
              <option value="Beginner">Level: Beginner</option>
              <option value="Intermediate">Level: Intermediate</option>
              <option value="Advanced">Level: Advanced</option>
            </select>
          </div>
        </div>

        {/* Chat Area */}
        <div className="cv-card cv-scrollbar flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "assistant" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/20 text-[var(--accent-text)]">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                  m.role === "user"
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                }`}
              >
                <p className="font-telugu whitespace-pre-wrap text-sm">{m.content}</p>
                {m.role === "assistant" && (
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 text-[10px] text-[var(--text-muted)]">
                    <span>
                      {m.provider === "ollama"
                        ? "Powered by Ollama (Open-Source)"
                        : m.provider === "openrouter"
                          ? "Powered by OpenRouter (Open-Weight)"
                          : "Built-in Study Guide (offline mode)"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Helpful reply"
                        onClick={() => setRatings((r) => ({ ...r, [m.id]: "up" }))}
                        className={`rounded p-1 hover:bg-[var(--bg-surface-hover)] ${ratings[m.id] === "up" ? "text-[var(--status-ok)]" : ""}`}
                      >
                        <ThumbsUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        aria-label="Unhelpful reply"
                        onClick={() => setRatings((r) => ({ ...r, [m.id]: "down" }))}
                        className={`rounded p-1 hover:bg-[var(--bg-surface-hover)] ${ratings[m.id] === "down" ? "text-[var(--status-err)]" : ""}`}
                      >
                        <ThumbsDown className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => speakTelugu(m.content)}
                        className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline"
                      >
                        <Volume2 className="h-3 w-3" /> Listen
                      </button>
                    </div>
                  </div>
                )}
              </div>
              {m.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--sage)]/60 text-[var(--accent-text)]">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Bot className="h-4 w-4 animate-pulse text-[var(--accent-text)]" />
              Preparing {activeLocale.name} explanation...
            </div>
          )}
        </div>

        {/* Suggested prompts */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {SUGGESTED_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => sendMessage(p)}
              className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a doubt in English or Telugu (e.g., 'Explain recursion with an analogy')..."
            className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="button"
            onClick={toggleVoiceInput}
            aria-label="Voice input"
            className={`inline-flex items-center justify-center rounded-xl border px-3 py-3 transition ${
              listening
                ? "border-rose-500/60 bg-rose-500/15 text-rose-500"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
            title="Speak your question in your selected language"
          >
            {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="cv-btn-primary inline-flex items-center gap-1.5 px-5 py-3 text-sm disabled:opacity-50"
          >
            <Send className="h-4 w-4" /> Send
          </button>
        </form>
      </div>
    </AppShell>
  );
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((ev: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}
