"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, DifficultyBadge } from "@/components/ui/primitives";
import { WORLDS } from "@/data/worlds";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { ArrowLeft, Plus } from "lucide-react";

export default function AdminCoursesPage() {
  const { pushToast } = useCodeVerse();
  const [worlds, setWorlds] = useState(WORLDS);
  const [title, setTitle] = useState("");

  const togglePublish = (id: string) => {
    setWorlds((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isPublished: !w.isPublished } : w))
    );
    pushToast("Publish status updated", "Persist to Supabase in production.", "info");
  };

  const addWorld = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setWorlds((prev) => [
      {
        id: `w-new-${Date.now()}`,
        order: prev.length + 1,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: title.trim(),
        shortTitle: title.trim(),
        description: "Newly created curriculum world (draft).",
        difficulty: "Intermediate",
        category: "advanced",
        accentColor: "#22d3ee",
        gradient: "from-[var(--sage)]/40 to-transparent",
        icon: "Layers",
        estimatedHours: 10,
        topics: ["Overview"],
        courseCount: 1,
        xpReward: 400,
        isPublished: false,
      },
      ...prev,
    ]);
    setTitle("");
    pushToast("Draft world created", title.trim(), "success");
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="space-y-6">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Admin
        </Link>
        <h1 className="text-2xl font-bold">Manage Worlds &amp; Courses</h1>

        <form onSubmit={addWorld} className="cv-card flex flex-wrap gap-3 p-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New world or course title..."
            className="flex-1 min-w-[220px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm"
          />
          <button type="submit" className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs">
            <Plus className="h-4 w-4" /> Create Draft
          </button>
        </form>

        <div className="space-y-2.5">
          {worlds.map((w) => (
            <div key={w.id} className="cv-card flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold">{w.title}</p>
                  <DifficultyBadge level={w.difficulty} />
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {w.topics.length} topics · {w.estimatedHours}h · +{w.xpReward} XP
                </p>
              </div>
              <button
                onClick={() => togglePublish(w.id)}
                className="text-xs font-semibold"
              >
                <Badge variant={w.isPublished ? "emerald" : "amber"}>
                  {w.isPublished ? "Published" : "Draft"}
                </Badge>
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
