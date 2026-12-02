import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site";
import {
  hasErrors,
  validateContact,
  type ContactErrors,
  type ContactPayload
} from "@/lib/contact";

export const runtime = "nodejs";

type RateEntry = {
  count: number;
  firstAt: number;
  blockedUntil?: number;
};

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 3;

const globalForRateLimit = globalThis as unknown as {
  __jdContactRateLimit?: Map<string, RateEntry>;
};

const rateLimitStore =
  globalForRateLimit.__jdContactRateLimit ?? new Map<string, RateEntry>();
globalForRateLimit.__jdContactRateLimit = rateLimitStore;

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function rateLimit(key: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now - entry.firstAt > RATE_WINDOW_MS) {
    rateLimitStore.set(key, { count: 1, firstAt: now });
    return { limited: false, retryAfter: 0 };
  }

  if (entry.count >= RATE_LIMIT) {
    const retryAfter = Math.ceil((entry.firstAt + RATE_WINDOW_MS - now) / 1000);
    return { limited: true, retryAfter };
  }

  entry.count += 1;
  return { limited: false, retryAfter: 0 };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function sanitize(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let raw: unknown;

  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The request could not be read. Please try again." },
      { status: 400 }
    );
  }

  if (!raw || typeof raw !== "object") {
    return NextResponse.json(
      { ok: false, message: "The request could not be read. Please try again." },
      { status: 400 }
    );
  }

  const body = raw as Record<string, unknown>;

  const payload: ContactPayload = {
    name: sanitize(body.name, 100),
    email: sanitize(body.email, 254),
    company: sanitize(body.company, 120),
    projectType: sanitize(body.projectType, 80),
    budget: sanitize(body.budget, 80),
    description: sanitize(body.description, 5000),
    website: sanitize(body.website, 200),
    startedAt: typeof body.startedAt === "number" ? body.startedAt : undefined
  };

  // Honeypot: a hidden field real visitors never fill in.
  if (payload.website) {
    return NextResponse.json({ ok: true });
  }

  // Reject submissions that complete faster than a person could reasonably type.
  if (payload.startedAt && Date.now() - payload.startedAt < 2500) {
    return NextResponse.json(
      {
        ok: false,
        message: "That was a little too quick. Please review your message and send it again."
      },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const limit = rateLimit(ip);

  if (limit.limited) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "There have been several enquiries from this connection recently. Please wait a few minutes or email me directly."
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) }
      }
    );
  }

  const errors: ContactErrors = validateContact(payload);

  if (hasErrors(errors)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors
      },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

  if (!apiKey || !from) {
    return NextResponse.json(
      {
        ok: false,
        message: `The enquiry form is not fully configured on this deployment yet. Please email me directly.`
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const companyLine = payload.company ? ` (${payload.company})` : "";
  const subject = `New project enquiry — ${payload.name}${companyLine}`;

  const text = [
    "New project enquiry",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company || "Not provided"}`,
    `Project type: ${payload.projectType}`,
    `Budget: ${payload.budget || "Not provided"}`,
    "",
    "Project description:",
    payload.description,
    "",
    `Sent from: ${siteConfig.url}/contact`
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; color: #121311;">
      <div style="border-bottom: 2px solid #121311; padding-bottom: 16px; margin-bottom: 24px;">
        <p style="font-size: 11px; letter-spacing: 1.6px; text-transform: uppercase; color: #625F58; margin: 0 0 8px;">Project enquiry</p>
        <h1 style="font-size: 26px; line-height: 1.2; margin: 0;">${escapeHtml(payload.name)}${payload.company ? ` <span style="font-weight: 400; color: #625F58;">— ${escapeHtml(payload.company)}</span>` : ""}</h1>
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #625F58; width: 130px;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color: #2146E8;">${escapeHtml(payload.email)}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #625F58;">Project type</td><td style="padding: 8px 0;">${escapeHtml(payload.projectType)}</td></tr>
        <tr><td style="padding: 8px 0; color: #625F58;">Budget</td><td style="padding: 8px 0;">${escapeHtml(payload.budget || "Not provided")}</td></tr>
      </table>
      <div style="margin-top: 24px; border-top: 1px solid #D8D1C4; padding-top: 20px;">
        <p style="font-size: 11px; letter-spacing: 1.4px; text-transform: uppercase; color: #625F58; margin: 0 0 10px;">Project description</p>
        <p style="font-size: 14px; line-height: 1.7; white-space: pre-wrap; margin: 0;">${escapeHtml(payload.description)}</p>
      </div>
      <p style="margin-top: 28px; border-top: 1px solid #D8D1C4; padding-top: 14px; font-size: 11px; color: #8A8479;">
        Sent from ${escapeHtml(siteConfig.url)}/contact. Reply directly to this email to respond.
      </p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: payload.email,
      subject,
      text,
      html
    });

    if (error) {
      console.error("Resend error:", error.name, error.message);
      return NextResponse.json(
        {
          ok: false,
          message: "The message could not be delivered right now. Please email me directly."
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "The message could not be delivered right now. Please email me directly."
      },
      { status: 502 }
    );
  }
}
