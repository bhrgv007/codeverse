"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import {
  EXAMPLE_CATEGORIES,
  REALWORLD_EXAMPLES,
  type ExampleCategory,
  type RealWorldExample,
} from "@/data/realworld-examples";
import { LESSONS } from "@/data/lessons";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { TEACHING_LOCALES } from "@/lib/locales";
import { ArrowRight, Check, Compass, Copy, Loader2, Search, Shuffle, Sparkles } from "lucide-react";

export default function RealWorldExamplesPage() {
  const { progress } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const activeLocale = TEACHING_LOCALES.find((l) => l.code === activeLang) ?? TEACHING_LOCALES[0];

  const [category, setCategory] = useState<"All" | ExampleCategory>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(REALWORLD_EXAMPLES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [translatedNotes, setTranslatedNotes] = useState<Record<string, string>>({});
  const [translatingNote, setTranslatingNote] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);

  // Dynamic AI / Local generator
  const [customTopic, setCustomTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [customResult, setCustomResult] = useState<string | null>(null);
  const [customProvider, setCustomProvider] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REALWORLD_EXAMPLES.filter((ex) => {
      if (category !== "All" && ex.category !== category) return false;
      if (!q) return true;
      return (
        ex.brand.toLowerCase().includes(q) ||
        ex.title.toLowerCase().includes(q) ||
        ex.genre.toLowerCase().includes(q) ||
        ex.conceptsUsed.some((c) => c.toLowerCase().includes(q)) ||
        ex.teluguExplanation.toLowerCase().includes(q) ||
        ex.englishSummary.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const active: RealWorldExample | null =
    filtered.find((ex) => ex.id === selectedId) ?? filtered[0] ?? null;

  const handleSelectExample = (id: string) => {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  const handleCopyCode = async (ex: RealWorldExample) => {
    try {
      await navigator.clipboard.writeText(ex.pythonSnippet);
      setCopiedId(ex.id);
      setTimeout(() => setCopiedId((prev) => (prev === ex.id ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleShuffle = () => {
    const pool = filtered.length > 0 ? filtered : REALWORLD_EXAMPLES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) handleSelectExample(pick.id);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = customTopic.trim();
    if (!prompt || generating) return;
    setGenerating(true);
    setCustomResult(null);
    setCustomProvider(null);
    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Explain how this real-world system works as a crisp micro-lesson in natural conversational ${activeLocale.name} (keeping standard English technical terms untouched). Include: (1) Architecture flow steps, (2) Core DSA / Algorithms / AI concepts used, (3) A tiny Python example, and (4) Interview angle. Topic: ${prompt}`,
          lessonTitle: "Real-World Systems Lab",
        }),
      });
      const data = await res.json();
      setCustomResult(data.reply ?? "Could not generate an example right now. Try again.");
      setCustomProvider(data.provider ?? "local-fallback");
    } catch {
      setCustomResult("Network error while generating. Please try again.");
      setCustomProvider("error");
    } finally {
      setGenerating(false);
    }
  };

  const firstLessonHref = (worldSlug: string) => {
    const lesson = LESSONS.find((l) => l.worldSlug === worldSlug);
    return lesson ? `/lesson/${lesson.id}` : `/learn`;
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <Badge variant="violet" className="mb-2">Real-World Blueprints</Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">How Real Apps Work</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Explore {REALWORLD_EXAMPLES.length} real-world teardowns across CS, DSA, System Design, LLM, RAG, Agents, Neural Networks &amp; NLP — or generate any custom scenario dynamically.
            </p>
          </div>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--text-primary)] bg-[var(--sage)] px-4 py-2 font-mono-code text-xs font-bold text-[var(--sage-ink)] transition hover:brightness-95 sm:w-auto"
          >
            <Shuffle className="h-3.5 w-3.5" /> Shuffle Scenario
          </button>
        </div>

        {/* Dynamic Custom Example Generator */}
        <form onSubmit={handleGenerate} className="cv-card space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-[var(--accent-text)]">
              <Sparkles className="h-3.5 w-3.5" /> Generate Any Real-World Example Dynamically
            </span>
            <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
              Uses Ollama → OpenRouter → Built-in {activeLocale.name} fallback
            </span>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder='e.g. "How does Swiggy assign delivery riders?" or "How does hospital RAG work?"'
              className="min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={generating || !customTopic.trim()}
              className="cv-btn-primary inline-flex shrink-0 items-center justify-center gap-1.5 px-5 py-2.5 text-xs disabled:opacity-60"
            >
              {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Compass className="h-3.5 w-3.5" />}
              {generating ? "Generating..." : `Explain in ${activeLocale.name}`}
            </button>
          </div>
          {customResult && (
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-base)] p-4">
              <div className="mb-2 flex items-center justify-between gap-2 font-mono-code text-[10px] text-[var(--text-muted)]">
                <span>Generated Micro-Lesson</span>
                <span className="uppercase">{customProvider}</span>
              </div>
              <pre className="font-telugu whitespace-pre-wrap break-words text-xs leading-relaxed text-[var(--text-primary)]">
                {customResult}
              </pre>
            </div>
          )}
        </form>

        {/* Search + Category Filters */}
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search apps, algorithms, concepts (e.g. Dijkstra, UPI, RAG, Trie, Kafka)..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["All", ...EXAMPLE_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 font-mono-code text-[11px] font-semibold transition ${
                  category === cat
                    ? "border-[var(--text-primary)] bg-[var(--accent)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Master–Detail Grid */}
        {filtered.length === 0 ? (
          <div className="cv-card p-8 text-center text-sm text-[var(--text-muted)]">
            No matching blueprints for &quot;{query}&quot;. Try another keyword or generate it dynamically above!
          </div>
        ) : (
        <div className="grid min-w-0 gap-5 lg:grid-cols-12">
          <div className="grid min-w-0 max-h-[680px] gap-2.5 overflow-y-auto pr-1 lg:col-span-5">
            {filtered.map((ex) => {
                const isSel = active?.id === ex.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handleSelectExample(ex.id)}
                    className={`cv-card block w-full min-w-0 p-3.5 text-left transition ${
                      isSel
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]/30"
                        : "hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                        {ex.brand}
                      </span>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)]">
                        {ex.genre}
                      </span>
                    </div>
                    <h2 className="mt-1.5 break-words text-sm font-bold text-[var(--text-primary)]">
                      {ex.title}
                    </h2>
                    <p className="mt-1 font-mono-code text-[10px] text-[var(--text-secondary)]">
                      {ex.metric}
                    </p>
                  </button>
                );
              })}
          </div>

          {active && (
            <div
              ref={detailRef}
              className="cv-card min-w-0 scroll-mt-20 space-y-5 overflow-hidden p-4 sm:p-6 lg:col-span-7"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="violet">{active.category}</Badge>
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]">
                      {active.metric}
                    </span>
                  </div>
                  <h2 className="mt-2 break-words text-xl font-bold text-[var(--text-primary)]">
                    {active.brand}: {active.title}
                  </h2>
                </div>
                <Link
                  href={firstLessonHref(active.worldSlugs[0])}
                  className="cv-btn-primary inline-flex w-full shrink-0 items-center justify-center gap-1.5 px-4 py-2 text-xs sm:w-auto"
                >
                  Open World Lesson <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Architecture Flow */}
              <div className="min-w-0">
                <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                  Architecture Flow
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  {active.architectureSteps.map((step, i, arr) => (
                    <React.Fragment key={step}>
                      <span className="max-w-full break-words rounded-lg border border-[var(--text-primary)]/40 bg-[var(--sage)]/55 px-2.5 py-1 font-medium text-[var(--text-primary)]">
                        {step}
                      </span>
                      {i < arr.length - 1 && (
                        <span className="shrink-0 font-mono-code text-[var(--accent-text)]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Dynamic Native + English Explanation */}
              <div className="space-y-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                    {activeLocale.name} Micro-Explanation
                  </h3>
                  {activeLang !== "en" && activeLang !== "te" && !translatedNotes[`${activeLang}:${active.id}`] && (
                    <button
                      type="button"
                      disabled={translatingNote}
                      onClick={async () => {
                        const key = `${activeLang}:${active.id}`;
                        const cacheKey = `cv_ex_i18n_v1:${key}`;
                        try {
                          const cached = window.localStorage.getItem(cacheKey);
                          if (cached) {
                            setTranslatedNotes((p) => ({ ...p, [key]: cached }));
                            return;
                          }
                        } catch {
                          // ignore
                        }
                        setTranslatingNote(true);
                        try {
                          const res = await fetch("/api/translate", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              text: active.englishSummary,
                              targetLanguage: activeLocale.name,
                            }),
                          });
                          const data = await res.json();
                          if (res.ok && data.translated) {
                            const out = String(data.translated);
                            setTranslatedNotes((p) => ({ ...p, [key]: out }));
                            try {
                              window.localStorage.setItem(cacheKey, out);
                            } catch {
                              // ignore
                            }
                          }
                        } finally {
                          setTranslatingNote(false);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-1 text-[10px] font-semibold text-[var(--accent-text)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-60"
                    >
                      {translatingNote ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                      Translate to {activeLocale.nativeName}
                    </button>
                  )}
                </div>
                <p
                  className={`break-words text-sm leading-relaxed text-[var(--text-primary)] ${
                    activeLang === "te" ? "font-telugu" : ""
                  }`}
                >
                  {activeLang === "te"
                    ? active.teluguExplanation
                    : translatedNotes[`${activeLang}:${active.id}`] ?? active.englishSummary}
                </p>
                <p className="border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Interview summary:</strong> {active.englishSummary}
                </p>
              </div>

              {/* Concepts Used */}
              <div>
                <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Concepts &amp; Algorithms Used
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {active.conceptsUsed.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-primary)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Python Snippet */}
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Mini Python Simulation
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(active)}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono-code text-[10px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {copiedId === active.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2 max-w-full overflow-x-auto rounded-xl border border-[#2a2723] bg-[#1d1b18] p-3.5 font-mono-code text-[11px] leading-6 text-[#f4ebe0] sm:p-4 sm:text-xs">
                  <code>{active.pythonSnippet}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
        )}
      </div>
    </AppShell>
  );
}
