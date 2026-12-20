"use client";

import React from "react";
import { motion } from "framer-motion";
import type { Lesson } from "@/types/codeverse";
import type { SupportedTeachingLocale } from "@/lib/locales";
import { getNodesForType } from "@/data/diagram-nodes";
import { DiagramSimulators } from "@/components/lesson/DiagramSimulators";
import { getUIStrings } from "@/lib/i18n";
import { inferIsoShape, IsometricGlyph } from "@/components/lesson/IsometricGlyph";

// Coordinates on a 560x270 isometric stage for up to 5 nodes
const ISO_POSITIONS = [
  { x: 96, y: 74 },
  { x: 280, y: 64 },
  { x: 462, y: 92 },
  { x: 170, y: 186 },
  { x: 382, y: 196 },
];

export function ConceptDiagram({
  type,
  activeStep = 0,
  onSelectStep,
  language = "en",
  nativeNote,
}: {
  type: Lesson["diagramType"];
  activeStep?: number;
  onSelectStep?: (step: number) => void;
  language?: SupportedTeachingLocale;
  nativeNote?: string;
}) {
  const nodes = getNodesForType(type).slice(0, 5);
  const clampedStep = Math.min(nodes.length - 1, Math.max(0, activeStep));
  const activeNode = nodes[clampedStep];
  const t = getUIStrings(language);

  const showVectorPreview =
    type === "rag-flow" ||
    type === "transformer" ||
    type === "neural-net" ||
    type === "netflix-stream";

  // Deterministic illustration vector shown only on ML/embedding/ranking diagrams
  const seed = (clampedStep + 1) * 0.17 + type.length * 0.03;
  const vecA = [0.8, 0.7, 0.2].map((v, i) => Number(Math.min(0.99, Math.max(0.12, v - ((seed + i * 0.11) % 0.25))).toFixed(2)));
  const vecB = [0.9, 0.6, 0.1].map((v, i) => Number(Math.min(0.98, Math.max(0.1, v + ((seed + i * 0.07) % 0.18) - 0.08)).toFixed(2)));
  const matchScore = Number(
    Math.min(0.97, Math.max(0.42, 1 - (Math.abs(vecA[0] - vecB[0]) + Math.abs(vecA[1] - vecB[1])) * 0.65)).toFixed(2)
  );

  return (
    <div className="space-y-4">
      {/* CodeVerse Interactive Isometric Stage (distinct Slate & Cobalt accent) */}
      <div
        className="relative overflow-hidden rounded-[22px] border-2 border-[#0f172a] bg-[#f8fafc] p-3 text-[#0f172a] sm:p-4"
        style={{
          boxShadow: "4px 5px 0 #3730a3",
          backgroundImage:
            "repeating-linear-gradient(30deg, rgba(67,56,202,0.06) 0, rgba(67,56,202,0.06) 1px, transparent 1px, transparent 36px), repeating-linear-gradient(150deg, rgba(15,118,110,0.06) 0, rgba(15,118,110,0.06) 1px, transparent 1px, transparent 36px)",
        }}
      >
        {/* Top KPI Metric Strip */}
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-5">
          {nodes.map((n, i) => {
            const isActive = i === clampedStep;
            const reached = i <= clampedStep;
            return (
              <button
                key={n.label}
                type="button"
                onClick={() => onSelectStep?.(i)}
                className={`flex flex-col items-start rounded-xl border px-2.5 py-2 text-left font-mono-code transition ${
                  isActive
                    ? "border-[2px] border-[#1d1b18] bg-[#cfe3b2] shadow-[2px_3px_0_#1d1b18]"
                    : reached
                      ? "border-[#c2b4a0] bg-[#f9f2e8]/95"
                      : "border-[#ddd3c5] bg-[#f9f2e8]/60 opacity-75"
                }`}
              >
                <span className="line-clamp-1 text-[9px] font-semibold uppercase tracking-wider text-[#625b52]">
                  {n.label}
                </span>
                <span className="mt-0.5 line-clamp-1 text-xs font-extrabold tabular-nums text-[#1d1b18]">
                  {reached ? n.stat : "—"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Isometric Flow SVG Stage */}
        <div className="mt-3 overflow-hidden">
          <svg
            viewBox="0 0 560 260"
            className="mx-auto block w-full max-w-[680px] select-none"
            role="img"
            aria-label={`Interactive isometric diagram for ${type}`}
          >
            {/* Connectors between consecutive nodes */}
            {nodes.map((n, i) => {
              if (i >= nodes.length - 1) return null;
              const a = ISO_POSITIONS[i];
              const b = ISO_POSITIONS[i + 1];
              const reached = i < clampedStep;
              const midX = (a.x + b.x) / 2;
              const midY = (a.y + b.y) / 2;
              return (
                <g key={`edge-${n.label}`}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={reached ? "#3a8f4d" : "#1d1b18"}
                    strokeWidth={reached ? 2.8 : 2}
                    strokeDasharray={reached ? undefined : "6 5"}
                    strokeOpacity={reached ? 0.95 : 0.45}
                    className={reached ? "cv-iso-dash" : undefined}
                  />
                  {/* Moving / resting status dot */}
                  <circle
                    cx={midX}
                    cy={midY}
                    r={reached ? 6 : 11}
                    fill={reached ? "#3a8f4d" : "#d0683a"}
                    stroke="#1d1b18"
                    strokeWidth="2"
                  />
                  {!reached && (
                    <text
                      x={midX}
                      y={midY + 3.5}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="800"
                      fill="#fff"
                      fontFamily="monospace"
                    >
                      ???
                    </text>
                  )}
                </g>
              );
            })}

            {/* Isometric Nodes (dynamic shape per concept: user, db, catalog, pipeline, webpage, network, signal, shield...) */}
            {nodes.map((node, i) => {
              const pos = ISO_POSITIONS[i];
              const isActive = i === clampedStep;
              const isReached = i <= clampedStep;
              const shape = inferIsoShape(node.label, node.example);
              const shortLabel = node.label.length > 16 ? `${node.label.slice(0, 15)}…` : node.label;

              return (
                <g
                  key={`node-${node.label}`}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => onSelectStep?.(i)}
                  className="cursor-pointer"
                  style={{ opacity: isReached ? 1 : 0.56 }}
                >
                  {/* Subtle pulse ring behind active node */}
                  {isActive && (
                    <circle
                      cx="0"
                      cy="0"
                      r="34"
                      fill="#cfe3b2"
                      stroke="#3a8f4d"
                      strokeWidth="1.5"
                      className="cv-iso-pulse"
                    />
                  )}

                  {/* Hard offset shadow under isometric icon */}
                  <ellipse cx="2" cy="24" rx="28" ry="9" fill="#1d1b18" fillOpacity={isActive ? 0.22 : 0.1} />

                  {/* Dynamic Isometric Icon (gently floats when active) */}
                  <g className={isActive ? "cv-iso-float" : undefined}>
                    <g transform={isActive ? "scale(1.1)" : "scale(1)"}>
                      <IsometricGlyph shape={shape} colorIndex={i} isActive={isActive} />
                    </g>
                  </g>

                  {/* Tiny step badge circle on top-right corner */}
                  <g transform="translate(24, -22)">
                    <circle cx="0" cy="0" r="8.5" fill={isActive ? "#cfe3b2" : "#fffdf9"} stroke="#1d1b18" strokeWidth="1.6" />
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fontSize="8"
                      fontWeight="800"
                      fill="#1d1b18"
                      fontFamily="monospace"
                    >
                      {i + 1}
                    </text>
                  </g>

                  {/* Hard-shadow Pill Label */}
                  <g transform="translate(0, 40)">
                    <rect
                      x="-56"
                      y="-9.5"
                      width="112"
                      height="21"
                      rx="10.5"
                      fill="#1d1b18"
                      transform="translate(2, 2.5)"
                    />
                    <rect
                      x="-56"
                      y="-9.5"
                      width="112"
                      height="21"
                      rx="10.5"
                      fill={isActive ? "#cfe3b2" : "#ffffff"}
                      stroke="#1d1b18"
                      strokeWidth="1.8"
                    />
                    <text
                      x="0"
                      y="4.5"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#1d1b18"
                      fontFamily="monospace"
                    >
                      {shortLabel}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* MLCrunch Magnifier Callout: "INSIDE THE <ACTIVE BLOCK>" */}
        <motion.div
          key={`${type}-${clampedStep}`}
          initial={{ opacity: 0.75, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-2 rounded-2xl border-[2.2px] border-[#1d1b18] bg-[#fffdf9] p-3.5 sm:p-4"
          style={{ boxShadow: "3px 4px 0 #1d1b18" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#625b52]">
              {t.insideTheBlock(activeNode.label)}
            </span>
            <span className="rounded-full border border-[#1d1b18] bg-[#cfe3b2] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[#1d1b18]">
              {activeNode.example}
            </span>
          </div>

          {/* Numeric Signal / Vector Bar Strip (ML, RAG, Transformer & Ranking diagrams only) */}
          {showVectorPreview && (
          <div className="mt-2.5 space-y-1.5 font-mono-code text-[11px]">
            <div className="grid grid-cols-[54px_repeat(3,1fr)] items-center gap-1.5">
              <span className="font-bold text-[#1d1b18]">input</span>
              {vecA.map((val, idx) => (
                <div
                  key={`a-${idx}`}
                  className="rounded-lg border-[1.5px] border-[#1d1b18] py-1 text-center font-bold tabular-nums text-[#1d1b18]"
                  style={{ background: ["#9d90d6", "#b8aee8", "#d7d0f3"][idx] }}
                >
                  {val.toFixed(1)}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-[54px_repeat(3,1fr)] items-center gap-1.5">
              <span className="font-bold text-[#1d1b18]">state</span>
              {vecB.map((val, idx) => (
                <div
                  key={`b-${idx}`}
                  className="rounded-lg border-[1.5px] border-[#1d1b18] py-1 text-center font-bold tabular-nums text-[#1d1b18]"
                  style={{ background: ["#d0683a", "#e49672", "#f3c7b2"][idx] }}
                >
                  {val.toFixed(1)}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="w-16 shrink-0 text-[10px] font-bold text-[#1d1b18]">Match</span>
              <div className="h-3.5 flex-1 overflow-hidden rounded-full border-[1.8px] border-[#1d1b18] bg-[#ebe0d1]">
                <div
                  className="h-full bg-[#3a8f4d] transition-all duration-300"
                  style={{ width: `${Math.round(matchScore * 100)}%` }}
                />
              </div>
              <span className="w-9 text-right text-[11px] font-extrabold text-[#2f7d41] tabular-nums">
                {matchScore.toFixed(2)}
              </span>
            </div>
          </div>
          )}

          <p className={`mt-2.5 text-xs leading-relaxed text-[#1d1b18] ${language === "te" ? "font-telugu" : ""}`}>
            {language === "te"
              ? activeNode.telugu
              : language === "en"
                ? activeNode.english
                : nativeNote ?? activeNode.english}
          </p>
        </motion.div>
      </div>

      {/* Interactive Micro-Simulator below the isometric stage */}
      <DiagramSimulators type={type} clampedStep={clampedStep} />
    </div>
  );
}
