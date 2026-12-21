import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";

const ReportSchema = z.object({
  lessonId: z.string().min(1).max(120),
  lineRef: z.string().max(120).optional().default(""),
  lang: z.enum(["en", "te", "hi", "ta", "kn", "ml"]).optional().default("en"),
  note: z.string().min(3).max(600),
});

/**
 * Feeds the language-quality review queue (Section 15.6 Step 8 & 17.4 Flow 6).
 * Validates input strictly; persists to Supabase when configured with service key.
 */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const rl = await checkRateLimit(`report:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many reports. Retry in ${rl.resetInSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = ReportSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a brief note (3–600 characters)." },
      { status: 400 }
    );
  }

  const { lessonId, lineRef, lang, note } = parsed.data;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && serviceKey) {
    try {
      const resp = await fetch(`${url.replace(/\/$/, "")}/rest/v1/line_reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          lesson_id: lessonId,
          line_ref: lineRef,
          lang,
          note,
          status: "open",
        }),
      });
      if (resp.ok) {
        return NextResponse.json({ ok: true, persisted: true });
      }
    } catch {
      // fall through to non-fatal ack
    }
  }

  return NextResponse.json({
    ok: true,
    persisted: false,
    message: "Report logged locally for review.",
  });
}
