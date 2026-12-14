import * as fs from 'fs';
import * as path from 'path';

const apiFiles: Record<string, string> = {
  'src/app/api/contact/route.ts': `import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  companyName?: unknown;
  subject?: unknown;
  message?: unknown;
}

function isValidEmail(value: string): boolean {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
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

    const referenceId = \`CNT-\${Date.now().toString(36).toUpperCase()}\`;
    const submittedAt = new Date().toISOString();

    console.log("[Accounting Lab Contact Inquiry]", {
      referenceId,
      submittedAt,
      fullName,
      email,
      phone,
      companyName,
      subject,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt,
        message: "Contact inquiry received by Accounting Lab.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please check your form inputs and try again." },
      { status: 400 }
    );
  }
}
`,

  'src/app/api/consultation/route.ts': `import { NextRequest, NextResponse } from "next/server";

interface ConsultationPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  companyName?: unknown;
  industry?: unknown;
  service?: unknown;
  businessStage?: unknown;
  notes?: unknown;
}

function isValidEmail(value: string): boolean {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ConsultationPayload;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const companyName = typeof body.companyName === "string" ? body.companyName.trim() : "";
    const industry = typeof body.industry === "string" ? body.industry.trim() : "SMEs";
    const service = typeof body.service === "string" ? body.service.trim() : "Bookkeeping";
    const businessStage =
      typeof body.businessStage === "string" ? body.businessStage.trim() : "Growing SME";
    const notes = typeof body.notes === "string" ? body.notes.trim() : "";

    if (!fullName || !email || !phone || !companyName) {
      return NextResponse.json(
        {
          error:
            "Please complete your full name, work email, phone number, and business name.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    const referenceId = \`CNS-\${Date.now().toString(36).toUpperCase()}\`;
    const submittedAt = new Date().toISOString();

    console.log("[Accounting Lab Consultation Request]", {
      referenceId,
      submittedAt,
      fullName,
      email,
      phone,
      companyName,
      industry,
      service,
      businessStage,
      notes,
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
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please check your form inputs and try again." },
      { status: 400 }
    );
  }
}
`
};

for (const [filePath, content] of Object.entries(apiFiles)) {
  const fullPath = path.join(process.cwd(), filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Created:', filePath);
}
