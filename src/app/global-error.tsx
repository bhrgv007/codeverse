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
      <body style={{ background: "#f4ebe0", color: "#1d1b18", fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
        <div style={{ maxWidth: 420, margin: "4rem auto", padding: "1.5rem", border: "2px solid #1d1b18", borderRadius: 16, background: "#fdf9f3" }}>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 700 }}>CodeVerse encountered an error</h1>
          <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>{error.message || "Unexpected application error."}</p>
          <button
            type="button"
            onClick={reset}
            style={{ marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: 10, border: "2px solid #1d1b18", background: "#cfe3b2", fontWeight: 700, cursor: "pointer" }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
