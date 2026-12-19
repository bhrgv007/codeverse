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

export function isOllamaConfigured(): boolean {
  const url = process.env.OLLAMA_BASE_URL;
  return Boolean(url && !url.includes("your-ollama-server") && url.startsWith("http"));
}

export function isOpenRouterConfigured(): boolean {
  const key = process.env.OPENROUTER_API_KEY;
  return Boolean(key && !key.includes("your-openrouter-api-key") && key.length > 10);
}

export function isIndicTTSConfigured(): boolean {
  const url = process.env.INDIC_TTS_URL;
  return Boolean(url && !url.includes("your-indic-tts") && url.startsWith("http"));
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
