"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { PythonEditor } from "@/components/playground/PythonEditor";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import {
  BUG_BOUNTY_CASES,
  LOCAL_CAREERS,
  LOCAL_DATASETS,
  REAL_INCIDENTS,
  UNICODE_SCRIPT_SAMPLES,
} from "@/data/realworld-hub";
import { AlertTriangle, Briefcase, Bug, CheckCircle2, Database, Globe2, Languages } from "lucide-react";

type Tab = "datasets" | "careers" | "incidents" | "bounty" | "script";

export default function ExplorePage() {
  const { pushToast, awardXp } = useCodeVerse();
  const [tab, setTab] = useState<Tab>("datasets");
  const [revealedBugs, setRevealedBugs] = useState<Record<string, boolean>>({});
  const [activeScriptIdx, setActiveScriptIdx] = useState(0);

  const revealBug = (id: string, title: string, xp: number) => {
    if (!revealedBugs[id]) {
      setRevealedBugs((prev) => ({ ...prev, [id]: true }));
      awardXp(xp, `Bug Bounty: ${title}`);
      pushToast("Bug Bounty Claimed!", `+${xp} XP for inspecting ${title}`, "success");
    }
  };

  return (
    <AppShell showRightPanel={false}>
      <div className="min-w-0 space-y-6 cv-spring-in">
        <div>
          <Badge variant="cyan" className="mb-2">
            <Globe2 className="h-3 w-3" /> Real-World India Content
          </Badge>
          <h1 className="text-2xl font-bold sm:text-3xl">Explore Lab</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Practice with local datasets, city career guides, plain-language outage stories, beginner bug bounties, and native-script Python experiments.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
          {[
            { id: "datasets" as Tab, label: "Local Datasets", icon: Database },
            { id: "careers" as Tab, label: "City Careers", icon: Briefcase },
            { id: "incidents" as Tab, label: "Real Incidents", icon: AlertTriangle },
            { id: "bounty" as Tab, label: "Bug Bounty", icon: Bug },
            { id: "script" as Tab, label: "Code in Your Script", icon: Languages },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`cv-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${
                  tab === item.id ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {item.label}
              </button>
            );
          })}
        </div>

        {tab === "datasets" && (
          <div className="grid gap-4 lg:grid-cols-2">
            {LOCAL_DATASETS.map((ds) => (
              <div key={ds.id} className="cv-card flex min-w-0 flex-col gap-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold">{ds.title}</h2>
                  <Badge variant="blue">{ds.region}</Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">Task: {ds.question}</p>
                <div className="grid grid-cols-2 gap-2">
                  {ds.rows.map((r) => (
                    <div key={r.label} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs">
                      <p className="font-semibold text-[var(--text-primary)]">{r.label}</p>
                      <p className="font-mono-code text-[var(--accent-text)]">
                        {r.value} {ds.unit}
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)]">{r.extra}</p>
                    </div>
                  ))}
                </div>
                <pre className="overflow-x-auto rounded-xl bg-[#070b14] p-3 font-mono-code text-xs text-slate-200">
                  {ds.pythonSnippet}
                </pre>
              </div>
            ))}
          </div>
        )}

        {tab === "careers" && (
          <div className="grid gap-4 md:grid-cols-3">
            {LOCAL_CAREERS.map((c) => (
              <div key={c.city} className="cv-card flex min-w-0 flex-col gap-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold">{c.city}</h2>
                  <Badge variant="emerald">Junior Guide</Badge>
                </div>
                <p className="text-xs text-[var(--text-muted)]">Hubs: {c.hubs.join(", ")}</p>
                <p className="rounded-xl bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]">
                  {c.juniorRange}
                </p>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">Common Stack</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {c.commonStack.map((st) => (
                      <Badge key={st} variant="default">{st}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">First 90 Days</p>
                  <ul className="mt-1.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {c.first90Days.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-ok)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "incidents" && (
          <div className="space-y-4">
            {REAL_INCIDENTS.map((inc) => (
              <div key={inc.id} className="cv-card space-y-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold">{inc.title}</h2>
                  <Badge variant="amber">Postmortem Walkthrough</Badge>
                </div>
                <p className="text-sm text-[var(--text-primary)]">{inc.impact}</p>
                <p className="text-xs text-[var(--text-secondary)]"><strong>Root cause:</strong> {inc.rootCause}</p>
                <div className="grid gap-3 lg:grid-cols-2">
                  <div>
                    <p className="mb-1 text-[10px] font-bold uppercase text-rose-500">Before (Buggy)</p>
                    <pre className="overflow-x-auto rounded-xl border border-rose-500/30 bg-[#070b14] p-3 font-mono-code text-xs text-rose-200">
                      {inc.badCode}
                    </pre>
                  </div>
                  <div>
                    <p className="mb-1 text-[10px] font-bold uppercase text-emerald-500">After (Fix)</p>
                    <pre className="overflow-x-auto rounded-xl border border-emerald-500/30 bg-[#070b14] p-3 font-mono-code text-xs text-emerald-200">
                      {inc.fixedCode}
                    </pre>
                  </div>
                </div>
                <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)]">
                  <strong>Takeaway:</strong> {inc.lesson}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === "bounty" && (
          <div className="grid gap-4 lg:grid-cols-3">
            {BUG_BOUNTY_CASES.map((bb) => {
              const revealed = Boolean(revealedBugs[bb.id]);
              return (
                <div key={bb.id} className="cv-card flex min-w-0 flex-col gap-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-bold">{bb.title}</h2>
                    <Badge variant="violet">+{bb.rewardXp} XP</Badge>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">Hint: {bb.hint}</p>
                  <pre className="overflow-x-auto rounded-xl bg-[#070b14] p-3 font-mono-code text-xs text-slate-200">
                    {bb.code}
                  </pre>
                  {revealed ? (
                    <div className="space-y-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
                      <p className="font-semibold text-[var(--status-ok)]">Bug on line {bb.bugLine}</p>
                      <p className="text-[var(--text-primary)]">{bb.explanation}</p>
                      <pre className="overflow-x-auto rounded-lg bg-[#070b14] p-2 font-mono-code text-[11px] text-emerald-300">
                        {bb.fix}
                      </pre>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => revealBug(bb.id, bb.title, bb.rewardXp)}
                      className="cv-btn-primary mt-auto px-4 py-2 text-xs"
                    >
                      Reveal Bug &amp; Fix (+{bb.rewardXp} XP)
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === "script" && (
          <div className="space-y-4">
            <div className="cv-card space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold">Code in Your Own Script (Unicode Experiment)</h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Python 3 allows Unicode variable names. Try it here as a fun proof that code is not English-only — then keep English names for team projects.
                  </p>
                </div>
                <Badge variant="amber">Experiment, Not Habit</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {UNICODE_SCRIPT_SAMPLES.map((s, idx) => (
                  <button
                    key={s.locale}
                    type="button"
                    onClick={() => setActiveScriptIdx(idx)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      activeScriptIdx === idx
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[var(--text-muted)]">{UNICODE_SCRIPT_SAMPLES[activeScriptIdx].note}</p>
            </div>
            <PythonEditor
              key={UNICODE_SCRIPT_SAMPLES[activeScriptIdx].locale}
              title={`Unicode Sandbox · ${UNICODE_SCRIPT_SAMPLES[activeScriptIdx].label}`}
              initialCode={UNICODE_SCRIPT_SAMPLES[activeScriptIdx].code}
              expectedOutput={UNICODE_SCRIPT_SAMPLES[activeScriptIdx].expectedOutput}
            />
          </div>
        )}
      </div>
    </AppShell>
  );
}
