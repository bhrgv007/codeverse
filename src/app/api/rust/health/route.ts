import { NextResponse } from "next/server";
import { callRustCore, getRustCoreUrl } from "@/lib/rust-client";

export const runtime = "nodejs";

export async function GET() {
  const configured = Boolean(getRustCoreUrl());
  if (!configured) {
    return NextResponse.json({
      connected: false,
      mode: "typescript-fallback",
      hint: "Set RUST_CORE_URL to connect the deployed codeverse-core Rust service.",
    });
  }

  const data = await callRustCore<{ ok: boolean; service: string; runtime: string }>("/health");
  if (!data?.ok) {
    return NextResponse.json(
      { connected: false, mode: "typescript-fallback", error: "Rust service unreachable" },
      { status: 503 }
    );
  }

  return NextResponse.json({ connected: true, mode: "rust-core", ...data });
}
