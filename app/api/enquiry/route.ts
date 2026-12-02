import { NextResponse, type NextRequest } from "next/server";
import { validateEnquiry, normalisePhone, type EnquiryInput } from "@/lib/validation";
import type { Requirement } from "@/lib/products";
import { deliverEnquiry, DeliveryNotConfiguredError } from "@/lib/server/enquiry-delivery";
import { looksAutomated, rateLimited, verifyTurnstile } from "@/lib/server/spam";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  // Same-origin check: reject cross-site form posts
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json(403, { ok: false, error: "Forbidden" });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 20_000) return json(413, { ok: false, error: "Request too large." });
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  if (rateLimited(ip)) {
    return json(429, { ok: false, error: "Too many enquiries from this connection. Please try again later or call us directly." });
  }

  // Silently accept obvious bots without delivering, so they learn nothing.
  if (looksAutomated(body.website, body.startedAt)) {
    return json(200, { ok: true });
  }

  if (!(await verifyTurnstile(body.turnstileToken, ip))) {
    return json(400, { ok: false, error: "Verification failed. Please complete the security check and try again." });
  }

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) {
    return json(422, { ok: false, error: "Please correct the highlighted fields.", fields: errors });
  }

  const enquiry: EnquiryInput = {
    fullName: str(body.fullName, 80),
    companyName: str(body.companyName, 120),
    phone: normalisePhone(str(body.phone, 30)),
    email: str(body.email, 160).toLowerCase(),
    requirement: str(body.requirement, 40) as Requirement,
    message: str(body.message, 1500),
    source: str(body.source, 200),
    product: str(body.product, 120),
  };

  try {
    await deliverEnquiry(enquiry, { receivedAt: new Date(), ip, userAgent: req.headers.get("user-agent") || undefined });
    return json(200, { ok: true });
  } catch (err) {
    if (err instanceof DeliveryNotConfiguredError) {
      console.error("[enquiry] Not configured — set SMTP_* or ENQUIRY_WEBHOOK_URL. See .env.example / README.");
      return json(503, {
        ok: false,
        error: "Our online enquiry service is temporarily unavailable.",
        code: "NOT_CONFIGURED",
      });
    }
    console.error("[enquiry] delivery failed", err);
    return json(502, { ok: false, error: "We couldn't send your enquiry just now." });
  }
}

export function GET() {
  return json(405, { ok: false, error: "Method not allowed" });
}
