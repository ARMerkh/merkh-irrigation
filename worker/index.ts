/**
 * Quote form Worker.
 *
 * Static files in ./dist are served directly by Cloudflare. Only requests
 * matching `assets.run_worker_first` in wrangler.jsonc (/api/*) reach this
 * code, so normal page views never invoke the Worker.
 *
 * POST /api/quote
 *   1. Rejects oversized or malformed requests.
 *   2. Silently drops bots that fill the honeypot field.
 *   3. Verifies the Cloudflare Turnstile token.
 *   4. Passes the lead to the business hub app, if HUB_INTAKE_URL and
 *      HUB_INTAKE_SECRET are set. The email goes out either way.
 *   5. Emails the lead via Cloudflare Email Sending (EMAIL binding) or, if
 *      RESEND_API_KEY is set, via Resend.
 *
 * GET /api/addresses suggests addresses for that form, through the hub app.
 *
 * Responds with JSON when the browser asks for it (the JS-enhanced form),
 * otherwise redirects to /thanks/ (no-JavaScript fallback).
 */

import { business, request as requestCopy } from "../src/config/site";

interface Env {
  ASSETS: Fetcher;
  /** Cloudflare Email Sending binding. Absent if removed from wrangler.jsonc. */
  EMAIL?: SendEmail;
  /** Optional: without it the Turnstile check is skipped (honeypot only). */
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  LEAD_TO_EMAIL?: string;
  LEAD_FROM_EMAIL?: string;
  /** Optional: the hub app's intake address. Needs HUB_INTAKE_SECRET too. */
  HUB_INTAKE_URL?: string;
  HUB_INTAKE_SECRET?: string;
  /** Limits address lookups. Without it there are no suggestions. */
  ADDRESS_LIMITER?: RateLimit;
}

const MAX_BODY_BYTES = 64 * 1024;
const HONEYPOT_FIELD = "company_website";

type Lead = {
  name: string;
  phone: string;
  email: string;
  city: string;
  property: string;
  service: string;
  message: string;
};

const LIMITS: Record<keyof Lead, number> = {
  name: 100,
  phone: 30,
  email: 200,
  city: 200,
  property: 50,
  service: 100,
  message: 3000,
};

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/quote" || url.pathname === "/api/quote/") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
      }
      return handleQuote(request, env, ctx);
    }

    if (url.pathname === "/api/addresses" && request.method === "GET") {
      return Response.json(
        { suggestions: await suggestAddresses(url.searchParams.get("q") ?? "", request, env) },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;

async function handleQuote(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const wantsJson = (request.headers.get("Accept") ?? "").includes("application/json");
  const reply = (status: number, ok: boolean, message: string) =>
    wantsJson
      ? Response.json({ ok, message }, { status })
      : ok
        ? Response.redirect(new URL("/thanks/", request.url).toString(), 303)
        : new Response(`${message}\n\nPlease go back and try again, or call ${business.phone}.`, {
            status,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });

  const length = Number(request.headers.get("Content-Length") ?? "0");
  if (length > MAX_BODY_BYTES) {
    return reply(413, false, "That request was too large.");
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, false, "We couldn't read that form submission.");
  }

  // Honeypot: real people never see this field. Pretend it worked so bots
  // don't learn anything, but send nothing.
  if (String(form.get(HONEYPOT_FIELD) ?? "").trim() !== "") {
    return reply(200, true, requestCopy.success);
  }

  const lead = readLead(form);
  const problem = validate(lead);
  if (problem) return reply(400, false, problem);

  // Turnstile turns on as soon as TURNSTILE_SECRET_KEY is set. Until then the
  // honeypot above is the only bot filter, so leads still come through.
  if (env.TURNSTILE_SECRET_KEY) {
    const ip = request.headers.get("CF-Connecting-IP") ?? undefined;
    const token = String(form.get("cf-turnstile-response") ?? "");
    const human = await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, ip);
    if (!human) {
      return reply(403, false, "We couldn't confirm you're not a bot. Please try again.");
    }
  } else {
    console.warn("TURNSTILE_SECRET_KEY not set: skipping Turnstile check");
  }

  // Runs in the background, so a slow or broken hub never holds up the customer.
  ctx.waitUntil(sendLeadToHub(lead, env));

  try {
    await sendLeadEmail(lead, env, request);
  } catch (err) {
    console.error("Failed to send lead email", err);
    return reply(
      502,
      false,
      `Sorry, your request didn't go through on our end. Please call ${business.phone}.`,
    );
  }

  return reply(200, true, requestCopy.success);
}

function readLead(form: FormData): Lead {
  const get = (key: keyof Lead) => {
    let value = String(form.get(key) ?? "").replace(/\r\n?/g, "\n");
    // Only the message may span lines; flattening the rest keeps line breaks
    // out of the email subject.
    if (key !== "message") value = value.replace(/\s+/g, " ");
    return value.trim().slice(0, LIMITS[key]);
  };
  return {
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    city: get("city"),
    property: get("property"),
    service: get("service"),
    message: get("message"),
  };
}

function validate(lead: Lead): string | null {
  if (!lead.name) return "Please enter your name.";
  if (lead.phone.replace(/\D/g, "").length < 10) return "Please enter a phone number with area code.";
  if (!lead.city) return "Please enter your address or city.";
  if (!lead.service) return "Please choose a service.";
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return "That email address doesn't look right.";
  }
  return null;
}

async function verifyTurnstile(token: string, secret: string, ip?: string): Promise<boolean> {
  if (!token || !secret) return false;
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) console.warn("Turnstile failed", data["error-codes"]);
    return data.success === true;
  } catch (err) {
    console.error("Turnstile verification error", err);
    return false;
  }
}

// ---------------------------------------------------------------------------
// Business hub
// ---------------------------------------------------------------------------

/** Never throws: the email is the fallback when the hub can't be reached. */
async function sendLeadToHub(lead: Lead, env: Env): Promise<void> {
  if (!env.HUB_INTAKE_URL || !env.HUB_INTAKE_SECRET) return;
  try {
    const res = await fetch(env.HUB_INTAKE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Intake-Secret": env.HUB_INTAKE_SECRET },
      body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`Hub intake answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
  } catch (err) {
    console.error("Hub intake failed", err);
  }
}

/**
 * Asks the hub for addresses matching what's typed. The hub holds the lookup
 * key and has a daily limit of its own. Any problem means no suggestions: the
 * form works the same without them.
 */
async function suggestAddresses(typed: string, request: Request, env: Env): Promise<string[]> {
  const text = typed.trim();
  if (!env.HUB_INTAKE_URL || !env.HUB_INTAKE_SECRET || !env.ADDRESS_LIMITER) return [];
  if (!/^\d+\w?\s+\S/.test(text) || text.length < 6 || text.length > LIMITS.city) return [];
  // Browsers always send this, so other sites and simple scripts are turned away.
  if (request.headers.get("Sec-Fetch-Site") !== "same-origin") return [];
  try {
    const { success } = await env.ADDRESS_LIMITER.limit({
      key: request.headers.get("CF-Connecting-IP") ?? "unknown",
    });
    if (!success) return [];
    const url = new URL("/api/intake/addresses", env.HUB_INTAKE_URL);
    url.searchParams.set("q", text);
    const res = await fetch(url, {
      headers: { "X-Intake-Secret": env.HUB_INTAKE_SECRET },
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) {
      console.error(`Address lookup answered ${res.status}`);
      return [];
    }
    const body = (await res.json()) as { suggestions?: { address: string }[] };
    return (body.suggestions ?? []).map((s) => s.address);
  } catch (err) {
    console.error("Address lookup failed", err instanceof Error ? err.name : "");
    return [];
  }
}

// ---------------------------------------------------------------------------
// Email
// ---------------------------------------------------------------------------

async function sendLeadEmail(lead: Lead, env: Env, request: Request) {
  const to = env.LEAD_TO_EMAIL || business.email;
  const fromAddress = env.LEAD_FROM_EMAIL || `quotes@${new URL(business.url).hostname}`;
  const fromName = `${business.shortName} Website`;
  const subject = `New service request: ${lead.service} (${lead.name}, ${lead.city})`;
  const { text, html } = renderEmail(lead, new URL(request.url).hostname);
  const replyTo = lead.email || undefined;

  if (env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${fromName} <${fromAddress}>`,
        to: [to],
        subject,
        text,
        html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return;
  }

  if (env.EMAIL) {
    await env.EMAIL.send({
      from: { email: fromAddress, name: fromName },
      to,
      subject,
      text,
      html,
      ...(replyTo ? { replyTo } : {}),
    });
    return;
  }

  throw new Error("No email provider configured: add the send_email binding or set RESEND_API_KEY.");
}

function renderEmail(lead: Lead, host: string) {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "(not given)"],
    ["Address / city", lead.city],
    ["Property type", lead.property || "(not given)"],
    ["Service", lead.service],
    ["Message", lead.message || "(none)"],
  ];
  const text =
    `New service request from ${host}\n\n` +
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nCall back: ${lead.phone}\n`;

  const telDigits = lead.phone.replace(/[^\d+]/g, "");
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1b2a24">
<h2 style="margin:0 0 12px">New service request</h2>
<table cellpadding="6" style="border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="font-weight:bold;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p><a href="tel:${escapeHtml(telDigits)}" style="display:inline-block;background:#1f6f43;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Call ${escapeHtml(lead.phone)}</a></p>
<p style="color:#666;font-size:12px">Sent from the quote form on ${escapeHtml(host)}.</p>
</body></html>`;
  return { text, html };
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
