"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, RotateCcw, Sparkles } from "lucide-react";

interface CityDistrict {
  id: string;
  name: string;
  concept: string;
  story: string;
  code: string;
  options: string[];
  correctIndex: number;
  rewardLabel: string;
}

const CITY_DISTRICTS: CityDistrict[] = [
  {
    id: "d-houses",
    name: "1. Homes",
    concept: "Variables",
    story: "A power meter starts at 100 units. After 35 units are used, what value lights up the street?",
    code: "units = 100\nused = 35\nunits = units - used\nprint(units)",
    options: ["100", "65", "35", "135"],
    correctIndex: 1,
    rewardLabel: "Homes powered",
  },
  {
    id: "d-bus",
    name: "2. Bus Route",
    concept: "Loops",
    story: "The city bus runs from stop 0 through stop 2. How many stops are printed?",
    code: "for stop in range(3):\n    print('Stop', stop)",
    options: ["2 stops", "3 stops (0, 1, 2)", "4 stops (0–3)", "Infinite loop"],
    correctIndex: 1,
    rewardLabel: "Bus line active",
  },
  {
    id: "d-shop",
    name: "3. Chai Shop",
    concept: "Functions",
    story: "Every guest orders 2 cups at ₹15 each. What does bill(2) return?",
    code: "def bill(cups):\n    return cups * 15\n\nprint(bill(2))",
    options: ["15", "17", "30", "Error"],
    correctIndex: 2,
    rewardLabel: "Shop open",
  },
  {
    id: "d-grid",
    name: "4. Power Cut",
    concept: "Debugging",
    story: "The substation crashed during a storm. Which fix restores power safely?",
    code: "load = 0\nratio = 100 / load",
    options: [
      "Ignore the error",
      "Check if load > 0 before dividing",
      "Change 100 to 1000",
      "Delete the print statement",
    ],
    correctIndex: 1,
    rewardLabel: "City restored",
  },
];

export function BuildTheCityGame({ onDistrictCleared }: { onDistrictCleared?: (name: string) => void }) {
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("cv_city_v1");
      if (raw) setUnlocked(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const district = CITY_DISTRICTS[activeIdx];
  const isDone = unlocked.includes(district.id);

  const handlePick = (idx: number) => {
    setPicked(idx);
    if (idx === district.correctIndex && !unlocked.includes(district.id)) {
      const next = [...unlocked, district.id];
      setUnlocked(next);
      try {
        window.localStorage.setItem("cv_city_v1", JSON.stringify(next));
      } catch {
        // ignore quota
      }
      onDistrictCleared?.(district.name);
    }
  };

  const resetCity = () => {
    setUnlocked([]);
    setPicked(null);
    setActiveIdx(0);
    try {
      window.localStorage.removeItem("cv_city_v1");
    } catch {
      // ignore
    }
  };

  return (
    <div className="cv-card space-y-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Build the City (Story Mode)</h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Every concept unlocks and lights up a district in your city.
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono-code text-xs">
          <span className="rounded-lg bg-[var(--sage)] px-2.5 py-1 font-bold text-[var(--sage-ink)]">
            {unlocked.length} / {CITY_DISTRICTS.length} lit
          </span>
          <button
            type="button"
            onClick={resetCity}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-2.5 py-1 text-[11px]"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      {/* Live SVG City Skyline */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0f172a] p-3">
        <svg viewBox="0 0 560 130" className="block w-full" role="img" aria-label="Build the City skyline">
          {/* Sky stars */}
          {[40, 120, 220, 340, 460, 515].map((x, i) => (
            <circle key={x} cx={x} cy={14 + (i % 3) * 10} r="1.5" fill="#e2e8f0" fillOpacity={0.55} />
          ))}
          {/* Ground */}
          <rect x="0" y="106" width="560" height="24" fill="#1e293b" />
          {/* 4 Districts */}
          {CITY_DISTRICTS.map((d, i) => {
            const lit = unlocked.includes(d.id);
            const selected = activeIdx === i;
            const x = 44 + i * 130;
            const h = [52, 42, 62, 74][i];
            return (
              <g
                key={d.id}
                transform={`translate(${x}, ${106 - h})`}
                onClick={() => {
                  setActiveIdx(i);
                  setPicked(null);
                }}
                className="cursor-pointer"
              >
                <rect
                  x="0"
                  y="0"
                  width="82"
                  height={h}
                  rx="6"
                  fill={lit ? "#3b47d6" : "#334155"}
                  stroke={selected ? "#2dd4bf" : "#475569"}
                  strokeWidth={selected ? 2.5 : 1.2}
                />
                {[0, 1, 2].map((r) => (
                  <rect
                    key={r}
                    x={12 + r * 22}
                    y="12"
                    width="14"
                    height="12"
                    rx="2"
                    fill={lit ? "#fde68a" : "#1e293b"}
                  />
                ))}
                <text x="41" y={h + 16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={lit ? "#99f6e4" : "#94a3b8"}>
                  {d.concept}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Mission */}
      <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-code text-[11px] font-bold uppercase text-[var(--accent-text)]">
            {district.name} · {district.concept}
          </span>
          {isDone && (
            <span className="inline-flex items-center gap-1 font-mono-code text-[11px] font-bold text-[var(--status-ok)]">
              <CheckCircle2 className="h-3.5 w-3.5" /> {district.rewardLabel}
            </span>
          )}
        </div>
        <p className="text-sm text-[var(--text-primary)]">{district.story}</p>
        <pre className="overflow-x-auto rounded-xl bg-[#0f172a] p-3 font-mono-code text-xs leading-6 text-slate-100">
          {district.code}
        </pre>
        <div className="grid gap-2 sm:grid-cols-2">
          {district.options.map((opt, idx) => {
            const chosen = picked === idx;
            const correct = idx === district.correctIndex;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handlePick(idx)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                  picked === null
                    ? "border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)]"
                    : correct
                      ? "border-[var(--status-ok)] bg-[var(--sage)] font-bold text-[var(--sage-ink)]"
                      : chosen
                        ? "border-[var(--status-err)] bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                        : "border-[var(--border-subtle)] opacity-60"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {unlocked.length === CITY_DISTRICTS.length && (
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--status-ok)]">
            <Sparkles className="h-4 w-4" /> Every district is powered. Your city is alive!
          </p>
        )}
      </div>
    </div>
  );
}
