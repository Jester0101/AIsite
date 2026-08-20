/**
 * Audit requests. The backend is not built yet, so this route is the seam:
 * point AUDIT_WEBHOOK_URL at whatever ends up receiving these (a mailer, a
 * CRM endpoint, your own API) and nothing on the client has to change.
 * Without it the route answers 503 and the form shows its error state with a
 * direct mail recovery, rather than pretending the request was received.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 16 * 1024;
const WEBHOOK_TIMEOUT_MS = 8_000;

type Payload = {
  process?: unknown;
  systems?: unknown;
  other?: unknown;
  name?: unknown;
  company?: unknown;
  email?: unknown;
  locale?: unknown;
};

const text = (value: unknown, max = 500) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const expectedHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!expectedHost) return false;

  try {
    return new URL(origin).host === expectedHost;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "origin_rejected" }, { status: 403 });
  }

  const contentType = request.headers.get("content-type")?.split(";", 1)[0];
  if (contentType !== "application/json") {
    return Response.json({ error: "unsupported_media_type" }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return Response.json({ error: "payload_too_large" }, { status: 413 });
  }

  let body: Payload;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return Response.json({ error: "payload_too_large" }, { status: 413 });
    }
    body = JSON.parse(raw) as Payload;
  } catch {
    return Response.json({ error: "malformed_body" }, { status: 400 });
  }

  const email = text(body.email, 200);
  const name = text(body.name, 200);

  if (!name || !EMAIL.test(email)) {
    return Response.json({ error: "invalid_contact" }, { status: 400 });
  }

  const submission = {
    receivedAt: new Date().toISOString(),
    name,
    email,
    company: text(body.company, 200),
    process: text(body.process, 200),
    systems: Array.isArray(body.systems)
      ? body.systems.filter((item): item is string => typeof item === "string").slice(0, 20)
      : [],
    other: text(body.other, 2000),
    locale: text(body.locale, 8),
  };

  const webhook = process.env.AUDIT_WEBHOOK_URL;
  if (!webhook) {
    console.warn("[audit] AUDIT_WEBHOOK_URL is not set; submission not delivered");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  let webhookUrl: URL;
  try {
    webhookUrl = new URL(webhook);
    const allowedProtocol =
      webhookUrl.protocol === "https:" ||
      (process.env.NODE_ENV !== "production" && webhookUrl.protocol === "http:");
    if (!allowedProtocol) throw new Error("unsupported_webhook_protocol");
  } catch {
    console.error("[audit] AUDIT_WEBHOOK_URL is invalid");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const forwarded = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(submission),
      cache: "no-store",
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!forwarded.ok) {
      return Response.json({ error: "upstream_failed" }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "upstream_unreachable" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
