export function getRustCoreUrl(): string | null {
  const raw = process.env.RUST_CORE_URL?.trim();
  if (!raw) return null;
  if (!raw.startsWith("http://") && !raw.startsWith("https://")) return null;
  return raw.replace(/\/+$/, "");
}

export async function callRustCore<T>(
  path: string,
  options: RequestInit = {},
  timeoutMs = 2500
): Promise<T | null> {
  const baseUrl = getRustCoreUrl();
  if (!baseUrl) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${baseUrl}${path}`, {
      ...options,
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
