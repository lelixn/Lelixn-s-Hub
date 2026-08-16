import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Input Validation
    if (!name || typeof name !== "string" || name.trim() === "") {
      return NextResponse.json(
        { success: false, error: "Please enter your name." },
        { status: 400 }
      );
    }
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!message || typeof message !== "string" || message.trim() === "") {
      return NextResponse.json(
        { success: false, error: "Please enter a message." },
        { status: 400 }
      );
    }

    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject ? subject.trim() : "Portfolio Contact Submission",
      message: message.trim(),
      receivedAt: new Date().toISOString(),
    };

    // If Resend API Key is set in environmental variables, attempt email dispatch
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
              <p><strong>From:</strong> ${payload.name} (${payload.email})</p>
              <p><strong>Subject:</strong> ${payload.subject}</p>
              <hr />
              <p>${payload.message.replace(/\n/g, "<br/>")}</p>
              <hr />
              <p><small>Sent at ${payload.receivedAt}</small></p>
            `,
          }),
        });

        if (!resendRes.ok) {
          console.warn("Resend email dispatch warning:", await resendRes.text());
        }
      } catch (emailErr) {
        console.error("Resend API request failed:", emailErr);
      }
    } else {
      // In dev or without Resend key, log submission cleanly
      console.log("[CONTACT_FORM_SUBMISSION]", JSON.stringify(payload, null, 2));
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
