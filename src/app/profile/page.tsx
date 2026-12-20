"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, ProgressBar } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { getLevelInfo } from "@/lib/utils";
import { Download, Upload, Flame, Zap, BookOpen, Award, LogIn } from "lucide-react";

export default function ProfilePage() {
  const { user, progress, loginDemo, pushToast } = useCodeVerse();
  const levelInfo = getLevelInfo(progress.xp);

  const exportData = () => {
    const blob = new Blob([JSON.stringify({ user, progress }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "codeverse-progress-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    pushToast("Progress exported", "Saved codeverse-progress-backup.json", "success");
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed?.progress || typeof parsed.progress.xp !== "number") {
          throw new Error("Invalid backup file");
        }
        localStorage.setItem("codeverse_progress_v1", JSON.stringify(parsed.progress));
        if (parsed.user) localStorage.setItem("codeverse_user_v1", JSON.stringify(parsed.user));
        pushToast("Progress imported", "Reloading your restored progress...", "success");
        setTimeout(() => window.location.reload(), 600);
      } catch {
        pushToast("Import failed", "Please select a valid CodeVerse JSON backup.", "warning");
      }
    };
    reader.readAsText(file);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="cv-card flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)] text-xl font-bold text-white shadow-lg">
              {user?.avatarInitials ?? "CV"}
            </div>
            <div>
              <h1 className="text-xl font-bold">{user?.name ?? "Guest Learner"}</h1>
              <p className="text-xs text-[var(--text-secondary)]">
                {user?.email ?? "Using local browser session"}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="violet">Lv.{levelInfo.level} {levelInfo.title}</Badge>
                <Badge variant="cyan">{user?.role ?? "student"}</Badge>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {!user && (
              <button
                onClick={() => loginDemo("student")}
                className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
              >
                <LogIn className="h-3.5 w-3.5" /> Sign In (Demo)
              </button>
            )}
            <button
              onClick={exportData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-text)]" /> Export Progress JSON
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)]">
              <Upload className="h-3.5 w-3.5 text-[var(--status-ok)]" /> Import Backup
              <input type="file" accept="application/json" onChange={importData} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="cv-card p-5">
            <Zap className="h-4 w-4 text-[var(--accent-text)]" />
            <p className="mt-2 text-2xl font-bold">{progress.xp}</p>
            <p className="text-xs text-[var(--text-muted)]">Total XP</p>
          </div>
          <div className="cv-card p-5">
            <Flame className="h-4 w-4 text-amber-400" />
            <p className="mt-2 text-2xl font-bold">{progress.streak.longest}</p>
            <p className="text-xs text-[var(--text-muted)]">Longest Streak (days)</p>
          </div>
          <div className="cv-card p-5">
            <BookOpen className="h-4 w-4 text-[var(--accent-text)]" />
            <p className="mt-2 text-2xl font-bold">{progress.completedLessonIds.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Lessons Completed</p>
          </div>
          <div className="cv-card p-5">
            <Award className="h-4 w-4 text-[var(--status-ok)]" />
            <p className="mt-2 text-2xl font-bold">{progress.unlockedAchievementIds.length}</p>
            <p className="text-xs text-[var(--text-muted)]">Badges Earned</p>
          </div>
        </div>

        <div className="cv-card p-6">
          <h2 className="text-base font-bold">Level Progress</h2>
          <ProgressBar value={levelInfo.progressPercent} className="mt-3" />
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            {levelInfo.progressPercent}% toward {levelInfo.nextTitle ?? "Master completion"}. Manage preferences in{" "}
            <Link href="/settings" className="text-[var(--accent-text)] hover:underline">
              Settings
            </Link>
            .
          </p>
        </div>
      </div>
    </AppShell>
  );
}
