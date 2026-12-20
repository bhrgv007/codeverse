"use client";

import React, { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { Trash2, Sun, Moon, Activity } from "lucide-react";

interface HealthState {
  supabase: boolean;
  ollama: boolean;
  openrouter: boolean;
  indicTts: boolean;
  edgeTts: boolean;
  externalSandbox: boolean;
}

export default function SettingsPage() {
  const { progress, updateSettings, resetProgress, pushToast } = useCodeVerse();
  const s = progress.settings;
  const [health, setHealth] = useState<HealthState | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => {
        if (d?.integrations) setHealth(d.integrations as HealthState);
      })
      .catch(() => {
        // leave null silently
      });
  }, []);

  return (
    <AppShell>
      <div className="max-w-3xl space-y-6">
        <div>
          <Badge variant="cyan" className="mb-2">Preferences</Badge>
          <h1 className="text-2xl font-bold sm:text-3xl">Settings</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Customize theme, Telugu audio narration, daily goals, reminders, and privacy.
          </p>
        </div>

        <section className="cv-card space-y-5 p-6">
          <h2 className="text-sm font-bold tracking-wider text-[var(--accent-text)] uppercase">Appearance &amp; Learning</h2>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-[var(--text-muted)]">Switch between dark-first navy and clean light mode.</p>
            </div>
            <button
              onClick={() => updateSettings({ theme: s.theme === "dark" ? "light" : "dark" })}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold"
            >
              {s.theme === "dark" ? <Sun className="h-4 w-4 text-[var(--status-warn)]" /> : <Moon className="h-4 w-4 text-[var(--accent-text)]" />}
              {s.theme === "dark" ? "Dark Mode" : "Light Mode"}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <div>
              <p className="text-sm font-medium">Daily XP Goal</p>
              <p className="text-xs text-[var(--text-muted)]">Controls your daily mission ring and streak target.</p>
            </div>
            <select
              value={s.dailyGoalXp}
              onChange={(e) => {
                updateSettings({ dailyGoalXp: Number(e.target.value) });
                pushToast("Daily goal updated", `${e.target.value} XP per day`, "success");
              }}
              aria-label="Daily XP goal"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold"
            >
              <option value={50}>Casual (50 XP/day)</option>
              <option value={100}>Regular (100 XP/day)</option>
              <option value={150}>Serious (150 XP/day)</option>
              <option value={250}>Intense (250 XP/day)</option>
            </select>
          </div>
        </section>

        <section className="cv-card space-y-5 p-6">
          <h2 className="text-sm font-bold tracking-wider text-[var(--accent-text)] uppercase">Telugu Audio Engine</h2>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Preferred Telugu Voice</p>
              <p className="text-xs text-[var(--text-muted)]">Prefers natural Indian Telugu (`te-IN`) when available.</p>
            </div>
            <select
              value={s.preferredTeluguVoice}
              onChange={(e) => updateSettings({ preferredTeluguVoice: e.target.value })}
              aria-label="Preferred Telugu voice"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold"
            >
              <option value="te-IN-ShrutiNeural">Shruti (Female · Edge Neural Telugu)</option>
              <option value="te-IN-MohanNeural">Mohan (Male · Edge Neural Telugu)</option>
              <option value="te-IN">Browser Web Speech (te-IN)</option>
              <option value="text-only">Text-Only Mode (No Audio)</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <div>
              <p className="text-sm font-medium">Default Playback Speed</p>
              <p className="text-xs text-[var(--text-muted)]">Used across all lesson audio players.</p>
            </div>
            <select
              value={s.playbackSpeed}
              onChange={(e) =>
                updateSettings({ playbackSpeed: Number(e.target.value) as 0.75 | 1 | 1.25 | 1.5 })
              }
              aria-label="Playback speed"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold"
            >
              <option value={0.75}>0.75x (Slow &amp; Clear)</option>
              <option value={1}>1.0x (Normal)</option>
              <option value={1.25}>1.25x (Brisk)</option>
              <option value={1.5}>1.5x (Fast Review)</option>
            </select>
          </div>
        </section>

        <section className="cv-card space-y-5 p-6">
          <h2 className="text-sm font-bold tracking-wider text-[var(--status-warn)] uppercase">Notifications &amp; Privacy</h2>
          <label className="flex items-center justify-between gap-4 text-sm">
            <div>
              <p className="font-medium">Learning Reminders</p>
              <p className="text-xs text-[var(--text-muted)]">Daily gentle nudge to keep your streak alive.</p>
            </div>
            <input
              type="checkbox"
              checked={s.learningReminders}
              onChange={(e) => updateSettings({ learningReminders: e.target.checked })}
              className="h-4 w-4 accent-violet-600"
            />
          </label>
          <div className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <span className="text-sm font-medium">Reminder Time</span>
            <input
              type="time"
              value={s.reminderTime}
              onChange={(e) => updateSettings({ reminderTime: e.target.value })}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs"
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <span className="text-sm font-medium">Leaderboard Visibility</span>
            <select
              value={s.leaderboardVisibility}
              onChange={(e) =>
                updateSettings({
                  leaderboardVisibility: e.target.value as "public" | "friends" | "private",
                })
              }
              aria-label="Leaderboard visibility"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold"
            >
              <option value="public">Public</option>
              <option value="friends">Friends Only</option>
              <option value="private">Private</option>
            </select>
          </div>
        </section>

        <section className="cv-card space-y-4 p-6">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[var(--accent-text)]" />
            <h2 className="text-sm font-bold tracking-wider text-[var(--accent-text)] uppercase">
              Live Cloud Integrations
            </h2>
          </div>
          {!health ? (
            <p className="text-xs text-[var(--text-muted)]">Checking server integration status...</p>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                { label: "Indic-Parler / Piper TTS (OS)", ok: health.indicTts, fallback: "Set INDIC_TTS_URL" },
                { label: "Edge Neural Telugu TTS (MIT)", ok: health.edgeTts, fallback: "Bundled (best-effort)" },
                { label: "Ollama / vLLM (Open-Source)", ok: health.ollama, fallback: "Set OLLAMA_BASE_URL" },
                { label: "OpenRouter (Open-Weight)", ok: health.openrouter, fallback: "Zero-AI fallback" },
                { label: "Supabase Auth & DB (Apache-2.0)", ok: health.supabase, fallback: "LocalStorage" },
                { label: "Judge0 CE / Piston Sandbox", ok: health.externalSandbox, fallback: "Browser Sandbox" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-[var(--text-primary)]">{item.label}</span>
                  <Badge variant={item.ok ? (item.label.includes("Edge") ? "blue" : "emerald") : "default"}>
                    {item.ok ? (item.label.includes("Edge") ? "Bundled (best-effort)" : "Connected") : item.fallback}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="cv-card border-rose-500/30 p-6">
          <h2 className="text-sm font-bold text-[var(--status-err)]">Danger Zone</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Clear locally stored XP, streaks, completed lessons, and bookmarks.
          </p>
          <button
            onClick={() => {
              if (window.confirm("Reset all local CodeVerse learning progress?")) {
                resetProgress();
              }
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-[var(--status-err)] hover:bg-rose-500/25"
          >
            <Trash2 className="h-3.5 w-3.5" /> Reset Local Progress
          </button>
        </section>
      </div>
    </AppShell>
  );
}
