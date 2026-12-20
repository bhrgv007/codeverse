import { NextRequest, NextResponse } from "next/server";
import { callRustCore } from "@/lib/rust-client";
import { LESSONS } from "@/data/lessons";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  const k = Math.min(10, Math.max(1, Number(req.nextUrl.searchParams.get("k") || "3")));
  if (!q) {
    return NextResponse.json({ query: "", topK: k, engine: "empty", hits: [] });
  }

  // 1. Prefer live Rust RAG engine (RUST_CORE_URL/v1/rag)
  const rustRes = await callRustCore<{
    query: string;
    topK: number;
    hits: { id: string; title: string; score: number; snippet: string }[];
  }>(`/v1/rag?q=${encodeURIComponent(q)}&k=${k}`, {}, 2500);

  if (rustRes && Array.isArray(rustRes.hits)) {
    return NextResponse.json({ ...rustRes, engine: "rust-core" });
  }

  // 2. Seamless TypeScript TF-overlap fallback
  const terms = q
    .toLowerCase()
    .split(/\W+/)
    .filter((t) => t.length > 1);
  const hits = LESSONS.map((l) => {
    const text = `${l.title} ${l.englishDefinition}`.toLowerCase();
    const matched = terms.filter((t) => text.includes(t)).length;
    return {
      id: l.id,
      title: l.title,
      score: terms.length > 0 ? Number((matched / terms.length).toFixed(4)) : 0,
      snippet: l.englishDefinition,
    };
  })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);

  return NextResponse.json({ query: q, topK: k, engine: "ts-fallback", hits });
}
