import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const projectType = body.projectType?.trim() ?? "General Inquiry";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and project details." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 1. Optional Resend integration via RESEND_API_KEY
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Inquiry <onboarding@resend.dev>";

    if (resendKey && toEmail) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${projectType} — ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errorText = await resendRes.text();
        return NextResponse.json(
          { error: `Email delivery failed: ${errorText}` },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        message: "Thank you — your project inquiry has been sent.",
      });
    }

    // 2. Fallback Formspree server proxy if configured without NEXT_PUBLIC_ prefix
    const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (
      formspreeEndpoint &&
      !formspreeEndpoint.includes("your-form-id")
    ) {
      const fsRes = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, projectType, message }),
      });

      if (!fsRes.ok) {
        return NextResponse.json(
          { error: "Formspree submission failed. Please try DM or WhatsApp." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "formspree",
        message: "Thank you — your project inquiry has been sent.",
      });
    }

    // 3. Unconfigured environment mode (clear guidance, no silent fake success)
    return NextResponse.json(
      {
        ok: false,
        needsConfig: true,
        error:
          "Contact form endpoint is not configured yet. Set NEXT_PUBLIC_FORMSPREE_ENDPOINT or RESEND_API_KEY in .env.local, or reach out via Instagram DM / WhatsApp.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
