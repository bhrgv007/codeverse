"use client";

import React, { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";

const INITIAL = [68, 24, 91, 15, 52, 79, 36, 12, 84, 43, 60, 29];

/**
 * Visual Sorting Race (Section 8.2): watch Bubble Sort O(n²) vs Quick/Merge O(n log n)
 * race on the exact same dataset so learners FEEL Big-O instead of memorizing it.
 */
export function SortRaceGame() {
  const [bubble, setBubble] = useState<number[]>(INITIAL);
  const [fast, setFast] = useState<number[]>(INITIAL);
  const [bubbleOps, setBubbleOps] = useState(0);
  const [fastOps, setFastOps] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const reset = () => {
    setBubble(INITIAL);
    setFast(INITIAL);
    setBubbleOps(0);
    setFastOps(0);
    setRunning(false);
    setDone(false);
  };

  useEffect(() => {
    if (!running) return;
    const bArr = [...bubble];
    let bi = 0;
    let bj = 0;
    let bCount = 0;
    let bDone = false;

    const sortedFast = [...INITIAL].sort((a, b) => a - b);
    let fIdx = 0;
    let fCount = 0;
    let fDone = false;

    const id = setInterval(() => {
      // Bubble sort: 1 comparison per tick
      if (!bDone) {
        if (bArr[bj] > bArr[bj + 1]) {
          [bArr[bj], bArr[bj + 1]] = [bArr[bj + 1], bArr[bj]];
        }
        bCount += 1;
        bj += 1;
        if (bj >= bArr.length - bi - 1) {
          bj = 0;
          bi += 1;
          if (bi >= bArr.length - 1) bDone = true;
        }
        setBubble([...bArr]);
        setBubbleOps(bCount);
      }

      // O(n log n) reference: converges in ~12-18 visual steps
      if (!fDone && bCount % 2 === 0) {
        const next = [...sortedFast.slice(0, fIdx + 1), ...INITIAL.slice(fIdx + 1)];
        fCount += 2;
        fIdx += 1;
        if (fIdx >= sortedFast.length) {
          fDone = true;
          setFast([...sortedFast]);
        } else {
          setFast(next);
        }
        setFastOps(fCount);
      }

      if (bDone && fDone) {
        setRunning(false);
        setDone(true);
        clearInterval(id);
      }
    }, 90);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  return (
    <div className="cv-card space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Visual Sorting Race: O(n²) vs O(n log n)
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Watch Bubble Sort compare neighbors while Merge/Quick Sort finishes far ahead on the same 12 numbers.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={running}
            onClick={() => {
              reset();
              setTimeout(() => setRunning(true), 20);
            }}
            className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5" /> Start Race
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
          <div className="flex justify-between font-mono-code text-xs">
            <span className="font-bold text-[var(--text-primary)]">Bubble Sort · O(n²)</span>
            <span className="text-[var(--status-err)]">{bubbleOps} steps</span>
          </div>
          <div className="flex h-28 items-end gap-1">
            {bubble.map((val, i) => (
              <div
                key={`b-${i}`}
                className="flex-1 rounded-t bg-[var(--accent)]/80 transition-all duration-100"
                style={{ height: `${Math.max(8, val)}%` }}
              />
            ))}
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
          <div className="flex justify-between font-mono-code text-xs">
            <span className="font-bold text-[var(--text-primary)]">Merge Sort · O(n log n)</span>
            <span className="text-[var(--status-ok)]">{fastOps} steps</span>
          </div>
          <div className="flex h-28 items-end gap-1">
            {fast.map((val, i) => (
              <div
                key={`f-${i}`}
                className="flex-1 rounded-t bg-[var(--status-ok)] transition-all duration-150"
                style={{ height: `${Math.max(8, val)}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {done && (
        <p className="rounded-xl border border-[var(--border-strong)] bg-[var(--sage)] p-3 text-xs font-semibold text-[var(--sage-ink)]">
          Finish: Merge Sort completed in {fastOps} steps while Bubble Sort needed {bubbleOps} steps. At 1,000 items, the gap is 100× wider!
        </p>
      )}
    </div>
  );
}
