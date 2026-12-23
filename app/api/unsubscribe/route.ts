import { NextRequest, NextResponse } from "next/server";
import { resend } from "@/lib/resend";
import { validateOrigin } from "@/lib/api-security";

export async function POST(req: NextRequest) {
  const originError = validateOrigin(req);
  if (originError) return originError;
  try {
    const { email } = (await req.json()) as { email?: string };
    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    const audienceId = process.env.RESEND_AUDIENCE_ID;
    if (!audienceId) {
      return NextResponse.json({ success: true });
    }

    // Update contact to unsubscribed in Resend. The SDK takes the address as `email`
    // (`id` is Resend's contact id) and returns { error } instead of throwing.
    const { error } = await resend.contacts.update({
      audienceId,
      email: email.trim().toLowerCase(),
      unsubscribed: true,
    });

    // Not on the list: nothing to unsubscribe, so the result is the same.
    if (error && error.name !== "not_found") {
      console.error("[unsubscribe] Resend error:", error.name, error.message);
      return NextResponse.json({ error: "Could not unsubscribe" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[unsubscribe] Error:", err instanceof Error ? err.message : err);
    // Don't tell someone they are unsubscribed when we don't know: the page shows the error.
    return NextResponse.json({ error: "Could not unsubscribe" }, { status: 500 });
  }
}
