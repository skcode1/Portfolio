interface RateLimitEntry {
  timestamps: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 2000;

const store = new Map<string, RateLimitEntry>();

/**
 * Sliding-window in-memory IP rate limiter.
 * Allows up to 5 requests per 15-minute window per IP address.
 */
export function checkRateLimit(ip: string, now = Date.now()): RateLimitResult {
  const key = ip.trim() || "unknown";
  const cutoff = now - WINDOW_MS;

  // Periodic pruning to avoid unbounded memory growth under traffic spikes.
  if (store.size > MAX_TRACKED_IPS) {
    for (const [entryKey, entry] of store.entries()) {
      const recent = entry.timestamps.filter((ts) => ts > cutoff);
      if (recent.length === 0) {
        store.delete(entryKey);
      } else {
        entry.timestamps = recent;
      }
    }
  }

  const existing = store.get(key);
  const recentTimestamps = existing
    ? existing.timestamps.filter((ts) => ts > cutoff)
    : [];

  if (recentTimestamps.length >= MAX_REQUESTS) {
    const oldestRelevant = recentTimestamps[0] ?? now;
    const retryAfterMs = Math.max(1000, oldestRelevant + WINDOW_MS - now);
    store.set(key, { timestamps: recentTimestamps });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  recentTimestamps.push(now);
  store.set(key, { timestamps: recentTimestamps });

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - recentTimestamps.length),
    retryAfterSeconds: 0,
  };
}

