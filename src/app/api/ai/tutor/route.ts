import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { isOllamaConfigured, isOpenRouterConfigured } from "@/lib/supabase/env";

const TutorSchema = z.object({
  message: z.string().min(1).max(2000),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]).optional().default("Beginner"),
  lessonTitle: z.string().max(200).optional(),
  locale: z.enum(["en", "te", "hi", "ta", "kn", "ml"]).optional().default("en"),
  hintCount: z.number().int().min(0).max(20).optional().default(0),
  duckMode: z.boolean().optional().default(false),
});

function buildBilingualFallback(message: string, level: string): string {
  const q = message.toLowerCase();

  if (q.includes("adk") || q.includes("agent")) {
    return `Google ADK (adk-python) లో multi-agent system build చేయాలంటే 3 core pieces వాడతాం:\n\n1. \`LlmAgent\` — specialist agent (model + instruction + Python/MCP tools + output_key).\n2. Workflow controllers — \`ParallelAgent\` (run concurrently), \`SequentialAgent\` (ordered pipeline), \`LoopAgent\` (writer ↔ critic).\n3. \`Runner\` + \`SessionService\` — shared memory & \`adk web\` trace logs.\n\nEnglish Interview Definition:\n"Google ADK orchestrates modular LLM agents and deterministic workflow controllers with shared session state for reliable, evaluable multi-agent applications."`;
  }

  if (q.includes("rag") || q.includes("vector") || q.includes("embedding")) {
    return `RAG (Retrieval Augmented Generation) అంటే exam లో LLM కి open-book reference ఇవ్వడం లాంటిది!\n\nSteps:\n1. Docs ని chunks గా split చేసి embeddings గా Vector DB లో store చేయండి.\n2. User question ని embed చేసి top-k similar chunks retrieve చేయండి.\n3. ఆ context ని prompt లో కలిపి grounded, cited answer రప్పించండి.\n\nEnglish Definition:\n"RAG retrieves relevant external document chunks via vector similarity search and injects them into the prompt to reduce hallucinations."`;
  }

  if (q.includes("system design") || q.includes("cache") || q.includes("scale") || q.includes("cap")) {
    return `High-traffic system scaling checklist (**L-C-R-Q**):\n\n1. **Load Balancer** — traffic ని stateless API servers మధ్య split చేస్తుంది.\n2. **Cache (Redis/CDN)** — hot reads 2ms లో serve చేసి DB load 90% తగ్గిస్తుంది (always set TTL!).\n3. **Rate Limiter** — abusive bursts ని HTTP 429 తో block చేస్తుంది.\n4. **Queue (Kafka/SQS)** — slow tasks ని background లో async గా process చేస్తుంది.\n\nCAP Theorem: Network partition (P) వచ్చినప్పుడు **CP** (banking accuracy) లేదా **AP** (social feed availability) choose చేసుకోవాలి!`;
  }

  if (q.includes("gil") || q.includes("async") || q.includes("concurrency") || q.includes("thread")) {
    return `Python Concurrency golden rule:\n\n• **I/O-bound** (HTTP APIs, DB queries, LLM calls) → **\`asyncio\`**\n• **CPU-bound** (video encoding, heavy math) → **\`multiprocessing\`** (bypasses Python's **GIL**!)\n\nNever call \`time.sleep()\` inside \`async def\` — it blocks the entire event loop. Always use \`await asyncio.sleep()\`.`;
  }

  if (q.includes("variable")) {
    return `Variable అంటే ఒక value ని store చేసుకునే labeled container (box) లాంటిది.\n\nమనం kitchen లో "Sugar" అని label ఉన్న jar లో sugar పెట్టినట్టే, Python లో:\n\nstudent_name = "Ananya"\nage = 20\n\nEnglish Interview Definition:\n"A variable is a named storage location used to hold a value in memory."\n\n(${level} tip: Python is dynamically typed — మీరు ముందుగా type declare చేయాల్సిన అవసరం లేదు.)`;
  }

  if (q.includes("recursion")) {
    return `Recursion అంటే ఒక function తనని తానే మళ్ళీ call చేసుకోవడం!\n\nReal-life analogy: nested gift boxes తెరుస్తూ చివరికి smallest box (base case) దగ్గర ఆగడం లాంటిది.\n\ndef countdown(n):\n    if n == 0:  # Base case!\n        return\n    print(n)\n    countdown(n - 1)\n\nEnglish Definition:\n"Recursion is a technique where a function solves a problem by calling itself with a smaller input until reaching a base case."`;
  }

  if (q.includes("inheritance") || q.includes("oop")) {
    return `Inheritance అంటే Parent class లో ఉన్న properties మరియు methods ని Child class automatically reuse చేసుకోవడం!\n\n5 Quick Practice Questions:\n1. Base class vs derived class difference?\n2. What does \`super()\` do?\n3. What is method overriding?\n4. Multiple inheritance in Python?\n5. Why favor composition over inheritance?\n\nEnglish Definition:\n"Inheritance allows a subclass to acquire attributes and behaviors from a superclass, promoting reuse and hierarchy."`;
  }

  if (q.includes("for ") || q.includes("loop") || q.includes("line by line")) {
    return `ఈ Python code ని line-by-line చూద్దాం:\n\n1. \`for i in range(5):\` -> \`i\` value 0, 1, 2, 3, 4 అవుతుంది (5 excluded!).\n2. \`    print(i)\` -> 4 spaces indentation ఉంది కాబట్టి loop లోపల ప్రతి round కి \`i\` print అవుతుంది.\n\nOutput: 0, 1, 2, 3, 4`;
  }

  if (q.includes("interview")) {
    return `Mock Interview Round (${level}) మొదలుపెడదాం! ఇక్కడ 3 core questions:\n\n1. List vs Tuple — when would you choose each?\n2. Why does \`asyncio\` beat threads for LLM API fan-out?\n3. What happens during a network partition under the CAP theorem?\n\nReply with your answer to any one and I'll give hints & feedback in Telugu!`;
  }

  return `మంచి question! "${message}" గురించి ${level} level లో simple గా నేర్చుకుందాం:\n\n1. Problem ని input → logic → output steps గా break చేయండి.\n2. Exact technical term ని English లో గుర్తుపెట్టుకుని, intuition ని Telugu లో grasp చేయండి.\n3. Right now this runs with the **built-in zero-AI bilingual engine** — set \`OLLAMA_BASE_URL\` (self-hosted open-source) or \`OPENROUTER_API_KEY\` (open-weight free tier) in env vars to unlock live LLM mentorship.\n\nTry asking about: **Google ADK**, **RAG**, **System Design**, **Python GIL**, **Recursion**, **OOP**, or **Interview prep**!`;
}

const LOCALE_NAMES: Record<string, string> = {
  en: "English",
  te: "Telugu",
  hi: "Hindi",
  ta: "Tamil",
  kn: "Kannada",
  ml: "Malayalam",
};

const SYSTEM_PROMPT = (level: string, locale: string, hintCount: number, lessonTitle?: string, duckMode?: boolean) => {
  const langName = LOCALE_NAMES[locale] ?? "English";
  const ladderRule = duckMode
    ? "DUCK MODE (SOCRATIC): Reply with 1 to 2 short guiding questions ONLY. Do NOT explain the answer or write solution code."
    : hintCount === 0
      ? "HINT LADDER STEP 1 (NUDGE): Do NOT give the final answer or full solution code yet. Ask one guiding question and give one small nudge."
      : hintCount === 1
        ? "HINT LADDER STEP 2 (HINT): Give a concrete hint pointing to the exact concept or line, still holding back the full solution."
        : "HINT LADDER STEP 3 (WORKED STEP): Now show the clean worked step and final explanation with a short code example.";
  return `You are CodeVerse's warm, clear ${langName}-speaking programming tutor.
Student level: ${level}.
${lessonTitle ? `Current lesson: ${lessonTitle}.` : ""}
${ladderRule}
Style rules:
- Write in plain, natural spoken ${langName} (keep exact English code keywords and technical terms untouched).
- One idea at a time. Short sentences. Everyday analogies (UPI payments, cricket scores, canteen bills, bus tickets).
- Name the common mistake before the rule.
- Never shame beginners.`;
};

async function callCompatibleLLM(params: {
  url: string;
  apiKey: string;
  model: string;
  message: string;
  level: string;
  locale: string;
  hintCount: number;
  lessonTitle?: string;
  duckMode?: boolean;
  extraHeaders?: Record<string, string>;
}): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const resp = await fetch(params.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${params.apiKey}`,
        ...(params.extraHeaders ?? {}),
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: params.model,
        temperature: 0.4,
        max_tokens: 750,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT(params.level, params.locale, params.hintCount, params.lessonTitle, params.duckMode),
          },
          { role: "user", content: params.message },
        ],
      }),
    });
    if (!resp.ok) return null;
    const json = await resp.json();
    return json?.choices?.[0]?.message?.content ?? null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = await checkRateLimit(`ai-tutor:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Rate limit reached. Please retry in ${rl.resetInSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = TutorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please provide a valid question (1–2000 chars)." }, { status: 400 });
  }

  const { message, level, locale, hintCount, lessonTitle, duckMode } = parsed.data;

  // 1. Prefer self-hosted open-source Ollama / vLLM / llama.cpp if configured
  if (isOllamaConfigured()) {
    try {
      const base = process.env.OLLAMA_BASE_URL!.replace(/\/$/, "");
      const reply = await callCompatibleLLM({
        url: `${base}/v1/chat/completions`,
        apiKey: process.env.OLLAMA_API_KEY || "ollama",
        model: process.env.OLLAMA_MODEL || "llama3.2",
        message,
        level,
        locale,
        hintCount,
        lessonTitle,
        duckMode,
      });
      if (reply) {
        return NextResponse.json({ reply, provider: "ollama", configured: true });
      }
    } catch {
      // fall through gracefully
    }
  }

  // 2. Fallback to OpenRouter open-weight models if configured
  if (isOpenRouterConfigured()) {
    try {
      const reply = await callCompatibleLLM({
        url: "https://openrouter.ai/api/v1/chat/completions",
        apiKey: process.env.OPENROUTER_API_KEY!,
        model: process.env.OPENROUTER_MODEL || "google/gemma-4-31b-it:free",
        message,
        level,
        locale,
        hintCount,
        lessonTitle,
        duckMode,
        extraHeaders: {
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "https://codeverse-learn.vercel.app",
          "X-Title": "CodeVerse",
        },
      });
      if (reply) {
        return NextResponse.json({ reply, provider: "openrouter", configured: true });
      }
    } catch {
      // fall through gracefully
    }
  }

  // 3. Zero-AI built-in bilingual fallback
  const fallbackReply = duckMode
    ? `Rubber Duck mode: Let's think it through together!\n\n1. What exact input are you giving "${message.slice(0, 80)}"?\n2. What output did you expect vs. what actually happened?`
    : buildBilingualFallback(message, level);
  return NextResponse.json({
    reply: fallbackReply,
    provider: "local-fallback",
    configured: false,
  });
}
