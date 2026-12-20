interface Bucket {
  count: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, Bucket>();
let cachedRedis: { url: string; client: import("ioredis").default } | null = null;

function pruneMemoryBuckets(now: number) {
  if (memoryBuckets.size < 1000) return;
  for (const [k, v] of memoryBuckets.entries()) {
    if (now > v.resetAt) memoryBuckets.delete(k);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetInSeconds: number;
}

/** Redis URL, if provided (Upstash / Valkey / self-hosted Redis). Survives serverless cold starts. */
function getRedisUrl(): string | null {
  const url = process.env.REDIS_URL?.trim();
  if (!url) return null;
  if (
    !url.startsWith("redis://") &&
    !url.startsWith("rediss://") &&
    !url.startsWith("http://") &&
    !url.startsWith("https://")
  ) {
    return null;
  }
  return url;
}

/**
 * Redis-backed rate check using INCR + EXPIRE so the counter lives in shared
 * state (not per-instance memory). Returns null when Redis is unavailable so
 * the caller can fall back to in-memory.
 */
async function redisCheck(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult | null> {
  const url = getRedisUrl();
  if (!url) return null;

  try {
    let redis: import("ioredis").default;
    if (cachedRedis && cachedRedis.url === url) {
      redis = cachedRedis.client;
    } else {
      const Redis = (await import("ioredis")).default;
      redis = new Redis(url, {
        maxRetriesPerRequest: 1,
        connectTimeout: 1500,
        lazyConnect: true,
        commandTimeout: 1500,
      });
      await redis.connect();
      cachedRedis = { url, client: redis };
    }

    const windowKey = `ratelimit:${key}`;
    const ttlSeconds = Math.ceil(windowMs / 1000);

    const count = Number(await redis.incr(windowKey));
    if (count === 1) {
      await redis.expire(windowKey, ttlSeconds);
    }
    const remaining = Math.max(0, limit - count);

    let resetInSeconds = ttlSeconds;
    try {
      const ttl = await redis.ttl(windowKey);
      if (typeof ttl === "number" && ttl > 0) resetInSeconds = ttl;
    } catch {
      // ttl fell through; use the window as reset
    }

    return {
      allowed: count <= limit,
      remaining,
      resetInSeconds: Math.max(1, resetInSeconds),
    };
  } catch {
    return null;
  }
}

/** In-memory (per-instance) rate check. Dev default and fallback when Redis is unavailable. */
function memoryCheck(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneMemoryBuckets(now);
  const existing = memoryBuckets.get(key);

  if (!existing || now > existing.resetAt) {
    memoryBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: limit - 1,
      resetInSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  memoryBuckets.set(key, existing);
  return {
    allowed: true,
    remaining: limit - existing.count,
    resetInSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

/**
 * Rate limit gate.
 *
 * Prefers Redis when `REDIS_URL` is set (shared across serverless instances,
 * survives cold starts). Falls back to in-memory Map otherwise (local dev,
 * zero-config preview).
 */
export async function checkRateLimit(
  key: string,
  limit = 20,
  windowMs = 60_000
): Promise<RateLimitResult> {
  const redis = await redisCheck(key, limit, windowMs);
  if (redis !== null) return redis;
  return memoryCheck(key, limit, windowMs);
}
