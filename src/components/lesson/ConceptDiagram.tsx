"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Lesson } from "@/types/codeverse";
import { getNodesForType } from "@/data/diagram-nodes";

const BIN_SEARCH_ARRAY = [10, 22, 35, 48, 59, 71, 88];
const BIN_SEARCH_STEPS = [
  { low: 0, high: 6, mid: 3, note: "mid=3 -> value 48 < 59, so discard left half [10, 22, 35, 48]!" },
  { low: 4, high: 6, mid: 5, note: "mid=5 -> value 71 > 59, so discard right half [71, 88]!" },
  { low: 4, high: 4, mid: 4, note: "mid=4 -> value 59 == 59! Found in just 3 steps (O(log n))." },
];

export function ConceptDiagram({
  type,
  activeStep = 0,
  onSelectStep,
}: {
  type: Lesson["diagramType"];
  activeStep?: number;
  onSelectStep?: (step: number) => void;
}) {
  const nodes = getNodesForType(type);
  const clampedStep = Math.min(nodes.length - 1, Math.max(0, activeStep));
  const activeNode = nodes[clampedStep];

  // Interactive micro-simulator states
  const [netTier, setNetTier] = useState<"2g" | "4g" | "fiber">("fiber");
  const [lockMode, setLockMode] = useState<"unsafe" | "atomic">("atomic");
  const [bits, setBits] = useState<[number, number, number, number]>([0, 1, 0, 1]);
  const [bsStep, setBsStep] = useState(0);
  const [selectedPerson, setSelectedPerson] = useState<"You" | "Ravi" | "Anu" | "Kiran">("Kiran");
  const [hashKey, setHashKey] = useState<"ravi" | "anu" | "kiran" | "sita">("ravi");
  const [joinType, setJoinType] = useState<"INNER" | "LEFT" | "RIGHT">("INNER");
  const [ragTopK, setRagTopK] = useState<1 | 2 | 3>(2);
  const [attnIdx, setAttnIdx] = useState<number>(3);
  const [memAge, setMemAge] = useState<number>(21);
  const [listIdx, setListIdx] = useState<number>(2);

  const hashBuckets = {
    ravi: { slot: 2, phone: "98480-11223", collision: false },
    anu: { slot: 0, phone: "90001-44556", collision: false },
    kiran: { slot: 2, phone: "94401-77889", collision: true },
    sita: { slot: 1, phone: "97012-33445", collision: false },
  };
  const joinRows = {
    INNER: [
      { user: "Ravi", order: "#42 (₹999)" },
      { user: "Anu", order: "#43 (₹499)" },
    ],
    LEFT: [
      { user: "Ravi", order: "#42 (₹999)" },
      { user: "Anu", order: "#43 (₹499)" },
      { user: "Kiran", order: "NULL (no order)" },
    ],
    RIGHT: [
      { user: "Ravi", order: "#42 (₹999)" },
      { user: "Anu", order: "#43 (₹499)" },
      { user: "NULL (guest)", order: "#44 (₹299)" },
    ],
  }[joinType];
  const attnTokens = ["The", "server", "crashed", "it", "restarted"];
  const attnWeights: number[][] = [
    [0.5, 0.3, 0.1, 0.05, 0.05],
    [0.1, 0.45, 0.3, 0.1, 0.05],
    [0.05, 0.45, 0.3, 0.1, 0.1],
    [0.05, 0.72, 0.12, 0.06, 0.05],
    [0.05, 0.35, 0.25, 0.2, 0.15],
  ];

  const netPresets = {
    "2g": { speed: "1.1 Mbps", quality: "360p", buf: "1.4s", cdn: "38 ms", note: "Weak signal! ABR drops to 360p chunk immediately to prevent buffering." },
    "4g": { speed: "6.4 Mbps", quality: "1080p", buf: "6.2s", cdn: "16 ms", note: "Stable 4G! Smooth 1080p chunks served from your city ISP edge." },
    fiber: { speed: "85 Mbps", quality: "4K HDR", buf: "14.0s", cdn: "8 ms", note: "Fast Fiber! Open Connect CDN delivers crisp 4K chunks with zero lag." },
  }[netTier];

  const decimalVal = bits[0] * 8 + bits[1] * 4 + bits[2] * 2 + bits[3] * 1;
  const bs = BIN_SEARCH_STEPS[bsStep];

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
      {/* Live Stat Chips (MLCrunch-style progressive fill-in) */}
      <div className="flex flex-wrap gap-2">
        {nodes.map((n, i) => {
          const reached = i <= clampedStep;
          return (
            <button
              key={n.label}
              type="button"
              onClick={() => onSelectStep?.(i)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-code text-[11px] tabular-nums transition ${
                i === clampedStep
                  ? "border-[var(--text-primary)] bg-[var(--sage)] font-semibold text-[var(--sage-ink)]"
                  : reached
                    ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                    : "border-dashed border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)]"
              }`}
            >
              <span>{n.label}:</span>
              <span>{reached ? n.stat : "—"}</span>
            </button>
          );
        })}
      </div>

      {/* Progressive Build-Up Diagram Stage */}
      <div className="flex min-h-[140px] flex-wrap items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 sm:gap-3 sm:p-5">
        {nodes.map((node, i) => {
          const isActive = i === clampedStep;
          const isRevealed = i <= clampedStep;
          return (
            <React.Fragment key={node.label}>
              <motion.button
                type="button"
                initial={{ opacity: 0.3, scale: 0.96 }}
                animate={{
                  opacity: isRevealed ? 1 : 0.36,
                  scale: isActive ? 1.04 : 1,
                }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={() => onSelectStep?.(i)}
                className={`min-w-[108px] max-w-[160px] rounded-xl border px-3.5 py-3 text-left transition ${
                  isActive
                    ? "border-[var(--text-primary)] bg-[var(--accent)] text-white shadow-sm"
                    : isRevealed
                      ? "border-[var(--text-primary)]/40 bg-[var(--sage)]/55 text-[var(--text-primary)]"
                      : "border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                }`}
              >
                <span className={`block font-mono-code text-[10px] ${isActive ? "text-white/85" : "text-[var(--text-muted)]"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-0.5 block text-xs font-bold leading-tight">{node.label}</span>
                <span className={`mt-1 block font-mono-code text-[10px] ${isActive ? "text-white/95" : "text-[var(--text-secondary)]"}`}>
                  {isRevealed ? node.stat : "next →"}
                </span>
              </motion.button>
              {i < nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`font-mono-code text-sm font-bold transition ${
                    i < clampedStep ? "text-[var(--accent-text)]" : "text-[var(--border-strong)]"
                  }`}
                >
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Real-World Micro Explanation Callout for Active Block */}
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
            Active Block: {activeNode.label}
          </span>
          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]">
            {activeNode.example}
          </span>
        </div>
        <p className="font-telugu mt-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
          {activeNode.telugu}
        </p>
        <p className="mt-1 text-[11px] text-[var(--text-muted)]">{activeNode.english}</p>
      </div>

      {/* Interactive Simulator: Netflix Adaptive Bitrate */}
      {type === "netflix-stream" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Try Live: Adaptive Bitrate (ABR) Simulator
            </span>
            <div className="flex gap-1.5">
              {(["2g", "4g", "fiber"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setNetTier(tier)}
                  className={`rounded-md border px-2.5 py-1 font-mono-code text-[10px] font-bold uppercase transition ${
                    netTier === tier
                      ? "border-[var(--text-primary)] bg-[var(--accent)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono-code text-[11px] sm:grid-cols-4">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
              <span className="block text-[10px] text-[var(--text-muted)]">Speed</span>
              <span className="font-bold text-[var(--text-primary)]">{netPresets.speed}</span>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--sage)]/70 p-2">
              <span className="block text-[10px] text-[var(--sage-ink)]/70">Chunk Quality</span>
              <span className="font-bold text-[var(--sage-ink)]">{netPresets.quality}</span>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
              <span className="block text-[10px] text-[var(--text-muted)]">Buffer</span>
              <span className="font-bold text-[var(--text-primary)]">{netPresets.buf}</span>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
              <span className="block text-[10px] text-[var(--text-muted)]">CDN Edge</span>
              <span className="font-bold text-[var(--text-primary)]">{netPresets.cdn}</span>
            </div>
          </div>
          <p className="text-[11px] text-[var(--text-secondary)]">{netPresets.note}</p>
        </div>
      )}

      {/* Interactive Simulator: Amazon Flash Sale Locking */}
      {type === "amazon-scale" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Try Live: Flash Sale (1 Phone Left, 2 Buyers at Same ms)
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setLockMode("unsafe")}
                className={`rounded-md border px-2.5 py-1 font-mono-code text-[10px] font-bold transition ${
                  lockMode === "unsafe"
                    ? "border-[var(--text-primary)] bg-[var(--accent)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                No Lock (Bug)
              </button>
              <button
                type="button"
                onClick={() => setLockMode("atomic")}
                className={`rounded-md border px-2.5 py-1 font-mono-code text-[10px] font-bold transition ${
                  lockMode === "atomic"
                    ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                Atomic SQL Lock
              </button>
            </div>
          </div>
          <div className="grid gap-2 font-mono-code text-[11px] sm:grid-cols-3">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
              <span className="block text-[10px] text-[var(--text-muted)]">Ravi (t = 0.0ms)</span>
              <span className="font-bold text-[var(--text-primary)]">ORDER CONFIRMED</span>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
              <span className="block text-[10px] text-[var(--text-muted)]">Anu (t = 0.1ms)</span>
              <span className={`font-bold ${lockMode === "unsafe" ? "text-[var(--accent-text)]" : "text-[var(--text-primary)]"}`}>
                {lockMode === "unsafe" ? "OVER-SOLD! (BUG)" : "SOLD OUT (SAFE)"}
              </span>
            </div>
            <div className={`rounded-lg border p-2.5 ${lockMode === "unsafe" ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--text-primary)] bg-[var(--sage)]/70"}`}>
              <span className="block text-[10px] text-[var(--text-secondary)]">Final DB Stock</span>
              <span className="font-bold text-[var(--text-primary)]">{lockMode === "unsafe" ? "-1 (Broken!)" : "0 (Consistent)"}</span>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Simulator: Facebook Social Graph BFS */}
      {type === "facebook-graph" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Click a Node: BFS Hop Distance &amp; Mutual Friends
            </span>
            <span className="font-mono-code text-[10px] text-[var(--accent-text)]">
              {selectedPerson === "You" && "Hop 0 (Start)"}
              {selectedPerson === "Ravi" && "Hop 1 (Direct Friend)"}
              {selectedPerson === "Anu" && "Hop 1 (Direct Friend)"}
              {selectedPerson === "Kiran" && "Hop 2 · 2 Mutual Friends (Ravi, Anu)"}
            </span>
          </div>
          <div className="overflow-x-auto">
            <svg viewBox="0 0 460 120" className="mx-auto w-full min-w-[300px] max-w-md" role="img" aria-label="Social Graph BFS diagram">
              <line x1="70" y1="60" x2="195" y2="28" stroke="#1d1b18" strokeWidth={selectedPerson === "Ravi" || selectedPerson === "Kiran" ? "2.5" : "1.2"} strokeOpacity={selectedPerson === "Ravi" || selectedPerson === "Kiran" ? "0.9" : "0.35"} />
              <line x1="70" y1="60" x2="195" y2="92" stroke="#1d1b18" strokeWidth={selectedPerson === "Anu" || selectedPerson === "Kiran" ? "2.5" : "1.2"} strokeOpacity={selectedPerson === "Anu" || selectedPerson === "Kiran" ? "0.9" : "0.35"} />
              <line x1="195" y1="28" x2="345" y2="60" stroke="#d0683a" strokeWidth={selectedPerson === "Kiran" ? "2.5" : "1.2"} strokeOpacity={selectedPerson === "Kiran" ? "0.95" : "0.35"} />
              <line x1="195" y1="92" x2="345" y2="60" stroke="#d0683a" strokeWidth={selectedPerson === "Kiran" ? "2.5" : "1.2"} strokeOpacity={selectedPerson === "Kiran" ? "0.95" : "0.35"} />
              {[
                { name: "You" as const, x: 70, y: 60, hop: "0" },
                { name: "Ravi" as const, x: 195, y: 28, hop: "1" },
                { name: "Anu" as const, x: 195, y: 92, hop: "1" },
                { name: "Kiran" as const, x: 345, y: 60, hop: "2" },
              ].map((p) => {
                const isSel = selectedPerson === p.name;
                return (
                  <g
                    key={p.name}
                    role="button"
                    tabIndex={0}
                    aria-label={`${p.name} (hop ${p.hop})`}
                    className="cursor-pointer focus:outline-none"
                    onClick={() => setSelectedPerson(p.name)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPerson(p.name);
                      }
                    }}
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="20"
                      fill={isSel ? "#d0683a" : p.hop === "1" ? "#cfe3b2" : "#f9f2e8"}
                      stroke="#1d1b18"
                      strokeWidth="1.8"
                    />
                    <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={isSel ? "#ffffff" : "#1d1b18"}>
                      {p.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* Interactive Simulator: Binary Search Step-Through */}
      {type === "algorithm-visual" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Try Live: Binary Search for target = 59
            </span>
            <button
              type="button"
              onClick={() => setBsStep((s) => (s + 1) % BIN_SEARCH_STEPS.length)}
              className="rounded-md border border-[var(--text-primary)] bg-[var(--sage)] px-2.5 py-1 font-mono-code text-[10px] font-bold text-[var(--sage-ink)]"
            >
              {bsStep < BIN_SEARCH_STEPS.length - 1 ? "Next Step →" : "Restart"}
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-1.5 font-mono-code">
            {BIN_SEARCH_ARRAY.map((val, idx) => {
              const inRange = idx >= bs.low && idx <= bs.high;
              const isMid = idx === bs.mid;
              return (
                <div
                  key={val}
                  className={`flex h-12 w-11 flex-col items-center justify-center rounded-lg border text-xs transition ${
                    isMid
                      ? "border-[var(--text-primary)] bg-[var(--accent)] font-bold text-white"
                      : inRange
                        ? "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                        : "border-dashed border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] opacity-45"
                  }`}
                >
                  <span className="text-[9px] opacity-75">[{idx}]</span>
                  <span>{val}</span>
                </div>
              );
            })}
          </div>
          <p className="text-center font-mono-code text-[11px] text-[var(--text-secondary)]">{bs.note}</p>
        </div>
      )}

      {/* Big-O Comparison Bars */}
      {type === "big-o" && (
        <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5 font-mono-code text-[11px]">
          {[
            { label: "O(1) Hash Map", ops: "1 op", pct: 4, color: "bg-[var(--sage)]" },
            { label: "O(log n) Binary", ops: "10 ops", pct: 12, color: "bg-[var(--sage)]" },
            { label: "O(n) Linear", ops: "1,000 ops", pct: 42, color: "bg-[var(--accent)]/70" },
            { label: "O(n²) Nested", ops: "1,000,000 ops", pct: 100, color: "bg-[var(--accent)]" },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="font-semibold text-[var(--text-primary)]">{row.label}</span>
                <span className="text-[var(--text-muted)]">{row.ops} @ n=1,000</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Neural Network mini live visual */}
      {type === "neural-net" && (
        <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] py-2">
          <svg viewBox="0 0 600 100" className="mx-auto w-full min-w-[340px] max-w-lg" role="img" aria-label="Neural Network layers">
            {[22, 50, 78].map((y1) =>
              [16, 38, 62, 84].map((y2) => (
                <line key={`i-${y1}-${y2}`} x1="120" y1={y1} x2="300" y2={y2} stroke={clampedStep >= 1 ? "#d0683a" : "#c2b4a0"} strokeOpacity={clampedStep >= 1 ? "0.45" : "0.35"} strokeWidth="1.2" />
              ))
            )}
            {[16, 38, 62, 84].map((y1) =>
              [34, 66].map((y2) => (
                <line key={`h-${y1}-${y2}`} x1="300" y1={y1} x2="480" y2={y2} stroke={clampedStep >= 2 ? "#1d1b18" : "#c2b4a0"} strokeOpacity={clampedStep >= 2 ? "0.45" : "0.3"} strokeWidth="1.2" />
              ))
            )}
            {[22, 50, 78].map((y, i) => (
              <circle key={`in-${i}`} cx="120" cy={y} r="9" fill={clampedStep === 0 ? "#d0683a" : "#cfe3b2"} stroke="#1d1b18" strokeWidth="1.5" />
            ))}
            {[16, 38, 62, 84].map((y, i) => (
              <circle key={`hd-${i}`} cx="300" cy={y} r="9" fill={clampedStep === 1 ? "#d0683a" : clampedStep > 1 ? "#cfe3b2" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.5" />
            ))}
            {[34, 66].map((y, i) => (
              <circle key={`out-${i}`} cx="480" cy={y} r="9" fill={clampedStep >= 2 ? "#d0683a" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.5" />
            ))}
          </svg>
        </div>
      )}

      {/* Interactive Binary Bit Toggle Grid */}
      {type === "binary" && (
        <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {([8, 4, 2, 1] as const).map((weight, i) => {
              const on = bits[i] === 1;
              return (
                <button
                  key={weight}
                  type="button"
                  onClick={() =>
                    setBits((prev) => {
                      const next = [...prev] as [number, number, number, number];
                      next[i] = prev[i] === 1 ? 0 : 1;
                      return next;
                    })
                  }
                  className={`w-14 rounded-xl border p-2 text-center font-mono-code transition ${
                    on
                      ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
                  }`}
                >
                  <p className="text-[10px]">w:{weight}</p>
                  <p className="tabular-nums text-lg font-bold">{bits[i]}</p>
                </button>
              );
            })}
          </div>
          <p className="text-center font-mono-code text-[11px] text-[var(--text-secondary)]">
            Click bits to toggle → Decimal value: <span className="font-bold text-[var(--text-primary)]">{decimalVal}</span>
          </p>
        </div>
      )}

      {/* Interactive Simulator: Hash Map Bucket Lookup */}
      {type === "dict-map" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Try Live: Hash Function → Bucket O(1) Lookup
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(["ravi", "anu", "kiran", "sita"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setHashKey(k)}
                  className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                    hashKey === k
                      ? "border-[var(--text-primary)] bg-[var(--accent)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  }`}
                >
                  &quot;{k}&quot;
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono-code text-[11px]">
            {[0, 1, 2].map((slot) => {
              const hit = hashBuckets[hashKey].slot === slot;
              return (
                <div
                  key={slot}
                  className={`rounded-lg border p-2 text-center ${
                    hit
                      ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
                  }`}
                >
                  <span className="block text-[10px]">bucket[{slot}]</span>
                  <span className="font-bold">{hit ? hashBuckets[hashKey].phone : "—"}</span>
                </div>
              );
            })}
          </div>
          <p className="text-center font-mono-code text-[10px] text-[var(--text-secondary)]">
            hash(&quot;{hashKey}&quot;) % 3 = slot {hashBuckets[hashKey].slot}
            {hashBuckets[hashKey].collision ? " (collision with 'ravi' — resolved via chaining!)" : " (direct O(1) hit!)"}
          </p>
        </div>
      )}

      {/* Interactive Simulator: SQL Join Switcher */}
      {type === "sql-join" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Try Live: SQL JOIN Result Preview
            </span>
            <div className="flex gap-1.5">
              {(["INNER", "LEFT", "RIGHT"] as const).map((jt) => (
                <button
                  key={jt}
                  type="button"
                  onClick={() => setJoinType(jt)}
                  className={`rounded-md border px-2.5 py-0.5 font-mono-code text-[10px] font-bold ${
                    joinType === jt
                      ? "border-[var(--text-primary)] bg-[var(--accent)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  }`}
                >
                  {jt}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] font-mono-code text-[11px]">
            <div className="grid grid-cols-2 bg-[var(--bg-elevated)] px-3 py-1.5 font-bold text-[var(--text-primary)]">
              <span>users.name</span>
              <span>orders.id</span>
            </div>
            {joinRows.map((row) => (
              <div key={`${row.user}-${row.order}`} className="grid grid-cols-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-secondary)]">
                <span>{row.user}</span>
                <span>{row.order}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Simulator: RAG top-k Retrieval */}
      {type === "rag-flow" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Try Live: Vector DB top-k = {ragTopK} Chunks
            </span>
            <div className="flex gap-1.5">
              {([1, 2, 3] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRagTopK(k)}
                  className={`rounded-md border px-2.5 py-0.5 font-mono-code text-[10px] font-bold ${
                    ragTopK === k
                      ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  }`}
                >
                  k={k}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5 font-mono-code text-[11px]">
            {[
              { id: "Chunk 1 (score 0.94)", text: "RAM is volatile working memory used by active apps." },
              { id: "Chunk 2 (score 0.86)", text: "SSD stores files permanently even when power is off." },
              { id: "Chunk 3 (score 0.71)", text: "CPU fetches instructions from L1 cache and RAM." },
            ].map((c, idx) => (
              <div
                key={c.id}
                className={`rounded-lg border px-3 py-2 transition ${
                  idx < ragTopK
                    ? "border-[var(--text-primary)]/50 bg-[var(--sage)]/55 text-[var(--text-primary)]"
                    : "border-dashed border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] opacity-50"
                }`}
              >
                <span className="font-bold">{c.id}:</span> {c.text}
              </div>
            ))}
          </div>
          <p className="font-mono-code text-[10px] text-[var(--text-secondary)]">
            {ragTopK === 1
              ? "Fastest & cheapest, but may miss context for multi-part questions."
              : ragTopK === 2
                ? "Balanced: strong grounding with low token cost."
                : "Richest context, higher prompt token latency & cost."}
          </p>
        </div>
      )}

      {/* Interactive Simulator: Transformer Self-Attention */}
      {type === "transformer" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Click a Word: Self-Attention Focus Weights
            </span>
            <span className="font-mono-code text-[10px] text-[var(--accent-text)]">
              &quot;{attnTokens[attnIdx]}&quot; attends strongest to &quot;
              {attnTokens[attnWeights[attnIdx].indexOf(Math.max(...attnWeights[attnIdx]))]}&quot;
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {attnTokens.map((tok, i) => {
              const weight = attnWeights[attnIdx][i];
              const isSel = i === attnIdx;
              return (
                <button
                  key={tok}
                  type="button"
                  onClick={() => setAttnIdx(i)}
                  className={`rounded-lg border px-3 py-2 font-mono-code text-xs transition ${
                    isSel
                      ? "border-[var(--text-primary)] bg-[var(--accent)] font-bold text-white"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                  }`}
                  style={!isSel ? { backgroundColor: `rgba(207, 227, 178, ${Math.min(0.95, weight + 0.1)})` } : undefined}
                >
                  <span className="block">{tok}</span>
                  <span className="block text-[9px] opacity-80">{Math.round(weight * 100)}%</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive SVG: Variable Memory Box */}
      {type === "memory-box" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold text-[var(--text-primary)]">
              Live RAM Box: age = {memAge}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setMemAge((a) => a + 1)}
                className="rounded-md border border-[var(--text-primary)] bg-[var(--sage)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--sage-ink)]"
              >
                age += 1
              </button>
              <button
                type="button"
                onClick={() => setMemAge(21)}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
              >
                Reset
              </button>
            </div>
          </div>
          <svg viewBox="0 0 460 100" className="mx-auto w-full min-w-[280px] max-w-md" role="img" aria-label="Variable pointing to RAM memory slot">
            <rect x="20" y="24" width="120" height="52" rx="10" fill="#f9f2e8" stroke="#1d1b18" strokeWidth="1.6" />
            <text x="80" y="45" textAnchor="middle" fontSize="10" fill="#766d61">variable name</text>
            <text x="80" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#d0683a">age</text>
            <line x1="142" y1="50" x2="225" y2="50" stroke="#1d1b18" strokeWidth="2" />
            <polygon points="225,44 238,50 225,56" fill="#1d1b18" />
            <text x="186" y="42" textAnchor="middle" fontSize="9" fill="#4e473e">refers to</text>
            <rect x="242" y="16" width="196" height="68" rx="12" fill="#cfe3b2" stroke="#1d1b18" strokeWidth="1.8" />
            <text x="340" y="34" textAnchor="middle" fontSize="10" fill="#4e473e">RAM addr: 0x7f1a (int)</text>
            <text x="340" y="66" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1d1b18">{memAge}</text>
          </svg>
        </div>
      )}

      {/* Interactive SVG: CPU <-> RAM <-> SSD Data Bus */}
      {type === "cpu-ram" && (
        <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <svg viewBox="0 0 540 112" className="mx-auto w-full min-w-[320px] max-w-lg" role="img" aria-label="SSD to RAM to CPU data flow">
            <rect x="16" y="20" width="128" height="72" rx="12" fill={clampedStep === 0 ? "#d0683a" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.8" />
            <text x="80" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={clampedStep === 0 ? "#ffffff" : "#1d1b18"}>SSD Storage</text>
            <text x="80" y="68" textAnchor="middle" fontSize="10" fill={clampedStep === 0 ? "#fff3ec" : "#766d61"}>512 GB · ~100k ns</text>

            <line x1="146" y1="56" x2="196" y2="56" stroke={clampedStep >= 1 ? "#d0683a" : "#9c9182"} strokeWidth="2.5" strokeDasharray={clampedStep >= 1 ? undefined : "4 3"} />
            <polygon points="196,50 207,56 196,62" fill={clampedStep >= 1 ? "#d0683a" : "#9c9182"} />

            <rect x="208" y="20" width="128" height="72" rx="12" fill={clampedStep === 1 ? "#d0683a" : clampedStep > 1 ? "#cfe3b2" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.8" />
            <text x="272" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={clampedStep === 1 ? "#ffffff" : "#1d1b18"}>RAM Memory</text>
            <text x="272" y="68" textAnchor="middle" fontSize="10" fill={clampedStep === 1 ? "#fff3ec" : "#4e473e"}>16 GB · ~100 ns</text>

            <line x1="338" y1="56" x2="388" y2="56" stroke={clampedStep >= 2 ? "#1d1b18" : "#9c9182"} strokeWidth="2.5" strokeDasharray={clampedStep >= 2 ? undefined : "4 3"} />
            <polygon points="388,50 399,56 388,62" fill={clampedStep >= 2 ? "#1d1b18" : "#9c9182"} />

            <rect x="400" y="20" width="124" height="72" rx="12" fill={clampedStep >= 2 ? "#d0683a" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.8" />
            <text x="462" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={clampedStep >= 2 ? "#ffffff" : "#1d1b18"}>CPU Core</text>
            <text x="462" y="68" textAnchor="middle" fontSize="10" fill={clampedStep >= 2 ? "#fff3ec" : "#766d61"}>3.2 GHz · ~1 ns</text>
          </svg>
        </div>
      )}

      {/* Interactive Array Slot Picker */}
      {type === "list-grid" && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
            <span className="font-bold text-[var(--text-primary)]">Click any slot: O(1) Direct Index Jump</span>
            <span className="text-[var(--accent-text)]">
              items[{listIdx}] → addr base + {listIdx * 8} bytes
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 font-mono-code">
            {["idli", "dosa", "vada", "puri", "chai"].map((val, i) => (
              <button
                key={val}
                type="button"
                onClick={() => setListIdx(i)}
                className={`w-16 rounded-xl border p-2 text-center transition ${
                  listIdx === i
                    ? "border-[var(--text-primary)] bg-[var(--accent)] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                }`}
              >
                <span className="block text-[9px] opacity-80">[{i}]</span>
                <span className="text-xs font-bold">{val}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Interactive SVG: System Design Traffic Architecture */}
      {type === "system-design" && (
        <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
          <svg viewBox="0 0 580 140" className="mx-auto w-full min-w-[340px] max-w-xl" role="img" aria-label="Scalable web architecture diagram">
            <rect x="10" y="44" width="84" height="52" rx="10" fill={clampedStep === 0 ? "#d0683a" : "#cfe3b2"} stroke="#1d1b18" strokeWidth="1.6" />
            <text x="52" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill={clampedStep === 0 ? "#fff" : "#1d1b18"}>Users</text>
            <text x="52" y="84" textAnchor="middle" fontSize="9" fill={clampedStep === 0 ? "#fff3ec" : "#4e473e"}>100k req/s</text>

            <line x1="96" y1="70" x2="128" y2="70" stroke="#1d1b18" strokeWidth="2" />
            <rect x="130" y="44" width="96" height="52" rx="10" fill={clampedStep === 1 ? "#d0683a" : clampedStep > 1 ? "#cfe3b2" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.6" />
            <text x="178" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill={clampedStep === 1 ? "#fff" : "#1d1b18"}>Load Balancer</text>
            <text x="178" y="84" textAnchor="middle" fontSize="9" fill={clampedStep === 1 ? "#fff3ec" : "#4e473e"}>429 guard</text>

            <line x1="228" y1="70" x2="260" y2="70" stroke="#1d1b18" strokeWidth="2" />
            <rect x="262" y="44" width="96" height="52" rx="10" fill={clampedStep === 2 ? "#d0683a" : clampedStep > 2 ? "#cfe3b2" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.6" />
            <text x="310" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill={clampedStep === 2 ? "#fff" : "#1d1b18"}>API Servers</text>
            <text x="310" y="84" textAnchor="middle" fontSize="9" fill={clampedStep === 2 ? "#fff3ec" : "#4e473e"}>stateless × N</text>

            <line x1="360" y1="58" x2="412" y2="34" stroke={clampedStep >= 3 ? "#d0683a" : "#9c9182"} strokeWidth="2" />
            <line x1="360" y1="82" x2="412" y2="104" stroke={clampedStep >= 4 ? "#1d1b18" : "#9c9182"} strokeWidth="2" />

            <rect x="414" y="10" width="146" height="48" rx="10" fill={clampedStep === 3 ? "#d0683a" : clampedStep > 3 ? "#cfe3b2" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.6" />
            <text x="487" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill={clampedStep === 3 ? "#fff" : "#1d1b18"}>Redis Cache</text>
            <text x="487" y="48" textAnchor="middle" fontSize="9" fill={clampedStep === 3 ? "#fff3ec" : "#4e473e"}>~2 ms hot HIT</text>

            <rect x="414" y="80" width="146" height="48" rx="10" fill={clampedStep >= 4 ? "#d0683a" : "#f9f2e8"} stroke="#1d1b18" strokeWidth="1.6" />
            <text x="487" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill={clampedStep >= 4 ? "#fff" : "#1d1b18"}>Postgres + Queue</text>
            <text x="487" y="118" textAnchor="middle" fontSize="9" fill={clampedStep >= 4 ? "#fff3ec" : "#4e473e"}>ACID + async jobs</text>
          </svg>
        </div>
      )}

      <p className="text-center font-mono-code text-[11px] text-[var(--text-muted)]">
        Click any block or press ← / → arrow keys to step through the real-world flow
      </p>
    </div>
  );
}
