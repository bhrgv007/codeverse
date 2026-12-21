"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/primitives";
import { Briefcase, ExternalLink, MapPin } from "lucide-react";

const PREVIEW_ROLES = [
  {
    id: "j-hyd-1",
    title: "Junior Python Backend Developer",
    company: "Sample Partner · Hyderabad",
    city: "Hyderabad",
    stack: ["Python", "FastAPI", "PostgreSQL"],
    note: "Entry-level API & SQL service work (preview template).",
  },
  {
    id: "j-chn-1",
    title: "Full-Stack Associate (Next.js)",
    company: "Sample Partner · Chennai",
    city: "Chennai",
    stack: ["TypeScript", "Next.js", "Docker"],
    note: "Dashboard features & Playwright smoke tests (preview template).",
  },
  {
    id: "j-pun-1",
    title: "Junior Data / ETL Engineer",
    company: "Sample Partner · Pune",
    city: "Pune",
    stack: ["Python", "SQL", "Airflow"],
    note: "Data pipeline checks & analytics tables (preview template).",
  },
];

export default function JobsPage() {
  const [city, setCity] = useState<"All" | "Hyderabad" | "Chennai" | "Pune">("All");
  const filtered = city === "All" ? PREVIEW_ROLES : PREVIEW_ROLES.filter((r) => r.city === city);

  return (
    <AppShell showRightPanel={false}>
      <div className="mx-auto max-w-4xl space-y-6 cv-spring-in">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge variant="amber" className="mb-2">
              <Briefcase className="h-3 w-3" /> Preview Board · Sample Listings
            </Badge>
            <h1 className="text-2xl font-bold sm:text-3xl">Employer Board</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Graduate-friendly junior roles across Hyderabad, Chennai, and Pune. Listings below are preview templates until verified employers submit live openings.
            </p>
          </div>
          <a
            href="https://github.com/bhrgv007/codeverse/issues/new?title=Employer+role+submission"
            target="_blank"
            rel="noopener noreferrer"
            className="cv-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
          >
            Submit a Role <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "Hyderabad", "Chennai", "Pune"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCity(c)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                city === c
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((role) => (
            <div key={role.id} className="cv-card space-y-3 p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold">{role.title}</h2>
                  <p className="text-xs text-[var(--text-muted)]">{role.company}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)]">
                  <MapPin className="h-3 w-3" /> {role.city}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{role.note}</p>
              <div className="flex flex-wrap gap-1.5">
                {role.stack.map((s) => (
                  <Badge key={s} variant="default">{s}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
