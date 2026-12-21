"use client";

import React, { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { mergeLocalProgressToSupabase } from "@/lib/supabase/sync";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { Trash2, Sun, Moon, Activity, Cloud, Upload } from "lucide-react";

interface HealthState {
  supabase: boolean;
  ollama: boolean;
  openrouter: boolean;
  indicTts: boolean;
  edgeTts: boolean;
  externalSandbox: boolean;
}

export default function SettingsPage() {
  const { user, progress, updateSettings, resetProgress, pushToast } = useCodeVerse();
  const s = progress.settings;
  const [health, setHealth] = useState<HealthState | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<{ synced: number; skipped: number } | null>(null);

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
              <p className="text-sm font-medium">Low-Data Mode</p>
              <p className="text-xs text-[var(--text-muted)]">
                Disables animations and transitions for smoother learning on slower phones and mobile data.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={Boolean(s.lowDataMode)}
                onChange={(e) => {
                  updateSettings({ lowDataMode: e.target.checked });
                  pushToast(
                    e.target.checked ? "Low-Data Mode enabled" : "Low-Data Mode disabled",
                    e.target.checked ? "Animations and transitions turned off." : "Full motion restored.",
                    "info"
                  );
                }}
                aria-label="Toggle Low-Data Mode"
                className="h-4 w-4 accent-indigo-600"
              />
              <span>{s.lowDataMode ? "On" : "Off"}</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <div>
              <p className="text-sm font-medium">Dyslexia-Friendly Spacing</p>
              <p className="text-xs text-[var(--text-muted)]">
                Wider letter/word spacing and taller line height for easier reading.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={Boolean(s.dyslexiaFont)}
                onChange={(e) => updateSettings({ dyslexiaFont: e.target.checked })}
                aria-label="Toggle dyslexia-friendly spacing"
                className="h-4 w-4 accent-indigo-600"
              />
              <span>{s.dyslexiaFont ? "On" : "Off"}</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <div>
              <p className="text-sm font-medium">High-Contrast Borders</p>
              <p className="text-xs text-[var(--text-muted)]">
                Strengthens card and control outlines for bright outdoor screens.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={Boolean(s.highContrast)}
                onChange={(e) => updateSettings({ highContrast: e.target.checked })}
                aria-label="Toggle high contrast borders"
                className="h-4 w-4 accent-indigo-600"
              />
              <span>{s.highContrast ? "On" : "Off"}</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <div>
              <p className="text-sm font-medium">Festival Accent (Cosmetic)</p>
              <p className="text-xs text-[var(--text-muted)]">
                Optional accent palette swap — zero pay-to-win.
              </p>
            </div>
            <select
              value={s.festivalTheme ?? "none"}
              onChange={(e) =>
                updateSettings({ festivalTheme: e.target.value as "none" | "sankranti" | "diwali" })
              }
              aria-label="Festival accent theme"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold"
            >
              <option value="none">Classic Cobalt</option>
              <option value="sankranti">Sankranti Teal</option>
              <option value="diwali">Diwali Amber</option>
            </select>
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

        <section className="cv-card border-amber-500/30 p-6">
          <div className="flex items-center gap-2">
            <Cloud className="h-4 w-4 text-[var(--accent-text)]" />
            <h2 className="text-sm font-bold tracking-wider text-[var(--accent-text)] uppercase">
              Cloud Sync (Supabase)
            </h2>
          </div>
          {!isSupabaseConfigured() ? (
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Supabase is not configured. Progress stays in browser localStorage. Set
              NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable cloud sync.
            </p>
          ) : !user ? (
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Sign in to Supabase to import your local learning progress into the cloud.
            </p>
          ) : (
            <>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Import your locally saved lessons, bookmarks, and XP into Supabase so your
                progress follows you across devices. Runs once per account.
              </p>
              <button
                onClick={async () => {
                  setSyncing(true);
                  setSyncResult(null);
                  try {
                    const result = await mergeLocalProgressToSupabase(user.id);
                    setSyncResult(result);
                    pushToast(
                      "Progress synced to cloud",
                      `${result.synced} lesson(s) imported${result.skipped > 0 ? `, ${result.skipped} unmatched` : ""}`,
                      "success"
                    );
                  } catch {
                    setSyncResult(null);
                    pushToast("Sync failed", "Could not import local progress to Supabase.", "warning");
                  } finally {
                    setSyncing(false);
                  }
                }}
                disabled={syncing}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-hover)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {syncing ? (
                  <>
                    <svg className="animate-spin h-3.5 w-3.5 text-[var(--accent-text)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Syncing…
                  </>
                ) : (
                  <>
                    <Upload className="h-3.5 w-3.5" /> Import Local Progress to Cloud
                  </>
                )}
              </button>
              {syncResult && (
                <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  {syncResult.synced} lesson(s) imported{syncResult.skipped > 0 ? `, ${syncResult.skipped} not found in cloud catalog` : ""}.
                </p>
              )}
            </>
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
