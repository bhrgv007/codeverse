"use client";

import React, { useState } from "react";
import { GLOSSARY_TERMS, type GlossaryEntry } from "@/data/glossary";
import { X } from "lucide-react";

const SORTED_TERMS = [...GLOSSARY_TERMS].sort((a, b) => b.term.length - a.term.length);

export function GlossaryText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [selected, setSelected] = useState<GlossaryEntry | null>(null);

  const escaped = SORTED_TERMS.map((g) => g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`\\b(${escaped.join("|")})\\b`, "gi");
  const parts = text.split(regex);

  return (
    <div className="relative">
      <p className={className}>
        {parts.map((part, idx) => {
          const match = SORTED_TERMS.find(
            (g) => g.term.toLowerCase() === part.toLowerCase()
          );
          if (!match) return <React.Fragment key={idx}>{part}</React.Fragment>;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(selected?.term === match.term ? null : match)}
              className="mx-0.5 inline border-b border-dashed border-[var(--accent)] font-semibold text-[var(--accent-text)] decoration-2 transition hover:bg-[var(--accent-soft)]"
              title={`Tap for quick definition of ${match.term}`}
            >
              {part}
            </button>
          );
        })}
      </p>

      {selected && (
        <div
          role="dialog"
          aria-label={`Glossary definition: ${selected.term}`}
          className="mt-3 rounded-xl border border-[var(--text-primary)] bg-[var(--sage)]/35 p-3.5 text-xs shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="font-mono-code font-bold text-[var(--text-primary)]">
              {selected.term}
            </span>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded p-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Close definition"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="font-telugu mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
            {selected.telugu}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">English:</strong> {selected.english}
          </p>
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
              `${selected.term} explained simply in 5 minutes`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-mono-code text-[10px] font-semibold text-[var(--accent-text)] hover:underline"
          >
            Still unclear? Quick YouTube search →
          </a>
        </div>
      )}
    </div>
  );
}
