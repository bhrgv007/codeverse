import { NextResponse } from "next/server";
import {
  isCodeExecutionConfigured,
  isElevenLabsConfigured,
  isOpenAIConfigured,
  isOpenRouterConfigured,
  isSarvamConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/env";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    integrations: {
      supabase: isSupabaseConfigured(),
      openrouter: isOpenRouterConfigured(),
      openai: isOpenAIConfigured(),
      sarvamTts: isSarvamConfigured(),
      elevenLabsTts: isElevenLabsConfigured(),
      edgeTts: true,
      externalSandbox: isCodeExecutionConfigured(),
    },
  });
}
