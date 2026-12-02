import "server-only";

/**
 * Layered spam protection for the enquiry endpoint:
 *  1. Honeypot field — bots fill hidden inputs; humans don't.
 *  2. Minimum fill time — submissions faster than a human can type are rejected.
 *  3. Per-IP rate limit — in-memory sliding window (per server instance).
 *  4. Optional Cloudflare Turnstile — enabled when TURNSTILE_SECRET_KEY is set.
 *
 * Note: the in-memory limiter resets on redeploy and is per-instance. For
 * multi-instance/serverless scale, swap in a shared store (e.g. Upstash Redis).
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

const hits = new Map<string, number[]>();

export function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    // Opportunistic cleanup to bound memory
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

export function looksAutomated(honeypot: unknown, startedAt: unknown): boolean {
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;
  const started = Number(startedAt);
  if (!Number.isFinite(started)) return true;
  const elapsed = Date.now() - started;
  return elapsed < MIN_FILL_MS || elapsed > MAX_AGE_MS;
}

export const turnstileEnabled = () => Boolean(process.env.TURNSTILE_SECRET_KEY?.trim());

export async function verifyTurnstile(token: unknown, ip?: string): Promise<boolean> {
  if (!turnstileEnabled()) return true;
  if (typeof token !== "string" || !token) return false;
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!.trim(), response: token });
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
