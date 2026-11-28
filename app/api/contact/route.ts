import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: "Invalid request body." },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = body as Record<string, unknown>;

    // Input Validation
    if (typeof name !== "string" || name.trim() === "") {
      return NextResponse.json(
        { success: false, error: "Please enter your name." },
        { status: 400 },
      );
    }
    if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 },
      );
    }
    if (typeof message !== "string" || message.trim() === "") {
      return NextResponse.json(
        { success: false, error: "Please enter a message." },
        { status: 400 },
      );
    }
    if (subject !== undefined && typeof subject !== "string") {
      return NextResponse.json(
        { success: false, error: "Please provide a valid subject." },
        { status: 400 },
      );
    }

    const payload = {
      name: name.trim().slice(0, 120),
      email: email.trim().toLowerCase(),
      subject:
        typeof subject === "string" && subject.trim()
          ? subject.trim().slice(0, 180)
          : "Portfolio Contact Submission",
      message: message.trim().slice(0, 5000),
      receivedAt: new Date().toISOString(),
    };

    // Prefer a server-side Resend integration when configured.
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: process.env.CONTACT_EMAIL || "lelinpanda35@gmail.com",
            subject: `[Portfolio Contact] ${payload.subject}`,
            html: `
              <h2>New Portfolio Message</h2>
              <p><strong>From:</strong> ${escapeHtml(payload.name)} (${escapeHtml(payload.email)})</p>
              <p><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
              <hr />
              <p>${escapeHtml(payload.message).replace(/\n/g, "<br/>")}</p>
              <hr />
              <p><small>Sent at ${escapeHtml(payload.receivedAt)}</small></p>
            `,
          }),
        });

        if (!resendRes.ok) {
          console.error("Resend email dispatch failed:", await resendRes.text());
          return NextResponse.json(
            { success: false, error: "Unable to deliver your message right now." },
            { status: 502 },
          );
        }
      } catch (emailErr) {
        console.error("Resend API request failed:", emailErr);
        return NextResponse.json(
          { success: false, error: "Unable to deliver your message right now." },
          { status: 502 },
        );
      }
    } else {
      // Web3Forms is kept as a server-side fallback for the existing integration.
      const web3FormsKey =
        process.env.WEB3FORMS_ACCESS_KEY ||
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      if (!web3FormsKey) {
        return NextResponse.json(
          { success: false, error: "Contact delivery is not configured yet." },
          { status: 503 },
        );
      }

      try {
        const web3FormsResponse = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: payload.name,
            email: payload.email,
            subject: payload.subject,
            message: payload.message,
          }),
        });
        const web3FormsResult = (await web3FormsResponse.json()) as {
          success?: boolean;
          message?: string;
        };

        if (!web3FormsResponse.ok || !web3FormsResult.success) {
          console.error("Web3Forms delivery failed:", web3FormsResult.message);
          return NextResponse.json(
            { success: false, error: "Unable to deliver your message right now." },
            { status: 502 },
          );
        }
      } catch (deliveryError) {
        console.error("Web3Forms API request failed:", deliveryError);
        return NextResponse.json(
          { success: false, error: "Unable to deliver your message right now." },
          { status: 502 },
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Message received. I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { success: false, error: "Unable to process request. Please try again later." },
      { status: 500 }
    );
  }
}
