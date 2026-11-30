// Simple in-memory limiter: a first line of defence, not a complete one.
// ponytail: per-instance memory only. On serverless hosting each instance has its own counters,
// so a launch gate for any public form is a shared store (for example Upstash or Vercel KV).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_KEYS = 5000;
const hits = new Map<string, number[]>();

function recent(key: string, now: number): number[] {
  return (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
}

// Only expired entries are dropped, so flooding unique keys cannot reset other users' counters.
function sweep(now: number) {
  if (hits.size <= MAX_KEYS) return;
  for (const key of hits.keys()) if (recent(key, now).length === 0) hits.delete(key);
}

export function recordHit(key: string): void {
  const now = Date.now();
  hits.set(key, [...recent(key, now), now]);
  sweep(now);
}

export function isOver(key: string, limit: number): boolean {
  return recent(key, Date.now()).length >= limit;
}

// Count this attempt, then say whether the key is over its limit.
export function isRateLimited(key: string, limit = 5): boolean {
  recordHit(key);
  return recent(key, Date.now()).length > limit;
}
