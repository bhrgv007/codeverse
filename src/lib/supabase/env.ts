export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      anonKey &&
      !url.includes("your-project-id") &&
      !anonKey.includes("your-supabase-anon-key") &&
      url.startsWith("https://")
  );
}

export function isOpenAIConfigured(): boolean {
  const key = process.env.OPENAI_API_KEY;
  return Boolean(key && !key.includes("your-openai-api-key") && key.length > 10);
}

export function isOpenRouterConfigured(): boolean {
  const key = process.env.OPENROUTER_API_KEY;
  return Boolean(key && !key.includes("your-openrouter-api-key") && key.length > 10);
}

export function isTTSConfigured(): boolean {
  const key = process.env.TTS_API_KEY;
  return Boolean(key && !key.includes("your-tts-api-key") && key.length > 8);
}

export function isSarvamConfigured(): boolean {
  const key = process.env.SARVAM_API_KEY;
  return Boolean(key && !key.includes("your-sarvam-api-key") && key.length > 8);
}

export function isElevenLabsConfigured(): boolean {
  const key = process.env.ELEVENLABS_API_KEY;
  return Boolean(key && !key.includes("your-elevenlabs-api-key") && key.length > 8);
}

export function isCodeExecutionConfigured(): boolean {
  const url = process.env.CODE_EXECUTION_API_URL;
  const key = process.env.CODE_EXECUTION_API_KEY;
  return Boolean(
    url &&
      key &&
      !url.includes("your-sandbox-provider") &&
      !key.includes("your-code-execution-api-key")
  );
}
