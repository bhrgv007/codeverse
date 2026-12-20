"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ background: "#eef1f7", color: "#0f172a", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
        <div style={{ maxWidth: 420, margin: "4rem auto", padding: "1.5rem", border: "1px solid #cbd5e1", borderRadius: 16, background: "#ffffff", boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 700 }}>CodeVerse encountered an error</h1>
          <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>{error.message || "Unexpected application error."}</p>
          <button
            type="button"
            onClick={reset}
            style={{ marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: 10, border: "none", background: "#3b47d6", color: "#ffffff", fontWeight: 700, cursor: "pointer" }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
