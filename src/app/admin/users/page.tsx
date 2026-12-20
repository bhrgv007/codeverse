"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { SAMPLE_LEADERBOARD } from "@/data/gamification";
import { ArrowLeft, Flame } from "lucide-react";

export default function AdminUsersPage() {
  return (
    <AppShell showRightPanel={false}>
      <div className="space-y-6">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Admin
        </Link>
        <h1 className="text-2xl font-bold">Learners &amp; Progress</h1>
        <div className="cv-card overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-xs">
            <thead className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] uppercase">
              <tr>
                <th className="px-4 py-3">Learner</th>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3">Monthly XP</th>
                <th className="px-4 py-3">Streak</th>
                <th className="px-4 py-3">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {SAMPLE_LEADERBOARD.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-semibold">{u.name}</td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{u.levelTitle}</td>
                  <td className="px-4 py-3 font-mono-code text-[var(--accent-text)]">{u.monthlyXp}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-[var(--status-warn)]">
                      <Flame className="h-3 w-3" /> {u.streak}d
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="default">student</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
