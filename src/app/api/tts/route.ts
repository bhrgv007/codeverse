import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isTTSConfigured } from "@/lib/supabase/env";

const TTSSchema = z.object({
  text: z.string().min(1).max(3000),
  voice: z.string().optional().default("te-IN"),
  speed: z.number().min(0.75).max(1.5).optional().default(1),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = TTSSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid TTS parameters." }, { status: 400 });
  }

  if (!isTTSConfigured()) {
    return NextResponse.json({
      configured: false,
      provider: "web-speech",
      message:
        "Server TTS provider is not configured (set TTS_API_KEY). Falling back to browser Web Speech API / text-only narration.",
    });
  }

  return NextResponse.json({
    configured: true,
    provider: process.env.TTS_PROVIDER || "custom",
    message: "TTS provider key detected. Wire your preferred Indian Telugu voice synthesis endpoint here.",
  });
}
