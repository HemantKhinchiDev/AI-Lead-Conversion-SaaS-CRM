// /home/ubuntu/AI-Lead-Conversion-SaaS-CRM/apps/web/src/lib/rateLimit.ts
// Simple in-memory rate limiter, no external dependencies

type Entry = {
  count: number;
  windowStart: number;
};

const store = new Map<string, Entry>();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const existing = store.get(key);

  if (!existing || now - existing.windowStart >= windowMs) {
    store.set(key, { count: 1, windowStart: now });
    return true;
  }

  if (existing.count >= limit) {
    return false;
  }

  existing.count += 1;
  return true;
}
