import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  companyName?: unknown;
  subject?: unknown;
  message?: unknown;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const companyName = typeof body.companyName === "string" ? body.companyName.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Please fill in your full name, email address, subject, and message." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
    const notifyTo = process.env.NOTIFICATION_TO_EMAIL || gmailUser || "accfinz.digital@gmail.com";

    if (!gmailUser || !gmailAppPassword) {
      console.error("[Accounting Lab Contact] Missing GMAIL_USER or GMAIL_APP_PASSWORD");
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const referenceId = `CNT-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Accounting Lab Contact" <${gmailUser}>`,
      to: notifyTo,
      replyTo: email,
      subject: `[${referenceId}] ${subject} — ${fullName}`,
      text: [
        `Reference ID: ${referenceId}`,
        `Submitted At: ${submittedAt}`,
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone || "N/A"}`,
        `Company: ${companyName || "N/A"}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt,
        message: "Contact inquiry received and email notification sent.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Accounting Lab Contact Error]", err);
    return NextResponse.json(
      { error: "Failed to send contact inquiry. Please try again." },
      { status: 500 }
    );
  }
}