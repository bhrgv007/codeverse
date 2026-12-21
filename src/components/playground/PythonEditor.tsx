"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, CheckCircle2, AlertTriangle, Terminal, Sparkles, Cpu } from "lucide-react";
import { runPythonInBrowserSandbox } from "@/lib/python-sandbox";
import { explainErrorInLocale } from "@/data/native-errors";
import { useCodeVerse } from "@/components/providers/CodeVerseProvider";
import { Badge } from "@/components/ui/primitives";

const BLOCKED_IMPORTS = ["os", "subprocess", "socket", "shutil", "ctypes"];
const BLOCKED_IMPORT_RE = new RegExp(
  `^\\s*(?:import|from)\\s+(${BLOCKED_IMPORTS.join("|")})(?:\\b|\\.)`,
  "m"
);
const PYODIDE_TIMEOUT_MS = 5000;

function findBlockedImport(source: string): string | null {
  const match = source.match(BLOCKED_IMPORT_RE);
  return match ? match[1] : null;
}

export function PythonEditor({
  initialCode,
  sampleInput = "",
  expectedOutput,
  onSuccess,
  onCodeChange,
  title = "Python Interactive Sandbox",
  solutionCode,
}: {
  initialCode: string;
  sampleInput?: string;
  expectedOutput?: string;
  onSuccess?: () => void;
  onCodeChange?: (code: string) => void;
  title?: string;
  solutionCode?: string;
}) {
  const [code, setCode] = useState(initialCode);
  const [stdin, setStdin] = useState(sampleInput);
  const [stdout, setStdout] = useState("");
  const [stderr, setStderr] = useState("");
  const [execMs, setExecMs] = useState<number | null>(null);
  const [passed, setPassed] = useState<boolean | null>(null);
  const [running, setRunning] = useState(false);
  const [usePyodide, setUsePyodide] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const [pyodideStatus, setPyodideStatus] = useState<string | null>(null);
  const workerRef = useRef<Worker | null>(null);

  const { progress } = useCodeVerse();
  const activeLang = progress.settings.language ?? "en";
  const friendlyErr = stderr ? explainErrorInLocale(stderr, activeLang) : null;

  const lines = code.split("\n");

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const finalizeRun = (out: string, err: string, elapsedMs: number) => {
    setStdout(out);
    setStderr(err);
    setExecMs(elapsedMs);
    if (expectedOutput !== undefined && !err) {
      const ok = out.trim() === expectedOutput.trim();
      setPassed(ok);
      if (ok && onSuccess) onSuccess();
    }
    setRunning(false);
    setPyodideStatus(null);
  };

  const runWithPyodide = () => {
    if (typeof Worker === "undefined") {
      finalizeRun("", "Error: Web Workers are not supported in this browser.", 0);
      return;
    }
    if (!workerRef.current) {
      workerRef.current = new Worker("/pyodide-worker.js");
    }
    const worker = workerRef.current;
    const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const started = performance.now();
    if (!pyodideReady) {
      setPyodideStatus("Preparing Python (once)...");
    }

    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      worker.terminate();
      workerRef.current = null;
      setPyodideReady(false);
      finalizeRun(
        "",
        `TimeoutError: Execution exceeded ${PYODIDE_TIMEOUT_MS / 1000}s and was stopped (possible infinite loop).`,
        Math.round(performance.now() - started)
      );
    }, PYODIDE_TIMEOUT_MS);

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data as { id?: string; ok?: boolean; stdout?: string; result?: string; error?: string };
      if (!data || data.id !== runId || settled) return;
      settled = true;
      window.clearTimeout(timer);
      setPyodideReady(true);
      const elapsed = Math.round(performance.now() - started);
      if (data.ok) {
        const combined = [data.stdout, data.result].filter(Boolean).join("\n");
        finalizeRun(combined, "", elapsed);
      } else {
        finalizeRun("", data.error || "Python runtime error", elapsed);
      }
    };

    worker.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      worker.terminate();
      workerRef.current = null;
      setPyodideReady(false);
      finalizeRun(
        "",
        "RuntimeError: Failed to load Pyodide worker. Try the instant Browser Sandbox.",
        Math.round(performance.now() - started)
      );
    };

    worker.postMessage({ id: runId, code });
  };

  const handleRun = () => {
    setRunning(true);
    setStderr("");
    setStdout("");
    setPassed(null);

    const blocked = findBlockedImport(code);
    if (blocked) {
      finalizeRun(
        "",
        `Blocked import: '${blocked}' is disabled in the browser sandbox for safety.`,
        0
      );
      return;
    }

    if (usePyodide) {
      runWithPyodide();
      return;
    }

    setTimeout(() => {
      const result = runPythonInBrowserSandbox(code, stdin);
      finalizeRun(result.stdout, result.stderr, result.executionMs);
    }, 60);
  };

  const handleReset = () => {
    setCode(initialCode);
    onCodeChange?.(initialCode);
    setStdout("");
    setStderr("");
    setExecMs(null);
    setPassed(null);
    setPyodideStatus(null);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#070b14]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-200">{title}</span>
          <Badge variant="cyan" className="hidden sm:inline-flex">
            {usePyodide ? "Full Python (Pyodide)" : "Browser Sandbox"}
          </Badge>
          {pyodideStatus && (
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
              {pyodideStatus}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setUsePyodide((v) => !v)}
            aria-pressed={usePyodide}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
              usePyodide
                ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-200"
                : "border-slate-700 text-slate-300 hover:bg-slate-800"
            }`}
            title="Toggle real CPython via Pyodide WebAssembly Worker (5s kill guard)"
          >
            <Cpu className="h-3 w-3" /> {usePyodide ? "Full Python: ON" : "Full Python (Pyodide)"}
          </button>
          {solutionCode && (
            <button
              onClick={() => {
                setCode(solutionCode);
                onCodeChange?.(solutionCode);
              }}
              className="rounded-lg border border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-800"
            >
              Show Solution
            </button>
          )}
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
          <button
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
          >
            <Play className="h-3 w-3" /> {running ? "Running..." : "Run Code"}
          </button>
        </div>
      </div>

      {/* Editor Area with Line Numbers */}
      <div className="relative flex font-mono-code text-xs leading-6 sm:text-sm">
        <div
          aria-hidden="true"
          className="select-none border-r border-slate-800/80 bg-slate-950/60 px-3 py-3 text-right text-slate-600"
        >
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            onCodeChange?.(e.target.value);
          }}
          spellCheck={false}
          rows={Math.max(6, Math.min(18, lines.length + 1))}
          aria-label="Python code editor"
          className="w-full resize-y bg-transparent p-3 text-slate-100 caret-cyan-400 focus:outline-none"
        />
      </div>

      {/* Input & Output */}
      <div className="grid gap-0 border-t border-slate-800 md:grid-cols-3">
        <div className="border-b border-slate-800 p-3 md:border-r md:border-b-0">
          <p className="mb-1.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            Input (stdin)
          </p>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            rows={3}
            placeholder="Optional input lines..."
            className="w-full rounded-lg border border-slate-800 bg-slate-950/70 p-2 font-mono-code text-xs text-slate-300 focus:border-cyan-500/40 focus:outline-none"
          />
        </div>
        <div className="p-3 md:col-span-2">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
              Output {execMs !== null ? `· ${execMs} ms` : ""}
            </span>
            {passed === true && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> Matches expected output!
              </span>
            )}
            {passed === false && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400">
                <AlertTriangle className="h-3.5 w-3.5" /> Expected: {expectedOutput}
              </span>
            )}
          </div>
          {stderr ? (
            <div className="space-y-2">
              <pre className="whitespace-pre-wrap rounded-lg border border-rose-500/30 bg-rose-500/10 p-2.5 font-mono-code text-xs text-rose-300">
                {stderr}
              </pre>
              {friendlyErr && (
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-100">
                  <p className="font-semibold text-amber-300">What this means</p>
                  <p className={activeLang === "te" ? "font-telugu mt-0.5" : "mt-0.5"}>
                    {friendlyErr.meaning}
                  </p>
                  <p className="mt-1.5 font-semibold text-teal-300">Fix it</p>
                  <p className={activeLang === "te" ? "font-telugu mt-0.5" : "mt-0.5"}>
                    {friendlyErr.fixHint}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <pre className="min-h-[68px] whitespace-pre-wrap rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 font-mono-code text-xs text-emerald-300">
              {stdout || "Press Run to see what your code prints."}
            </pre>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-slate-800/80 bg-slate-950/70 px-4 py-2 text-[10px] text-slate-500">
        <Sparkles className="h-3 w-3 text-cyan-400" />
        <span>
          Runs safely inside your browser sandbox. Your code never leaves your device.
        </span>
      </div>
    </div>
  );
}
