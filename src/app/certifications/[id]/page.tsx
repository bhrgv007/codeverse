"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { CERTIFICATIONS } from "@/data/certifications";
import { getPrepForCert } from "@/data/certification-prep";
import { getLessonById } from "@/data/lessons";
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Copy, ExternalLink, ShieldCheck } from "lucide-react";

export default function CertificationPrepPage() {
  const params = useParams<{ id: string }>();
  const cert = CERTIFICATIONS.find((c) => c.id === params?.id);
  const { pushToast, awardXp } = useCodeVerse();

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [awardedQIds, setAwardedQIds] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!cert) return;
    try {
      const raw = window.localStorage.getItem(`cv_cert_check:${cert.id}`);
      if (raw) setChecked(JSON.parse(raw));
      const rawXp = window.localStorage.getItem(`cv_cert_xp:${cert.id}`);
      if (rawXp) setAwardedQIds(JSON.parse(rawXp));
    } catch {
      // ignore storage errors
    }
  }, [cert]);

  const prep = cert ? getPrepForCert(cert.id) : null;

  if (!cert || !prep) {
    return (
      <AppShell showRightPanel={false}>
        <EmptyState
          icon={<Award className="h-6 w-6" />}
          title={cert ? `${cert.title} — Syllabus Preview` : "Certification track not found"}
          description={
            cert
              ? "Bespoke mock exam questions for this track are still being authored. Use the mapped interactive lessons and official portal link in the Certifications Hub."
              : "Browse all Anthropic, Google, Microsoft, NVIDIA, and Meta certification tracks."
          }
          action={
            <Link href="/certifications" className="cv-btn-primary px-5 py-2.5 text-sm">
              Back to Certifications
            </Link>
          }
        />
      </AppShell>
    );
  }

  const doneCount = prep.checklist.filter((item) => checked[item]).length;
  const pct = Math.round((doneCount / Math.max(1, prep.checklist.length)) * 100);

  const toggleCheck = (item: string) => {
    setChecked((prev) => {
      const next = { ...prev, [item]: !prev[item] };
      try {
        window.localStorage.setItem(`cv_cert_check:${cert.id}`, JSON.stringify(next));
      } catch {
        // ignore quota
      }
      return next;
    });
  };

  const handleAnswer = (qId: string, idx: number, correctIndex: number) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
    if (idx === correctIndex && !awardedQIds[qId]) {
      setAwardedQIds((prev) => {
        const next = { ...prev, [qId]: true };
        try {
          window.localStorage.setItem(`cv_cert_xp:${cert.id}`, JSON.stringify(next));
        } catch {
          // ignore quota
        }
        return next;
      });
      awardXp(20, `${cert.code} Mock Exam`);
      pushToast("Correct! +20 XP", "Strong exam judgment.", "success");
    }
  };

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      pushToast("Copied!", "Lab snippet copied to clipboard.", "info");
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6 cv-spring-in">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/certifications"
            className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Certifications Hub
          </Link>
          <a
            href={cert.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-[11px] font-semibold text-[var(--accent-text)]"
          >
            Official {cert.vendor} Portal <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Hero Card */}
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 text-[var(--text-primary)] shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="violet">{cert.vendor}</Badge>
            <span className="rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--accent-text)]">
              {cert.code}
            </span>
            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
              {cert.level} · {prep.passingScore}
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">{cert.title}</h1>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{cert.focus}</p>
          <p className="mt-2 font-mono-code text-[11px] text-[var(--text-muted)]">{prep.format}</p>

          {/* Readiness Bar */}
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between font-mono-code text-[11px] font-bold">
              <span>Exam Readiness</span>
              <span>
                {doneCount}/{prep.checklist.length} ({pct}%)
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-base)]">
              <div className="h-full bg-[var(--status-ok)] transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {/* Theory + Hands-On Code Lab Modules */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold">Study Blueprint &amp; Practical Labs</h2>
          {prep.modules.map((mod) => (
            <div
              key={mod.title}
              className="space-y-3 rounded-2xl border-2 border-[#1d1b18] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0_#1d1b18]"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">{mod.title}</h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{mod.objective}</p>
              </div>
              <ul className="space-y-1.5">
                {mod.theoryPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-ok)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0f172a] text-slate-100">
                <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 font-mono-code text-[10px] text-[#c7bdb0]">
                  <span>{mod.codeTitle}</span>
                  <button
                    type="button"
                    onClick={() => copyCode(mod.code)}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <Copy className="h-3 w-3" /> Copy
                  </button>
                </div>
                <pre className="overflow-x-auto p-3.5 font-mono-code text-xs leading-5">{mod.code}</pre>
              </div>
            </div>
          ))}
        </section>

        {/* Scenario-Based Practice Exam */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold">Scenario-Based Mock Questions</h2>
          {prep.practiceQuestions.map((q, qi) => {
            const picked = answers[q.id];
            const answered = picked !== undefined;
            return (
              <div
                key={q.id}
                className="space-y-3 rounded-2xl border-2 border-[#1d1b18] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0_#1d1b18]"
              >
                <div className="flex items-center justify-between gap-2 font-mono-code text-[10px] font-bold uppercase text-[var(--accent-text)]">
                  <span>Question {qi + 1} · {q.domain}</span>
                  {answered && (
                    <span className={picked === q.correctIndex ? "text-[var(--status-ok)]" : "text-[var(--status-err)]"}>
                      {picked === q.correctIndex ? "Correct (+20 XP)" : "Review Rationale"}
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{q.scenario}</p>
                <div className="grid gap-2">
                  {q.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrect = idx === q.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswer(q.id, idx, q.correctIndex)}
                        className={`cv-press rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                          !answered
                            ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:border-[var(--accent)]"
                            : isCorrect
                              ? "border border-[var(--status-ok)] bg-[var(--sage)] font-bold text-[var(--sage-ink)]"
                              : isPicked
                                ? "border-2 border-[var(--status-err)] bg-[var(--bg-elevated)] text-[var(--status-err)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] opacity-60"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <strong>Rationale:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </section>

        {/* Checklist + Mapped Lessons */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border-2 border-[#1d1b18] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0_#1d1b18]">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <ShieldCheck className="h-4 w-4 text-[var(--status-ok)]" /> Exam Readiness Checklist
            </h2>
            <div className="space-y-2">
              {prep.checklist.map((item) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-xs"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(checked[item])}
                    onChange={() => toggleCheck(item)}
                    className="mt-0.5 h-4 w-4 accent-[#3a8f4d]"
                  />
                  <span className={checked[item] ? "line-through opacity-70" : ""}>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border-2 border-[#1d1b18] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0_#1d1b18]">
            <h2 className="text-sm font-bold">Mapped Interactive Lessons</h2>
            <div className="flex flex-col gap-2">
              {cert.linkedLessonIds.map((id) => {
                const l = getLessonById(id);
                if (!l) return null;
                return (
                  <Link
                    key={id}
                    href={`/lesson/${id}`}
                    className="cv-press flex items-center justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold hover:border-[var(--accent)]"
                  >
                    <span>{l.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
