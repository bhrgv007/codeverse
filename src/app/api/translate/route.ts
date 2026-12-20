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
  const resp = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...(extraHeaders ?? {}),
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      max_tokens: 500,
      messages: [
        {
          role: "system",
          content: `You are a friendly senior software engineer teaching a student in ${targetLanguage}. DO NOT do a robotic word-for-word translation. Instead, re-explain the concept naturally the way a native ${targetLanguage} speaker explains it to a friend over chai — using natural ${targetLanguage} phrasing, everyday real-life intuition, and idiomatic meaning. Keep exact English CS/AI terms (e.g., cache, API, vector, loop, latency) and code keywords untouched inside the natural ${targetLanguage} sentences (~80% native ${targetLanguage}, ~20% English tech terms). Output ONLY the explanation with no preamble or quotes.`,
        },
        { role: "user", content: text },
      ],
    }),
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  return data?.choices?.[0]?.message?.content?.trim() ?? null;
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
    try {
      const out = await callOpenSourceTranslate(
        "https://openrouter.ai/api/v1/chat/completions",
        process.env.OPENROUTER_API_KEY!,
        process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free",
        text,
        targetLanguage,
        {
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://codeverse-telugu.vercel.app",
          "X-Title": "CodeVerse",
        }
      );
      if (out) return NextResponse.json({ translated: out, provider: "openrouter", configured: true });
    } catch {
      // fall through
    }
  }

  return NextResponse.json(
    {
      translated: null,
      provider: "unconfigured",
      configured: false,
      message: `Live ${targetLanguage} translation requires OLLAMA_BASE_URL or OPENROUTER_API_KEY. Showing English core explanation.`,
    },
    { status: 503 }
  );
}
