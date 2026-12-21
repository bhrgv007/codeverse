"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { UserProfile, UserProgressState, UserSettings } from "@/types/codeverse";
import { ACHIEVEMENTS } from "@/data/gamification";
import { LESSONS } from "@/data/lessons";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

const STORAGE_KEY_PROGRESS = "codeverse_progress_v1";
const STORAGE_KEY_USER = "codeverse_user_v1";

interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "info" | "warning";
}

const DEFAULT_SETTINGS: UserSettings = {
  theme: "light",
  language: "en",
  preferredTeluguVoice: "te-IN-ShrutiNeural",
  playbackSpeed: 1,
  dailyGoalXp: 100,
  notificationsEnabled: true,
  learningReminders: true,
  reminderTime: "19:30",
  leaderboardVisibility: "public",
  rightPanelOpen: true,
  lowDataMode: false,
  dyslexiaFont: false,
  highContrast: false,
  festivalTheme: "none",
};

function createDefaultWeeklyHistory() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day, idx) => ({
    day,
    xp: idx === 6 ? 50 : [40, 75, 55, 90, 60, 110][idx] ?? 0,
    minutes: idx === 6 ? 12 : [15, 25, 18, 30, 20, 35][idx] ?? 0,
  }));
}

const DEFAULT_PROGRESS: UserProgressState = {
  xp: 0,
  streak: {
    current: 0,
    longest: 0,
    lastActiveDate: null,
    dailyXpToday: 0,
    weeklyHistory: createDefaultWeeklyHistory(),
  },
  completedLessonIds: [],
  bookmarkedLessonIds: [],
  bookmarkedNoteIds: [],
  understoodNoteIds: [],
  completedProjectIds: [],
  completedBossBattleIds: [],
  solvedChallengeIds: [],
  unlockedAchievementIds: [],
  quizAttempts: [],
  flashcardReviews: {},
  audioPositions: {},
  recentActivity: [],
  settings: DEFAULT_SETTINGS,
  dailyMissionCompleted: false,
};

interface CodeVerseContextValue {
  user: UserProfile | null;
  progress: UserProgressState;
  hydrated: boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  loginDemo: (role?: "student" | "admin", name?: string, email?: string) => void;
  loginSupabase: (id: string, name: string, email: string, role?: "student" | "admin") => void;
  logout: () => void;
  completeLesson: (lessonId: string, xpReward: number, title: string) => void;
  toggleBookmarkLesson: (lessonId: string) => void;
  toggleBookmarkNote: (noteId: string) => void;
  toggleUnderstoodNote: (noteId: string) => void;
  recordQuizAttempt: (questionId: string, topic: string, correct: boolean, xp: number) => void;
  markChallengeSolved: (challengeId: string, xp: number, title: string) => void;
  completeProject: (projectId: string, xp: number, title: string) => void;
  completeBossBattle: (battleId: string, xp: number, title: string) => void;
  reviewFlashcard: (cardId: string, quality: "again" | "good" | "easy") => void;
  saveAudioPosition: (lessonId: string, seconds: number) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  resetProgress: () => void;
  pushToast: (title: string, description?: string, variant?: ToastItem["variant"]) => void;
  awardXp: (amount: number, label: string) => void;
}

const CodeVerseContext = createContext<CodeVerseContextValue | null>(null);

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function CodeVerseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [progress, setProgress] = useState<UserProgressState>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastItem["variant"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  // Hydrate from localStorage & register offline service worker
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    try {
      const savedUser = localStorage.getItem(STORAGE_KEY_USER);
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedProgress = localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress) as Partial<UserProgressState>;
        setProgress({
          ...DEFAULT_PROGRESS,
          ...parsed,
          streak: { ...DEFAULT_PROGRESS.streak, ...(parsed.streak ?? {}) },
          settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
        });
      }
    } catch {
      // ignore corrupted local storage
    }
    setHydrated(true);
  }, []);

  // Persist user
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY_USER);
    } catch {
      // ignore
    }
  }, [user, hydrated]);

  // Persist progress & apply theme + accessibility + festival cosmetic settings
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.theme = progress.settings.theme;
    document.documentElement.dataset.lowData = progress.settings.lowDataMode ? "true" : "false";
    document.documentElement.dataset.dyslexia = progress.settings.dyslexiaFont ? "true" : "false";
    document.documentElement.dataset.contrast = progress.settings.highContrast ? "high" : "normal";
    document.documentElement.dataset.festival = progress.settings.festivalTheme ?? "none";
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress, hydrated]);

  // Keyboard shortcut Cmd+K / Ctrl+K for global search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const evaluateAchievements = useCallback((state: UserProgressState): string[] => {
    const unlocked = new Set(state.unlockedAchievementIds);
    const newlyUnlocked: string[] = [];

    const check = (id: string, condition: boolean) => {
      if (condition && !unlocked.has(id)) {
        unlocked.add(id);
        newlyUnlocked.push(id);
      }
    };

    const pythonDone = state.completedLessonIds.filter(
      (id) => LESSONS.find((l) => l.id === id)?.worldSlug === "python"
    ).length;
    const debugWins = state.quizAttempts.filter(
      (a) => a.correct && (a.topic.toLowerCase().includes("debug") || a.questionId.includes("bug"))
    ).length;

    check("first-lesson", state.completedLessonIds.length >= 1);
    check("python-beginner", pythonDone >= 3);
    check("loop-master", state.completedLessonIds.includes("l-py-4"));
    check("function-master", state.completedLessonIds.includes("l-py-5"));
    check(
      "oops-explorer",
      state.completedLessonIds.some((id) => LESSONS.find((l) => l.id === id)?.worldSlug === "oop")
    );
    check(
      "dsa-warrior",
      state.completedLessonIds.some((id) => LESSONS.find((l) => l.id === id)?.worldSlug === "dsa")
    );
    check("debugging-hero", debugWins >= 2);
    check(
      "ai-explorer",
      state.completedLessonIds.some((id) => {
        const w = LESSONS.find((l) => l.id === id)?.worldSlug;
        return w === "ai-ml" || w === "genai" || w === "math-for-ai";
      })
    );
    check("project-builder", state.completedProjectIds.length >= 1);

    return newlyUnlocked;
  }, []);

  const applyActivityAndXp = useCallback(
    (prev: UserProgressState, xpGain: number, label: string): UserProgressState => {
      const today = todayIsoDate();
      let currentStreak = prev.streak.current;
      let dailyXpToday = prev.streak.dailyXpToday;

      if (prev.streak.lastActiveDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        currentStreak = prev.streak.lastActiveDate === yesterday ? currentStreak + 1 : 1;
        dailyXpToday = xpGain;
      } else {
        dailyXpToday += xpGain;
      }

      const longestStreak = Math.max(prev.streak.longest, currentStreak);
      const history = [...prev.streak.weeklyHistory];
      if (history.length > 0) {
        const last = history[history.length - 1];
        history[history.length - 1] = {
          ...last,
          xp: last.xp + xpGain,
          minutes: last.minutes + Math.max(2, Math.round(xpGain / 8)),
        };
      }

      return {
        ...prev,
        xp: prev.xp + xpGain,
        dailyMissionCompleted: dailyXpToday >= prev.settings.dailyGoalXp,
        streak: {
          current: currentStreak,
          longest: longestStreak,
          lastActiveDate: today,
          dailyXpToday,
          weeklyHistory: history,
        },
        recentActivity: [
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            label,
            xp: xpGain,
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivity.slice(0, 19),
        ],
      };
    },
    []
  );

  const awardXp = useCallback(
    (amount: number, label: string) => {
      setProgress((prev) => applyActivityAndXp(prev, amount, label));
      pushToast(`+${amount} XP earned`, label, "success");
    },
    [applyActivityAndXp, pushToast]
  );

  const completeLesson = useCallback(
    (lessonId: string, xpReward: number, title: string) => {
      setProgress((prev) => {
        if (prev.completedLessonIds.includes(lessonId)) return prev;
        let next: UserProgressState = {
          ...prev,
          completedLessonIds: [...prev.completedLessonIds, lessonId],
        };
        next = applyActivityAndXp(next, xpReward, `Completed lesson: ${title}`);
        const newly = evaluateAchievements(next);
        if (newly.length > 0) {
          const bonus = newly.reduce(
            (sum, id) => sum + (ACHIEVEMENTS.find((a) => a.id === id)?.xpBonus ?? 0),
            0
          );
          next = {
            ...next,
            xp: next.xp + bonus,
            unlockedAchievementIds: [...next.unlockedAchievementIds, ...newly],
          };
          const firstBadge = ACHIEVEMENTS.find((a) => a.id === newly[0]);
          if (firstBadge) {
            pushToast(`Badge Unlocked: ${firstBadge.title}`, `+${bonus} bonus XP`, "success");
          }
        }
        pushToast(`Lesson Completed (+${xpReward} XP)`, title, "success");
        return next;
      });
    },
    [applyActivityAndXp, evaluateAchievements, pushToast]
  );

  const toggleBookmarkLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      const bookmarkedLessonIds = exists
        ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
        : [...prev.bookmarkedLessonIds, lessonId];
      pushToast(exists ? "Removed bookmark" : "Lesson bookmarked", undefined, "info");
      return { ...prev, bookmarkedLessonIds };
    });
  }, [pushToast]);

  const toggleBookmarkNote = useCallback((noteId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedNoteIds.includes(noteId);
      const bookmarkedNoteIds = exists
        ? prev.bookmarkedNoteIds.filter((id) => id !== noteId)
        : [...prev.bookmarkedNoteIds, noteId];
      pushToast(exists ? "Removed note bookmark" : "Note bookmarked for revision", undefined, "info");
      return { ...prev, bookmarkedNoteIds };
    });
  }, [pushToast]);

  const toggleUnderstoodNote = useCallback((noteId: string) => {
    setProgress((prev) => {
      const exists = prev.understoodNoteIds.includes(noteId);
      const understoodNoteIds = exists
        ? prev.understoodNoteIds.filter((id) => id !== noteId)
        : [...prev.understoodNoteIds, noteId];
      return { ...prev, understoodNoteIds };
    });
  }, []);

  const recordQuizAttempt = useCallback(
    (questionId: string, topic: string, correct: boolean, xp: number) => {
      setProgress((prev) => {
        const alreadySolvedCorrectly = prev.quizAttempts.some(
          (a) => a.questionId === questionId && a.correct
        );
        let next: UserProgressState = {
          ...prev,
          quizAttempts: [
            { questionId, topic, correct, timestamp: new Date().toISOString() },
            ...prev.quizAttempts.slice(0, 99),
          ],
        };
        if (correct && !alreadySolvedCorrectly) {
          next = applyActivityAndXp(next, xp, `Quiz passed: ${topic}`);
          const newly = evaluateAchievements(next);
          if (newly.length > 0) {
            next = {
              ...next,
              unlockedAchievementIds: [...next.unlockedAchievementIds, ...newly],
            };
          }
          pushToast(`Correct! +${xp} XP`, topic, "success");
        }
        return next;
      });
    },
    [applyActivityAndXp, evaluateAchievements, pushToast]
  );

  const markChallengeSolved = useCallback(
    (challengeId: string, xp: number, title: string) => {
      setProgress((prev) => {
        if (prev.solvedChallengeIds.includes(challengeId)) return prev;
        let next: UserProgressState = {
          ...prev,
          solvedChallengeIds: [...prev.solvedChallengeIds, challengeId],
        };
        next = applyActivityAndXp(next, xp, `Challenge solved: ${title}`);
        pushToast(`Challenge Solved! +${xp} XP`, title, "success");
        return next;
      });
    },
    [applyActivityAndXp, pushToast]
  );

  const completeProject = useCallback(
    (projectId: string, xp: number, title: string) => {
      setProgress((prev) => {
        if (prev.completedProjectIds.includes(projectId)) return prev;
        let next: UserProgressState = {
          ...prev,
          completedProjectIds: [...prev.completedProjectIds, projectId],
        };
        next = applyActivityAndXp(next, xp, `Completed project: ${title}`);
        const newly = evaluateAchievements(next);
        if (newly.length > 0) {
          next = {
            ...next,
            unlockedAchievementIds: [...next.unlockedAchievementIds, ...newly],
          };
        }
        pushToast(`Project Completed! +${xp} XP`, title, "success");
        return next;
      });
    },
    [applyActivityAndXp, evaluateAchievements, pushToast]
  );

  const completeBossBattle = useCallback(
    (battleId: string, xp: number, title: string) => {
      setProgress((prev) => {
        if (prev.completedBossBattleIds.includes(battleId)) return prev;
        let next: UserProgressState = {
          ...prev,
          completedBossBattleIds: [...prev.completedBossBattleIds, battleId],
        };
        next = applyActivityAndXp(next, xp, `Boss Battle cleared: ${title}`);
        pushToast(`Boss Defeated! +${xp} XP`, title, "success");
        return next;
      });
    },
    [applyActivityAndXp, pushToast]
  );

  const reviewFlashcard = useCallback(
    (cardId: string, quality: "again" | "good" | "easy") => {
      setProgress((prev) => {
        const cur = prev.flashcardReviews[cardId] ?? {
          intervalDays: 0,
          nextReviewAt: new Date().toISOString(),
          ease: 2.5,
          reviews: 0,
        };
        const intervalDays =
          quality === "again" ? 1 : quality === "good" ? Math.max(2, cur.intervalDays * 2) : Math.max(4, cur.intervalDays * 3);
        const nextReviewAt = new Date(Date.now() + intervalDays * 86400000).toISOString();
        return {
          ...prev,
          flashcardReviews: {
            ...prev.flashcardReviews,
            [cardId]: {
              intervalDays,
              nextReviewAt,
              ease: quality === "easy" ? Math.min(3, cur.ease + 0.15) : cur.ease,
              reviews: cur.reviews + 1,
            },
          },
        };
      });
    },
    []
  );

  const saveAudioPosition = useCallback((lessonId: string, seconds: number) => {
    setProgress((prev) => ({
      ...prev,
      audioPositions: { ...prev.audioPositions, [lessonId]: Math.max(0, Math.floor(seconds)) },
    }));
  }, []);

  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem("codeverse_srs_v1");
      } catch {
        // Ignore storage errors
      }
    }
    pushToast("Progress reset", "Your local learning progress has been cleared.", "warning");
  }, [pushToast]);

  const loginDemo = useCallback(
    (role: "student" | "admin" = "student", name?: string, email?: string) => {
      const displayName = name?.trim() || (role === "admin" ? "CodeVerse Admin" : "Ananya Reddy");
      const initials = displayName
        .split(" ")
        .map((p) => p[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      setUser({
        id: role === "admin" ? "local-admin-1" : "local-student-1",
        name: displayName,
        email: email?.trim() || (role === "admin" ? "admin@codeverse.local" : "ananya@codeverse.local"),
        role,
        avatarInitials: initials || "CV",
        authMode: "local",
        joinedAt: new Date().toISOString(),
      });
      pushToast(`Welcome, ${displayName}!`, "Progress is persisted locally (configure Supabase for cloud sync).", "info");
    },
    [pushToast]
  );

  const loginSupabase = useCallback(
    (id: string, name: string, email: string, role: "student" | "admin" = "student") => {
      const displayName = name.trim() || email.split("@")[0] || "Learner";
      const initials = displayName
        .split(" ")
        .map((p) => p[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      setUser({
        id,
        name: displayName,
        email: email.trim(),
        role,
        avatarInitials: initials || "CV",
        authMode: "supabase",
        joinedAt: new Date().toISOString(),
      });
      pushToast(`Welcome back, ${displayName}!`, "Cloud sync enabled via Supabase.", "success");
    },
    [pushToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    pushToast("Signed out", "Your learning progress remains safely stored.", "info");
  }, [pushToast]);

  const contextValue = useMemo(
    () => ({
      user,
      progress,
      hydrated,
      searchOpen,
      setSearchOpen,
      loginDemo,
      loginSupabase,
      logout,
      completeLesson,
      toggleBookmarkLesson,
      toggleBookmarkNote,
      toggleUnderstoodNote,
      recordQuizAttempt,
      markChallengeSolved,
      completeProject,
      completeBossBattle,
      reviewFlashcard,
      saveAudioPosition,
      updateSettings,
      resetProgress,
      pushToast,
      awardXp,
    }),
    [
      user,
      progress,
      hydrated,
      searchOpen,
      setSearchOpen,
      loginDemo,
      loginSupabase,
      logout,
      completeLesson,
      toggleBookmarkLesson,
      toggleBookmarkNote,
      toggleUnderstoodNote,
      recordQuizAttempt,
      markChallengeSolved,
      completeProject,
      completeBossBattle,
      reviewFlashcard,
      saveAudioPosition,
      updateSettings,
      resetProgress,
      pushToast,
      awardXp,
    ]
  );

  return (
    <CodeVerseContext.Provider value={contextValue}>
      {children}
      {/* Toast Notifications */}
      <div
        className="pointer-events-none fixed right-4 bottom-20 z-[100] flex w-full max-w-sm flex-col gap-2 sm:bottom-5"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/95 p-3.5 text-slate-100 shadow-2xl backdrop-blur-md"
          >
            {toast.variant === "success" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />}
            {toast.variant === "info" && <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />}
            {toast.variant === "warning" && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-tight">{toast.title}</p>
              {toast.description ? (
                <p className="mt-0.5 text-xs text-slate-400">{toast.description}</p>
              ) : null}
            </div>
            <button
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="text-slate-500 hover:text-slate-200"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </CodeVerseContext.Provider>
  );
}

export function useCodeVerse() {
  const ctx = useContext(CodeVerseContext);
  if (!ctx) {
    throw new Error("useCodeVerse must be used inside CodeVerseProvider");
  }
  return ctx;
}
