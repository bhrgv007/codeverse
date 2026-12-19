"use client";

import React, { useState } from "react";
import type { Lesson } from "@/types/codeverse";
import { Info } from "lucide-react";

interface DiagramNodeInfo {
  label: string;
  telugu: string;
  english: string;
}

const NODE_DETAILS: Record<string, DiagramNodeInfo[]> = {
  "cpu-ram": [
    { label: "SSD Storage", telugu: "Power off అయినా files, OS, code permanently ఉండే cupboard.", english: "Non-volatile persistent storage (high capacity, slower than RAM)." },
    { label: "RAM Memory", telugu: "ప్రస్తుతం open చేసిన apps ఉండే fast temporary working desk.", english: "Volatile primary memory (~100 ns latency) for active instructions & data." },
    { label: "CPU Brain", telugu: "Instructions అన్నీ fetch → decode → execute చేసే core engine.", english: "Executes arithmetic, logic, and control instructions from registers & L1 cache (~1 ns)." },
  ],
  "adk-agent": [
    { label: "Runner", telugu: "User prompt తీసుకుని మొత్తం multi-agent lifecycle ని drive చేసే engine.", english: "Executes the root agent, dispatches tool calls, and streams runtime events." },
    { label: "Parallel / LlmAgent", telugu: "Specialist agents (flights, hotels) ఒకేసారి concurrent గా పనిచేస్తాయి.", english: "LlmAgent wraps model + tools + instructions; ParallelAgent runs independent branches concurrently." },
    { label: "SequentialAgent", telugu: "Outputs ని strict order లో Summarizer agent కి pass చేసే deterministic pipeline.", english: "Guarantees predictable step-by-step execution without fragile LLM routing." },
    { label: "SessionService", telugu: "అన్ని agents share చేసుకునే persistent state & trace memory (`output_key`).", english: "Stores conversational history, shared state variables, and `adk web` traces." },
  ],
  "neural-net": [
    { label: "Input Layer (x)", telugu: "Raw features లేదా text embeddings numbers గా లోపలికి వస్తాయి.", english: "Receives normalized numeric feature vectors." },
    { label: "Hidden Layer (ReLU)", telugu: "`z = Wx + b` compute చేసి ReLU ద్వారా non-linear patterns నేర్చుకుంటుంది.", english: "Weighted sums + nonlinear activation extract hierarchical representations." },
    { label: "Output (ŷ) & Loss", telugu: "Prediction బయటికి వస్తుంది; error ని measure చేసి వెనక్కి trace చేస్తుంది.", english: "Compares prediction against target via loss function." },
    { label: "Backpropagation", telugu: "Error తగ్గేలా ప్రతి weight ని gradient direction లో update చేస్తుంది.", english: "Applies the chain rule to compute gradients for the optimizer." },
  ],
  "system-design": [
    { label: "Users (Web/Mobile)", telugu: "ఒకేసారి 1,00,000+ requests పంపే clients.", english: "Global traffic hitting CDN edge and API ingress." },
    { label: "Load Balancer + Rate Limiter", telugu: "Traffic ని equal గా split చేసి, bots/spikes ని 429 తో block చేస్తుంది.", english: "Distributes load across healthy servers and enforces request quotas." },
    { label: "Stateless API Servers", telugu: "Auto-scale అవుతూ fast business logic execute చేస్తాయి.", english: "Horizontally scalable compute nodes holding no local session state." },
    { label: "Redis Cache", telugu: "Repeated hot queries ని ~2ms లో serve చేసి DB load 90% తగ్గిస్తుంది.", english: "In-memory low-latency cache with explicit TTL expiration." },
    { label: "PostgreSQL + Queue", telugu: "Important data permanently store చేసి, slow jobs ని async గా process చేస్తుంది.", english: "Durable ACID database paired with message queues for background tasks." },
  ],
  "rag-flow": [
    { label: "User Query", telugu: "User అడిగిన Telugu లేదా English question.", english: "Incoming natural-language prompt." },
    { label: "Embed Vector", telugu: "Question meaning ని numbers array (embedding) గా మారుస్తుంది.", english: "Encodes semantic meaning into a dense vector." },
    { label: "Vector DB Search", telugu: "Exact keyword కాకుండా meaning తో top-k chunks వెతుకుతుంది.", english: "Approximate nearest-neighbor similarity search." },
    { label: "LLM + Context", telugu: "Retrieved chunks ని prompt లో కలిపి grounded, cited answer రాస్తుంది.", english: "Reduces hallucinations by grounding generation in private docs." },
  ],
};

function getNodesForType(type: Lesson["diagramType"]): DiagramNodeInfo[] {
  if (NODE_DETAILS[type]) return NODE_DETAILS[type];
  return [
    { label: "Input / State", telugu: "Program తీసుకునే raw values లేదా starting state.", english: "Initial inputs or arguments supplied to the block." },
    { label: "Core Logic", telugu: "Condition, loop, function, లేదా transformation జరిగే main step.", english: "Executes the deterministic algorithm or control flow." },
    { label: "Output / Result", telugu: "Computed value screen పై print లేదా caller కి return అవుతుంది.", english: "Final verified output or updated state." },
  ];
}

export function ConceptDiagram({ type }: { type: Lesson["diagramType"] }) {
  const nodes = getNodesForType(type);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeNode = nodes[activeIdx] ?? nodes[0];

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[#07090e] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>Interactive Diagram — click any block to inspect in Telugu &amp; English</span>
        <span className="tabular-nums font-mono-code text-slate-500">
          {activeIdx + 1} / {nodes.length}
        </span>
      </div>

      {/* Interactive Clickable Flow Nodes */}
      <div className="flex flex-wrap items-center justify-center gap-2 py-2 sm:gap-2.5">
        {nodes.map((node, i) => {
          const isActive = i === activeIdx;
          return (
            <React.Fragment key={node.label}>
              <button
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition sm:px-4 sm:py-3 ${
                  isActive
                    ? "border-[#5b6ef5] bg-[#5b6ef5]/20 text-white shadow-sm"
                    : "border-slate-700/80 bg-[#111520] text-slate-300 hover:border-slate-500 hover:text-white"
                }`}
              >
                <span className="mr-1.5 font-mono-code text-[10px] opacity-60">{i + 1}.</span>
                {node.label}
              </button>
              {i < nodes.length - 1 && (
                <span className="text-slate-600" aria-hidden="true">→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Optional compact SVG visual for Neural Net */}
      {type === "neural-net" && (
        <div className="overflow-x-auto pt-1">
          <svg viewBox="0 0 600 110" className="mx-auto w-full min-w-[360px] max-w-xl" role="img" aria-label="Neural Network layers">
            {[25, 55, 85].map((y1) =>
              [18, 42, 68, 92].map((y2) => (
                <line key={`i-${y1}-${y2}`} x1="120" y1={y1} x2="300" y2={y2} stroke="rgba(148,163,184,0.2)" strokeWidth="1" />
              ))
            )}
            {[18, 42, 68, 92].map((y1) =>
              [38, 72].map((y2) => (
                <line key={`h-${y1}-${y2}`} x1="300" y1={y1} x2="480" y2={y2} stroke="rgba(91,110,245,0.4)" strokeWidth="1.2" />
              ))
            )}
            {[25, 55, 85].map((y, i) => (
              <circle key={`in-${i}`} cx="120" cy={y} r="9" fill="#111520" stroke={activeIdx === 0 ? "#5b6ef5" : "#64748b"} strokeWidth="1.8" />
            ))}
            {[18, 42, 68, 92].map((y, i) => (
              <circle key={`hd-${i}`} cx="300" cy={y} r="9" fill="#111520" stroke={activeIdx === 1 ? "#5b6ef5" : "#475569"} strokeWidth="1.8" />
            ))}
            {[38, 72].map((y, i) => (
              <circle key={`out-${i}`} cx="480" cy={y} r="9" fill="#111520" stroke={activeIdx >= 2 ? "#10b981" : "#475569"} strokeWidth="1.8" />
            ))}
          </svg>
        </div>
      )}

      {/* Binary interactive bit grid */}
      {type === "binary" && (
        <div className="flex justify-center gap-2 pt-1">
          {[
            { weight: "8", bit: "0", on: false },
            { weight: "4", bit: "1", on: true },
            { weight: "2", bit: "0", on: false },
            { weight: "1", bit: "1", on: true },
          ].map((c) => (
            <div
              key={c.weight}
              className={`w-14 rounded-lg border p-2 text-center ${
                c.on ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-200" : "border-slate-700 bg-slate-900 text-slate-500"
              }`}
            >
              <p className="text-[10px]">{c.weight}</p>
              <p className="tabular-nums text-lg font-bold">{c.bit}</p>
            </div>
          ))}
        </div>
      )}

      {/* Active Node Inspector Panel */}
      {activeNode && (
        <div className="rounded-xl border border-slate-800 bg-[#0e1118] p-3.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-white">
            <Info className="h-3.5 w-3.5 text-[#a6b2ff]" />
            <span>{activeNode.label}</span>
          </div>
          <p className="font-telugu mt-1.5 text-xs leading-relaxed text-slate-200">
            {activeNode.telugu}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            <strong className="text-slate-300">English:</strong> {activeNode.english}
          </p>
        </div>
      )}
    </div>
  );
}
