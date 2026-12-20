"use client";

import React from "react";
import { motion } from "framer-motion";
import type { Lesson } from "@/types/codeverse";
import { getNodesForType } from "@/data/diagram-nodes";
import { DiagramSimulators } from "@/components/lesson/DiagramSimulators";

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

      <DiagramSimulators type={type} clampedStep={clampedStep} />

      <p className="text-center font-mono-code text-[11px] text-[var(--text-muted)]">
        Click any block or press ← / → arrow keys to step through the real-world flow
      </p>
    </div>
  );
}
