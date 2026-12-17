import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const companyName = typeof body.companyName === "string" ? body.companyName.trim() : "";
    const businessStage = typeof body.businessStage === "string" ? body.businessStage.trim() : "";
    const services = Array.isArray(body.services)
      ? body.services.filter((s): s is string => typeof s === "string").join(", ")
      : typeof body.service === "string"
        ? body.service.trim()
        : "";
    const notes = typeof body.notes === "string"
      ? body.notes.trim()
      : typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!fullName || !email) {
      return NextResponse.json(
        { error: "Please provide your full name and email address." },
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
      console.error("[Accounting Lab Consultation] Missing GMAIL_USER or GMAIL_APP_PASSWORD");
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const referenceId = `CNS-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Accounting Lab Consultation" <${gmailUser}>`,
      to: notifyTo,
      replyTo: email,
      subject: `[${referenceId}] Consultation Request — ${fullName}`,
      text: [
        `Reference ID: ${referenceId}`,
        `Submitted At: ${submittedAt}`,
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone || "N/A"}`,
        `Company: ${companyName || "N/A"}`,
        `Business Stage: ${businessStage || "N/A"}`,
        `Services Requested: ${services || "N/A"}`,
        "",
        "Notes / Details:",
        notes || "None provided",
      ].join("\n"),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt,
        message: "Consultation request received by Accounting Lab.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Accounting Lab Consultation Error]", err);
    return NextResponse.json(
      { error: "Failed to submit consultation request. Please try again." },
      { status: 500 }
    );
  }
}