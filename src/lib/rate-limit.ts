const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const buckets = new Map<string, number[]>();

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export function allowRequest(bucket: string, clientKey: string): boolean {
  const now = Date.now();
  const key = `${bucket}:${clientKey}`;
  const recent = (buckets.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);

  if (buckets.size > 2000) {
    for (const [stored, stamps] of buckets) {
      const fresh = stamps.filter((ts) => now - ts < WINDOW_MS);
      if (fresh.length === 0) buckets.delete(stored);
    }
  }

  if (recent.length >= MAX_REQUESTS) {
    buckets.set(key, recent);
    return false;
  }

  recent.push(now);
  buckets.set(key, recent);
  return true;
}
