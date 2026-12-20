"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { CERTIFICATIONS, CERT_VENDORS } from "@/data/certifications";
import { getPrepForCert } from "@/data/certification-prep";
import { getLessonById } from "@/data/lessons";
import { Award, CheckCircle2, ExternalLink, ArrowRight } from "lucide-react";

const VENDOR_BADGE: Record<string, string> = {
  Anthropic: "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800",
  Google: "bg-sky-50 text-sky-900 border-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-800",
  Microsoft: "bg-indigo-50 text-indigo-900 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-200 dark:border-indigo-800",
  NVIDIA: "bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800",
  Meta: "bg-slate-100 text-slate-900 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
};

export default function CertificationsPage() {
  const [vendor, setVendor] = useState<(typeof CERT_VENDORS)[number]>("All");

  const filtered = useMemo(
    () => (vendor === "All" ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.vendor === vendor)),
    [vendor]
  );

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6 cv-spring-in">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="violet" className="mb-2">
              Official Credentials · 2025/2026
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">AI Certifications Hub</h1>
            <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
              Prep directly for <strong>Anthropic Claude Certified Architect &amp; Developer</strong>, Google Cloud AI, Microsoft Azure AI, NVIDIA DLI, and Meta Llama open-weights tracks—mapped to interactive CodeVerse lessons.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-code text-xs font-semibold">
            <Award className="h-4 w-4 text-[var(--accent-text)]" />
            {filtered.length} tracks
          </div>
        </div>

        {/* Vendor Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CERT_VENDORS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVendor(v)}
              className={`cv-press rounded-full border-2 px-3.5 py-1.5 font-mono-code text-xs font-bold transition ${
                vendor === v
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-xs"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Certification Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-xs transition hover:border-[var(--accent)]/60"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-extrabold uppercase ${
                        VENDOR_BADGE[cert.vendor] ?? "bg-[var(--bg-elevated)]"
                      }`}
                    >
                      {cert.vendor}
                    </span>
                    <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[10px] font-bold">
                      {cert.code}
                    </span>
                    <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                      {cert.level} · {cert.duration}
                    </span>
                  </div>
                  <a
                    href={cert.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-code text-[10px] font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    Official <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div>
                  <h2 className="text-base font-bold text-[var(--text-primary)]">{cert.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cert.focus}
                  </p>
                </div>

                <ul className="space-y-1">
                  {cert.keyDomains.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-ok)]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 font-mono-code text-[10px] text-[var(--text-secondary)]">
                  {cert.examNotes}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-3">
                {getPrepForCert(cert.id) ? (
                  <Link
                    href={`/certifications/${cert.id}`}
                    className="cv-press inline-flex w-full items-center justify-between gap-2 rounded-xl bg-[var(--accent)] px-3.5 py-2 font-mono-code text-xs font-bold text-white shadow-xs hover:bg-[var(--accent-hover)]"
                  >
                    <span>Start Exam Prep Lab &amp; Mock Quiz</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                ) : (
                  <div className="inline-flex w-full items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono-code text-[11px] font-semibold text-[var(--text-secondary)]">
                    <span>Syllabus Preview · Mapped Lessons Ready</span>
                  </div>
                )}
                <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Mapped Interactive Lessons
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {cert.linkedLessonIds.map((id) => {
                    const lesson = getLessonById(id);
                    if (!lesson) return null;
                    return (
                      <Link
                        key={id}
                        href={`/lesson/${id}`}
                        className="cv-press inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        <span>{lesson.title}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
