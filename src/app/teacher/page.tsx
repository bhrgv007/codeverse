"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { Download, GraduationCap, Users } from "lucide-react";

const SAMPLE_CLASS = [
  { name: "Ananya R.", code: "CSE-2026", lessons: 12, streak: 7, recallPct: 86 },
  { name: "Karthik M.", code: "CSE-2026", lessons: 9, streak: 4, recallPct: 79 },
  { name: "Sravani K.", code: "CSE-2026", lessons: 15, streak: 11, recallPct: 91 },
];

export default function TeacherPage() {
  const { progress, pushToast } = useCodeVerse();
  const [classCode, setClassCode] = useState("HYD-CSE-2026");

  const handleExportCsv = () => {
    const header = "Student,ClassCode,LessonsCompleted,StreakDays,RecallAccuracyPct\n";
    const rows = [
      ...SAMPLE_CLASS,
      {
        name: "You (Local Preview)",
        code: classCode,
        lessons: progress.completedLessonIds.length,
        streak: progress.streak.current,
        recallPct:
          progress.quizAttempts.length > 0
            ? Math.round(
                (progress.quizAttempts.filter((a) => a.correct).length /
                  progress.quizAttempts.length) *
                  100
              )
            : 0,
      },
    ]
      .map((r) => `"${r.name}","${r.code}",${r.lessons},${r.streak},${r.recallPct}`)
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `codeverse-cohort-${classCode.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    pushToast("CSV Exported", `Downloaded report for ${classCode}`, "success");
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="mx-auto max-w-4xl space-y-6 cv-spring-in">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge variant="blue" className="mb-2">
              <GraduationCap className="h-3 w-3" /> College &amp; Cohort Preview
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Teacher Dashboard</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Preview cohort readiness, class codes, and one-click CSV export. Live multi-student sync connects to Supabase cohorts once migration v2 is applied.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        </div>

        <section className="cv-card flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[var(--accent-text)]" />
            <div>
              <p className="text-xs font-bold">Active Class Code</p>
              <p className="text-[11px] text-[var(--text-muted)]">Share with students to group a college batch.</p>
            </div>
          </div>
          <input
            type="text"
            value={classCode}
            onChange={(e) => setClassCode(e.target.value.toUpperCase().slice(0, 24))}
            aria-label="Class code"
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 font-mono-code text-xs font-bold tracking-wider"
          />
        </section>

        <section className="cv-card overflow-x-auto p-5">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <th className="py-2 pr-4 font-semibold">Student</th>
                <th className="py-2 pr-4 font-semibold">Class</th>
                <th className="py-2 pr-4 font-semibold">Lessons</th>
                <th className="py-2 pr-4 font-semibold">Streak</th>
                <th className="py-2 font-semibold">Recall %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {SAMPLE_CLASS.map((s) => (
                <tr key={s.name}>
                  <td className="py-2.5 pr-4 font-medium">{s.name}</td>
                  <td className="py-2.5 pr-4 font-mono-code">{classCode}</td>
                  <td className="py-2.5 pr-4 tabular-nums">{s.lessons}</td>
                  <td className="py-2.5 pr-4 tabular-nums">{s.streak}d</td>
                  <td className="py-2.5 tabular-nums">{s.recallPct}%</td>
                </tr>
              ))}
              <tr>
                <td className="py-2.5 pr-4 font-bold text-[var(--accent-text)]">You (Live Local)</td>
                <td className="py-2.5 pr-4 font-mono-code">{classCode}</td>
                <td className="py-2.5 pr-4 tabular-nums">{progress.completedLessonIds.length}</td>
                <td className="py-2.5 pr-4 tabular-nums">{progress.streak.current}d</td>
                <td className="py-2.5 tabular-nums">
                  {progress.quizAttempts.length > 0
                    ? `${Math.round(
                        (progress.quizAttempts.filter((a) => a.correct).length /
                          progress.quizAttempts.length) *
                          100
                      )}%`
                    : "—"}
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </AppShell>
  );
}
