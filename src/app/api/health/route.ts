import { NextResponse } from "next/server";
import {
  isCodeExecutionConfigured,
  isIndicTTSConfigured,
  isOllamaConfigured,
  isOpenRouterConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/env";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    licenseModel: "open-source",
    integrations: {
      supabase: isSupabaseConfigured(),
      ollama: isOllamaConfigured(),
      openrouter: isOpenRouterConfigured(),
      indicTts: isIndicTTSConfigured(),
      edgeTts: true,
      externalSandbox: isCodeExecutionConfigured(),
    },
  });
}
