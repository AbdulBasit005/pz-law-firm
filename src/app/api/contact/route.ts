import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  acceptedDisclaimer?: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (
      !body.name?.trim() ||
      !body.phone?.trim() ||
      !body.email?.trim() ||
      !body.message?.trim()
    ) {
      return NextResponse.json(
        { error: "All required fields must be completed." },
        { status: 400 }
      );
    }

    if (!body.acceptedDisclaimer) {
      return NextResponse.json(
        { error: "You must accept the disclaimer before submitting." },
        { status: 400 }
      );
    }

    // Integration hook: connect SMTP / Resend / CRM forwarding here before deployment.
    return NextResponse.json(
      {
        ok: true,
        message: "Enquiry validated and queued for firm follow-up.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
