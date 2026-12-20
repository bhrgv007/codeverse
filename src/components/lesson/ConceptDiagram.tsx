"use client";

import React from "react";
import { motion } from "framer-motion";
import type { Lesson } from "@/types/codeverse";

interface DiagramNodeInfo {
  label: string;
  stat: string;
  telugu: string;
  english: string;
}

const NODE_DETAILS: Record<string, DiagramNodeInfo[]> = {
  "cpu-ram": [
    { label: "SSD Storage", stat: "512 GB · ~100k ns", telugu: "Power off అయినా files, OS, code permanently ఉండే cupboard.", english: "Non-volatile persistent storage." },
    { label: "RAM Memory", stat: "16 GB · ~100 ns", telugu: "ప్రస్తుతం open చేసిన apps ఉండే fast temporary working desk.", english: "Volatile primary memory for active data." },
    { label: "CPU Brain", stat: "3.2 GHz · ~1 ns", telugu: "Instructions fetch → decode → execute చేసే core engine.", english: "Executes instructions from L1 cache & registers." },
  ],
  "adk-agent": [
    { label: "Runner", stat: "1 orchestrator", telugu: "User prompt తీసుకుని మొత్తం multi-agent lifecycle ని drive చేసే engine.", english: "Executes root agent & streams events." },
    { label: "Parallel / LlmAgent", stat: "2+ concurrent", telugu: "Specialist agents ఒకేసారి concurrent గా పనిచేస్తాయి.", english: "Runs independent LlmAgents in parallel." },
    { label: "SequentialAgent", stat: "deterministic", telugu: "Outputs ని strict order లో Summarizer కి pass చేస్తుంది.", english: "Guarantees predictable step ordering." },
    { label: "SessionService", stat: "shared state", telugu: "అన్ని agents share చేసుకునే memory (`output_key`).", english: "Stores history, state, & adk web traces." },
  ],
  "neural-net": [
    { label: "Input Layer (x)", stat: "features vector", telugu: "Raw features లేదా text embeddings numbers గా లోపలికి వస్తాయి.", english: "Normalized numeric feature vector." },
    { label: "Hidden Layer (ReLU)", stat: "Wx + b → max(0,z)", telugu: "Non-linear patterns నేర్చుకుంటుంది.", english: "Weighted sum + nonlinear activation." },
    { label: "Output (ŷ) & Loss", stat: "error score", telugu: "Prediction బయటికి వచ్చి error measure అవుతుంది.", english: "Compares prediction against target." },
    { label: "Backpropagation", stat: "∇W update", telugu: "Error తగ్గేలా ప్రతి weight update అవుతుంది.", english: "Chain rule gradients for optimizer." },
  ],
  "system-design": [
    { label: "Users", stat: "100k+ req/s", telugu: "Web & mobile traffic incoming.", english: "Global client requests." },
    { label: "Load Balancer", stat: "429 guard", telugu: "Traffic split చేసి abusive bursts block చేస్తుంది.", english: "Routes traffic & enforces rate limits." },
    { label: "API Servers", stat: "stateless × N", telugu: "Auto-scale అవుతూ logic execute చేస్తాయి.", english: "Horizontally scalable compute." },
    { label: "Redis Cache", stat: "~2 ms HIT", telugu: "Hot queries ని fast memory లో serve చేస్తుంది.", english: "In-memory cache with TTL expiry." },
    { label: "Postgres + Queue", stat: "ACID + async", telugu: "Persistent data + background job queue.", english: "Durable store & decoupled workers." },
  ],
  "rag-flow": [
    { label: "User Query", stat: "raw prompt", telugu: "User అడిగిన Telugu / English question.", english: "Incoming natural-language query." },
    { label: "Embed Vector", stat: "768–1536 dims", telugu: "Question meaning ని numbers array గా మారుస్తుంది.", english: "Dense semantic representation." },
    { label: "Vector DB", stat: "top-k = 3", telugu: "Meaning తో similar chunks retrieve చేస్తుంది.", english: "Nearest-neighbor similarity search." },
    { label: "LLM + Context", stat: "grounded", telugu: "Retrieved chunks తో accurate answer రాస్తుంది.", english: "Minimizes hallucinations with citations." },
  ],
};

function getNodesForType(type: Lesson["diagramType"]): DiagramNodeInfo[] {
  if (NODE_DETAILS[type]) return NODE_DETAILS[type];
  return [
    { label: "Input / State", stat: "step 1", telugu: "Program తీసుకునే raw values.", english: "Initial inputs or arguments." },
    { label: "Core Logic", stat: "step 2", telugu: "Condition, loop, లేదా function transformation.", english: "Executes main algorithm." },
    { label: "Output / Result", stat: "step 3", telugu: "Result print లేదా caller కి return అవుతుంది.", english: "Verified final output." },
  ];
}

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
      <div className="flex min-h-[160px] flex-wrap items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 sm:gap-3 sm:p-6">
        {nodes.map((node, i) => {
          const isActive = i === clampedStep;
          const isRevealed = i <= clampedStep;
          return (
            <React.Fragment key={node.label}>
              <motion.button
                type="button"
                initial={{ opacity: 0.3, scale: 0.96 }}
                animate={{
                  opacity: isRevealed ? 1 : 0.32,
                  scale: isActive ? 1.04 : 1,
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onClick={() => onSelectStep?.(i)}
                className={`min-w-[105px] rounded-xl border px-3.5 py-3 text-left transition ${
                  isActive
                    ? "border-[var(--text-primary)] bg-[var(--accent)] text-white shadow-sm"
                    : isRevealed
                      ? "border-[var(--text-primary)]/40 bg-[var(--sage)]/50 text-[var(--text-primary)]"
                      : "border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                }`}
              >
                <span className={`block font-mono-code text-[10px] ${isActive ? "text-white/80" : "text-[var(--text-muted)]"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-0.5 block text-xs font-bold leading-tight">{node.label}</span>
                <span className={`mt-1 block font-mono-code text-[10px] ${isActive ? "text-white/90" : "text-[var(--text-secondary)]"}`}>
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

      {/* Binary interactive bit grid */}
      {type === "binary" && (
        <div className="flex justify-center gap-2.5">
          {[
            { weight: "8", bit: "0", on: false },
            { weight: "4", bit: "1", on: true },
            { weight: "2", bit: "0", on: false },
            { weight: "1", bit: "1", on: true },
          ].map((c) => (
            <div
              key={c.weight}
              className={`w-14 rounded-xl border p-2 text-center font-mono-code ${
                c.on
                  ? "border-[var(--text-primary)] bg-[var(--sage)] text-[var(--sage-ink)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)]"
              }`}
            >
              <p className="text-[10px]">w:{c.weight}</p>
              <p className="tabular-nums text-lg font-bold">{c.bit}</p>
            </div>
          ))}
        </div>
      )}

      <p className="text-center font-mono-code text-[11px] text-[var(--text-muted)]">
        Click any block or press ← / → arrow keys to build up the diagram
      </p>
    </div>
  );
}
