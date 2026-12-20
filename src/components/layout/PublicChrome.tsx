"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/primitives";
import { ArrowRight, Sun, Moon } from "lucide-react";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";

export function PublicNavbar() {
  const { user, progress, updateSettings } = useCodeVerse();
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/">
          <BrandLogo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-[var(--text-secondary)] md:flex">
          <Link href="/features" className="hover:text-[var(--text-primary)]">
            Features
          </Link>
          <Link href="/curriculum" className="hover:text-[var(--text-primary)]">
            Curriculum
          </Link>
          <Link href="/playground" className="hover:text-[var(--text-primary)]">
            Playground
          </Link>
          <Link href="/ai-tutor" className="hover:text-[var(--text-primary)]">
            AI Tutor
          </Link>
        </nav>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() =>
              updateSettings({
                theme: progress.settings.theme === "dark" ? "light" : "dark",
              })
            }
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            aria-label="Toggle theme"
          >
            {progress.settings.theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {user ? (
            <Link href="/dashboard" className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm">
              Dashboard <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:inline-block"
              >
                Log in
              </Link>
              <Link href="/dashboard" className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm">
                Start Free <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <BrandLogo />
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Learn Visually. Think in Code. Build AI — English, Telugu, Hindi, Tamil, Kannada &amp; Malayalam.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-xs text-[var(--text-secondary)]">
          <Link href="/curriculum" className="hover:text-[var(--text-primary)]">Curriculum</Link>
          <Link href="/certifications" className="hover:text-[var(--text-primary)]">Certifications</Link>
          <Link href="/arcade" className="hover:text-[var(--text-primary)]">Arcade</Link>
          <Link href="/playground" className="hover:text-[var(--text-primary)]">Playground</Link>
          <Link href="/revision" className="hover:text-[var(--text-primary)]">Revision Center</Link>
          <Link href="/projects" className="hover:text-[var(--text-primary)]">Projects</Link>
        </div>
      </div>
    </footer>
  );
}
