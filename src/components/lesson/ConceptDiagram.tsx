"use client";

import React from "react";
import type { Lesson } from "@/types/codeverse";

export function ConceptDiagram({ type }: { type: Lesson["diagramType"] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[#07090e] p-5">
      {type === "cpu-ram" && (
        <svg viewBox="0 0 600 130" className="mx-auto w-full min-w-[420px] max-w-2xl" role="img" aria-label="Storage to RAM to CPU flow">
          <rect x="20" y="25" width="140" height="80" rx="10" fill="#111520" stroke="#475569" strokeWidth="1.5" />
          <text x="90" y="58" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">SSD Storage</text>
          <text x="90" y="79" textAnchor="middle" fill="#94a3b8" fontSize="11">Permanent Files</text>
          <path d="M168 65 L220 65" stroke="#5b6ef5" strokeWidth="2" markerEnd="url(#arr)" />
          <rect x="230" y="25" width="140" height="80" rx="10" fill="#111520" stroke="#5b6ef5" strokeWidth="1.5" />
          <text x="300" y="58" textAnchor="middle" fill="#a6b2ff" fontSize="13" fontWeight="700">RAM Memory</text>
          <text x="300" y="79" textAnchor="middle" fill="#94a3b8" fontSize="11">Fast &amp; Temporary</text>
          <path d="M378 65 L430 65" stroke="#10b981" strokeWidth="2" markerEnd="url(#arr-g)" />
          <rect x="440" y="25" width="140" height="80" rx="10" fill="#111520" stroke="#10b981" strokeWidth="1.5" />
          <text x="510" y="58" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">CPU Brain</text>
          <text x="510" y="79" textAnchor="middle" fill="#94a3b8" fontSize="11">Executes Code</text>
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#5b6ef5" />
            </marker>
            <marker id="arr-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#10b981" />
            </marker>
          </defs>
        </svg>
      )}

      {type === "adk-agent" && (
        <svg viewBox="0 0 640 210" className="mx-auto w-full min-w-[460px] max-w-2xl" role="img" aria-label="Google ADK Multi-Agent Architecture">
          <rect x="20" y="80" width="110" height="50" rx="10" fill="#111520" stroke="#64748b" strokeWidth="1.5" />
          <text x="75" y="103" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">Runner</text>
          <text x="75" y="119" textAnchor="middle" fill="#94a3b8" fontSize="10">user prompt</text>

          <path d="M135 105 L175 105" stroke="#5b6ef5" strokeWidth="2" markerEnd="url(#adk-arr)" />

          <rect x="180" y="20" width="235" height="170" rx="12" fill="rgba(91,110,245,0.06)" stroke="#5b6ef5" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="297" y="40" textAnchor="middle" fill="#a6b2ff" fontSize="11" fontWeight="700">SequentialAgent (Root)</text>

          <rect x="200" y="55" width="95" height="44" rx="8" fill="#111520" stroke="#10b981" strokeWidth="1.5" />
          <text x="247" y="75" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">LlmAgent A</text>
          <text x="247" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">flights tool</text>

          <rect x="305" y="55" width="95" height="44" rx="8" fill="#111520" stroke="#10b981" strokeWidth="1.5" />
          <text x="352" y="75" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">LlmAgent B</text>
          <text x="352" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">hotels tool</text>

          <path d="M247 102 L297 125" stroke="#64748b" strokeWidth="1.5" />
          <path d="M352 102 L297 125" stroke="#64748b" strokeWidth="1.5" />

          <rect x="215" y="128" width="165" height="46" rx="8" fill="#111520" stroke="#5b6ef5" strokeWidth="1.5" />
          <text x="297" y="149" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700">Summarizer Agent</text>
          <text x="297" y="164" textAnchor="middle" fill="#94a3b8" fontSize="9">reads output_key state</text>

          <path d="M420 105 L465 105" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#adk-arr-a)" />

          <rect x="470" y="55" width="150" height="100" rx="10" fill="#111520" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="545" y="88" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">SessionService</text>
          <text x="545" y="108" textAnchor="middle" fill="#94a3b8" fontSize="10">Shared Memory</text>
          <text x="545" y="126" textAnchor="middle" fill="#94a3b8" fontSize="9">flight_info / hotel_info</text>
          <text x="545" y="142" textAnchor="middle" fill="#64748b" fontSize="9">adk web trace log</text>

          <defs>
            <marker id="adk-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#5b6ef5" />
            </marker>
            <marker id="adk-arr-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#f59e0b" />
            </marker>
          </defs>
        </svg>
      )}

      {type === "neural-net" && (
        <svg viewBox="0 0 600 185" className="mx-auto w-full min-w-[420px] max-w-2xl" role="img" aria-label="Neural Network Architecture">
          {/* Connections */}
          {[45, 95, 145].map((y1) =>
            [35, 75, 115, 155].map((y2) => (
              <line key={`i-${y1}-${y2}`} x1="115" y1={y1} x2="295" y2={y2} stroke="rgba(148,163,184,0.2)" strokeWidth="1" />
            ))
          )}
          {[35, 75, 115, 155].map((y1) =>
            [65, 125].map((y2) => (
              <line key={`h-${y1}-${y2}`} x1="295" y1={y1} x2="475" y2={y2} stroke="rgba(91,110,245,0.35)" strokeWidth="1.2" />
            ))
          )}
          {/* Nodes */}
          {[45, 95, 145].map((y, i) => (
            <circle key={`in-${i}`} cx="115" cy={y} r="14" fill="#111520" stroke="#64748b" strokeWidth="1.8" />
          ))}
          {[35, 75, 115, 155].map((y, i) => (
            <circle key={`hd-${i}`} cx="295" cy={y} r="14" fill="#111520" stroke="#5b6ef5" strokeWidth="1.8" />
          ))}
          {[65, 125].map((y, i) => (
            <circle key={`out-${i}`} cx="475" cy={y} r="14" fill="#111520" stroke="#10b981" strokeWidth="1.8" />
          ))}
          <text x="115" y="176" textAnchor="middle" fill="#94a3b8" fontSize="11">Input Layer (x)</text>
          <text x="295" y="179" textAnchor="middle" fill="#a6b2ff" fontSize="11">Hidden Layer (ReLU)</text>
          <text x="475" y="176" textAnchor="middle" fill="#6ee7b7" fontSize="11">Output (ŷ)</text>
          <text x="385" y="20" textAnchor="middle" fill="#f59e0b" fontSize="10">← Backpropagation updates weights</text>
        </svg>
      )}

      {type === "system-design" && (
        <svg viewBox="0 0 640 165" className="mx-auto w-full min-w-[460px] max-w-2xl" role="img" aria-label="Scalable System Design Architecture">
          <rect x="15" y="58" width="85" height="48" rx="8" fill="#111520" stroke="#64748b" strokeWidth="1.5" />
          <text x="57" y="80" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="700">Users</text>
          <text x="57" y="95" textAnchor="middle" fill="#94a3b8" fontSize="9">Web / Mobile</text>

          <path d="M104 82 L135 82" stroke="#5b6ef5" strokeWidth="1.8" markerEnd="url(#sd-arr)" />

          <rect x="140" y="48" width="115" height="68" rx="8" fill="#111520" stroke="#5b6ef5" strokeWidth="1.5" />
          <text x="197" y="74" textAnchor="middle" fill="#a6b2ff" fontSize="11" fontWeight="700">Load Balancer</text>
          <text x="197" y="91" textAnchor="middle" fill="#94a3b8" fontSize="9">+ Rate Limiter</text>
          <text x="197" y="105" textAnchor="middle" fill="#64748b" fontSize="8">429 protection</text>

          <path d="M259 68 L295 45" stroke="#64748b" strokeWidth="1.5" />
          <path d="M259 96 L295 118" stroke="#64748b" strokeWidth="1.5" />

          <rect x="300" y="20" width="120" height="48" rx="8" fill="#111520" stroke="#10b981" strokeWidth="1.5" />
          <text x="360" y="43" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">API Server 1</text>
          <text x="360" y="57" textAnchor="middle" fill="#94a3b8" fontSize="9">Stateless</text>

          <rect x="300" y="96" width="120" height="48" rx="8" fill="#111520" stroke="#10b981" strokeWidth="1.5" />
          <text x="360" y="119" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">API Server 2</text>
          <text x="360" y="133" textAnchor="middle" fill="#94a3b8" fontSize="9">Auto-scaled</text>

          <path d="M424 44 L475 44" stroke="#f59e0b" strokeWidth="1.5" />
          <path d="M424 120 L475 120" stroke="#5b6ef5" strokeWidth="1.5" />

          <rect x="480" y="20" width="140" height="48" rx="8" fill="#111520" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="550" y="43" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Redis Cache</text>
          <text x="550" y="57" textAnchor="middle" fill="#94a3b8" fontSize="9">Hot reads (2ms)</text>

          <rect x="480" y="96" width="140" height="48" rx="8" fill="#111520" stroke="#5b6ef5" strokeWidth="1.5" />
          <text x="550" y="119" textAnchor="middle" fill="#a6b2ff" fontSize="11" fontWeight="700">PostgreSQL + Queue</text>
          <text x="550" y="133" textAnchor="middle" fill="#94a3b8" fontSize="9">Persistent + Async</text>

          <defs>
            <marker id="sd-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#5b6ef5" />
            </marker>
          </defs>
        </svg>
      )}

      {type === "binary" && (
        <div className="flex flex-col items-center gap-3">
          <div className="grid grid-cols-4 gap-2.5 text-center sm:gap-3">
            {[
              { weight: "8", bit: "0", on: false },
              { weight: "4", bit: "1", on: true },
              { weight: "2", bit: "0", on: false },
              { weight: "1", bit: "1", on: true },
            ].map((cell) => (
              <div
                key={cell.weight}
                className={`w-14 rounded-xl border p-2.5 sm:w-16 sm:p-3 ${
                  cell.on
                    ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-200"
                    : "border-slate-700 bg-slate-900/70 text-slate-500"
                }`}
              >
                <p className="text-[10px]">2^{Math.log2(Number(cell.weight))}</p>
                <p className="tabular-nums text-xl font-bold">{cell.bit}</p>
                <p className="text-[10px]">val: {cell.weight}</p>
              </div>
            ))}
          </div>
          <p className="font-mono-code text-xs text-slate-300">Binary 0101 = 4 + 1 = Decimal 5</p>
        </div>
      )}

      {type === "memory-box" && (
        <div className="flex flex-wrap items-center justify-center gap-3 py-2">
          {[
            { name: "student_name", val: '"Ananya"', type: "str", color: "border-emerald-500/40 text-emerald-300" },
            { name: "age", val: "20", type: "int", color: "border-amber-500/40 text-amber-300" },
            { name: "gpa", val: "9.1", type: "float", color: "border-indigo-500/40 text-indigo-300" },
            { name: "is_enrolled", val: "True", type: "bool", color: "border-slate-500/50 text-slate-200" },
          ].map((b) => (
            <div key={b.name} className={`w-28 rounded-xl border bg-slate-900/80 p-3 text-center sm:w-32 ${b.color}`}>
              <p className="font-mono-code text-[10px] text-slate-400">{b.name}</p>
              <p className="mt-1 font-mono-code text-sm font-bold sm:text-base">{b.val}</p>
              <p className="mt-1 text-[10px] opacity-80">type: {b.type}</p>
            </div>
          ))}
        </div>
      )}

      {type === "list-grid" && (
        <div className="flex flex-col items-center gap-2 py-2">
          <div className="flex flex-wrap justify-center gap-2">
            {["mango", "banana", "apple", "orange"].map((item, idx) => (
              <div key={item} className="w-20 rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-2.5 text-center sm:w-24 sm:p-3">
                <p className="font-mono-code text-[10px] text-indigo-300">index {idx}</p>
                <p className="mt-1 font-mono-code text-xs font-bold text-white">&apos;{item}&apos;</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-400">Zero-based indexing: first element is always fruits[0]</p>
        </div>
      )}

      {type === "rag-flow" && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs">
          {["User Query", "Embed Vector", "Vector DB Search", "Top-K Chunks", "LLM + Context", "Grounded Answer"].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div className="rounded-lg border border-indigo-500/35 bg-slate-900 px-3 py-2 font-medium text-slate-100">
                {step}
              </div>
              {i < arr.length - 1 && <span className="text-slate-500">→</span>}
            </React.Fragment>
          ))}
        </div>
      )}

      {!["cpu-ram", "adk-agent", "neural-net", "system-design", "binary", "memory-box", "list-grid", "rag-flow"].includes(type) && (
        <div className="flex flex-wrap items-center justify-center gap-3 py-2 text-xs">
          <div className="rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 font-semibold text-slate-200">
            Input / State
          </div>
          <span className="text-slate-500">→</span>
          <div className="rounded-lg border border-indigo-500/50 bg-indigo-500/10 px-4 py-3 font-semibold text-indigo-200">
            {type === "if-else"
              ? "Condition Check (True/False)"
              : type === "loop"
                ? "Repeat Block While True"
                : type === "function"
                  ? "Reusable def Block"
                  : type === "oop-blueprint"
                    ? "Class Blueprint → Object"
                    : type === "big-o"
                      ? "O(1) < O(log n) < O(n) < O(n²)"
                      : type === "sql-join"
                        ? "Table A ⋈ Table B (ON key)"
                        : "Translate & Execute"}
          </div>
          <span className="text-slate-500">→</span>
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-semibold text-emerald-200">
            Output / Result
          </div>
        </div>
      )}
    </div>
  );
}
