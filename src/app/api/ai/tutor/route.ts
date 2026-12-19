import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { isOpenAIConfigured } from "@/lib/supabase/env";

const TutorSchema = z.object({
  message: z.string().min(1).max(2000),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]).optional().default("Beginner"),
});

function buildBilingualFallback(message: string, level: string): string {
  const q = message.toLowerCase();

  if (q.includes("variable")) {
    return `Variable అంటే ఒక value ని store చేసుకునే labeled container (box) లాంటిది.\n\nమనం kitchen లో "Sugar" అని label ఉన్న jar లో sugar పెట్టినట్టే, Python లో:\n\nstudent_name = "Ananya"\nage = 20\n\nEnglish Interview Definition:\n"A variable is a named storage location used to hold a value in memory."\n\n(${level} tip: Python is dynamically typed — మీరు ముందుగా type declare చేయాల్సిన అవసరం లేదు.)`;
  }

  if (q.includes("recursion")) {
    return `Recursion అంటే ఒక function తనని తానే మళ్ళీ call చేసుకోవడం!\n\nReal-life analogy: రెండు mirrors ఎదురుగా పెట్టినట్టు లేదా nested gift boxes తెరుస్తూ చివరికి smallest box (base case) దగ్గర ఆగడం లాంటిది.\n\ndef countdown(n):\n    if n == 0:  # Base case!\n        return\n    print(n)\n    countdown(n - 1)\n\nEnglish Definition:\n"Recursion is a technique where a function solves a problem by calling itself with a smaller input until reaching a base case."\n\nHint: ఎప్పుడూ base case మర్చిపోకండి — లేదంటే infinite recursion error వస్తుంది!`;
  }

  if (q.includes("inheritance") || q.includes("oop")) {
    return `Inheritance అంటే Parent class లో ఉన్న properties మరియు methods ని Child class automatically reuse చేసుకోవడం — తండ్రి నుండి గుణాలు/ఆస్తులు వచ్చినట్టు!\n\n5 Quick Practice Questions about Inheritance:\n1. What is the difference between a parent (base) class and a child (derived) class?\n2. What does \`super()\` do inside a child class constructor?\n3. What is method overriding?\n4. What is multiple inheritance in Python?\n5. When should you prefer composition over inheritance?\n\nEnglish Definition:\n"Inheritance allows a subclass to acquire attributes and behaviors from a superclass, promoting code reuse and hierarchy."`;
  }

  if (q.includes("for ") || q.includes("loop") || q.includes("line by line")) {
    return `ఈ Python code ని line-by-line చూద్దాం:\n\n1. \`for i in range(5):\` -> \`i\` value 0, 1, 2, 3, 4 అవుతుంది (5 excluded!).\n2. \`    print(i)\` -> 4 spaces indentation ఉంది కాబట్టి loop లోపల ప్రతి round కి current \`i\` print అవుతుంది.\n\nOutput: 0, 1, 2, 3, 4\n\nEnglish Definition:\n"A for loop iterates over a sequence of elements, executing its indented body once per item."`;
  }

  if (q.includes("interview")) {
    return `Python Interview Mock Round (${level}) మొదలుపెడదాం! ఇక్కడ మొదటి 3 questions:\n\n1. What is the difference between a List and a Tuple?\n2. Explain the difference between \`print()\` and \`return\`.\n3. What does Big O notation measure?\n\nమీరు ఏ ఒక్క question కైనా answer type చేసి పంపండి — నేను Telugu లో hint & feedback ఇస్తాను!`;
  }

  return `మంచి question! "${message}" గురించి ${level} level లో simple గా చూద్దాం:\n\n1. ముందు problem ని చిన్న steps గా break చేయండి (Algorithm thinking).\n2. Exact technical term ని English లో గుర్తుపెట్టుకుని, concept intuition ని Telugu లో grasp చేయండి.\n3. Browser Playground లో చిన్న Python snippet రాసి test చేయండి.\n\n(Note: Live LLM responses require setting \`OPENAI_API_KEY\` in your server environment variables. Until then, this built-in bilingual tutor covers core CS, Python, OOP, DSA, recursion, and interview prep.)`;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = checkRateLimit(`ai-tutor:${ip}`, 15, 60_000);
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

  const { message, level } = parsed.data;

  if (!isOpenAIConfigured()) {
    return NextResponse.json({
      reply: buildBilingualFallback(message, level),
      provider: "local-fallback",
      configured: false,
    });
  }

  try {
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 700,
        messages: [
          {
            role: "system",
            content: `You are CodeVerse's warm, experienced Telugu-speaking programming instructor.
Student level: ${level}.
Rules:
- Explain in ~80% natural conversational Telugu and ~20% English technical terms.
- NEVER translate Python keywords or standard CS terminology into formal Telugu.
- Always include a concise interview-ready English definition.
- Use simple real-life analogies and line-by-line code explanations.
- Give hints first before full answers when coaching. Never shame beginners.`,
          },
          { role: "user", content: message },
        ],
      }),
    });

    if (!resp.ok) {
      return NextResponse.json(
        {
          reply: buildBilingualFallback(message, level),
          provider: "local-fallback",
          warning: "Upstream OpenAI call failed; returned built-in tutor fallback.",
        },
        { status: 200 }
      );
    }

    const json = await resp.json();
    const reply = json?.choices?.[0]?.message?.content ?? buildBilingualFallback(message, level);
    return NextResponse.json({ reply, provider: "openai", configured: true });
  } catch {
    return NextResponse.json({
      reply: buildBilingualFallback(message, level),
      provider: "local-fallback",
      configured: true,
    });
  }
}
