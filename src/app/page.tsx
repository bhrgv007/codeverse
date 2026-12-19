"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Headphones,
  Bot,
  Terminal,
  Sparkles,
  BookOpen,
  Trophy,
  CheckCircle2,
  Play,
  Layers,
  Code2,
} from "lucide-react";
import { PublicNavbar, PublicFooter } from "@/components/layout/PublicChrome";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { WORLDS } from "@/data/worlds";

export default function HomePage() {
  const coreWorlds = WORLDS.filter((w) => w.category === "core");

  return (
    <div className="cv-ambient min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Badge variant="violet" className="mb-5 px-3 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Telugu-First CS, Python & AI Engineering Platform
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Learn in <span className="cv-gradient-text">Telugu</span>.
              <br />
              Think in Code.
              <br />
              Build in <span className="text-cyan-300">English</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              CodeVerse takes complete beginners from <strong>zero programming knowledge</strong> to{" "}
              <strong>Python Developer, Software Engineer, and AI/ML Engineer</strong> — with 80% natural
              conversational Telugu explanations, 20% English technical terms, interactive coding, audio narration,
              and gamified missions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/dashboard"
                className="cv-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base"
              >
                Start Learning Free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/lesson/l-fund-4"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
              >
                <Play className="h-4 w-4 text-cyan-400" />
                Try a Telugu Lesson
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> 10 Core Worlds + 8 Advanced Tracks
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Interview-Ready English Definitions
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Browser Python Sandbox
              </span>
            </div>
          </motion.div>

          {/* Live Bilingual Lesson Card Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="cv-card-glass overflow-hidden shadow-2xl shadow-violet-950/40">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-medium text-[var(--text-muted)]">
                    Lesson Preview · Variables
                  </span>
                </div>
                <Badge variant="cyan">80% TE / 20% EN</Badge>
              </div>
              <div className="space-y-4 p-5">
                <div className="rounded-xl border border-violet-500/25 bg-violet-500/10 p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-violet-300 uppercase">
                    Telugu Explanation
                  </p>
                  <p className="font-telugu mt-1.5 text-sm text-[var(--text-primary)]">
                    &ldquo;Variable అంటే ఒక value ని store చేసుకునే container లాంటిది. మనం ఒక box లో వస్తువు పెట్టినట్టే,
                    programming లో variable లో data store చేస్తాం.&rdquo;
                  </p>
                </div>
                <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-3.5">
                  <p className="text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                    English Interview Definition
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    &ldquo;A variable is a named storage location used to hold a value in memory.&rdquo;
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[#070b14] p-4 font-mono-code text-xs leading-relaxed text-slate-200">
                  <div>
                    <span className="text-sky-300">student_name</span> ={" "}
                    <span className="text-emerald-300">&quot;Ananya&quot;</span>
                  </div>
                  <div>
                    <span className="text-sky-300">xp</span> = <span className="text-amber-300">150</span>
                  </div>
                  <div>
                    <span className="text-violet-300">print</span>(
                    <span className="text-emerald-300">f&quot;&#123;student_name&#125; earned &#123;xp&#125; XP!&quot;</span>)
                  </div>
                  <div className="mt-2 border-t border-slate-800 pt-2 text-cyan-300">
                    &gt; Ananya earned 150 XP!
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <Badge variant="cyan" className="mb-3">Why CodeVerse</Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Built for genuine understanding, not memorizing syntax
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: "Strict Language Separation",
              desc: "English UI, menus & technical terms. Natural conversational Telugu explanations with English interview definitions.",
              color: "text-violet-400",
            },
            {
              icon: Headphones,
              title: "Telugu Audio Teaching",
              desc: "Play/pause, replay, 0.75x–1.5x speed, paragraph highlighting, transcript sync, and honest text-only fallback.",
              color: "text-cyan-400",
            },
            {
              icon: Terminal,
              title: "Interactive Python Playground",
              desc: "Line numbers, syntax highlighting, input panel, instant browser sandbox execution, and external sandbox ready.",
              color: "text-emerald-400",
            },
            {
              icon: Bot,
              title: "AI Telugu Teacher",
              desc: "Ask doubts in plain English or Telugu, get line-by-line code walkthroughs, hints, and mock interview rounds.",
              color: "text-blue-400",
            },
            {
              icon: Trophy,
              title: "Gamified Progression",
              desc: "Earn XP for mastery, maintain streaks, unlock 9+ badges, defeat timed Boss Battles, and climb weekly leaderboards.",
              color: "text-amber-400",
            },
            {
              icon: Layers,
              title: "Revision & Projects",
              desc: "2-minute memory notes, spaced-repetition flashcards, bookmarks, downloadable sheets, and 8+ hands-on projects.",
              color: "text-fuchsia-400",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="cv-card p-6 hover:border-[var(--border-strong)]">
                <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 ${feat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10 Worlds Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="violet" className="mb-3">Complete Roadmap</Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              10 Core Learning Worlds
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              From hardware & binary basics to Python, OOP, DSA, SQL, Web/Backend, Software Engineering, Math for AI, ML, and Generative AI Agents.
            </p>
          </div>
          <Link href="/curriculum" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
            Explore full curriculum <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreWorlds.map((world) => (
            <Link
              key={world.id}
              href={`/learn/${world.slug}`}
              className={`cv-card group relative overflow-hidden bg-gradient-to-br ${world.gradient} p-5 hover:border-[var(--border-strong)]`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono-code text-xs font-semibold text-[var(--text-muted)]">
                  WORLD {String(world.order).padStart(2, "0")}
                </span>
                <DifficultyBadge level={world.difficulty} />
              </div>
              <h3 className="mt-3 text-base font-bold text-[var(--text-primary)] group-hover:text-cyan-300">
                {world.shortTitle}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {world.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>{world.topics.length} topics · {world.estimatedHours}h</span>
                <span className="font-semibold text-violet-300">+{world.xpReward} XP</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="cv-card overflow-hidden bg-gradient-to-r from-violet-600/20 via-blue-600/15 to-cyan-500/20 p-8 text-center sm:p-12">
          <Code2 className="mx-auto mb-4 h-10 w-10 text-cyan-300" />
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to start your coding journey in Telugu?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
            Jump straight into the interactive dashboard, run Python code in your browser, and complete your first Telugu lesson today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard" className="cv-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm">
              Open Learning Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold hover:bg-[var(--bg-surface-hover)]"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
