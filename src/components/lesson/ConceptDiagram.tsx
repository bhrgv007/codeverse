"use client";

import React from "react";
import type { Lesson } from "@/types/codeverse";

export function ConceptDiagram({ type }: { type: Lesson["diagramType"] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#070b14] p-5">
      {type === "cpu-ram" && (
        <svg viewBox="0 0 600 130" className="w-full" role="img" aria-label="Storage to RAM to CPU flow">
          <rect x="20" y="25" width="140" height="80" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="90" y="58" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="700">SSD Storage</text>
          <text x="90" y="80" textAnchor="middle" fill="#94a3b8" fontSize="11">Permanent Files</text>
          <path d="M168 65 L220 65" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arr)" />
          <rect x="230" y="25" width="140" height="80" rx="12" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1.5" />
          <text x="300" y="58" textAnchor="middle" fill="#a78bfa" fontSize="13" fontWeight="700">RAM Memory</text>
          <text x="300" y="80" textAnchor="middle" fill="#94a3b8" fontSize="11">Fast &amp; Temporary</text>
          <path d="M378 65 L430 65" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arr)" />
          <rect x="440" y="25" width="140" height="80" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="510" y="58" textAnchor="middle" fill="#22d3ee" fontSize="13" fontWeight="700">CPU Brain</text>
          <text x="510" y="80" textAnchor="middle" fill="#94a3b8" fontSize="11">Executes Code</text>
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#60a5fa" />
            </marker>
          </defs>
        </svg>
      )}

      {type === "binary" && (
        <div className="flex flex-col items-center gap-3">
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { weight: "8", bit: "0", on: false },
              { weight: "4", bit: "1", on: true },
              { weight: "2", bit: "0", on: false },
              { weight: "1", bit: "1", on: true },
            ].map((cell) => (
              <div
                key={cell.weight}
                className={`w-16 rounded-xl border p-3 ${
                  cell.on
                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                    : "border-slate-700 bg-slate-900/70 text-slate-500"
                }`}
              >
                <p className="text-[10px]">2^{Math.log2(Number(cell.weight))}</p>
                <p className="text-xl font-bold">{cell.bit}</p>
                <p className="text-[10px]">val: {cell.weight}</p>
              </div>
            ))}
          </div>
          <p className="font-mono-code text-xs text-cyan-300">Binary 0101 = 4 + 1 = Decimal 5</p>
        </div>
      )}

      {type === "memory-box" && (
        <div className="flex flex-wrap items-center justify-center gap-4 py-2">
          {[
            { name: "student_name", val: '"Ananya"', type: "str", color: "border-emerald-400/50 text-emerald-300" },
            { name: "age", val: "20", type: "int", color: "border-amber-400/50 text-amber-300" },
            { name: "gpa", val: "9.1", type: "float", color: "border-cyan-400/50 text-cyan-300" },
            { name: "is_enrolled", val: "True", type: "bool", color: "border-violet-400/50 text-violet-300" },
          ].map((b) => (
            <div key={b.name} className={`w-32 rounded-xl border bg-slate-900/80 p-3 text-center ${b.color}`}>
              <p className="font-mono-code text-[10px] text-slate-400">{b.name}</p>
              <p className="mt-1 font-mono-code text-base font-bold">{b.val}</p>
              <p className="mt-1 text-[10px] opacity-80">type: {b.type}</p>
            </div>
          ))}
        </div>
      )}

      {type === "list-grid" && (
        <div className="flex flex-col items-center gap-2 py-2">
          <div className="flex flex-wrap justify-center gap-2">
            {["mango", "banana", "apple", "orange"].map((item, idx) => (
              <div key={item} className="w-24 rounded-xl border border-violet-500/40 bg-violet-500/10 p-3 text-center">
                <p className="font-mono-code text-[10px] text-cyan-300">index {idx}</p>
                <p className="mt-1 font-mono-code text-xs font-bold text-white">&apos;{item}&apos;</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-400">Zero-based indexing: first element is always fruits[0]</p>
        </div>
      )}

      {type === "rag-flow" && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs">
          {["User Query", "Embed Vector", "Vector DB Search", "Top-K Chunks", "LLM + Context", "Grounded Telugu Answer"].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div className="rounded-xl border border-cyan-500/30 bg-slate-900 px-3 py-2 font-medium text-cyan-200">
                {step}
              </div>
              {i < arr.length - 1 && <span className="text-violet-400">→</span>}
            </React.Fragment>
          ))}
        </div>
      )}

      {!["cpu-ram", "binary", "memory-box", "list-grid", "rag-flow"].includes(type) && (
        <div className="flex flex-wrap items-center justify-center gap-3 py-2 text-xs">
          <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-3 font-semibold text-violet-200">
            Input / State
          </div>
          <span className="text-cyan-400">→</span>
          <div className="rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-3 font-semibold text-blue-200">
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
          <span className="text-cyan-400">→</span>
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-semibold text-emerald-200">
            Output / Result
          </div>
        </div>
      )}
    </div>
  );
}
