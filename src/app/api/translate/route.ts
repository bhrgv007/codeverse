import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { isOllamaConfigured, isOpenRouterConfigured } from "@/lib/supabase/env";

export const runtime = "nodejs";

const TranslateSchema = z.object({
  text: z.string().min(1).max(2000),
  targetLanguage: z.enum(["Hindi", "Tamil", "Kannada", "Malayalam", "Telugu"]),
});

async function callOpenSourceTranslate(
  url: string,
  apiKey: string,
  model: string,
  text: string,
  targetLanguage: string,
  extraHeaders?: Record<string, string>
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        ...(extraHeaders ?? {}),
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.48,
        max_tokens: 500,
        messages: [
          {
            role: "system",
            content: `You are a popular, warm, energetic Indian tech creator recording a 45-second Instagram Reel in spoken ${targetLanguage}. NEVER translate literally or use stiff textbook newsreader grammar. Re-explain the concept naturally the way a native ${targetLanguage} speaker actually talks to a friend — using short punchy spoken sentences, everyday relatable analogies, natural rhythm, and pauses suitable for voice-over audio. Keep exact English CS/AI terms (e.g., cache, API, vector, loop, latency, token) untouched inside natural ${targetLanguage} speech (~80% spoken ${targetLanguage}, ~20% English tech terms). Output ONLY the spoken explanation — no quotes, no headings, no markdown.`,
          },
          { role: "user", content: text },
        ],
      }),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data?.choices?.[0]?.message?.content?.trim() ?? null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = await checkRateLimit(`translate:${ip}`, 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Rate limit reached. Retry in ${rl.resetInSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = TranslateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid translation payload." }, { status: 400 });
  }

  const { text, targetLanguage } = parsed.data;

  if (isOllamaConfigured()) {
    try {
      const base = process.env.OLLAMA_BASE_URL!.replace(/\/$/, "");
      const out = await callOpenSourceTranslate(
        `${base}/v1/chat/completions`,
        process.env.OLLAMA_API_KEY || "ollama",
        process.env.OLLAMA_MODEL || "llama3.2",
        text,
        targetLanguage
      );
      if (out) return NextResponse.json({ translated: out, provider: "ollama", configured: true });
    } catch {
      // fall through
    }
  }

  if (isOpenRouterConfigured()) {
    const candidateModels = [
      process.env.OPENROUTER_MODEL,
      "google/gemma-4-31b-it:free",
      "google/gemma-4-26b-a4b-it:free",
    ].filter((m): m is string => Boolean(m));

    for (const model of candidateModels) {
      try {
        const out = await callOpenSourceTranslate(
          "https://openrouter.ai/api/v1/chat/completions",
          process.env.OPENROUTER_API_KEY!,
          model,
          text,
          targetLanguage,
          {
            "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://codeverse-telugu.vercel.app",
            "X-Title": "CodeVerse",
          }
        );
        if (out) {
          return NextResponse.json({
            translated: out,
            provider: "openrouter",
            model,
            configured: true,
          });
        }
      } catch {
        // try next free open-weight model
      }
    }
  }

  const configured = isOllamaConfigured() || isOpenRouterConfigured();
  return NextResponse.json(
    {
      translated: null,
      provider: configured ? "upstream-error" : "unconfigured",
      configured,
      message: configured
        ? `Live ${targetLanguage} provider is temporarily unavailable or rate-limited. Showing English core explanation.`
        : `Live ${targetLanguage} translation requires OLLAMA_BASE_URL or OPENROUTER_API_KEY. Showing English core explanation.`,
    },
    { status: configured ? 502 : 503 }
  );
}
