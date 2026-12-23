// Prova la chiave Google dell'utente: chiede solo la scheda del modello, non consuma nulla e non salva nulla.
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { validateOrigin } from "@/lib/api-security";
import { canUseOwnKey, OWN_KEY_HEADER } from "@/lib/ai-own-key";
import { rateLimit } from "@/lib/api/ratelimit";
import { GEMINI_MODEL } from "@/lib/constants";

export async function POST(req: NextRequest) {
  const originError = validateOrigin(req);
  if (originError) return originError;
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  if (!canUseOwnKey((session.user as { plan?: string }).plan === "pro")) return NextResponse.json({ error: "Your own key works with Pro." }, { status: 403 });
  const key = req.headers.get(OWN_KEY_HEADER)?.trim();
  if (!key) return NextResponse.json({ error: "Paste your key first." }, { status: 400 });
  const rl = await rateLimit("own-key", session.user.email, 10, 60);
  if (!rl.ok) return NextResponse.json({ error: "Too many tries. Wait a minute." }, { status: 429 });
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}`, { headers: { "x-goog-api-key": key }, cache: "no-store", signal: AbortSignal.timeout(10_000) }).catch(() => null);
  if (!r || r.status >= 500) return NextResponse.json({ error: "Google did not answer. Please try again." }, { status: 502 });
  if (!r.ok) return NextResponse.json({ error: r.status === 429 ? "This key has reached its Google limit." : "Google did not accept this key." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
