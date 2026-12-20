import React from "react";
import Link from "next/link";
import { PublicNavbar, PublicFooter } from "@/components/layout/PublicChrome";
import { Badge } from "@/components/ui/primitives";
import {
  Headphones,
  Bot,
  Terminal,
  Trophy,
  BookMarked,
  FolderGit2,
  ShieldCheck,
  Languages,
  ArrowRight,
} from "lucide-react";

const FEATURE_BLOCKS = [
  {
    icon: Languages,
    title: "Strict Language Separation",
    desc: "Every button, dashboard metric, and technical term stays in crisp English to prepare you for real engineering teams. Every explanation uses natural conversational Telugu (~80% TE / 20% EN) paired with English interview definitions.",
    tag: "Core Philosophy",
  },
  {
    icon: Headphones,
    title: "Telugu Audio Teaching Engine",
    desc: "Built on a swappable TTS provider abstraction. Supports Play/Pause, Replay, 0.75x–1.5x speed, synchronized paragraph highlighting, transcript reading, and honest fallback to text-only mode when audio is unavailable.",
    tag: "Audio First",
  },
  {
    icon: Terminal,
    title: "Secure Browser Python Playground",
    desc: "Write and test Python code with line numbers, syntax highlighting, custom input, and clear output/error panels. Arbitrary user code is never executed on the Next.js server; production uses an external sandbox API.",
    tag: "Zero Server Risk",
  },
  {
    icon: Bot,
    title: "AI Telugu Teacher",
    desc: "Powered by server-side open-source LLM routes (Ollama / vLLM / OpenRouter open-weight models) with rate limiting. Explains code line-by-line, gives hints before revealing answers, runs mock interviews, and falls back honestly to a built-in zero-AI bilingual engine.",
    tag: "AI Mentorship",
  },
  {
    icon: Trophy,
    title: "Quality-Driven Gamification",
    desc: "XP, 9-tier Level ladder (Beginner to Master), daily & longest streaks, 9 unlockable badges, timed Boss Battles, and privacy-respecting leaderboards rewarding real comprehension.",
    tag: "Motivation",
  },
  {
    icon: BookMarked,
    title: "2-Minute Revision Center",
    desc: "Bookmark notes, search concepts, review spaced-repetition flashcards, mark topics understood, and download clean Markdown revision sheets for exam & interview prep.",
    tag: "Retention",
  },
  {
    icon: FolderGit2,
    title: "Project-Based Learning",
    desc: "Build Beginner (Calculator, Expense Tracker), Intermediate (OOP Student System, FastAPI REST API), and Advanced (RAG Telugu Chatbot, AI Agent) projects with step-by-step Telugu guides.",
    tag: "Portfolio Ready",
  },
  {
    icon: ShieldCheck,
    title: "Admin CMS & Supabase RLS",
    desc: "Relational PostgreSQL schema with 27 entities, UUID primary keys, foreign keys, indexes, Row Level Security policies, and role-protected admin tools to manage courses, lessons, questions, and users.",
    tag: "Production Architecture",
  },
];

export default function FeaturesPage() {
  return (
    <div className="cv-ambient min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <PublicNavbar />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge variant="violet" className="mb-4">Platform Capabilities</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Everything you need to go from <span className="cv-gradient-text">zero to AI Engineer</span>
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            CodeVerse combines Duolingo-style motivation, Linear-grade visual craft, and deep Computer Science mentorship designed specifically for Telugu-speaking learners.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {FEATURE_BLOCKS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="cv-card p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant="cyan">{item.tag}</Badge>
                </div>
                <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Link href="/dashboard" className="cv-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm">
            Launch Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/curriculum"
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold hover:bg-[var(--bg-surface-hover)]"
          >
            View All 18 Worlds
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
