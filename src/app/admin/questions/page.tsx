"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { QUIZ_QUESTIONS } from "@/data/quizzes";
import { ArrowLeft } from "lucide-react";

export default function AdminQuestionsPage() {
  return (
    <AppShell showRightPanel={false}>
      <div className="space-y-6">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Admin
        </Link>
        <h1 className="text-2xl font-bold">Question Bank ({QUIZ_QUESTIONS.length})</h1>
        <div className="space-y-3">
          {QUIZ_QUESTIONS.map((q) => (
            <div key={q.id} className="cv-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="cyan">{q.type}</Badge>
                  <DifficultyBadge level={q.difficulty} />
                  <Badge variant="default">{q.topic}</Badge>
                </div>
                <span className="text-xs font-semibold text-[var(--accent-text)]">+{q.xp} XP</span>
              </div>
              <p className="mt-2 text-sm font-semibold">{q.prompt}</p>
              <p className="font-telugu mt-1 text-xs text-[var(--text-secondary)]">{q.teluguExplanation}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
