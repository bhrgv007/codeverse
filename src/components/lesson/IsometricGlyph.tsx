"use client";

import React from "react";

export type IsoShape =
  // People & Clients
  | "user"
  | "mobile"
  | "webpage"
  | "video-player"
  // Cloud & Compute
  | "server"
  | "gpu-chip"
  | "container"
  | "lambda"
  | "runner-bot"
  | "cube"
  // AI / ML / LLM
  | "brain-nn"
  | "attention"
  | "embedding"
  | "tokenizer"
  | "prompt-card"
  | "rag-book"
  // Databases & Storage
  | "database"
  | "feature-store"
  | "cache-bolt"
  | "object-bucket"
  | "table-join"
  | "graph-net"
  | "catalog"
  | "memory-slot"
  // Flow & Pipelines
  | "pipeline"
  | "queue-stack"
  | "loop-cycle"
  // Network & Edge
  | "network"
  | "globe-cdn"
  | "load-balancer"
  | "signal"
  // Security, Control & CS Fundamentals
  | "security"
  | "lock-atomic"
  | "decision"
  | "code"
  | "clock-latency"
  | "chart-metric";

export const ISO_SHAPES: IsoShape[] = [
  "user",
  "mobile",
  "webpage",
  "video-player",
  "server",
  "gpu-chip",
  "container",
  "lambda",
  "runner-bot",
  "cube",
  "brain-nn",
  "attention",
  "embedding",
  "tokenizer",
  "prompt-card",
  "rag-book",
  "database",
  "feature-store",
  "cache-bolt",
  "object-bucket",
  "table-join",
  "graph-net",
  "catalog",
  "memory-slot",
  "pipeline",
  "queue-stack",
  "loop-cycle",
  "network",
  "globe-cdn",
  "load-balancer",
  "signal",
  "security",
  "lock-atomic",
  "decision",
  "code",
  "clock-latency",
  "chart-metric",
];

/**
 * Classifies any lesson node label / example into the best-matching
 * tactile MLCrunch-style isometric icon shape across Cloud, AI/ML,
 * Databases, Network, Security, Hardware, UI, and CS Fundamentals.
 */
export function inferIsoShape(label: string, example = ""): IsoShape {
  const s = `${label} ${example}`.toLowerCase();

  // People & Client UI
  if (/(mobile|android|ios|phone app|tap)/.test(s)) return "mobile";
  if (/(video|chunk|abr|play click|netflix|stream chunk|m4s|4k|1080p|360p)/.test(s)) return "video-player";
  if (/(user|you|client|customer|student|member|person|query|users)/.test(s)) return "user";
  if (/(homepage|webpage|page|ui|screen|browser|dashboard|feed|result|output|return)/.test(s)) return "webpage";

  // AI / ML / LLM
  if (/(attention|q\s*·\s*k|self-attention|transformer)/.test(s)) return "attention";
  if (/(embed|vector(?! db)|dense vector|cosine)/.test(s)) return "embedding";
  if (/(token|subword|bpe|next token|softmax)/.test(s)) return "tokenizer";
  if (/(neural|hidden layer|relu|backprop|input layer|loss|weight|perceptron)/.test(s)) return "brain-nn";
  if (/(prompt|instruction|few-shot|system prompt|context)/.test(s)) return "prompt-card";
  if (/(rag|knowledge|citation|grounded|document)/.test(s)) return "rag-book";
  if (/(agent|runner|llm|orchestrator|assistant|bot)/.test(s)) return "runner-bot";

  // Databases & Storage
  if (/(feature store|vector db|inverted index|search|retriev|rank|lookup)/.test(s)) return "feature-store";
  if (/(redis|lru|tao|cache|hit|ttl)/.test(s)) return "cache-bolt";
  if (/(ssd|s3|gcs|bucket|blob|object storage|file|archive)/.test(s)) return "object-bucket";
  if (/(join|left table|match key|joined|relation|sql table)/.test(s)) return "table-join";
  if (/(social graph|bfs|mutual|friend|node|edge|graph)/.test(s)) return "graph-net";
  if (/(ram|memory box|variable|slot|reassign|contiguous)/.test(s)) return "memory-slot";
  if (/(catalog|array|list|grid|matrix|sorted|tile|dict|hash|map)/.test(s)) return "catalog";
  if (/(postgres|database|\bdb\b|sql|storage|record|log|session)/.test(s)) return "database";

  // Security & Control
  if (/(lock|atomic|race|stock|mutex|idempotent)/.test(s)) return "lock-atomic";
  if (/(load balancer|rate limit|429|nginx|cloudflare)/.test(s)) return "load-balancer";
  if (/(guard|auth|shield|security|firewall|safe|kms|secret)/.test(s)) return "security";
  if (/(decision|condition|if\b|else\b|branch|pick middle|binary|compare|switch|exit)/.test(s)) return "decision";

  // Network & Edge
  if (/(cdn|open connect|isp|edge|globe|region|geo)/.test(s)) return "globe-cdn";
  if (/(network|cloud|aws|internet|dns|vpc|hop|mesh)/.test(s)) return "network";
  if (/(signal|bit\b|byte|switch|pulse|sensor)/.test(s)) return "signal";

  // Flow, Queues & Pipelines
  if (/(loop|repeat|initialize|check & body|cycle|retry)/.test(s)) return "loop-cycle";
  if (/(queue|sqs|kafka|stack|fifo|lifo|buffer|async|fan-out)/.test(s)) return "queue-stack";
  if (/(pipeline|stream|event|flow|sequential|etl|batch)/.test(s)) return "pipeline";

  // Hardware & Compute
  if (/(gpu|tpu|cpu|chip|processor|npu|accelerator|brain)/.test(s)) return "gpu-chip";
  if (/(container|docker|pod|k8s|kubernetes)/.test(s)) return "container";
  if (/(lambda|serverless|function|reusable|parameter)/.test(s)) return "lambda";
  if (/(code|compiler|translator|source|class|oop|blueprint)/.test(s)) return "code";
  if (/(latency|ms\b|time|clock|big-o|o\(1\)|o\(log|o\(n)/.test(s)) return "clock-latency";
  if (/(metric|chart|score|accuracy|eval|growth|stat)/.test(s)) return "chart-metric";
  if (/(server|api|worker|engine|compute|model)/.test(s)) return "server";

  return "cube";
}

const PALETTE = [
  { main: "#b8aee8", dark: "#8c7fcf", light: "#ddd6f7" }, // lavender
  { main: "#cfe3b2", dark: "#97ba6a", light: "#e8f2d8" }, // sage
  { main: "#e89872", dark: "#c96234", light: "#f7cbb6" }, // terracotta
  { main: "#b8dfd4", dark: "#7fb8a8", light: "#dcf1eb" }, // mint
  { main: "#efe4d5", dark: "#cbbba4", light: "#fcf7f0" }, // cream
];

export function IsometricGlyph({
  shape,
  colorIndex = 0,
  isActive = false,
}: {
  shape: IsoShape;
  colorIndex?: number;
  isActive?: boolean;
}) {
  const c = PALETTE[colorIndex % PALETTE.length];
  const sw = isActive ? 2.2 : 1.7;
  const ink = "#1d1b18";

  switch (shape) {
    case "user":
      return (
        <g>
          <polygon points="0,4 26,-9 0,-22 -26,-9" fill="#efe4d5" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="-26,-9 0,4 0,14 -26,1" fill="#d9cbb7" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="0,4 26,-9 26,1 0,14" fill="#c2b29c" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <path d="M-12,-2 C-12,-14 12,-14 12,-2 L10,1 C4,3 -4,3 -10,1 Z" fill="#9d90d6" stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="-21" r="8.5" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          <circle cx="-2.8" cy="-21.5" r="1.1" fill={ink} />
          <circle cx="2.8" cy="-21.5" r="1.1" fill={ink} />
        </g>
      );

    case "mobile":
      return (
        <g>
          <rect x="-14" y="-24" width="28" height="46" rx="6" fill="#1d1b18" stroke={ink} strokeWidth={sw} />
          <rect x="-10.5" y="-17" width="21" height="31" rx="3" fill={c.light} />
          <rect x="-7" y="-13" width="14" height="8" rx="2" fill="#9d90d6" stroke={ink} strokeWidth="0.9" />
          <rect x="-7" y="-2" width="14" height="4" rx="1.5" fill="#cfe3b2" />
          <rect x="-7" y="4" width="10" height="4" rx="1.5" fill="#e89872" />
          <circle cx="0" cy="18" r="1.8" fill="#efe4d5" />
        </g>
      );

    case "webpage":
      return (
        <g>
          <rect x="-26" y="-20" width="52" height="36" rx="7" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          <path d="M-26,-10 L26,-10" stroke={ink} strokeWidth="1.5" />
          <circle cx="-18" cy="-15" r="2" fill="#d0683a" />
          <circle cx="-12" cy="-15" r="2" fill="#cfe3b2" />
          <circle cx="-6" cy="-15" r="2" fill="#9d90d6" />
          <rect x="-20" y="-4" width="16" height="14" rx="2.5" fill={c.main} stroke={ink} strokeWidth="1.1" />
          <rect x="0" y="-4" width="20" height="5" rx="2" fill="#cfe3b2" stroke={ink} strokeWidth="1" />
          <rect x="0" y="4" width="14" height="5" rx="2" fill="#e89872" stroke={ink} strokeWidth="1" />
        </g>
      );

    case "video-player":
      return (
        <g>
          <rect x="-26" y="-19" width="52" height="34" rx="7" fill="#1d1b18" stroke={ink} strokeWidth={sw} />
          <polygon points="-6,-9 11,-2 -6,5" fill="#d0683a" stroke="#fffdf9" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="-20" y="8" width="40" height="3.5" rx="1.75" fill="#625b52" />
          <rect x="-20" y="8" width="24" height="3.5" rx="1.75" fill="#cfe3b2" />
        </g>
      );

    case "server":
      return (
        <g>
          <rect x="-22" y="-22" width="44" height="40" rx="6" fill={c.main} stroke={ink} strokeWidth={sw} />
          {[-14, -2, 10].map((y, idx) => (
            <g key={y}>
              <rect x="-16" y={y} width="32" height="8" rx="2" fill="#fffdf9" stroke={ink} strokeWidth="1.2" />
              <circle cx="-10" cy={y + 4} r="1.8" fill={idx === 1 ? "#d0683a" : "#3a8f4d"} />
              <line x1="-4" y1={y + 4} x2="11" y2={y + 4} stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
            </g>
          ))}
        </g>
      );

    case "gpu-chip":
      return (
        <g>
          {/* Chip pins */}
          {[-12, -4, 4, 12].map((p) => (
            <g key={p} stroke={ink} strokeWidth="2">
              <line x1={p} y1="-24" x2={p} y2="-18" />
              <line x1={p} y1="18" x2={p} y2="24" />
              <line x1="-24" y1={p} x2="-18" y2={p} />
              <line x1="18" y1={p} x2="24" y2={p} />
            </g>
          ))}
          <rect x="-18" y="-18" width="36" height="36" rx="6" fill={c.dark} stroke={ink} strokeWidth={sw} />
          <rect x="-11" y="-11" width="22" height="22" rx="3" fill={c.light} stroke={ink} strokeWidth="1.3" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={ink} fontFamily="monospace">
            CHIP
          </text>
        </g>
      );

    case "container":
      return (
        <g>
          <polygon points="0,-22 28,-8 0,6 -28,-8" fill="#dcf1eb" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="-28,-8 0,6 0,20 -28,6" fill="#7fb8a8" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="0,6 28,-8 28,6 0,20" fill="#5e9686" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          {[-18, -10, -2].map((x) => (
            <line key={x} x1={x} y1={-3 + (x + 28) * 0.5} x2={x} y2={7 + (x + 28) * 0.5} stroke={ink} strokeWidth="1.2" strokeOpacity="0.45" />
          ))}
        </g>
      );

    case "lambda":
      return (
        <g>
          <polygon points="0,-23 23,-10 23,11 0,23 -23,11 -23,-10" fill={c.light} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <text x="0" y="7" textAnchor="middle" fontSize="22" fontWeight="900" fill="#a54820" fontFamily="serif">
            λ
          </text>
        </g>
      );

    case "runner-bot":
      return (
        <g>
          <line x1="0" y1="-26" x2="0" y2="-18" stroke={ink} strokeWidth="2.2" />
          <circle cx="0" cy="-27" r="3" fill="#d0683a" stroke={ink} strokeWidth="1.5" />
          <rect x="-20" y="-17" width="40" height="30" rx="9" fill={c.main} stroke={ink} strokeWidth={sw} />
          <rect x="-13" y="-10" width="26" height="14" rx="4" fill="#1d1b18" />
          <circle cx="-6" cy="-3" r="2.6" fill="#cfe3b2" />
          <circle cx="6" cy="-3" r="2.6" fill="#cfe3b2" />
          <rect x="-8" y="13" width="16" height="6" rx="2" fill={c.dark} stroke={ink} strokeWidth="1.2" />
        </g>
      );

    case "brain-nn":
      return (
        <g>
          {/* 3-layer neural network nodes */}
          {[[-18, -10], [-18, 6]].map(([x, y], i) => (
            <line key={`l1-${i}`} x1={x} y1={y} x2="0" y2="-14" stroke={ink} strokeWidth="1.2" />
          ))}
          {[[-18, -10], [-18, 6]].map(([x, y], i) => (
            <line key={`l2-${i}`} x1={x} y1={y} x2="0" y2="0" stroke={ink} strokeWidth="1.2" />
          ))}
          {[[-18, -10], [-18, 6]].map(([x, y], i) => (
            <line key={`l3-${i}`} x1={x} y1={y} x2="0" y2="14" stroke={ink} strokeWidth="1.2" />
          ))}
          {[[0, -14], [0, 0], [0, 14]].map(([x, y], i) => (
            <line key={`r-${i}`} x1={x} y1={y} x2="18" y2="-2" stroke={ink} strokeWidth="1.4" />
          ))}
          <circle cx="-18" cy="-10" r="6" fill="#b8aee8" stroke={ink} strokeWidth={sw} />
          <circle cx="-18" cy="6" r="6" fill="#b8aee8" stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="-14" r="6" fill="#cfe3b2" stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="0" r="6" fill="#cfe3b2" stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="14" r="6" fill="#cfe3b2" stroke={ink} strokeWidth={sw} />
          <circle cx="18" cy="-2" r="7.5" fill="#d0683a" stroke={ink} strokeWidth={sw} />
        </g>
      );

    case "attention":
      return (
        <g>
          <rect x="-24" y="-18" width="48" height="36" rx="8" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((col) => {
              const hot = (r === 1 && col === 0) || (r === col);
              return (
                <rect
                  key={`${r}-${col}`}
                  x={-17 + col * 12}
                  y={-12 + r * 9}
                  width="10"
                  height="7"
                  rx="1.5"
                  fill={hot ? "#d0683a" : r + col === 2 ? "#cfe3b2" : "#ddd6f7"}
                  stroke={ink}
                  strokeWidth="0.9"
                />
              );
            })
          )}
        </g>
      );

    case "embedding":
      return (
        <g>
          <rect x="-28" y="-12" width="56" height="24" rx="12" fill={c.light} stroke={ink} strokeWidth={sw} />
          <rect x="-22" y="-6" width="12" height="12" rx="3" fill="#9d90d6" stroke={ink} strokeWidth="1.2" />
          <rect x="-6" y="-6" width="12" height="12" rx="3" fill="#d0683a" stroke={ink} strokeWidth="1.2" />
          <rect x="10" y="-6" width="12" height="12" rx="3" fill="#cfe3b2" stroke={ink} strokeWidth="1.2" />
        </g>
      );

    case "tokenizer":
      return (
        <g>
          <rect x="-26" y="-16" width="22" height="14" rx="4" fill="#b8aee8" stroke={ink} strokeWidth={sw} />
          <rect x="-1" y="-16" width="27" height="14" rx="4" fill="#cfe3b2" stroke={ink} strokeWidth={sw} />
          <rect x="-16" y="3" width="32" height="14" rx="4" fill="#e89872" stroke={ink} strokeWidth={sw} />
          <text x="-15" y="-6.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily="monospace">TK1</text>
          <text x="12.5" y="-6.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily="monospace">TK2</text>
          <text x="0" y="12.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily="monospace">ID:409</text>
        </g>
      );

    case "prompt-card":
      return (
        <g>
          <rect x="-22" y="-22" width="44" height="42" rx="7" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          <line x1="-14" y1="-12" x2="14" y2="-12" stroke="#d0683a" strokeWidth="3" strokeLinecap="round" />
          <line x1="-14" y1="-3" x2="10" y2="-3" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-14" y1="5" x2="14" y2="5" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-14" y1="13" x2="6" y2="13" stroke="#97ba6a" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case "rag-book":
      return (
        <g>
          <path d="M-24,-14 L0,-10 L24,-14 L24,14 L0,18 L-24,14 Z" fill="#fffdf9" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <line x1="0" y1="-10" x2="0" y2="18" stroke={ink} strokeWidth={sw} />
          <line x1="-18" y1="-5" x2="-5" y2="-3" stroke="#9d90d6" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-18" y1="3" x2="-5" y2="5" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="5" y1="-3" x2="18" y2="-5" stroke="#d0683a" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="5" y1="5" x2="18" y2="3" stroke="#3a8f4d" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case "database":
      return (
        <g>
          <path d="M-24,-10 L-24,10 A24,9 0 0,0 24,10 L24,-10 Z" fill={c.dark} stroke={ink} strokeWidth={sw} />
          <path d="M-24,0 A24,9 0 0,0 24,0" fill="none" stroke={ink} strokeWidth="1.4" />
          <ellipse cx="0" cy="-10" rx="24" ry="9" fill={c.light} stroke={ink} strokeWidth={sw} />
          <circle cx="-9" cy="-10" r="2.2" fill="#d0683a" />
          <circle cx="0" cy="-10" r="2.2" fill="#3a8f4d" />
          <circle cx="9" cy="-10" r="2.2" fill="#8c7fcf" />
        </g>
      );

    case "feature-store":
      return (
        <g>
          <path d="M-18,-8 L-18,10 A18,7 0 0,0 18,10 L18,-8 Z" fill="#b8dfd4" stroke={ink} strokeWidth={sw} />
          <path d="M-18,1 A18,7 0 0,0 18,1" fill="none" stroke={ink} strokeWidth="1.2" />
          <ellipse cx="0" cy="-8" rx="18" ry="7" fill="#dcf1eb" stroke={ink} strokeWidth={sw} />
          <circle cx="-6" cy="-8" r="1.9" fill="#d0683a" />
          <circle cx="0" cy="-8" r="1.9" fill="#3a8f4d" />
          <circle cx="6" cy="-8" r="1.9" fill="#8c7fcf" />
          <circle cx="0" cy="0" r="24" fill="none" stroke={ink} strokeWidth="2.8" />
          <line x1="17" y1="17" x2="29" y2="29" stroke={ink} strokeWidth="4.2" strokeLinecap="round" />
        </g>
      );

    case "cache-bolt":
      return (
        <g>
          <circle cx="0" cy="0" r="23" fill="#cfe3b2" stroke={ink} strokeWidth={sw} />
          <polygon points="3,-16 -10,2 1,2 -4,16 11,-3 0,-3" fill="#d0683a" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      );

    case "object-bucket":
      return (
        <g>
          <path d="M-18,-10 L-14,14 A14,6 0 0,0 14,14 L18,-10 Z" fill={c.main} stroke={ink} strokeWidth={sw} />
          <ellipse cx="0" cy="-10" rx="18" ry="7" fill={c.light} stroke={ink} strokeWidth={sw} />
          <path d="M-16,-10 A16,12 0 0,1 16,-10" fill="none" stroke={ink} strokeWidth="2" />
        </g>
      );

    case "table-join":
      return (
        <g>
          <circle cx="-9" cy="0" r="16" fill="#b8aee8" fillOpacity="0.82" stroke={ink} strokeWidth={sw} />
          <circle cx="9" cy="0" r="16" fill="#cfe3b2" fillOpacity="0.82" stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="0" r="4" fill="#d0683a" />
        </g>
      );

    case "graph-net":
      return (
        <g>
          <line x1="-16" y1="-10" x2="16" y2="-12" stroke={ink} strokeWidth="1.8" />
          <line x1="-16" y1="-10" x2="0" y2="14" stroke={ink} strokeWidth="1.8" />
          <line x1="16" y1="-12" x2="0" y2="14" stroke={ink} strokeWidth="1.8" />
          <circle cx="-16" cy="-10" r="7" fill="#b8aee8" stroke={ink} strokeWidth={sw} />
          <circle cx="16" cy="-12" r="7" fill="#cfe3b2" stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="14" r="7" fill="#e89872" stroke={ink} strokeWidth={sw} />
        </g>
      );

    case "catalog":
      return (
        <g>
          <polygon points="0,-22 30,-7 0,8 -30,-7" fill={c.light} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="-30,-7 0,8 0,18 -30,3" fill={c.main} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="0,8 30,-7 30,3 0,18" fill={c.dark} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          {[
            [-10, -11, "#9d90d6"],
            [0, -16, "#d0683a"],
            [10, -11, "#cfe3b2"],
            [-10, -3, "#cfe3b2"],
            [0, -8, "#9d90d6"],
            [10, -3, "#e89872"],
            [0, 0, "#d0683a"],
          ].map(([tx, ty, fill], idx) => (
            <polygon
              key={idx}
              points={`${tx},${Number(ty) - 3.5} ${Number(tx) + 6},${ty} ${tx},${Number(ty) + 3.5} ${Number(tx) - 6},${ty}`}
              fill={String(fill)}
              stroke={ink}
              strokeWidth="0.9"
            />
          ))}
        </g>
      );

    case "memory-slot":
      return (
        <g>
          <rect x="-26" y="-14" width="52" height="28" rx="6" fill={c.light} stroke={ink} strokeWidth={sw} />
          <line x1="-9" y1="-14" x2="-9" y2="14" stroke={ink} strokeWidth="1.5" />
          <line x1="9" y1="-14" x2="9" y2="14" stroke={ink} strokeWidth="1.5" />
          <text x="-17.5" y="4" textAnchor="middle" fontSize="9" fontWeight="800" fill={ink} fontFamily="monospace">01</text>
          <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="800" fill="#a54820" fontFamily="monospace">42</text>
          <text x="17.5" y="4" textAnchor="middle" fontSize="9" fontWeight="800" fill={ink} fontFamily="monospace">ff</text>
        </g>
      );

    case "pipeline":
      return (
        <g>
          <rect x="-30" y="-12" width="60" height="24" rx="12" fill={c.light} stroke={ink} strokeWidth={sw} />
          <ellipse cx="-18" cy="0" rx="6" ry="12" fill={c.main} stroke={ink} strokeWidth={sw} />
          <path d="M-4,-5 L2,0 L-4,5 M6,-5 L12,0 L6,5 M16,-5 L22,0 L16,5" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case "queue-stack":
      return (
        <g>
          {[-14, -4, 6].map((y, idx) => (
            <rect
              key={y}
              x="-22"
              y={y}
              width="44"
              height="8.5"
              rx="4"
              fill={["#b8aee8", "#cfe3b2", "#e89872"][idx]}
              stroke={ink}
              strokeWidth={sw}
            />
          ))}
        </g>
      );

    case "loop-cycle":
      return (
        <g>
          <circle cx="0" cy="0" r="20" fill={c.light} stroke={ink} strokeWidth={sw} strokeDasharray="16 6" />
          <polygon points="16,-11 24,-3 13,0" fill="#d0683a" stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="-16,11 -24,3 -13,0" fill="#3a8f4d" stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      );

    case "network":
      return (
        <g>
          <path
            d="M-18,10 A12,12 0 0,1 -16,-12 A15,15 0 0,1 12,-14 A11,11 0 0,1 20,8 Z"
            fill={c.light}
            stroke={ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx="-8" cy="-1" r="2.8" fill="#d0683a" stroke={ink} strokeWidth="1.2" />
          <circle cx="9" cy="-4" r="2.8" fill="#3a8f4d" stroke={ink} strokeWidth="1.2" />
          <circle cx="1" cy="5" r="2.8" fill="#8c7fcf" stroke={ink} strokeWidth="1.2" />
          <line x1="-6" y1="-1" x2="7" y2="-3.5" stroke={ink} strokeWidth="1.2" />
          <line x1="-6" y1="0" x2="0" y2="4" stroke={ink} strokeWidth="1.2" />
          <line x1="8" y1="-2" x2="2" y2="4" stroke={ink} strokeWidth="1.2" />
        </g>
      );

    case "globe-cdn":
      return (
        <g>
          <circle cx="0" cy="0" r="22" fill={c.light} stroke={ink} strokeWidth={sw} />
          <ellipse cx="0" cy="0" rx="10" ry="22" fill="none" stroke={ink} strokeWidth="1.4" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke={ink} strokeWidth="1.4" />
          <circle cx="8" cy="-8" r="3.2" fill="#d0683a" stroke={ink} strokeWidth="1.2" />
          <circle cx="-9" cy="7" r="3.2" fill="#3a8f4d" stroke={ink} strokeWidth="1.2" />
        </g>
      );

    case "load-balancer":
      return (
        <g>
          <polygon points="0,-22 24,0 0,22 -24,0" fill={c.light} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <path d="M-12,0 L10,0 M4,-6 L10,0 L4,6" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-12" cy="0" r="3.2" fill="#d0683a" stroke={ink} strokeWidth="1.2" />
        </g>
      );

    case "signal":
      return (
        <g>
          <circle cx="0" cy="-1" r="23" fill={c.light} stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="-1" r="15" fill={c.main} stroke={ink} strokeWidth="1.5" strokeDasharray="4 2" />
          <circle cx="0" cy="-1" r="7" fill="#d0683a" stroke={ink} strokeWidth="1.5" />
          <path d="M-18,-1 L-9,-1 L-5,-9 L1,7 L5,-1 L18,-1" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case "security":
      return (
        <g>
          <path
            d="M0,-23 L22,-14 L20,2 C18,14 9,21 0,25 C-9,21 -18,14 -20,2 L-22,-14 Z"
            fill={c.main}
            stroke={ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path d="M-8,1 L-2,7 L9,-6" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case "lock-atomic":
      return (
        <g>
          <path d="M-10,-6 L-10,-14 A10,10 0 0,1 10,-14 L10,-6" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="-18" y="-6" width="36" height="28" rx="6" fill="#d0683a" stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="6" r="3.5" fill="#fffdf9" stroke={ink} strokeWidth="1.3" />
          <line x1="0" y1="9" x2="0" y2="15" stroke="#fffdf9" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case "decision":
      return (
        <g>
          <polygon points="0,-24 28,0 0,24 -28,0" fill={c.main} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill={ink} fontFamily="monospace">
            ?
          </text>
        </g>
      );

    case "code":
      return (
        <g>
          <rect x="-25" y="-19" width="50" height="36" rx="8" fill="#1d1b18" stroke={ink} strokeWidth={sw} />
          <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="800" fill="#cfe3b2" fontFamily="monospace">
            &lt;/&gt;
          </text>
        </g>
      );

    case "clock-latency":
      return (
        <g>
          <circle cx="0" cy="0" r="22" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          <line x1="0" y1="0" x2="0" y2="-12" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="0" y1="0" x2="9" y2="4" stroke="#d0683a" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2.6" fill={ink} />
        </g>
      );

    case "chart-metric":
      return (
        <g>
          <rect x="-24" y="-20" width="48" height="38" rx="6" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          <rect x="-16" y="0" width="8" height="12" rx="1.5" fill="#b8aee8" stroke={ink} strokeWidth="1" />
          <rect x="-4" y="-8" width="8" height="20" rx="1.5" fill="#cfe3b2" stroke={ink} strokeWidth="1" />
          <rect x="8" y="-14" width="8" height="26" rx="1.5" fill="#d0683a" stroke={ink} strokeWidth="1" />
        </g>
      );

    default:
      return (
        <g>
          <polygon points="0,-22 28,-8 0,6 -28,-8" fill={c.light} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="-28,-8 0,6 0,22 -28,8" fill={c.main} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="0,6 28,-8 28,8 0,22" fill={c.dark} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <line x1="-14" y1="-15" x2="14" y2="-1" stroke={ink} strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="-14" y1="-1" x2="14" y2="-15" stroke={ink} strokeOpacity="0.22" strokeWidth="1.2" />
        </g>
      );
  }
}
