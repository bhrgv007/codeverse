"use client";

import React, { useMemo } from "react";
import { GitCommitHorizontal } from "lucide-react";

interface TraceRow {
  lineNum: number;
  code: string;
  variable: string;
  op: string;
  expr: string;
}

export function VariableTracer({ code }: { code: string }) {
  const rows = useMemo<TraceRow[]>(() => {
    const out: TraceRow[] = [];
    const lines = code.split(/\r?\n/);
    lines.forEach((raw, idx) => {
      const trimmed = raw.trim();
      if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("def ") || trimmed.startsWith("if ") || trimmed.startsWith("for ") || trimmed.startsWith("while ") || trimmed.startsWith("return ") || trimmed.startsWith("print(")) {
        return;
      }
      const match = trimmed.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*(\+=|-=|\*=|\/=|=)(?!=)\s*(.+)$/);
      if (match) {
        out.push({
          lineNum: idx + 1,
          code: trimmed,
          variable: match[1],
          op: match[2],
          expr: match[3],
        });
      }
    });
    return out;
  }, [code]);

  return (
    <div className="cv-card overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <GitCommitHorizontal className="h-4 w-4 text-[var(--accent-text)]" />
          <h2 className="font-mono-code text-xs font-bold text-[var(--text-primary)]">
            Variable State Tracer
          </h2>
        </div>
        <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
          Client-side trace of assignments &amp; updates
        </span>
      </div>

      {rows.length === 0 ? (
        <p className="py-4 text-xs text-[var(--text-muted)]">
          No variable assignments detected in this snippet yet.
        </p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[320px] text-left font-mono-code text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                <th className="py-1.5 pr-3">Line</th>
                <th className="py-1.5 pr-3">Variable</th>
                <th className="py-1.5 pr-3">Op</th>
                <th className="py-1.5">Assigned Expression</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {rows.map((r) => (
                <tr key={`${r.lineNum}-${r.variable}`}>
                  <td className="py-2 pr-3 tabular-nums text-[var(--text-muted)]">L{r.lineNum}</td>
                  <td className="py-2 pr-3 font-bold text-[var(--accent-text)]">{r.variable}</td>
                  <td className="py-2 pr-3 text-[var(--text-secondary)]">{r.op}</td>
                  <td className="py-2 break-all text-[var(--text-primary)]">{r.expr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
