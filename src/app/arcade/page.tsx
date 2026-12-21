"use client";

import React, { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { QUIZ_QUESTIONS } from "@/data/quizzes";
import { ChefHat, Gamepad2, MapPin, Play, RotateCcw, Server, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { BuildTheCityGame } from "@/components/arcade/BuildTheCityGame";
import { SortRaceGame } from "@/components/arcade/SortRaceGame";
import { DailyPuzzleCard } from "@/components/arcade/DailyPuzzleCard";

const BUG_LABELS = ["SyntaxError", "NaN Loss", "Race Bug", "OOM", "429 Burst"];

type TrafficItem = {
  id: string;
  label: string;
  kind: "hot" | "cold" | "bot";
  hint: string;
};

const TRAFFIC_QUEUE: TrafficItem[] = [
  { id: "t1", label: "GET /feed/trending (18k RPS)", kind: "hot", hint: "Same payload for everyone" },
  { id: "t2", label: "POST /login × 400 from 1 IP", kind: "bot", hint: "Abusive burst traffic" },
  { id: "t3", label: "GET /orders/ORD-98214", kind: "cold", hint: "Unique user record, must be fresh" },
  { id: "t4", label: "GET /config/flags (global)", kind: "hot", hint: "Read-heavy config key" },
  { id: "t5", label: "GET /search?q=a9x7z2k1", kind: "cold", hint: "One-off uncached query" },
  { id: "t6", label: "SCRAPE /api/users (no key)", kind: "bot", hint: "Rate-limit violation" },
];

type PromptIngredient = {
  id: string;
  label: string;
  note: string;
  qualityDelta: number;
  riskDelta: number;
  cacheSafe: boolean;
};

const PROMPT_INGREDIENTS: PromptIngredient[] = [
  { id: "role", label: "Role: Senior Python Tutor", note: "Sets tone & depth", qualityDelta: 20, riskDelta: -15, cacheSafe: true },
  { id: "context", label: "Grounded RAG Context", note: "Prevents guessing facts", qualityDelta: 28, riskDelta: -30, cacheSafe: true },
  { id: "fewshot", label: "2 Few-Shot Examples", note: "Anchors format & style", qualityDelta: 22, riskDelta: -18, cacheSafe: true },
  { id: "schema", label: "Strict JSON Schema", note: "Reliable parsing for tools", qualityDelta: 20, riskDelta: -15, cacheSafe: true },
  { id: "timestamp", label: "Bad: Timestamp on line 1", note: "Breaks KV prefix caching!", qualityDelta: -18, riskDelta: 12, cacheSafe: false },
  { id: "vague", label: "Bad: \"Be super smart\"", note: "No actionable constraint", qualityDelta: -12, riskDelta: 22, cacheSafe: true },
];

export default function ArcadePage() {
  const { pushToast, recordQuizAttempt } = useCodeVerse();
  const [gameTab, setGameTab] = useState<"city" | "sort" | "runner" | "binary" | "cache" | "prompt">("city");

  // --- Game 1: ByteRunner (Mario-style jump & collect) ---
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [playerY, setPlayerY] = useState(0); // 0 = ground, >0 = jumping
  const [bugX, setBugX] = useState(460);
  const [bugLabel, setBugLabel] = useState(BUG_LABELS[0]);
  const [coinX, setCoinX] = useState(310);
  const [reviveQuiz, setReviveQuiz] = useState<(typeof QUIZ_QUESTIONS)[number] | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);

  const velRef = useRef(0);
  const yRef = useRef(0);
  const bugRef = useRef(460);
  const coinRef = useRef(310);
  const scoreRef = useRef(0);

  const jump = () => {
    if (!running || reviveQuiz) return;
    if (yRef.current <= 2) {
      velRef.current = 12.5;
    }
  };

  useEffect(() => {
    if (gameTab !== "runner") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (!running && !reviveQuiz) {
          startRunner();
        } else {
          jump();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameTab, running, reviveQuiz]);

  useEffect(() => {
    if (!running || reviveQuiz) return;
    const id = setInterval(() => {
      // Gravity & jump physics
      yRef.current += velRef.current;
      velRef.current -= 0.85;
      if (yRef.current < 0) {
        yRef.current = 0;
        velRef.current = 0;
      }

      // Move obstacle & coin left
      const speed = Math.min(11, 5.2 + scoreRef.current * 0.03);
      bugRef.current -= speed;
      coinRef.current -= speed * 0.92;

      if (bugRef.current < -60) {
        bugRef.current = 520 + Math.random() * 140;
        setBugLabel(BUG_LABELS[Math.floor(Math.random() * BUG_LABELS.length)]);
        scoreRef.current += 5;
      }

      if (coinRef.current < -40) {
        coinRef.current = 460 + Math.random() * 200;
      }

      // Coin pickup collision (player x ≈ 70..104)
      if (coinRef.current > 58 && coinRef.current < 108 && yRef.current > 24 && yRef.current < 110) {
        scoreRef.current += 10;
        coinRef.current = 540 + Math.random() * 160;
      }

      // Bug collision
      if (bugRef.current > 58 && bugRef.current < 102 && yRef.current < 26) {
        const q = QUIZ_QUESTIONS[Math.floor(Math.random() * QUIZ_QUESTIONS.length)];
        setReviveQuiz(q);
        setQuizFeedback(null);
        setHighScore((h) => Math.max(h, scoreRef.current));
      }

      setPlayerY(yRef.current);
      setBugX(bugRef.current);
      setCoinX(coinRef.current);
      setScore(scoreRef.current);
    }, 30);
    return () => clearInterval(id);
  }, [running, reviveQuiz]);

  const startRunner = () => {
    yRef.current = 0;
    velRef.current = 0;
    bugRef.current = 460;
    coinRef.current = 310;
    scoreRef.current = 0;
    setPlayerY(0);
    setBugX(460);
    setCoinX(310);
    setScore(0);
    setReviveQuiz(null);
    setQuizFeedback(null);
    setRunning(true);
  };

  const handleReviveAnswer = (option: string) => {
    if (!reviveQuiz) return;
    const ok = option === reviveQuiz.correctAnswer;
    recordQuizAttempt(reviveQuiz.id, reviveQuiz.topic, ok, ok ? 15 : 0);
    if (ok) {
      pushToast("Revived! +15 XP", "Great answer — keep running!", "success");
      bugRef.current = 520;
      setBugX(520);
      setReviveQuiz(null);
      setQuizFeedback(null);
    } else {
      setQuizFeedback(`Game Over! Correct: ${String(reviveQuiz.correctAnswer)}`);
      setRunning(false);
    }
  };

  // --- Game 2: AlgoDash (Binary Search 1–100 in ≤ 7 steps) ---
  const [target, setTarget] = useState<number>(64);
  useEffect(() => {
    setTarget(Math.floor(Math.random() * 100) + 1);
  }, []);
  const [low, setLow] = useState(1);
  const [high, setHigh] = useState(100);
  const [guess, setGuess] = useState("");
  const [guesses, setGuesses] = useState<number[]>([]);
  const [algoMsg, setAlgoMsg] = useState("Pick a number between 1 and 100. Hint: start at 50!");
  const [won, setWon] = useState(false);

  const resetAlgo = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setLow(1);
    setHigh(100);
    setGuess("");
    setGuesses([]);
    setWon(false);
    setAlgoMsg("New target ready! Start at midpoint 50 for O(log n) victory.");
  };

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (won) return;
    const n = parseInt(guess, 10);
    if (Number.isNaN(n) || n < 1 || n > 100) return;
    const nextGuesses = [...guesses, n];
    setGuesses(nextGuesses);
    setGuess("");
    if (n === target) {
      setWon(true);
      setAlgoMsg(`Found ${target} in ${nextGuesses.length} guesses! ${nextGuesses.length <= 7 ? "Optimal O(log n) mastery!" : "Try halving the range next time."}`);
      if (nextGuesses.length <= 7) {
        pushToast("AlgoDash Win!", `Solved Binary Search in ${nextGuesses.length} steps.`, "success");
      }
    } else if (n < target) {
      setLow(Math.max(low, n + 1));
      setAlgoMsg(`Too low! Discard ${low}..${n}. Try midpoint ~${Math.floor((Math.max(low, n + 1) + high) / 2)}.`);
    } else {
      setHigh(Math.min(high, n - 1));
      setAlgoMsg(`Too high! Discard ${n}..${high}. Try midpoint ~${Math.floor((low + Math.min(high, n - 1)) / 2)}.`);
    }
  };

  // --- Game 3: CacheGuard (System Design Request Router) ---
  const [trafficIdx, setTrafficIdx] = useState(0);
  const [cacheScore, setCacheScore] = useState(0);
  const [totalLatency, setTotalLatency] = useState(0);
  const [uptime, setUptime] = useState(100);
  const [cacheFeedback, setCacheFeedback] = useState("Route each incoming request: Hot → Redis (~2ms), Cold → Postgres (~40ms), Bot → 429 Block.");

  const currentTraffic = TRAFFIC_QUEUE[trafficIdx % TRAFFIC_QUEUE.length];
  const cacheDone = trafficIdx >= TRAFFIC_QUEUE.length;

  const routeTraffic = (choice: "redis" | "postgres" | "block") => {
    if (cacheDone) return;
    const expected = currentTraffic.kind === "hot" ? "redis" : currentTraffic.kind === "cold" ? "postgres" : "block";
    if (choice === expected) {
      const lat = choice === "redis" ? 2 : choice === "postgres" ? 40 : 1;
      setCacheScore((s) => s + 20);
      setTotalLatency((l) => l + lat);
      setCacheFeedback(`Correct! ${currentTraffic.label} → ${choice.toUpperCase()} (${lat}ms). ${currentTraffic.hint}.`);
      if (trafficIdx + 1 >= TRAFFIC_QUEUE.length) {
        pushToast("CacheGuard Cleared!", `Final uptime ${uptime}% · score ${cacheScore + 20}`, "success");
      }
    } else {
      const penaltyLat = choice === "postgres" ? 240 : 120;
      setTotalLatency((l) => l + penaltyLat);
      setUptime((u) => Math.max(40, u - 15));
      setCacheFeedback(`Misrouted! ${currentTraffic.label} belongs to ${expected.toUpperCase()} (${currentTraffic.hint}).`);
    }
    setTrafficIdx((i) => i + 1);
  };

  const resetCacheGuard = () => {
    setTrafficIdx(0);
    setCacheScore(0);
    setTotalLatency(0);
    setUptime(100);
    setCacheFeedback("Route each incoming request: Hot → Redis (~2ms), Cold → Postgres (~40ms), Bot → 429 Block.");
  };

  // --- Game 4: PromptChef (AI / Prompt Engineering Builder) ---
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>(["role"]);

  const toggleIngredient = (id: string) => {
    setSelectedIngredients((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeItems = PROMPT_INGREDIENTS.filter((item) => selectedIngredients.includes(item.id));
  const qualityScore = Math.max(0, Math.min(100, 10 + activeItems.reduce((sum, i) => sum + i.qualityDelta, 0)));
  const hallucinationRisk = Math.max(4, Math.min(98, 82 + activeItems.reduce((sum, i) => sum + i.riskDelta, 0)));
  const prefixCacheIntact = !selectedIngredients.includes("timestamp");

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6 cv-spring-in">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="violet" className="mb-2">
              Play &amp; Learn
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">CodeVerse Arcade</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Play through CS, DSA, System Design, and Prompt Engineering — light up districts in Build the City or beat the clock in mini-games.
            </p>
          </div>
          <div className="flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setGameTab("city")}
              className={`cv-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                gameTab === "city" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" /> Build the City
            </button>
            <button
              type="button"
              onClick={() => setGameTab("sort")}
              className={`cv-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                gameTab === "sort" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> Sort Race
            </button>
            <button
              type="button"
              onClick={() => setGameTab("runner")}
              className={`cv-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                gameTab === "runner" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              <Gamepad2 className="h-3.5 w-3.5" /> ByteRunner
            </button>
            <button
              type="button"
              onClick={() => setGameTab("binary")}
              className={`cv-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                gameTab === "binary" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> AlgoDash
            </button>
            <button
              type="button"
              onClick={() => setGameTab("cache")}
              className={`cv-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                gameTab === "cache" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              <Server className="h-3.5 w-3.5" /> CacheGuard
            </button>
            <button
              type="button"
              onClick={() => setGameTab("prompt")}
              className={`cv-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                gameTab === "prompt" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              <ChefHat className="h-3.5 w-3.5" /> PromptChef
            </button>
          </div>
        </div>

        {gameTab === "city" && (
          <div className="space-y-6">
            <DailyPuzzleCard />
            <BuildTheCityGame
              onDistrictCleared={(name) =>
                pushToast(`${name} powered!`, "New district unlocked in your city.", "success")
              }
            />
          </div>
        )}

        {gameTab === "sort" && <SortRaceGame />}

        {gameTab === "runner" && (
          <div className="cv-card space-y-4 overflow-hidden p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-xs">
              <div className="flex items-center gap-3">
                <span className="rounded-lg border border-[var(--text-primary)] bg-[var(--sage)] px-2.5 py-1 font-bold text-[var(--sage-ink)]">
                  Score: {score}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                  <Trophy className="h-3.5 w-3.5 text-[var(--accent)]" /> Best: {highScore}
                </span>
              </div>
              <span className="text-[11px] text-[var(--text-muted)]">
                Space / ↑ or Tap Jump button
              </span>
            </div>

            {/* Retro Warm Paper SVG Platformer Stage (Larger & Mobile-Responsive) */}
            <div
              onClick={() => (!running && !reviveQuiz ? startRunner() : jump())}
              className="relative w-full cursor-pointer overflow-hidden rounded-[22px] border-[2.5px] border-[#1d1b18] bg-[#fdf9f3] select-none touch-manipulation"
              style={{ boxShadow: "4px 5px 0 #1d1b18" }}
            >
              <svg
                viewBox="0 0 560 250"
                className="block h-auto min-h-[210px] w-full sm:min-h-[300px] lg:min-h-[340px]"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="ByteRunner Mario-style coding game"
              >
                {/* Soft paper clouds */}
                <g fill="#f4ebe0" stroke="#ddd3c5" strokeWidth="1.2">
                  <rect x="60" y="34" width="76" height="22" rx="11" />
                  <rect x="255" y="22" width="96" height="24" rx="12" />
                  <rect x="435" y="42" width="80" height="20" rx="10" />
                </g>

                {/* Rolling hills */}
                <path d="M0 202 Q90 144 180 202 T360 202 T560 202 L560 250 L0 250 Z" fill="#efe4d5" />
                {/* Ground */}
                <rect x="0" y="202" width="560" height="48" fill="#cfe3b2" stroke="#1d1b18" strokeWidth="2.2" />
                <line x1="0" y1="214" x2="560" y2="214" stroke="#1d1b18" strokeOpacity="0.2" strokeDasharray="10 8" />

                {/* Floating XP Coin */}
                <g transform={`translate(${coinX}, 116)`}>
                  <circle cx="0" cy="0" r="14" fill="#d0683a" stroke="#1d1b18" strokeWidth="2.2" />
                  <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
                    XP
                  </text>
                </g>

                {/* Bug Obstacle */}
                <g transform={`translate(${bugX}, 172)`}>
                  <rect x="0" y="0" width="42" height="30" rx="8" fill="#1d1b18" />
                  <circle cx="13" cy="12" r="3.2" fill="#d0683a" />
                  <circle cx="29" cy="12" r="3.2" fill="#d0683a" />
                  <text x="21" y="25" textAnchor="middle" fontSize="7" fontWeight="700" fill="#f4ebe0">
                    BUG
                  </text>
                  <text x="21" y="-8" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#a54820">
                    {bugLabel}
                  </text>
                </g>

                {/* ByteRunner Character (Mario-inspired Fieldbook sprite) */}
                <g transform={`translate(70, ${164 - playerY})`}>
                  {/* Cap */}
                  <rect x="4" y="0" width="28" height="10" rx="4.5" fill="#d0683a" stroke="#1d1b18" strokeWidth="2" />
                  {/* Head */}
                  <rect x="6" y="10" width="24" height="13" rx="4" fill="#f9f2e8" stroke="#1d1b18" strokeWidth="2" />
                  {/* Eye */}
                  <circle cx="23" cy="15.5" r="2.2" fill="#1d1b18" />
                  {/* Body */}
                  <rect x="6" y="23" width="24" height="16" rx="4" fill="#1d1b18" />
                  <text x="18" y="34" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#cfe3b2">
                    &lt;/&gt;
                  </text>
                </g>
              </svg>

              {/* Quiz Revive Overlay */}
              {reviveQuiz && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-[#1d1b18]/80 p-4 backdrop-blur-xs"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-full max-w-md space-y-3 rounded-2xl border-2 border-[var(--text-primary)] bg-[#f9f2e8] p-4 text-[#1d1b18] shadow-xl">
                    <div className="flex items-center justify-between gap-2 font-mono-code text-[10px] font-bold uppercase text-[var(--accent-text)]">
                      <span>Hit {bugLabel}! Answer to Revive</span>
                      <span>+15 XP</span>
                    </div>
                    <p className="text-xs font-bold sm:text-sm">{reviveQuiz.prompt}</p>
                    {reviveQuiz.options && !quizFeedback && (
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {reviveQuiz.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleReviveAnswer(opt)}
                            className="cv-press rounded-lg border border-[#c2b4a0] bg-white px-2.5 py-2 text-left text-[11px] font-medium hover:border-[#d0683a]"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                    {quizFeedback && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-[#a54820]">{quizFeedback}</p>
                        <button
                          type="button"
                          onClick={startRunner}
                          className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs"
                        >
                          <RotateCcw className="h-3.5 w-3.5" /> Play Again
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!running ? (
                <button
                  type="button"
                  onClick={startRunner}
                  className="cv-btn-accent cv-press inline-flex flex-1 items-center justify-center gap-1.5 px-5 py-3 text-sm sm:flex-none"
                >
                  <Play className="h-4 w-4" /> Start Run
                </button>
              ) : (
                <button
                  type="button"
                  onClick={jump}
                  className="cv-press inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border-2 border-[#1d1b18] bg-[#cfe3b2] px-7 py-3.5 text-sm font-extrabold text-[#1d1b18] shadow-[3px_3px_0_#1d1b18] sm:flex-none"
                >
                  ↑ TAP TO JUMP
                </button>
              )}
              <button
                type="button"
                onClick={startRunner}
                className="cv-press inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>
          </div>
        )}

        {gameTab === "binary" && (
          <div className="cv-card space-y-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold">AlgoDash: Binary Search Challenge</h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Find the secret number (1–100) in <strong>≤ 7 guesses</strong> by cutting the range in half every step!
                </p>
              </div>
              <span className="cv-stamp rounded px-2.5 py-1 text-[10px]">
                Guesses: {guesses.length} / 7
              </span>
            </div>

            {/* Live Shrinking Search Range Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono-code text-[11px] text-[var(--text-secondary)]">
                <span>low = {low}</span>
                <span>active range: {high - low + 1} numbers</span>
                <span>high = {high}</span>
              </div>
              <div className="relative h-5 w-full overflow-hidden rounded-full border border-[var(--text-primary)] bg-[var(--bg-base)]">
                <div
                  className="h-full bg-[var(--sage)] transition-all duration-300"
                  style={{
                    marginLeft: `${low - 1}%`,
                    width: `${Math.max(2, high - low + 1)}%`,
                  }}
                />
              </div>
            </div>

            <form onSubmit={submitGuess} className="flex flex-wrap gap-2">
              <input
                type="number"
                min={1}
                max={100}
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Enter 1–100 (try 50!)"
                className="min-w-[180px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono-code text-sm focus:border-[var(--accent)] focus:outline-none"
              />
              <button type="submit" disabled={won} className="cv-btn-primary cv-press px-5 py-2.5 text-xs disabled:opacity-50">
                Guess
              </button>
              <button
                type="button"
                onClick={resetAlgo}
                className="cv-press rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold"
              >
                New Target
              </button>
            </form>

            <p className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 font-mono-code text-xs text-[var(--text-primary)]">
              {algoMsg}
            </p>
          </div>
        )}

        {gameTab === "cache" && (
          <div className="cv-card space-y-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold">CacheGuard: System Design Router</h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Protect Postgres under load! Send Hot keys to <strong>Redis (~2ms)</strong>, Cold keys to <strong>Postgres (~40ms)</strong>, and Bot bursts to <strong>429 Block</strong>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
                <span className="rounded-lg border border-[var(--text-primary)] bg-[var(--sage)] px-2.5 py-1 font-bold text-[var(--sage-ink)]">
                  Score: {cacheScore}
                </span>
                <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-semibold">
                  Latency: {totalLatency}ms
                </span>
                <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-semibold">
                  Uptime: {uptime}%
                </span>
              </div>
            </div>

            {!cacheDone ? (
              <div className="space-y-4">
                <div className="rounded-2xl border-2 border-[var(--text-primary)] bg-[var(--bg-elevated)] p-4">
                  <div className="font-mono-code text-[10px] font-bold uppercase text-[var(--text-muted)]">
                    Incoming Request {trafficIdx + 1} / {TRAFFIC_QUEUE.length}
                  </div>
                  <p className="mt-1 font-mono-code text-sm font-bold text-[var(--text-primary)] sm:text-base">
                    {currentTraffic.label}
                  </p>
                </div>

                <div className="grid gap-2 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => routeTraffic("redis")}
                    className="cv-press flex flex-col items-start gap-1 rounded-xl border-2 border-[var(--text-primary)] bg-[var(--sage)] p-3.5 text-left text-[var(--sage-ink)]"
                  >
                    <span className="text-xs font-bold">Redis Cache</span>
                    <span className="font-mono-code text-[10px]">~2ms · Hot read-heavy keys</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => routeTraffic("postgres")}
                    className="cv-press flex flex-col items-start gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 text-left hover:border-[var(--accent)]"
                  >
                    <span className="text-xs font-bold">Postgres DB</span>
                    <span className="font-mono-code text-[10px] text-[var(--text-muted)]">~40ms · Cold unique queries</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => routeTraffic("block")}
                    className="cv-press flex flex-col items-start gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 text-left hover:border-[var(--status-err)]"
                  >
                    <span className="text-xs font-bold">429 Rate Limit</span>
                    <span className="font-mono-code text-[10px] text-[var(--text-muted)]">~1ms · Bot / scrape bursts</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 rounded-2xl border-2 border-[var(--text-primary)] bg-[var(--bg-elevated)] p-5 text-center">
                <ShieldCheck className="mx-auto h-7 w-7 text-[var(--status-ok)]" />
                <p className="text-sm font-bold">
                  Shift complete! Score {cacheScore}/120 · Total Latency {totalLatency}ms · Uptime {uptime}%
                </p>
                <button
                  type="button"
                  onClick={resetCacheGuard}
                  className="cv-btn-primary cv-press inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Replay Shift
                </button>
              </div>
            )}

            <p className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 font-mono-code text-xs text-[var(--text-primary)]">
              {cacheFeedback}
            </p>
          </div>
        )}

        {gameTab === "prompt" && (
          <div className="cv-card space-y-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold">PromptChef: Context &amp; Token Kitchen</h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Toggle prompt ingredients to maximize answer quality, shrink hallucination risk, and keep KV prefix caching intact.
                </p>
              </div>
              <span
                className={`cv-stamp rounded px-2.5 py-1 text-[10px] ${
                  prefixCacheIntact ? "bg-[var(--sage)] text-[var(--sage-ink)]" : "bg-[var(--bg-elevated)] text-[var(--status-err)]"
                }`}
              >
                Prefix Cache: {prefixCacheIntact ? "HIT (Fast)" : "BUSTED"}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5">
                <div className="flex justify-between font-mono-code text-[11px] font-semibold">
                  <span>Prompt Quality</span>
                  <span>{qualityScore}/100</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-[var(--text-primary)] bg-[var(--bg-base)]">
                  <div
                    className="h-full bg-[var(--sage)] transition-all duration-300"
                    style={{ width: `${qualityScore}%` }}
                  />
                </div>
              </div>
              <div className="space-y-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5">
                <div className="flex justify-between font-mono-code text-[11px] font-semibold">
                  <span>Hallucination Risk</span>
                  <span>{hallucinationRisk}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-[var(--text-primary)] bg-[var(--bg-base)]">
                  <div
                    className="h-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${hallucinationRisk}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {PROMPT_INGREDIENTS.map((item) => {
                const active = selectedIngredients.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleIngredient(item.id)}
                    className={`cv-press flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? item.cacheSafe && item.qualityDelta > 0
                          ? "border-2 border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                          : "border-2 border-[var(--status-err)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span className="text-xs font-bold">{item.label}</span>
                    <span className="font-mono-code text-[10px] opacity-80">{item.note}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
