import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { checkRateLimit } from "@/lib/rate-limit";
import { isIndicTTSConfigured } from "@/lib/supabase/env";

export const runtime = "nodejs";
export const maxDuration = 30;

const ALLOWED_EDGE_VOICES = new Set([
  "en-IN-NeerjaNeural",
  "en-IN-PrabhatNeural",
  "te-IN-ShrutiNeural",
  "te-IN-MohanNeural",
  "hi-IN-SwaraNeural",
  "hi-IN-MadhurNeural",
  "ta-IN-PallaviNeural",
  "ta-IN-ValluvarNeural",
  "kn-IN-SapnaNeural",
  "kn-IN-GaganNeural",
  "ml-IN-SobhanaNeural",
  "ml-IN-MidhunNeural",
]);

const TTSSchema = z.object({
  text: z.string().min(1).max(2000),
  voice: z.string().optional().default("te-IN-ShrutiNeural"),
  speed: z.number().min(0.75).max(1.5).optional().default(1),
});

function speedToRatePercent(speed: number): string {
  const delta = Math.round((speed - 1) * 100);
  return `${delta >= 0 ? "+" : ""}${delta}%`;
}

/**
 * 100% Open-Source Telugu TTS chain:
 * 1. Self-hosted AI4Bharat indic-parler-tts / Piper Telugu (`INDIC_TTS_URL`)
 * 2. MIT-licensed msedge-tts fallback (`te-IN-ShrutiNeural` / `MohanNeural`)
 * 3. Honest 503 fallback to browser Web Speech / text-only mode
 */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = await checkRateLimit(`tts:${ip}`, 25, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `TTS rate limit reached. Retry in ${rl.resetInSeconds}s.` },
      { status: 429 }
    );
  }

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

  const { text, voice, speed } = parsed.data;

  // 1. Prefer self-hosted open-source Indic TTS (AI4Bharat indic-parler-tts / Piper)
  if (isIndicTTSConfigured()) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const resp = await fetch(process.env.INDIC_TTS_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language: "te", voice, speed }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (resp.ok) {
        const ct = resp.headers.get("content-type") || "audio/wav";
        const buf = Buffer.from(await resp.arrayBuffer());
        if (buf.length > 0) {
          return new NextResponse(new Uint8Array(buf), {
            status: 200,
            headers: {
              "Content-Type": ct,
              "Cache-Control": "public, max-age=86400",
              "X-TTS-Provider": "indic-tts",
            },
          });
        }
      }
    } catch {
      // fall through cleanly
    }
  }

  // 2. Free zero-key neural fallback via MIT-licensed msedge-tts
  const edgeVoice = ALLOWED_EDGE_VOICES.has(voice) ? voice : "te-IN-ShrutiNeural";
  const rate = speedToRatePercent(speed);

  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 8000,
    synthesisTimeoutMs: 15000,
  });

  try {
    await tts.setMetadata(edgeVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, { rate });

    const chunks: Buffer[] = [];
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("TTS synthesis timed out")), 15000);
      audioStream.on("data", (chunk: Buffer) => chunks.push(chunk));
      audioStream.on("end", () => {
        clearTimeout(timer);
        resolve();
      });
      audioStream.on("error", (err: Error) => {
        clearTimeout(timer);
        reject(err);
      });
    });

    const buffer = Buffer.concat(chunks);
    if (buffer.length === 0) throw new Error("Empty audio stream");

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
        "X-TTS-Provider": "edge-tts",
        "X-TTS-Voice": edgeVoice,
      },
    });
  } catch {
    return NextResponse.json(
      {
        configured: false,
        provider: "web-speech-fallback",
        message: "TTS unavailable. Set INDIC_TTS_URL (self-hosted AI4Bharat indic-parler-tts / Piper) for native open-source Telugu audio.",
      },
      { status: 503 }
    );
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close errors
    }
  }
}
