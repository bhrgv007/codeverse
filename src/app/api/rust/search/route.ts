import { NextRequest, NextResponse } from "next/server";
import { callRustCore } from "@/lib/rust-client";
import { LESSONS } from "@/data/lessons";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  if (!q) {
    return NextResponse.json({ query: "", engine: "empty", results: [] });
  }

  // 1. Prefer live Rust Inverted Index microservice (RUST_CORE_URL)
  const rustRes = await callRustCore<{ query: string; results: { id: string; score: number }[] }>(
    `/v1/search?q=${encodeURIComponent(q)}`,
    {},
    2000
  );
  if (rustRes && Array.isArray(rustRes.results)) {
    return NextResponse.json({ ...rustRes, engine: "rust-core" });
  }

  // 2. Seamless TypeScript fallback if Rust service is unreachable or unconfigured
  const terms = q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const scored = LESSONS.map((l) => {
    const hay = `${l.title} ${l.worldSlug} ${l.englishDefinition}`.toLowerCase();
    const score = terms.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
    return { id: l.id, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  return NextResponse.json({ query: q, engine: "ts-fallback", results: scored });
}
