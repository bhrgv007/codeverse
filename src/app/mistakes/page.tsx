"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { NATIVE_ERRORS } from "@/data/native-errors";
import { LESSONS } from "@/data/lessons";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";

/**
 * Mistake Museum (Section 21): a collectible gallery of common beginner bugs,
 * each showing the real error, native-language meaning, and fix hint.
 */
export default function MistakesPage() {
  const { progress } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const [collected, setCollected] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("cv_mistakes_v1");
      if (raw) setCollected(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleCollected = (id: string) => {
    setCollected((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem("cv_mistakes_v1", JSON.stringify(next));
      } catch {
        // ignore quota
      }
      return next;
    });
  };

  const lessonMistakes = LESSONS.flatMap((l) =>
    l.commonMistakes.slice(0, 1).map((m) => ({
      id: `${l.id}-${m.title}`,
      lessonId: l.id,
      lessonTitle: l.title,
      title: m.title,
      wrongCode: m.wrongCode,
      rightCode: m.rightCode,
      teluguWhy: m.teluguWhy,
    }))
  ).slice(0, 12);

  return (
    <AppShell showRightPanel={false}>
      <main className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Badge variant="violet" className="mb-2">
              Collectible Bug Gallery
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Mistake Museum</h1>
            <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
              Every programmer hits these same bugs. Read the real error, see what it means in your
              language, and check them off as you learn to spot them fast.
            </p>
          </div>
          <span className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-xs font-bold">
            {collected.length} collected
          </span>
        </div>

        {/* Top Python Error Cards */}
        <section className="grid gap-4 md:grid-cols-2">
          {NATIVE_ERRORS.map((err) => {
            const done = collected.includes(err.errorType);
            return (
              <div
                key={err.errorType}
                className="cv-card flex flex-col justify-between gap-3 p-4 sm:p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-[var(--status-err)]">
                      <AlertTriangle className="h-3.5 w-3.5" /> {err.errorType}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCollected(err.errorType)}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-bold transition ${
                        done
                          ? "border-[var(--status-ok)] bg-[var(--sage)] text-[var(--sage-ink)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" /> {done ? "Spotted" : "Mark spotted"}
                    </button>
                  </div>
                  <p className={`text-sm text-[var(--text-primary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                    {err.meaning[activeLang] ?? err.meaning.en}
                  </p>
                  <p className={`rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-xs text-[var(--text-secondary)] ${activeLang === "te" ? "font-telugu" : ""}`}>
                    <strong className="text-[var(--status-ok)]">Fix it:</strong>{" "}
                    {err.fixHint[activeLang] ?? err.fixHint.en}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Real Lesson Bugs */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Bugs from Real Lessons</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {lessonMistakes.map((m) => (
              <div key={m.id} className="cv-card space-y-2.5 p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-[var(--text-primary)]">{m.title}</p>
                  <Link
                    href={`/lesson/${m.lessonId}`}
                    className="inline-flex shrink-0 items-center gap-1 font-mono-code text-[10px] font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    Lesson <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <pre className="overflow-x-auto rounded-lg border border-rose-200 bg-rose-50 p-2 font-mono-code text-[11px] text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                  ✗ {m.wrongCode}
                </pre>
                <pre className="overflow-x-auto rounded-lg border border-emerald-200 bg-emerald-50 p-2 font-mono-code text-[11px] text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                  ✓ {m.rightCode}
                </pre>
                {activeLang === "te" && (
                  <p className="font-telugu text-xs text-[var(--text-secondary)]">{m.teluguWhy}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
