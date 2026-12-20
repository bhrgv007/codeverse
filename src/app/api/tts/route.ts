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
  // Subtle natural reel-creator energy bump (+4% at 1x speed)
  const delta = Math.round((speed - 1) * 100) + 4;
  return `${delta >= 0 ? "+" : ""}${delta}%`;
}

function voiceToLangCode(voice: string): string {
  if (voice.startsWith("en-")) return "en";
  if (voice.startsWith("hi-")) return "hi";
  if (voice.startsWith("ta-")) return "ta";
  if (voice.startsWith("kn-")) return "kn";
  if (voice.startsWith("ml-")) return "ml";
  return "te";
}

function voiceToReelPitch(voice: string): string {
  const isMale = /Mohan|Madhur|Valluvar|Gagan|Midhun|Prabhat/.test(voice);
  return isMale ? "+2Hz" : "+4Hz";
}

/**
 * Turns textbook/code strings into smooth, natural spoken phrasing
 * so TTS sounds like an engaging reel creator instead of a machine.
 */
function prepareSpokenText(raw: string): string {
  return raw
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/->|→/g, ", then ")
    .replace(/≈|~/g, " about ")
    .replace(/<=|≤/g, " less than or equal to ")
    .replace(/>=|≥/g, " greater than or equal to ")
    .replace(/O\(log n\)/gi, "O of log n")
    .replace(/O\(1\)/gi, "constant time O of 1")
    .replace(/O\(n²\)|O\(n\^2\)/gi, "O of n squared")
    .replace(/O\(n\)/gi, "O of n")
    .replace(/\s*[•|·]\s*/g, ". ")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/**
 * 100% Open-Source Multilingual Expressive TTS chain:
 * 1. Self-hosted AI4Bharat indic-parler-tts / IndicF5 (`INDIC_TTS_URL`) with natural-language style prompt
 * 2. MIT-licensed msedge-tts fallback with reel-style prosody (rate/pitch + spoken text cleanup)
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
  const spokenText = prepareSpokenText(text);
  const langCode = voiceToLangCode(voice);
  const stylePrompt =
    "A warm, friendly, energetic native Indian tech creator explaining a coding concept naturally like an Instagram reel — clear, expressive, conversational pace, no robotic monotone, slight pauses between ideas.";

  // 1. Prefer self-hosted open-source Indic TTS (AI4Bharat indic-parler-tts / IndicF5)
  if (isIndicTTSConfigured()) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const resp = await fetch(process.env.INDIC_TTS_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: spokenText,
          language: langCode,
          voice,
          speed,
          description: stylePrompt,
        }),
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

  // 2. Free zero-key neural fallback via MIT-licensed msedge-tts with reel prosody
  const edgeVoice = ALLOWED_EDGE_VOICES.has(voice) ? voice : "te-IN-ShrutiNeural";
  const rate = speedToRatePercent(speed);
  const pitch = voiceToReelPitch(edgeVoice);

  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 8000,
    synthesisTimeoutMs: 15000,
  });

  try {
    await tts.setMetadata(edgeVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(spokenText, { rate, pitch });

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
