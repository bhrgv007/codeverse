import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 30;

const ALLOWED_VOICES = new Set(["te-IN-ShrutiNeural", "te-IN-MohanNeural"]);

const TTSSchema = z.object({
  text: z.string().min(1).max(2000),
  voice: z.string().optional().default("te-IN-ShrutiNeural"),
  speed: z.number().min(0.75).max(1.5).optional().default(1),
});

function speedToRatePercent(speed: number): string {
  const delta = Math.round((speed - 1) * 100);
  return `${delta >= 0 ? "+" : ""}${delta}%`;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = checkRateLimit(`tts:${ip}`, 25, 60_000);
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

  const voice = ALLOWED_VOICES.has(parsed.data.voice)
    ? parsed.data.voice
    : "te-IN-ShrutiNeural";
  const rate = speedToRatePercent(parsed.data.speed);

  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 8000,
    synthesisTimeoutMs: 15000,
  });

  try {
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(parsed.data.text, { rate });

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
    if (buffer.length === 0) {
      throw new Error("Empty audio stream");
    }

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
        "X-TTS-Provider": "edge-tts",
        "X-TTS-Voice": voice,
      },
    });
  } catch {
    return NextResponse.json(
      {
        configured: false,
        provider: "web-speech-fallback",
        message: "Edge TTS temporarily unavailable. Falling back to browser voice / text-only mode.",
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
