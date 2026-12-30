export interface RateLimitWindowRule {
  name: string;
  windowMs: number;
  max: number;
}

export interface RateLimitCheckResult {
  allowed: boolean;
  retryAfterSeconds: number;
  triggeredWindow?: string;
}

export interface SlidingWindowRateLimiter {
  check(key: string, now?: number): RateLimitCheckResult;
  reset(): void;
  size(): number;
}

export const DEFAULT_PUBLIC_GENERATIVE_RULES: RateLimitWindowRule[] = [
  { name: "burst", windowMs: 10_000, max: 8 },
  { name: "minute", windowMs: 60_000, max: 20 },
  { name: "sustained", windowMs: 10 * 60_000, max: 80 },
];

export function extractClientIp(headers: Record<string, unknown>, remoteAddress?: string | null): string {
  const forwarded = headers?.["x-forwarded-for"];
  const rawForwarded = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const candidate =
    (typeof rawForwarded === "string" && rawForwarded.trim()
      ? rawForwarded.split(",")[0].trim()
      : "") ||
    (typeof remoteAddress === "string" && remoteAddress.trim() ? remoteAddress.trim() : "") ||
    "unknown";

  return candidate.replace(/^::ffff:/i, "");
}

export function createSlidingWindowRateLimiter(
  rules: RateLimitWindowRule[] = DEFAULT_PUBLIC_GENERATIVE_RULES,
  maxTrackedKeys = 10_000
): SlidingWindowRateLimiter {
  const maxWindowMs = rules.reduce((acc, r) => Math.max(acc, r.windowMs), 60_000);
  const buckets = new Map<string, number[]>();

  const pruneStale = (now: number) => {
    const cutoff = now - maxWindowMs;
    for (const [k, timestamps] of buckets.entries()) {
      const kept = timestamps.filter((ts) => ts > cutoff);
      if (kept.length === 0) {
        buckets.delete(k);
      } else {
        buckets.set(k, kept);
      }
    }
    while (buckets.size > maxTrackedKeys) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey === undefined) break;
      buckets.delete(oldestKey);
    }
  };

  return {
    check(rawKey: string, now = Date.now()): RateLimitCheckResult {
      const key = (rawKey || "unknown").trim().slice(0, 128) || "unknown";

      if (buckets.size > 500 || buckets.size >= maxTrackedKeys) {
        pruneStale(now);
      }

      const cutoff = now - maxWindowMs;
      const existing = buckets.get(key);
      const timestamps = existing ? existing.filter((ts) => ts > cutoff) : [];

      for (const rule of rules) {
        const windowStart = now - rule.windowMs;
        let countInWindow = 0;
        let oldestInWindow = now;
        for (const ts of timestamps) {
          if (ts > windowStart) {
            countInWindow += 1;
            if (ts < oldestInWindow) oldestInWindow = ts;
          }
        }
        if (countInWindow >= rule.max) {
          const retryMs = Math.max(1000, oldestInWindow + rule.windowMs - now);
          buckets.set(key, timestamps);
          return {
            allowed: false,
            retryAfterSeconds: Math.ceil(retryMs / 1000),
            triggeredWindow: rule.name,
          };
        }
      }

      timestamps.push(now);
      buckets.set(key, timestamps);
      return {
        allowed: true,
        retryAfterSeconds: 0,
      };
    },

    reset() {
      buckets.clear();
    },

    size() {
      return buckets.size;
    },
  };
}
