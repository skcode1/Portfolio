import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";

const ContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  company_website: z.string().optional(),
});

function sanitizeSingleLine(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMultiline(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    .trim();
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

function methodNotAllowed() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed. Use POST." },
    { status: 405, headers: { Allow: "POST" } },
  );
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot check: silently succeed without dispatching if bot populated hidden field.
  if (
    body &&
    typeof body === "object" &&
    "company_website" in body &&
    typeof (body as Record<string, unknown>).company_website === "string" &&
    (body as Record<string, string>).company_website.trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(clientIp);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent. Please wait before trying again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const safeName = sanitizeSingleLine(parsed.data.name);
  const safeEmail = sanitizeSingleLine(parsed.data.email);
  const safeMessage = sanitizeMultiline(parsed.data.message);

  if (safeName.length < 2 || safeMessage.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Input did not contain enough valid text after sanitization.",
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "ksoumik029@gmail.com";

  if (!resendApiKey) {
    console.info(
      JSON.stringify({
        event: "contact_form_local_fallback",
        timestamp: new Date().toISOString(),
        fromName: safeName,
        fromEmail: safeEmail,
        toEmail,
        messageLength: safeMessage.length,
      })
    );
    return NextResponse.json({
      ok: true,
      mode: "local-log",
    });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: safeEmail,
        subject: `Portfolio inquiry from ${safeName}`,
        text: `Name: ${safeName}\nEmail: ${safeEmail}\n\n${safeMessage}`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Email delivery service returned an error. Please email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: "resend" });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to reach email delivery service. Please email directly.",
      },
      { status: 502 }
    );
  }
}
