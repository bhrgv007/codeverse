"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { LESSONS } from "@/data/lessons";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { ArrowLeft, Save } from "lucide-react";

export default function AdminLessonsPage() {
  const { pushToast } = useCodeVerse();
  const [selectedId, setSelectedId] = useState(LESSONS[0].id);
  const selected = LESSONS.find((l) => l.id === selectedId) ?? LESSONS[0];
  const [teluguMd, setTeluguMd] = useState(selected.teluguExplanationParagraphs.join("\n\n"));
  const [englishDef, setEnglishDef] = useState(selected.englishDefinition);

  const loadLesson = (id: string) => {
    setSelectedId(id);
    const l = LESSONS.find((item) => item.id === id);
    if (l) {
      setTeluguMd(l.teluguExplanationParagraphs.join("\n\n"));
      setEnglishDef(l.englishDefinition);
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="space-y-6">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Admin
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Markdown Lesson Editor</h1>
          <Badge variant="cyan">Telugu + English Separation</Badge>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {LESSONS.map((l) => (
              <button
                key={l.id}
                onClick={() => loadLesson(l.id)}
                className={`cv-card block w-full p-3.5 text-left text-xs ${
                  selectedId === l.id ? "border-[var(--accent)] bg-[var(--accent-soft)]" : ""
                }`}
              >
                <p className="font-semibold">{l.title}</p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{l.worldSlug} · {l.level}</p>
              </button>
            ))}
          </div>

          <div className="cv-card space-y-4 p-5 lg:col-span-8">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--accent-text)]">
                Telugu Explanation (Markdown)
              </label>
              <textarea
                rows={8}
                value={teluguMd}
                onChange={(e) => setTeluguMd(e.target.value)}
                className="font-telugu w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--accent-text)]">
                English Technical Definition (Interview Ready)
              </label>
              <textarea
                rows={3}
                value={englishDef}
                onChange={(e) => setEnglishDef(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-sm focus:outline-none"
              />
            </div>
            <button
              onClick={() =>
                pushToast(
                  "Lesson draft saved (preview)",
                  "Connect Supabase to persist Markdown updates to lesson_content.",
                  "success"
                )
              }
              className="cv-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-xs"
            >
              <Save className="h-3.5 w-3.5" /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
