import { NextResponse } from "next/server";

interface SubscribePayload {
  email?: string;
  consent?: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SubscribePayload;

    if (!body.email?.trim() || !body.email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!body.consent) {
      return NextResponse.json(
        { error: "Please confirm the informational notice checkbox." },
        { status: 400 }
      );
    }

    // Integration hook: connect Mailchimp / Brevo / WordPress newsletter here before deployment.
    return NextResponse.json(
      {
        ok: true,
        message: "Subscription request validated.",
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
