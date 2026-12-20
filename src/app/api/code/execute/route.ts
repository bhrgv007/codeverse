import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { isCodeExecutionConfigured } from "@/lib/supabase/env";

const ExecuteSchema = z.object({
  language: z.enum(["python"]).default("python"),
  code: z.string().min(1).max(8000),
  stdin: z.string().max(2000).optional().default(""),
});

/**
 * Secure code execution proxy route.
 * NEVER executes arbitrary user-submitted code on the Next.js server.
 */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = await checkRateLimit(`exec:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Execution rate limit reached. Try again in ${rl.resetInSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = ExecuteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid code payload." }, { status: 400 });
  }

  if (!isCodeExecutionConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        message:
          "External sandbox execution service is not configured. Set CODE_EXECUTION_API_URL and CODE_EXECUTION_API_KEY in server env vars. Use the built-in browser sandbox for safe client-side Python execution.",
      },
      { status: 503 }
    );
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const resp = await fetch(process.env.CODE_EXECUTION_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.CODE_EXECUTION_API_KEY}`,
      },
      body: JSON.stringify(parsed.data),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!resp.ok) {
      return NextResponse.json(
        { error: "External sandbox provider returned an error." },
        { status: 502 }
      );
    }

    const result = await resp.json();
    return NextResponse.json({ configured: true, provider: "external-sandbox", ...result });
  } catch {
    return NextResponse.json(
      { error: "Sandbox execution timed out or could not be reached." },
      { status: 504 }
    );
  }
}
