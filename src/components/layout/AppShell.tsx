"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Target,
  Terminal,
  Swords,
  Trophy,
  Award,
  BookMarked,
  Bot,
  FolderGit2,
  User,
  Settings,
  ShieldCheck,
  Search,
  Flame,
  Zap,
  Sun,
  Moon,
  Menu,
  X,
  PanelRightClose,
  PanelRightOpen,
  LogOut,
  LogIn,
  Clapperboard,
  Briefcase,
  Compass,
  Gamepad2,
} from "lucide-react";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { BrandLogo, ProgressBar } from "@/components/ui/primitives";
import { SearchModal } from "@/components/layout/SearchModal";
import { cn, getLevelInfo } from "@/lib/utils";
import { LESSONS } from "@/data/lessons";
import { TEACHING_LOCALES, type SupportedTeachingLocale } from "@/lib/locales";
import { getUIStrings } from "@/lib/i18n";

const NAV_ITEMS = [
  { href: "/dashboard", key: "dashboard" as const, icon: LayoutDashboard },
  { href: "/paths", key: "paths" as const, icon: Briefcase },
  { href: "/certifications", key: "certifications" as const, icon: Award },
  { href: "/learn", key: "learn" as const, icon: Map },
  { href: "/examples", key: "examples" as const, icon: Compass },
  { href: "/explore", key: "explore" as const, icon: Compass },
  { href: "/arcade", key: "arcade" as const, icon: Gamepad2 },
  { href: "/mistakes", key: "mistakes" as const, icon: ShieldCheck },
  { href: "/reels", key: "reels" as const, icon: Clapperboard },
  { href: "/practice", key: "practice" as const, icon: Target },
  { href: "/interviews", key: "interviews" as const, icon: Briefcase },
  { href: "/playground", key: "playground" as const, icon: Terminal },
  { href: "/challenges", key: "challenges" as const, icon: Swords },
  { href: "/revision", key: "revision" as const, icon: BookMarked },
  { href: "/ai-tutor", key: "aiTutor" as const, icon: Bot },
  { href: "/projects", key: "projects" as const, icon: FolderGit2 },
  { href: "/leaderboard", key: "leaderboard" as const, icon: Trophy },
  { href: "/achievements", key: "achievements" as const, icon: Award },
];

const SECONDARY_ITEMS = [
  { href: "/portfolio", key: "portfolio" as const, icon: Award },
  { href: "/teacher", key: "teacher" as const, icon: ShieldCheck },
  { href: "/profile", key: "profile" as const, icon: User },
  { href: "/settings", key: "settings" as const, icon: Settings },
  { href: "/admin", key: "admin" as const, icon: ShieldCheck },
];

const MOBILE_TABS = [
  { href: "/dashboard", key: "home" as const, icon: LayoutDashboard },
  { href: "/learn", key: "learn" as const, icon: Map },
  { href: "/reels", key: "reels" as const, icon: Clapperboard },
  { href: "/playground", key: "code" as const, icon: Terminal },
  { href: "/ai-tutor", key: "tutor" as const, icon: Bot },
];

export function AppShell({
  children,
  showRightPanel = true,
}: {
  children: React.ReactNode;
  showRightPanel?: boolean;
}) {
  const pathname = usePathname();
  const { user, progress, setSearchOpen, updateSettings, logout, loginDemo } = useCodeVerse();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getUIStrings(progress.settings.language);

  const levelInfo = getLevelInfo(progress.xp);
  const completedCount = progress.completedLessonIds.length;
  const totalLessons = LESSONS.length;
  const nextLesson = LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ?? LESSONS[0];
  const dailyPercent = Math.min(
    100,
    Math.round((progress.streak.dailyXpToday / Math.max(1, progress.settings.dailyGoalXp)) * 100)
  );

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="cv-ambient flex min-h-screen w-full overflow-x-hidden bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 backdrop-blur-md lg:flex">
        <div className="flex h-16 items-center px-5">
          <Link href="/" className="focus:outline-none">
            <BrandLogo />
          </Link>
        </div>

        <nav className="cv-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-3" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent-text)] ring-1 ring-[var(--accent)]/30"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                )}
              >
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-[var(--accent-text)]" : "")} />
                <span className="truncate">{t.nav[item.key]}</span>
              </Link>
            );
          })}

          <div className="my-3 border-t border-[var(--border-subtle)] pt-3">
            {SECONDARY_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-[var(--sage)]/60 text-[var(--accent-text)] ring-1 ring-[var(--border-strong)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t.nav[item.key]}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User footer */}
        <div className="border-t border-[var(--border-subtle)] p-3">
          {user ? (
            <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-surface)] p-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-xs font-bold text-white">
                  {user.avatarInitials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--text-primary)]">{user.name}</p>
                  <p className="truncate text-[10px] text-[var(--text-muted)]">
                    Lv.{levelInfo.level} {levelInfo.title}
                  </p>
                </div>
              </div>
              <button
                onClick={logout}
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--status-err)]"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => loginDemo("student")}
              className="cv-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-xs"
            >
              <LogIn className="h-3.5 w-3.5" />
              Start Demo Session
            </button>
          )}
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation */}
        <header className="cv-glass-bar sticky top-0 z-40 flex h-16 items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 sm:gap-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden">
              <Link href="/dashboard">
                <BrandLogo compact />
              </Link>
            </div>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:w-64 md:w-80"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden truncate sm:inline">Search lessons, DSA, AI, notes...</span>
              <span className="sm:hidden">Search</span>
              <kbd className="ml-auto hidden rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono-code text-[10px] md:inline">
                ⌘K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <select
              value={progress.settings.language ?? "en"}
              onChange={(e) =>
                updateSettings({ language: e.target.value as SupportedTeachingLocale })
              }
              aria-label="Content language"
              title="Switch explanation language (UI stays English)"
              className="max-w-[82px] truncate rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-1.5 font-mono-code text-[11px] font-semibold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none sm:max-w-none sm:px-2"
            >
              {TEACHING_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code}>
                  {loc.code.toUpperCase()} · {loc.nativeName}
                  {loc.status === "planned" ? " (EN+)" : ""}
                </option>
              ))}
            </select>
            <div
              className="hidden items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-[var(--status-warn)] sm:flex"
              title="Current learning streak"
            >
              <Flame className="h-3.5 w-3.5" />
              <span>{progress.streak.current}d</span>
            </div>
            <div
              className="flex items-center gap-1.5 rounded-full border border-[var(--text-primary)]/20 bg-[var(--sage)] px-2.5 py-1 text-xs font-semibold text-[var(--sage-ink)]"
              title="Total XP"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>{progress.xp} XP</span>
            </div>
            <button
              onClick={() =>
                updateSettings({
                  theme: progress.settings.theme === "dark" ? "light" : "dark",
                })
              }
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Toggle theme"
              title="Toggle dark/light theme"
            >
              {progress.settings.theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            {showRightPanel && (
              <button
                onClick={() => updateSettings({ rightPanelOpen: !progress.settings.rightPanelOpen })}
                className="hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] xl:flex"
                aria-label="Toggle progress panel"
                title="Toggle progress panel"
              >
                {progress.settings.rightPanelOpen ? (
                  <PanelRightClose className="h-4 w-4" />
                ) : (
                  <PanelRightOpen className="h-4 w-4" />
                )}
              </button>
            )}
          </div>
        </header>

        {/* Main Content + Optional Right Panel */}
        <div className="flex flex-1">
          <main className="min-w-0 flex-1 px-4 pt-6 pb-24 sm:px-6 lg:pb-10">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>

          {showRightPanel && progress.settings.rightPanelOpen && (
            <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 flex-col gap-4 overflow-y-auto border-l border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4 xl:flex">
              {/* Level card */}
              <div className="cv-card p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--text-muted)]">Current Level</span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                    Lv. {levelInfo.level}
                  </span>
                </div>
                <p className="mt-1 text-lg font-bold text-[var(--text-primary)]">{levelInfo.title}</p>
                <ProgressBar value={levelInfo.progressPercent} className="mt-3" />
                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                  {levelInfo.nextTitle
                    ? `${Math.max(0, levelInfo.maxXp - progress.xp)} XP to ${levelInfo.nextTitle}`
                    : "Max level reached!"}
                </p>
              </div>

              {/* Daily Goal */}
              <div className="cv-card p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--text-muted)]">Daily XP Goal</span>
                  <span className="text-xs font-semibold text-[var(--accent-text)]">
                    {progress.streak.dailyXpToday} / {progress.settings.dailyGoalXp}
                  </span>
                </div>
                <ProgressBar value={dailyPercent} className="mt-2.5" />
                <p className="mt-2 text-[11px] text-[var(--text-muted)]">
                  {dailyPercent >= 100
                    ? "Daily mission completed! Keep going."
                    : "Complete a lesson or quiz to protect your streak."}
                </p>
              </div>

              {/* Quick Continue */}
              {nextLesson && (
                <div className="cv-card p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                    Up Next
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {nextLesson.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {completedCount}/{totalLessons} core lessons done · +{nextLesson.xpReward} XP
                  </p>
                  <Link
                    href={`/lesson/${nextLesson.id}`}
                    className="cv-btn-primary mt-3 block w-full py-2 text-center text-xs"
                  >
                    Continue Lesson
                  </Link>
                </div>
              )}

              {/* Quick Stats */}
              <div className="cv-card p-4">
                <p className="text-xs font-semibold text-[var(--text-primary)]">Quick Milestones</p>
                <div className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                  <div className="flex justify-between">
                    <span>Lessons completed</span>
                    <span className="font-semibold text-[var(--text-primary)]">{completedCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Badges unlocked</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {progress.unlockedAchievementIds.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bookmarked notes</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {progress.bookmarkedNoteIds.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Longest streak</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {progress.streak.longest} days
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="flex h-full w-72 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4">
              <BrandLogo />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-[var(--text-muted)]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="cv-scrollbar flex-1 space-y-1 overflow-y-auto">
              {[...NAV_ITEMS, ...SECONDARY_ITEMS].map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent-text)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{t.nav[item.key]}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav
        className="fixed right-0 bottom-0 left-0 z-40 flex items-center justify-around border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 px-2 py-2 backdrop-blur-md lg:hidden"
        aria-label="Mobile quick navigation"
      >
        {MOBILE_TABS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[10px] font-medium",
                active ? "text-[var(--accent-text)]" : "text-[var(--text-muted)]"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{t.mobile[item.key]}</span>
            </Link>
          );
        })}
      </nav>

      <SearchModal />
    </div>
  );
}
