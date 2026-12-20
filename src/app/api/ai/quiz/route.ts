import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { isOllamaConfigured, isOpenRouterConfigured } from "@/lib/supabase/env";

const GenerateSchema = z.object({
  topic: z.string().min(1).max(80),
  difficulty: z.enum(["Easy", "Medium", "Hard"]).default("Medium"),
});

const GeneratedQuestionSchema = z.object({
  prompt: z.string().min(10).max(500),
  options: z.array(z.string().min(1)).length(4),
  correctAnswer: z.string().min(1),
  teluguExplanation: z.string().min(10).max(800),
  englishExplanation: z.string().min(10).max(500),
});

function buildDeterministicQuestion(topic: string, difficulty: "Easy" | "Medium" | "Hard") {
  const t = topic.trim();
  return {
    id: `q-gen-${Date.now()}`,
    worldSlug: "python",
    topic: t,
    type: "scenario" as const,
    difficulty,
    prompt: `[${difficulty} Scenario] In a production team reviewing "${t}", which habit prevents the most costly bugs?`,
    options: [
      `Validate inputs, test edge cases, and keep ${t} logic simple & observable`,
      "Skip error handling so code looks shorter",
      "Copy-paste unverified code without understanding tradeoffs",
      "Hardcode secrets directly in frontend files",
    ],
    correctAnswer: `Validate inputs, test edge cases, and keep ${t} logic simple & observable`,
    teluguExplanation: `"${t}" concepts ని production లో వాడేటప్పుడు input validation, edge-case testing, మరియు clear observability (logs/errors) లేకపోతే silent bugs వస్తాయి.`,
    englishExplanation: `Production readiness for ${t} relies on explicit input validation, edge-case testing, simplicity, and observable error handling.`,
    xp: difficulty === "Hard" ? 45 : difficulty === "Medium" ? 35 : 25,
    provider: "local-fallback" as const,
  };
}

async function callOpenSourceJson(url: string, apiKey: string, model: string, topic: string, difficulty: string, extraHeaders?: Record<string, string>) {
  const resp = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...(extraHeaders ?? {}),
    },
    body: JSON.stringify({
      model,
      temperature: 0.5,
      max_tokens: 550,
      messages: [
        {
          role: "system",
          content:
            'Return ONLY valid JSON with keys: prompt, options (array of exactly 4 strings), correctAnswer (must match one option exactly), teluguExplanation (1-2 crisp, intuitive conversational Telugu lines + English technical terms, NO overwhelming math, real-life analogy preferred), englishExplanation (1 concise interview-ready English sentence). No markdown fences.',
        },
        {
          role: "user",
          content: `Create one ${difficulty} multiple-choice coding/engineering question on topic: "${topic}".`,
        },
      ],
    }),
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  const raw: string | undefined = data?.choices?.[0]?.message?.content;
  if (!raw) return null;
  const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
  const parsed = GeneratedQuestionSchema.safeParse(JSON.parse(cleaned));
  if (!parsed.success || !parsed.data.options.includes(parsed.data.correctAnswer)) return null;
  return parsed.data;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = await checkRateLimit(`quiz-gen:${ip}`, 10, 60_000);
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
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = GenerateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid topic or difficulty." }, { status: 400 });
  }

  const { topic, difficulty } = parsed.data;
  const xp = difficulty === "Hard" ? 45 : difficulty === "Medium" ? 35 : 25;

  if (isOllamaConfigured()) {
    try {
      const base = process.env.OLLAMA_BASE_URL!.replace(/\/$/, "");
      const q = await callOpenSourceJson(
        `${base}/v1/chat/completions`,
        process.env.OLLAMA_API_KEY || "ollama",
        process.env.OLLAMA_MODEL || "llama3.2",
        topic,
        difficulty
      );
      if (q) {
        return NextResponse.json({
          question: {
            id: `q-gen-${Date.now()}`,
            worldSlug: "python",
            topic,
            type: "mcq",
            difficulty,
            ...q,
            xp,
          },
          provider: "ollama",
        });
      }
    } catch {
      // fall through cleanly
    }
  }

  if (isOpenRouterConfigured()) {
    try {
      const q = await callOpenSourceJson(
        "https://openrouter.ai/api/v1/chat/completions",
        process.env.OPENROUTER_API_KEY!,
        process.env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free",
        topic,
        difficulty,
        {
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://codeverse-telugu.vercel.app",
          "X-Title": "CodeVerse Telugu",
        }
      );
      if (q) {
        return NextResponse.json({
          question: {
            id: `q-gen-${Date.now()}`,
            worldSlug: "python",
            topic,
            type: "mcq",
            difficulty,
            ...q,
            xp,
          },
          provider: "openrouter",
        });
      }
    } catch {
      // fall through cleanly
    }
  }

  return NextResponse.json({
    question: buildDeterministicQuestion(topic, difficulty),
    provider: "local-fallback",
  });
}
