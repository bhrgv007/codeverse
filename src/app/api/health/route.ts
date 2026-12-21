import { NextRequest, NextResponse } from "next/server";
import {
  isCodeExecutionConfigured,
  isIndicTTSConfigured,
  isOllamaConfigured,
  isOpenRouterConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/env";

export async function GET(req: NextRequest) {
  const token = process.env.HEALTH_CHECK_TOKEN?.trim();
  const provided = req.headers.get("x-health-token")?.trim();
  const showDetails =
    process.env.NODE_ENV !== "production" ||
    Boolean(token && provided && provided === token);

  if (!showDetails) {
    return NextResponse.json({ status: "ok" });
  }

  return NextResponse.json({
    status: "ok",
    licenseModel: "open-source",
    integrations: {
      supabase: isSupabaseConfigured(),
      ollama: isOllamaConfigured(),
      openrouter: isOpenRouterConfigured(),
      indicTts: isIndicTTSConfigured(),
      edgeTts: true,
      edgeTtsBundled: true,
      externalSandbox: isCodeExecutionConfigured(),
    },
  });
}
