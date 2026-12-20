"use client";

import React from "react";

export type IsoShape =
  | "user"
  | "database"
  | "feature-store"
  | "catalog"
  | "webpage"
  | "server"
  | "pipeline"
  | "network"
  | "signal"
  | "security"
  | "decision"
  | "code"
  | "cube";

/**
 * Classifies any lesson node label / example into the best-matching
 * tactile MLCrunch-style isometric icon shape.
 */
export function inferIsoShape(label: string, example = ""): IsoShape {
  const s = `${label} ${example}`.toLowerCase();

  if (/(user|you|client|customer|student|member|query|person|friend|social)/.test(s)) return "user";
  if (/(feature store|vector db|inverted index|lru|search|retriev|rank)/.test(s)) return "feature-store";
  if (/(postgres|database|\bdb\b|ssd|storage|redis|cache|sql|table|bucket|log|record|session|tao)/.test(s))
    return "database";
  if (/(catalog|array|list|grid|matrix|sorted|tile|slot|dict|hash|map|chunk|memory box|ram)/.test(s))
    return "catalog";
  if (/(homepage|webpage|page|ui|screen|browser|dashboard|feed|player|app|output|result|return)/.test(s))
    return "webpage";
  if (/(cdn|network|cloud|edge|open connect|internet|dns|aws|isp|hop|bfs|graph)/.test(s)) return "network";
  if (/(pipeline|stream|queue|kafka|sqs|event|flow|sequential|loop|repeat|fan-out|abr|bitrate|batch)/.test(s))
    return "pipeline";
  if (/(lock|atomic|guard|429|rate limit|load balancer|auth|shield|idempotent|safe|security|firewall)/.test(s))
    return "security";
  if (/(decision|condition|if\b|else\b|branch|pick middle|binary|compare|switch|exit)/.test(s))
    return "decision";
  if (/(signal|bit\b|byte|embed|vector|token|attention|neural|layer|relu|backprop|softmax|loss|metric|weight|place)/.test(s))
    return "signal";
  if (/(code|compiler|translator|function|class|oop|blueprint|parameter|variable|source)/.test(s)) return "code";
  if (/(server|cpu|api|runner|llm|agent|parallel|worker|engine|brain|compute|gpu|model)/.test(s)) return "server";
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
          {/* Isometric pedestal */}
          <polygon points="0,4 26,-9 0,-22 -26,-9" fill="#efe4d5" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="-26,-9 0,4 0,14 -26,1" fill="#d9cbb7" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="0,4 26,-9 26,1 0,14" fill="#c2b29c" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          {/* Avatar torso */}
          <path d="M-12,-2 C-12,-14 12,-14 12,-2 L10,1 C4,3 -4,3 -10,1 Z" fill="#9d90d6" stroke={ink} strokeWidth={sw} />
          {/* Avatar head circle */}
          <circle cx="0" cy="-21" r="8.5" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          <circle cx="-2.8" cy="-21.5" r="1.1" fill={ink} />
          <circle cx="2.8" cy="-21.5" r="1.1" fill={ink} />
        </g>
      );

    case "database":
      return (
        <g>
          {/* Bottom cylinder body */}
          <path d="M-24,-10 L-24,10 A24,9 0 0,0 24,10 L24,-10 Z" fill={c.dark} stroke={ink} strokeWidth={sw} />
          {/* Middle divider arc */}
          <path d="M-24,0 A24,9 0 0,0 24,0" fill="none" stroke={ink} strokeWidth="1.4" />
          {/* Top ellipse */}
          <ellipse cx="0" cy="-10" rx="24" ry="9" fill={c.light} stroke={ink} strokeWidth={sw} />
          {/* Status dots */}
          <circle cx="-9" cy="-10" r="2.2" fill="#d0683a" />
          <circle cx="0" cy="-10" r="2.2" fill="#3a8f4d" />
          <circle cx="9" cy="-10" r="2.2" fill="#8c7fcf" />
        </g>
      );

    case "feature-store":
      return (
        <g>
          {/* Database cylinder inside magnifying glass */}
          <path d="M-18,-8 L-18,10 A18,7 0 0,0 18,10 L18,-8 Z" fill="#b8dfd4" stroke={ink} strokeWidth={sw} />
          <path d="M-18,1 A18,7 0 0,0 18,1" fill="none" stroke={ink} strokeWidth="1.2" />
          <ellipse cx="0" cy="-8" rx="18" ry="7" fill="#dcf1eb" stroke={ink} strokeWidth={sw} />
          <circle cx="-6" cy="-8" r="1.9" fill="#d0683a" />
          <circle cx="0" cy="-8" r="1.9" fill="#3a8f4d" />
          <circle cx="6" cy="-8" r="1.9" fill="#8c7fcf" />
          {/* Magnifier ring + handle */}
          <circle cx="0" cy="0" r="24" fill="none" stroke={ink} strokeWidth="2.8" />
          <line x1="17" y1="17" x2="29" y2="29" stroke={ink} strokeWidth="4.2" strokeLinecap="round" />
        </g>
      );

    case "catalog":
      return (
        <g>
          {/* Isometric tray */}
          <polygon points="0,-22 30,-7 0,8 -30,-7" fill={c.light} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="-30,-7 0,8 0,18 -30,3" fill={c.main} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="0,8 30,-7 30,3 0,18" fill={c.dark} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          {/* 3x3 colorful micro-tiles on top face */}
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

    case "webpage":
      return (
        <g>
          {/* Isometric screen card */}
          <rect x="-26" y="-20" width="52" height="36" rx="7" fill="#fffdf9" stroke={ink} strokeWidth={sw} />
          {/* Header bar */}
          <path d="M-26,-10 L26,-10" stroke={ink} strokeWidth="1.5" />
          <circle cx="-18" cy="-15" r="2" fill="#d0683a" />
          <circle cx="-12" cy="-15" r="2" fill="#cfe3b2" />
          <circle cx="-6" cy="-15" r="2" fill="#9d90d6" />
          {/* Mini UI blocks */}
          <rect x="-20" y="-4" width="16" height="14" rx="2.5" fill={c.main} stroke={ink} strokeWidth="1.1" />
          <rect x="0" y="-4" width="20" height="5" rx="2" fill="#cfe3b2" stroke={ink} strokeWidth="1" />
          <rect x="0" y="4" width="14" height="5" rx="2" fill="#e89872" stroke={ink} strokeWidth="1" />
        </g>
      );

    case "server":
      return (
        <g>
          {/* Upright server rack */}
          <rect x="-22" y="-22" width="44" height="40" rx="6" fill={c.main} stroke={ink} strokeWidth={sw} />
          {/* Server blades */}
          {[-14, -2, 10].map((y, idx) => (
            <g key={y}>
              <rect x="-16" y={y} width="32" height="8" rx="2" fill="#fffdf9" stroke={ink} strokeWidth="1.2" />
              <circle cx="-10" cy={y + 4} r="1.8" fill={idx === 1 ? "#d0683a" : "#3a8f4d"} />
              <line x1="-4" y1={y + 4} x2="11" y2={y + 4} stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
            </g>
          ))}
        </g>
      );

    case "pipeline":
      return (
        <g>
          {/* Rounded oval capsule pipe */}
          <rect x="-30" y="-12" width="60" height="24" rx="12" fill={c.light} stroke={ink} strokeWidth={sw} />
          <ellipse cx="-18" cy="0" rx="6" ry="12" fill={c.main} stroke={ink} strokeWidth={sw} />
          {/* Directional chevrons */}
          <path d="M-4,-5 L2,0 L-4,5 M6,-5 L12,0 L6,5 M16,-5 L22,0 L16,5" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case "network":
      return (
        <g>
          {/* Stylized cloud + signal arcs */}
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

    case "signal":
      return (
        <g>
          {/* Concentric signal rings (circles) */}
          <circle cx="0" cy="-1" r="23" fill={c.light} stroke={ink} strokeWidth={sw} />
          <circle cx="0" cy="-1" r="15" fill={c.main} stroke={ink} strokeWidth="1.5" strokeDasharray="4 2" />
          <circle cx="0" cy="-1" r="7" fill="#d0683a" stroke={ink} strokeWidth="1.5" />
          {/* Pulse wave line */}
          <path d="M-18,-1 L-9,-1 L-5,-9 L1,7 L5,-1 L18,-1" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case "security":
      return (
        <g>
          {/* Tactile shield */}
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

    case "decision":
      return (
        <g>
          {/* Diamond decision rhombus */}
          <polygon points="0,-24 28,0 0,24 -28,0" fill={c.main} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill={ink} fontFamily="monospace">
            ?
          </text>
        </g>
      );

    case "code":
      return (
        <g>
          {/* Code card */}
          <rect x="-25" y="-19" width="50" height="36" rx="8" fill="#1d1b18" stroke={ink} strokeWidth={sw} />
          <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="800" fill="#cfe3b2" fontFamily="monospace">
            &lt;/&gt;
          </text>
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
