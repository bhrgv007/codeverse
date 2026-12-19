import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { checkRateLimit } from "@/lib/rate-limit";
import { isElevenLabsConfigured, isSarvamConfigured } from "@/lib/supabase/env";

export const runtime = "nodejs";
export const maxDuration = 30;

const ALLOWED_EDGE_VOICES = new Set(["te-IN-ShrutiNeural", "te-IN-MohanNeural"]);

const TTSSchema = z.object({
  text: z.string().min(1).max(2000),
  voice: z.string().optional().default("te-IN-ShrutiNeural"),
  speed: z.number().min(0.75).max(1.5).optional().default(1),
});

function speedToRatePercent(speed: number): string {
  const delta = Math.round((speed - 1) * 100);
  return `${delta >= 0 ? "+" : ""}${delta}%`;
}

async function synthesizeSarvam(text: string, voice: string, speed: number): Promise<Buffer | null> {
  if (!isSarvamConfigured()) return null;
  const speaker = voice.toLowerCase().includes("mohan") ? "abhilash" : "anushka";
  const resp = await fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-subscription-key": process.env.SARVAM_API_KEY!,
    },
    body: JSON.stringify({
      inputs: [text.slice(0, 1500)],
      target_language_code: "te-IN",
      speaker,
      pace: speed,
      model: "bulbul:v2",
      enable_preprocessing: true,
    }),
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  const base64Audio: string | undefined = data?.audios?.[0];
  if (!base64Audio) return null;
  return Buffer.from(base64Audio, "base64");
}

async function synthesizeElevenLabs(text: string): Promise<Buffer | null> {
  if (!isElevenLabsConfigured()) return null;
  const voiceId = process.env.ELEVENLABS_VOICE_ID || "pNInz6obpgDQGcFmaJgB";
  const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": process.env.ELEVENLABS_API_KEY!,
    },
    body: JSON.stringify({
      text: text.slice(0, 1800),
      model_id: "eleven_multilingual_v2",
      voice_settings: { stability: 0.45, similarity_boost: 0.75 },
    }),
  });
  if (!resp.ok) return null;
  const arr = await resp.arrayBuffer();
  return Buffer.from(arr);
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

  const { text, voice, speed } = parsed.data;

  // 1. Prefer Sarvam AI (most natural native Indian Telugu + English code-switching)
  try {
    const sarvamBuf = await synthesizeSarvam(text, voice, speed);
    if (sarvamBuf && sarvamBuf.length > 0) {
      return new NextResponse(new Uint8Array(sarvamBuf), {
        status: 200,
        headers: {
          "Content-Type": "audio/wav",
          "Cache-Control": "public, max-age=86400",
          "X-TTS-Provider": "sarvam",
        },
      });
    }
  } catch {
    // fall through
  }

  // 2. Fallback to ElevenLabs Multilingual v2
  try {
    const elBuf = await synthesizeElevenLabs(text);
    if (elBuf && elBuf.length > 0) {
      return new NextResponse(new Uint8Array(elBuf), {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=86400",
          "X-TTS-Provider": "elevenlabs",
        },
      });
    }
  } catch {
    // fall through
  }

  // 3. Free neural fallback: Microsoft Edge TTS (te-IN-ShrutiNeural / te-IN-MohanNeural)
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
        message: "Cloud TTS unavailable. Set SARVAM_API_KEY for natural native Telugu audio.",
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
