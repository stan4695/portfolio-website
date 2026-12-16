import { getStore } from "https://esm.sh/@netlify/blobs@11.1.13";
import type { Config, Context } from "https://edge.netlify.com";

const WINDOW_MS = 30 * 60 * 1000; // 30 minutes (server-enforced)
const MAX_BODY_BYTES = 16 * 1024; // 16 KB max payload
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface RateLimitRecord {
  lastSubmitAt: number;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export default async function handler(request: Request, context: Context): Promise<Response> {
  // Only intercept POST requests (configured in config.method, double-checked defensively)
  if (request.method !== "POST") {
    return context.next();
  }

  // 1. CSRF Origin / Referer verification
  const reqUrl = new URL(request.url);
  const originHeader = request.headers.get("origin");
  if (originHeader && originHeader !== reqUrl.origin) {
    return jsonResponse({ error: "forbidden_origin", message: "Cross-origin form submission is not allowed." }, 403);
  }

  // 2. Clone request so the original body stream remains intact for Netlify Forms via context.next()
  let rawBody: string;
  try {
    rawBody = await request.clone().text();
  } catch {
    return jsonResponse({ error: "invalid_body", message: "Could not read request payload." }, 400);
  }

  if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
    return jsonResponse({ error: "payload_too_large", message: "Submission payload exceeds size limit." }, 413);
  }

  // 3. Parse URL-encoded form payload & validate fields server-side
  const params = new URLSearchParams(rawBody);
  const formName = (params.get("form-name") || "").trim();
  if (formName !== "contact") {
    return jsonResponse({ error: "invalid_form", message: "Unknown form target." }, 400);
  }

  const botField = (params.get("bot-field") || "").trim();
  if (botField !== "") {
    return jsonResponse({ error: "invalid_submission", message: "Submission rejected." }, 400);
  }

  const name = (params.get("name") || "").trim();
  const email = (params.get("email") || "").trim().toLowerCase();
  const subject = (params.get("subject") || "").trim();
  const message = (params.get("message") || "").trim();

  if (
    name.length < 2 || name.length > 100 ||
    !EMAIL_REGEX.test(email) || email.length > 150 ||
    subject.length < 3 || subject.length > 160 ||
    message.length < 10 || message.length > 2000
  ) {
    return jsonResponse(
      { error: "validation_failed", message: "Please provide valid name, email, subject, and message fields." },
      400
    );
  }

  // 4. Server-side 30-minute rate limit backed by strongly-consistent Netlify Blobs
  // Track both edge-verified client IP (unspoofable context.ip) and sender email hash
  const clientIp = (context.ip || "unknown").trim();
  const [ipHash, emailHash] = await Promise.all([
    sha256Hex(`ip:${clientIp}`),
    sha256Hex(`email:${email}`),
  ]);
  const ipKey = `ip-${ipHash}`;
  const emailKey = `email-${emailHash}`;

  const now = Date.now();
  let store;

  try {
    store = getStore({ name: "contact-rate-limit", consistency: "strong" });
    const [ipRecord, emailRecord] = await Promise.all([
      store.get(ipKey, { type: "json" }) as Promise<RateLimitRecord | null>,
      store.get(emailKey, { type: "json" }) as Promise<RateLimitRecord | null>,
    ]);

    const latestSubmitAt = Math.max(
      ipRecord?.lastSubmitAt ?? 0,
      emailRecord?.lastSubmitAt ?? 0
    );

    if (latestSubmitAt > 0 && now - latestSubmitAt < WINDOW_MS) {
      const retryAfterSeconds = Math.max(1, Math.ceil((WINDOW_MS - (now - latestSubmitAt)) / 1000));
      const retryAfterMinutes = Math.ceil(retryAfterSeconds / 60);

      return jsonResponse(
        {
          error: "rate_limited",
          retryAfterSeconds,
          retryAfterMinutes,
          message: `You have already sent a message recently. Please wait ${retryAfterMinutes} minute(s) before sending another.`,
        },
        429,
        { "Retry-After": String(retryAfterSeconds) }
      );
    }
  } catch {
    // Fail-closed: do not allow bypassing the 30-minute rate limit on storage faults
    return jsonResponse(
      { error: "service_unavailable", message: "Rate-limit verification temporarily unavailable. Please try again shortly." },
      503
    );
  }

  // 5. Forward untouched request to Netlify Forms backend
  const upstreamResponse = await context.next();

  // 6. Lock IP + email for 30 minutes upon successful acceptance by Netlify Forms
  if (upstreamResponse.ok) {
    try {
      const record: RateLimitRecord = { lastSubmitAt: now };
      await Promise.all([
        store.setJSON(ipKey, record),
        store.setJSON(emailKey, record),
      ]);
    } catch {
      // Submission already accepted; best-effort write
    }
  }

  return upstreamResponse;
}

export const config: Config = {
  path: "/*",
  method: ["POST"],
  rateLimit: {
    windowLimit: 5,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
    action: "rate_limit",
  },
};
