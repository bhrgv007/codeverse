"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { WORLDS } from "@/data/worlds";
import { LESSONS } from "@/data/lessons";
import { QUIZ_QUESTIONS } from "@/data/quizzes";
import { PROJECTS } from "@/data/projects";
import { ShieldCheck, BookOpen, Layers, HelpCircle, Users, ArrowRight } from "lucide-react";

export default function AdminOverviewPage() {
  const { user, loginDemo } = useCodeVerse();
  const isAdmin = user?.role === "admin";

  return (
    <AppShell showRightPanel={false}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="violet" className="mb-2">
              <ShieldCheck className="h-3 w-3" /> Administrator Portal
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Admin Content Management</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Manage worlds, courses, Markdown Telugu lessons, audio metadata, question banks, and learners.
            </p>
          </div>
          {!isAdmin && (
            <button
              onClick={() => loginDemo("admin")}
              className="cv-btn-primary px-4 py-2 text-xs"
            >
              Switch to Demo Admin Role
            </button>
          )}
        </div>

        {!isAdmin && (
          <div className="cv-card border-amber-500/30 bg-amber-500/10 p-4 text-xs text-[var(--status-warn)]">
            <strong>Security Notice:</strong> Production admin access is enforced via Supabase Row Level Security (`public.is_admin()`). In local preview mode, click &ldquo;Switch to Demo Admin Role&rdquo; to inspect the CMS workflows.
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="cv-card p-5">
            <Layers className="h-4 w-4 text-[var(--accent-text)]" />
            <p className="mt-2 text-2xl font-bold">{WORLDS.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Learning Worlds</p>
          </div>
          <div className="cv-card p-5">
            <BookOpen className="h-4 w-4 text-[var(--accent-text)]" />
            <p className="mt-2 text-2xl font-bold">{LESSONS.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Published Lessons</p>
          </div>
          <div className="cv-card p-5">
            <HelpCircle className="h-4 w-4 text-amber-400" />
            <p className="mt-2 text-2xl font-bold">{QUIZ_QUESTIONS.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Question Bank</p>
          </div>
          <div className="cv-card p-5">
            <Users className="h-4 w-4 text-[var(--status-ok)]" />
            <p className="mt-2 text-2xl font-bold">{PROJECTS.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Guided Projects</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { href: "/admin/courses", title: "Manage Worlds & Courses", desc: "Create worlds, edit syllabus topics, and publish/unpublish tracks." },
            { href: "/admin/lessons", title: "Markdown Lesson Editor", desc: "Edit Telugu explanations, English definitions, code examples, and audio metadata." },
            { href: "/admin/questions", title: "Question Bank Manager", desc: "Maintain MCQ, output prediction, find-the-bug, and coding questions." },
            { href: "/admin/users", title: "Learners & Progress", desc: "Inspect active learners, XP totals, streaks, and role assignments." },
          ].map((card) => (
            <Link key={card.href} href={card.href} className="cv-card group p-6 hover:border-[var(--border-strong)]">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold group-hover:text-[var(--accent-hover)]">{card.title}</h2>
                <ArrowRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-hover)]" />
              </div>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">{card.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
