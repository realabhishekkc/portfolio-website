import { NextResponse } from "next/server";

/**
 * Contact endpoint. Validates the payload and (in production) would hand off to
 * an email provider such as Resend, Postmark, or SendGrid. Kept dependency-free
 * here so the project builds and runs out of the box — drop your provider call
 * where indicated.
 */

type Payload = {
  name?: string;
  email?: string;
  budget?: string;
  message?: string;
  company?: string; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: Payload;
  try {
    data = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: a filled "company" field means a bot — silently accept.
  if (data.company && data.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = data.name?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const budget = data.budget?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please complete name, email, and project details." },
      { status: 422 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  // --- Hand off to your email/CRM provider here ---
  // e.g. await resend.emails.send({ to: SITE.email, from, subject, html })
  // For now we log on the server so the flow is observable in development.
  console.info("[contact] new enquiry", { name, email, budget, message });

  return NextResponse.json({ ok: true });
}
