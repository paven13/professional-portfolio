import { NextResponse } from "next/server";
import { siteContent } from "@/data/content";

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

    const { formId, entries } = siteContent.contact.googleForm;
    if (!formId) {
      return NextResponse.json(
        { error: "The form isn't connected yet. Please reach out on WhatsApp or email." },
        { status: 503 }
      );
    }

    const formRes = await fetch(
      `https://docs.google.com/forms/d/e/${formId}/formResponse`,
      {
        method: "POST",
        body: new URLSearchParams([
          [entries.name, name],
          [entries.email, email],
          [entries.projectType, projectType],
          [entries.message, message],
        ]),
      }
    );

    if (!formRes.ok) {
      return NextResponse.json(
        { error: "Could not send right now. Please reach out on WhatsApp or email." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you — your project inquiry has been sent.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
