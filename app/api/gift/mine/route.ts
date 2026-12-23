// "Your gifts" nella dashboard: i regali pagati e quelli riscattati da chi è collegato.
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { listGifts } from "@/lib/gift-codes";

export const runtime = "nodejs";

export async function GET() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Login required", code: "UNAUTHORIZED" }, { status: 401 });

  const [sent, received] = await Promise.all([listGifts("sent", email), listGifts("received", email)]);
  return NextResponse.json({
    sent: sent.map((g) => ({ code: g.code, to: g.recipientName === "there" ? "a friend" : g.recipientName, months: g.months, at: g.createdAt, redeemed: g.redeemed })),
    received: received.map((g) => ({ code: g.code, from: g.senderName, months: g.months, at: g.createdAt })),
  });
}
