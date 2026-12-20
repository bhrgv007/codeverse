"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PythonEditor } from "@/components/playground/PythonEditor";
import { VariableTracer } from "@/components/playground/VariableTracer";
import { Badge } from "@/components/ui/primitives";

const TEMPLATES = [
  {
    id: "hello",
    label: "Hello Telugu Devs",
    instructions: "Print a personalized greeting using variables and f-strings.",
    code: `name = "Ananya"\nworld = "CodeVerse"\nprint(f"Namaskaram {name}! Welcome to {world}.")\n`,
    solution: `name = "Ananya"\nworld = "CodeVerse"\nprint(f"Namaskaram {name}! Welcome to {world}.")`,
  },
  {
    id: "loops",
    label: "Sum & Even Filter",
    instructions: "Compute the sum of even numbers between 1 and 20.",
    code: `total = 0\nfor n in range(1, 21):\n    if n % 2 == 0:\n        total += n\nprint("Sum of evens:", total)\n`,
    solution: `total = 0\nfor n in range(1, 21):\n    if n % 2 == 0:\n        total += n\nprint("Sum of evens:", total)`,
  },
  {
    id: "funcs",
    label: "Factorial Function",
    instructions: "Define a recursive or loop-based factorial function.",
    code: `def factorial(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\nprint("5! =", factorial(5))\n`,
    solution: `def factorial(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\nprint("5! =", factorial(5))`,
  },
  {
    id: "dicts",
    label: "Student Marks Report",
    instructions: "Calculate average marks using a list and dictionary.",
    code: `student = {"name": "Sai Kiran", "marks": [88, 92, 95]}\navg = sum(student["marks"]) / len(student["marks"])\nprint(f"{student['name']} average: {round(avg, 2)}")\n`,
    solution: `student = {"name": "Sai Kiran", "marks": [88, 92, 95]}\navg = sum(student["marks"]) / len(student["marks"])\nprint(f"{student['name']} average: {round(avg, 2)}")`,
  },
];

export default function PlaygroundPage() {
  const [selected, setSelected] = useState(TEMPLATES[0]);
  const [liveCode, setLiveCode] = useState(TEMPLATES[0].code);

  return (
    <AppShell showRightPanel={false}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="cyan" className="mb-2">Interactive Coding</Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Python Coding Playground</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Experiment safely right in your browser. For full CPython/NumPy/PyTorch workloads, configure an external sandbox provider via <code className="font-mono-code text-xs text-[var(--accent-text)]">CODE_EXECUTION_API_KEY</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setSelected(t);
                  setLiveCode(t.code);
                }}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  selected.id === t.id
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="cv-card p-4 text-xs text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--accent-text)]">Challenge Note: </span>
          {selected.instructions}
        </div>

        <PythonEditor
          key={selected.id}
          initialCode={selected.code}
          solutionCode={selected.solution}
          onCodeChange={setLiveCode}
          title={`main.py — ${selected.label}`}
        />

        <VariableTracer code={liveCode} />
      </div>
    </AppShell>
  );
}
