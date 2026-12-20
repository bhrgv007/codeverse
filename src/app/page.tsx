"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  Bot,
  Terminal,
  Clapperboard,
  BookMarked,
  Trophy,
  Play,
  Check,
  Volume2,
  Loader2,
} from "lucide-react";
import { PublicNavbar, PublicFooter } from "@/components/layout/PublicChrome";
import { WORLDS } from "@/data/worlds";
import { DifficultyBadge } from "@/components/ui/primitives";
import { TEACHING_LOCALES, type SupportedTeachingLocale } from "@/lib/locales";

const SAMPLES: Record<SupportedTeachingLocale, string> = {
  en: "A variable is like a labeled jar in your kitchen. Stick 'Sugar' on the jar to store sugar—in code, a variable holds a value in memory so you can reuse or update it anytime.",
  te: "Variable అంటే ఒక value ని store చేసుకునే labeled container లాంటిది. Kitchen లో 'Sugar' అని label ఉన్న jar లో sugar పెట్టినట్టే, programming లో variable లో data store చేస్తాం.",
  hi: "Variable बिल्कुल kitchen के एक labeled jar जैसा है। जैसे 'Sugar' लिखे jar में चीनी रखते हैं, वैसे ही code में variable एक value को memory में safe रखता है।",
  ta: "Variable என்பது kitchen-இல் இருக்கும் label ஒட்டிய jar போல. 'Sugar' என்று எழுதிய jar-இல் சர்க்கரை வைப்பது போல், code-இல் variable value-ஐ memory-இல் சேமிக்கும்.",
  kn: "Variable ಅಂದರೆ kitchen ನಲ್ಲಿರುವ label ಇರುವ jar ತರ. 'Sugar' ಅಂತ ಬರೆದಿರುವ jar ನಲ್ಲಿ ಸಕ್ಕರೆ ಇಟ್ಟ ಹಾಗೆ, code ನಲ್ಲಿ variable ಒಂದು value ಅನ್ನು memory ನಲ್ಲಿ store ಮಾಡುತ್ತೆ.",
  ml: "Variable എന്നത് kitchen-ൽ label ഒട്ടിച്ച ഒരു jar പോലെയാണ്. 'Sugar' എന്ന് എഴുതിയ jar-ൽ പഞ്ചസാര വയ്ക്കുന്നത് പോലെ, code-ൽ variable ഒരു value memory-ൽ സൂക്ഷിക്കുന്നു.",
};

export default function HomePage() {
  const coreWorlds = WORLDS.filter((w) => w.category === "core");
  const [sampleLang, setSampleLang] = useState<SupportedTeachingLocale>("en");
  const [speaking, setSpeaking] = useState(false);

  const activeLocale = TEACHING_LOCALES.find((l) => l.code === sampleLang) ?? TEACHING_LOCALES[0];
  const sampleText = SAMPLES[sampleLang];

  const playSample = async () => {
    if (speaking) return;
    setSpeaking(true);
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: sampleText,
          voice: activeLocale.edgeVoiceFemale,
          speed: 1,
        }),
      });
      if (res.ok && res.headers.get("content-type")?.includes("audio/")) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.onended = () => {
          URL.revokeObjectURL(url);
          setSpeaking(false);
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          setSpeaking(false);
        };
        await audio.play();
        return;
      }
    } catch {
      // fall through
    }
    setSpeaking(false);
  };

  return (
    <div className="cv-ambient min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <PublicNavbar />

      {/* Editorial Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h1 className="cv-spring-in text-4xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]">
              English-First UI.
              <br />
              Native <span className="text-[var(--accent-text)]">Explanations</span>.
              <br />
              Built to Ship.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              CodeVerse is a visual Computer Science, Python, DSA, System Design, and Agentic AI
              fieldbook. Switch explanations between English, full conversational Telugu (with audio),
              and dynamic Indian languages — backed by 23 worlds, 10 career paths, 34 real-world
              blueprints, interactive simulators, and a retro learning arcade.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="cv-btn-primary cv-press inline-flex items-center gap-2 px-5 py-3 text-sm"
              >
                Start learning free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/arcade"
                className="cv-press inline-flex items-center gap-2 rounded-[10px] border border-[var(--text-primary)] bg-[var(--accent-soft)] px-5 py-3 text-sm font-semibold text-[var(--accent-text)] transition hover:brightness-95"
              >
                Play ByteRunner Arcade
              </Link>
              <Link
                href="/paths"
                className="cv-press inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
              >
                10 Career Paths
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" /> 23 Worlds · 50+ Interactive Lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" /> 10 Career Paths · 34 Blueprints
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" /> Live Rust Core + Multi-Language
              </span>
            </div>
          </div>

          {/* Interactive Lesson Specimen */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-2xl shadow-black/40">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-5 py-3">
                <div className="flex flex-wrap items-center gap-1">
                  {TEACHING_LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => setSampleLang(loc.code)}
                      className={`rounded-md px-2 py-0.5 font-mono-code text-[10px] font-bold transition ${
                        sampleLang === loc.code
                          ? "bg-[var(--accent)] text-white"
                          : "bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {loc.code.toUpperCase()}
                    </button>
                  ))}
                </div>
                <button
                  onClick={playSample}
                  disabled={speaking}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)] disabled:opacity-60"
                >
                  {speaking ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Volume2 className="h-3 w-3 text-[var(--status-ok)]" />
                  )}
                  {speaking ? "Playing..." : `Listen (${activeLocale.name})`}
                </button>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <p className={`text-[15px] leading-relaxed text-[var(--text-primary)] ${sampleLang === "te" ? "font-telugu" : ""}`}>
                    &ldquo;{sampleText}&rdquo;
                  </p>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Interview definition (English)
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    A variable is a named storage location used to hold a value in memory.
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#07090e]">
                  <pre className="p-4 font-mono-code text-xs leading-6 text-slate-200">
                    <code>{`student_name = "Ananya"
xp = 150
print(f"{student_name} earned {xp} XP")`}</code>
                  </pre>
                  <div className="flex items-center justify-between border-t border-white/5 px-4 py-2 font-mono-code text-[11px] text-[var(--status-ok)]">
                    <span>&gt; Ananya earned 150 XP</span>
                    <Link
                      href="/lesson/l-fund-4"
                      className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Play className="h-3 w-3" /> Open lesson
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities — Hairline Index Layout (No generic icon-box grid) */}
      <section className="mx-auto max-w-6xl border-t border-[var(--border-subtle)] px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-xl">
          <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
            How CodeVerse teaches differently
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Every feature reinforces real engineering fluency — never translating keywords or hiding errors.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          {[
            {
              icon: Clapperboard,
              title: "60-Second Multilingual Concept Reels",
              desc: "Scroll through punchy micro-lessons in 6 native languages: Hook, famous real-world story analogy, 3-line code snippet, and interview one-liner.",
            },
            {
              icon: Headphones,
              title: "Neural Reel-Style Audio Narration",
              desc: "Powered by Microsoft Edge TTS (`te-IN-ShrutiNeural` & `MohanNeural`) with 0.75x–1.5x speed, live paragraph highlighting, and text-only fallback.",
            },
            {
              icon: Terminal,
              title: "Interactive Python Playground",
              desc: "Write and run Python right inside your browser sandbox with line numbers, stdin/stdout, and instant output verification.",
            },
            {
              icon: Bot,
              title: "Multilingual AI Teacher",
              desc: "Ask doubts in English, Telugu, Hindi, Tamil, Kannada, or Malayalam — get line-by-line code walkthroughs, hints before answers, and mock interview practice.",
            },
            {
              icon: BookMarked,
              title: "2-Minute Revision Center",
              desc: "Memory notes, bookmarks, spaced-repetition flashcards, and downloadable Markdown revision sheets for quick exam prep.",
            },
            {
              icon: Trophy,
              title: "Mastery-Driven Gamification",
              desc: "XP, 9 levels (Beginner to Master), streaks, 9 badges, timed Boss Battles, and privacy-controlled leaderboards.",
            },
          ].map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.title}
                className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="flex items-center gap-3 sm:col-span-5">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">{row.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-7">
                  {row.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curriculum Syllabus Index */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
              10 Core Learning Worlds
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              A clear path from computer basics to production AI Engineering, plus 13 advanced &amp; Big Tech teardown worlds.
            </p>
          </div>
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] hover:underline"
          >
            View full syllabus <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <div className="divide-y divide-[var(--border-subtle)]">
            {coreWorlds.map((world) => (
              <Link
                key={world.id}
                href={`/learn/${world.slug}`}
                className="group flex flex-col justify-between gap-3 px-5 py-4 transition hover:bg-[var(--bg-surface-hover)] sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <span className="tabular-nums font-mono-code text-xs text-[var(--text-muted)]">
                    {String(world.order).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                      {world.shortTitle}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-secondary)]">
                      {world.description}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4 pl-8 text-xs sm:pl-0">
                  <span className="tabular-nums text-[var(--text-muted)]">
                    {world.topics.length} topics · {world.estimatedHours}h
                  </span>
                  <DifficultyBadge level={world.difficulty} />
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em] sm:text-2xl">
              Start your first interactive lesson today
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-[var(--text-secondary)]">
              No setup required. Explore the dashboard, watch 60-second Concept Reels, and run Python right in your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard" className="cv-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">
              Open dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/signup"
              className="rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--bg-surface-hover)]"
            >
              Create account
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
