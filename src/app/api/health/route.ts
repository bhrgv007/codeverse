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
      // msedge-tts is bundled as a best-effort zero-key fallback; this reflects
      // package availability, not a live upstream reachability probe.
      edgeTts: true,
      edgeTtsBundled: true,
      externalSandbox: isCodeExecutionConfigured(),
    },
    notes: {
      edgeTts: "Bundled MIT msedge-tts package (best-effort); reachability confirmed only on first synthesis.",
    },
  });
}
