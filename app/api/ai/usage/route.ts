import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { ownAiKey } from "@/lib/ai-own-key";
import { getInt } from "@/lib/redis";
import { AI_OPS_FREE_PER_DAY, AI_OPS_PRO_PER_DAY } from "@/lib/constants";
import { validateOrigin } from "@/lib/api-security";

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

// In-memory fallback when Redis is not available
const memoryUsage = new Map<string, number>();

export async function GET(request: NextRequest) {
  const originError = validateOrigin(request);
  if (originError) return originError;
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const email = session.user.email;
  const isPro = (session.user as { plan?: string })?.plan === "pro";
  // Con la chiave propria non c'è un tetto nostro.
  if (ownAiKey(request.headers, isPro)) return NextResponse.json({ used: 0, remaining: 1_000_000, limit: 1_000_000, ownKey: true });
  const limit = isPro ? AI_OPS_PRO_PER_DAY : AI_OPS_FREE_PER_DAY;

  const key = `ai_ops:${email}:${todayStr()}`;

  // Try Redis first
  let used = await getInt(key);

  // Fallback: in-memory (not perfect across cold starts but better than nothing)
  if (used === null) {
    used = memoryUsage.get(key) ?? 0;
  }

  const remaining = Math.max(0, limit - used);

  return NextResponse.json({ used, remaining, limit });
}

