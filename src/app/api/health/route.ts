import { NextResponse } from "next/server";
import {
  isCodeExecutionConfigured,
  isOpenAIConfigured,
  isOpenRouterConfigured,
  isSupabaseConfigured,
  isTTSConfigured,
} from "@/lib/supabase/env";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    integrations: {
      supabase: isSupabaseConfigured(),
      openrouter: isOpenRouterConfigured(),
      openai: isOpenAIConfigured(),
      edgeTts: true,
      customTtsKey: isTTSConfigured(),
      externalSandbox: isCodeExecutionConfigured(),
    },
  });
}
