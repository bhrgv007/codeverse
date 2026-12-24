"use client";

import React, { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { Briefcase, Eye, EyeOff, Timer, CheckCircle2, RotateCcw } from "lucide-react";

interface InterviewPrompt {
  id: string;
  track: "Python Dev" | "DSA" | "System Design" | "AI & Google ADK";
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  modelAnswer: string;
  teluguTip: string;
}

const INTERVIEW_BANK: InterviewPrompt[] = [
  {
    id: "iv-1",
    track: "Python Dev",
    difficulty: "Easy",
    question: "Explain the difference between a list and a tuple, and when you would choose a tuple.",
    modelAnswer:
      "Lists are mutable ordered sequences suitable for dynamic collections. Tuples are immutable ordered sequences, making them safer for fixed records (coordinates, config), slightly more memory-efficient, and usable as dictionary keys or set elements because they are hashable.",
    teluguTip: "Immutable + hashable + dict key అనే 3 keywords చెప్తే interviewer కి immediate clarity వస్తుంది.",
  },
  {
    id: "iv-2",
    track: "Python Dev",
    difficulty: "Medium",
    question: "Why does `asyncio` scale concurrent LLM API calls well even with CPython's GIL?",
    modelAnswer:
      "HTTP requests to LLM APIs are I/O-bound waits, not CPU-bound bytecode execution. While waiting for network responses, the event loop suspends the coroutine and executes others on a single thread without thread-switching overhead.",
    teluguTip: "I/O-bound vs CPU-bound difference clear గా చెప్తే senior-level answer లా అనిపిస్తుంది.",
  },
  {
    id: "iv-3",
    track: "DSA",
    difficulty: "Medium",
    question: "Walk through how you solve Two Sum in O(n) time instead of O(n²).",
    modelAnswer:
      "Iterate once while keeping a hash map of value → index for previously seen numbers. For each element `x`, compute `complement = target - x`. If `complement` is in the map, return `[map[complement], i]`; otherwise store `map[x] = i`. This trades O(n) extra space for O(1) lookups.",
    teluguTip: "Space-for-time tradeoff (O(n) time, O(n) space) explicit గా mention చేయండి.",
  },
  {
    id: "iv-4",
    track: "System Design",
    difficulty: "Hard",
    question: "A flash sale causes 10x traffic and PostgreSQL CPU hits 100%. What are your first three mitigations?",
    modelAnswer:
      "1) Put hot read queries behind Redis/CDN caching with explicit TTLs to offload the DB. 2) Apply rate limiting (HTTP 429) at the load balancer/API edge to shed abusive bursts. 3) Offload non-critical writes to async queues and route read traffic to read replicas.",
    teluguTip: "L-C-R-Q (Load Balancer, Cache, Rate Limit, Queue) order లో calm గా walk through చేయండి.",
  },
  {
    id: "iv-5",
    track: "System Design",
    difficulty: "Hard",
    question: "Why do payment endpoints require an idempotency key?",
    modelAnswer:
      "Clients cannot always tell whether a timed-out request succeeded on the server. Sending a client-generated idempotency key lets the server detect duplicate retries and return the original receipt instead of double-charging the customer.",
    teluguTip: "Timeout → blind retry → double-charge problem ని first sentence లోనే frame చేయండి.",
  },
  {
    id: "iv-6",
    track: "AI & Google ADK",
    difficulty: "Hard",
    question: "In Google ADK (adk-python), when should you use ParallelAgent + SequentialAgent over a single LLM prompt?",
    modelAnswer:
      "When subtasks are independent and execution order is known ahead of time. ParallelAgent runs independent specialist LlmAgents concurrently to cut latency, and SequentialAgent passes their SessionService `output_key` results deterministically to a synthesizer—reducing token cost, routing errors, and making evaluation reproducible.",
    teluguTip: "Predictability, latency, lower token cost & reproducible evals — ఈ 4 benefits highlight చేయండి.",
  },
  {
    id: "iv-7",
    track: "AI & Google ADK",
    difficulty: "Medium",
    question: "When should you pick RAG over fine-tuning an LLM?",
    modelAnswer:
      "Use RAG when facts change frequently, live in private documents, or require verifiable citations. Use fine-tuning to adapt tone, output format, or specialized reasoning style rather than storing dynamic knowledge.",
    teluguTip: "Dynamic knowledge (RAG) vs Behavior/Style (Fine-tuning) contrast crisp గా చెప్పండి.",
  },
];

const TRACKS = ["All", "Python Dev", "DSA", "System Design", "AI & Google ADK"] as const;

export default function InterviewsPage() {
  const { awardXp } = useCodeVerse();
  const [track, setTrack] = useState<(typeof TRACKS)[number]>("All");
  const [idx, setIdx] = useState(0);
  const [draft, setDraft] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const [ratedIds, setRatedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const pool = INTERVIEW_BANK.filter((q) => track === "All" || q.track === track);
  const current = pool[idx % Math.max(1, pool.length)] ?? INTERVIEW_BANK[0];

  const resetCard = (nextIdx: number) => {
    setIdx(nextIdx);
    setDraft("");
    setRevealed(false);
    setSeconds(0);
    setRunning(true);
  };

  const handleRate = (label: string) => {
    if (!ratedIds.includes(current.id)) {
      setRatedIds((prev) => [...prev, current.id]);
      awardXp(25, `Mock interview (${label}): ${current.track}`);
    }
    resetCard(idx + 1);
  };

  const { progress } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const mm = Math.floor(seconds / 60);
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <AppShell showRightPanel={false}>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
              Mock Interview Arena
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Practice answering real English engineering questions under a gentle timer, then compare against the model answer and coach tip.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-xs tabular-nums">
            <Timer className="h-3.5 w-3.5 text-amber-400" />
            <span>{mm}:{ss}</span>
            <button
              onClick={() => setRunning((r) => !r)}
              className="ml-1 text-[11px] font-sans font-medium text-[var(--accent-text)] hover:underline"
            >
              {running ? "Pause" : "Resume"}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {TRACKS.map((t) => (
            <button
              key={t}
              onClick={() => {
                setTrack(t);
                resetCard(0);
              }}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                track === t
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <section className="cv-card space-y-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="blue">
                <Briefcase className="h-3 w-3" /> {current.track}
              </Badge>
              <DifficultyBadge level={current.difficulty} />
            </div>
            <span className="tabular-nums font-mono-code text-xs text-[var(--text-muted)]">
              {(idx % pool.length) + 1} / {pool.length}
            </span>
          </div>

          <h2 className="text-lg font-bold leading-snug sm:text-xl">{current.question}</h2>

          <div>
            <label htmlFor="interview-draft" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
              Draft your English answer (aim for 45–90 seconds spoken)
            </label>
            <textarea
              id="interview-draft"
              rows={5}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Start with the core definition, then mention the tradeoff or real-world example..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-sm leading-relaxed focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setRevealed((v) => !v);
                setRunning(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
            >
              {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {revealed ? "Hide Model Answer" : "Reveal Model Answer & Coach Tip"}
            </button>
            <button
              onClick={() => resetCard(idx)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset timer
            </button>
          </div>

          {revealed && (
            <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4">
                <p className="text-xs font-semibold text-[var(--status-ok)]">Model English Answer</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {current.modelAnswer}
                </p>
              </div>
              {activeLang === "te" && (
                <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.07] p-4">
                  <p className="text-xs font-semibold text-[var(--status-warn)]">Telugu Coach Tip</p>
                  <p className="font-telugu mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {current.teluguTip}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[var(--text-muted)]">How did you do? (+25 XP first review)</span>
                <div className="flex flex-wrap gap-2">
                  {(["Needs Work", "Good", "Nailed It"] as const).map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRate(rating)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> {rating}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
