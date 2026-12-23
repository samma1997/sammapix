import { NextRequest, NextResponse, NextFetchEvent } from "next/server";
import { getToken } from "next-auth/jwt";
import { detectAiBot, detectAiReferrer, trackAiHit } from "@/lib/ai-tracking";

// Routes that require authentication
const PROTECTED_PREFIXES = ["/dashboard", "/admin"];

// ── Bot / Scraper Detection ──────────────────────────────────────────────────

/** Known scraping / mirroring user-agent substrings (case-insensitive match). */
const BLOCKED_UA_PATTERNS = [
  // Mirroring tools
  "httrack",
  "website-scraper",
  "websitescraper",
  "webripper",
  "webcopier",
  "sitecopy",
  "sitesucker",
  "teleport",
  "webcapture",
  "offline explorer",
  "blackwidow",
  "webzip",
  "pavuk",
  // CLI downloaders used for mirroring
  "wget",
  "curl",
  "httpie",
  "aria2",
  // Scripting libraries
  "python-requests",
  "python-urllib",
  "python-httpx",
  "aiohttp",
  "scrapy",
  "node-fetch",
  "axios",
  "go-http-client",
  "java/",
  "apache-httpclient",
  "okhttp",
  "libwww-perl",
  "mechanize",
  "lwp-trivial",
  "lwp::simple",
  // SEO / content scrapers (not search engines)
  "dotbot",
  "mj12bot",
  "blexbot",
  "megaindex",
  "rogerbot",
  "seznambot",
  "linkdexbot",
  // Headless browsers (non-standard UA patterns)
  "headlesschrome",
  "phantomjs",
  "slimerjs",
  // Generic
  "bot/scrape",
  "scraper",
  "harvest",
  "collector",
  "extractor",
];

/** Legitimate bots we must NEVER block (search engines, ads, social, AI). */
const ALLOWED_BOTS = [
  "googlebot",
  "google-extended",
  "bingbot",
  "slurp",          // Yahoo
  "duckduckbot",
  "baiduspider",
  "yandexbot",
  "applebot",
  "facebookexternalhit",
  "facebot",
  "twitterbot",
  "linkedinbot",
  "pinterestbot",
  "whatsapp",
  "telegrambot",
  "discordbot",
  "slackbot",
  // AI crawlers
  "gptbot",
  "chatgpt-user",
  "oai-searchbot",
  "claude-web",
  "anthropic-ai",
  "claude-code",
  "claudebot",
  "applebot-extended",
  "google-extended",
  "googleother",
  "bytespider",
  "meta-externalagent",
  "amazonbot",
  "duckassistbot",
  "semrushbot",
  "ahrefsbot",
  "perplexitybot",
  "perplexity-user",
  "you.com",
  "youbot",
  "kagibot",
  "mistralai-user",
  "cohere-ai",
  "ccbot",
  "omgilibot",
  // Monitoring / verification
  "uptimerobot",
  "pingdom",
  "statuspage",
  "stripe",
  "vercel",
  // Google services (Ads verification, PageSpeed, etc.)
  "adsbot-google",
  "mediapartners-google",
  "google-inspectiontool",
  "chrome-lighthouse",
  "pagespeed",
  "google-adwords",
];

function isAllowedBot(ua: string): boolean {
  const lower = ua.toLowerCase();
  return ALLOWED_BOTS.some((allowed) => lower.includes(allowed));
}

function isBlockedBot(ua: string): boolean {
  const lower = ua.toLowerCase();
  if (isAllowedBot(lower)) return false;
  return BLOCKED_UA_PATTERNS.some((pattern) => lower.includes(pattern));
}

// ── Rate Limiting (in-memory, per-instance) ──────────────────────────────────
// This is a lightweight per-instance store. On Vercel each edge function instance
// has its own memory, so this is not globally consistent — but it adds meaningful
// friction for aggressive scrapers hitting the same PoP. Vercel Edge Config or
// KV could be used for a stricter global rate limit if needed.

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 60; // max requests per window for unauthenticated visitors
// Next.js prefetches every visible link on its own (127 on /tools): those in-page requests
// have their own, larger allowance, or a normal visitor gets a 429 on the first click.
const RATE_LIMIT_MAX_IN_PAGE = 600;

const rateLimitMap = new Map<string, RateBucket>();

// Periodically prune stale entries to avoid memory growth
let lastPrune = Date.now();
function pruneIfNeeded() {
  const now = Date.now();
  if (now - lastPrune < 120_000) return; // prune at most every 2 min
  lastPrune = now;
  for (const [key, bucket] of rateLimitMap) {
    if (bucket.resetAt < now) rateLimitMap.delete(key);
  }
}

function isRateLimited(ip: string, max = RATE_LIMIT_MAX): boolean {
  pruneIfNeeded();
  const now = Date.now();
  const bucket = rateLimitMap.get(ip);

  if (!bucket || bucket.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  bucket.count++;
  return bucket.count > max;
}

// ── Suspicious pattern detection ──────────────────────────────────────────────

function hasSuspiciousPatterns(request: NextRequest): boolean {
  const { pathname } = request.nextUrl;

  // Block attempts to download common archive/export paths
  if (/\.(sql|env|git|bak|backup|dump|tar|gz|zip)$/i.test(pathname)) {
    return true;
  }

  // Block wp-admin, xmlrpc, and other WordPress probes
  if (
    pathname.includes("wp-admin") ||
    pathname.includes("wp-login") ||
    pathname.includes("xmlrpc") ||
    pathname.includes("wp-content") ||
    pathname.includes("wp-includes")
  ) {
    return true;
  }

  // Block path traversal attempts
  if (pathname.includes("..") || pathname.includes("//")) {
    return true;
  }

  return false;
}

// ── Referral cookie helper ────────────────────────────────────────────────────

function attachRefCookie(response: NextResponse, code: string | null): NextResponse {
  if (!code) return response;
  response.cookies.set("sammapix_ref", code, {
    maxAge: 30 * 24 * 60 * 60, // 30 days
    path: "/",
    httpOnly: false, // Client JS needs to read this to call /api/referral/claim
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return response;
}

// ── Visitor country ───────────────────────────────────────────────────────────

/**
 * Paese del visitatore (Cloudflare in front → cf-ipcountry; fallback Vercel) in un
 * cookie leggibile dal banner: UE/UK/CH chiedono il consenso, il resto no. Sta nel
 * cookie e non nella pagina, così le pagine restano uguali per tutti e pronte in cache.
 */
function attachCountryCookie(response: NextResponse, request: NextRequest): NextResponse {
  const country =
    request.headers.get("cf-ipcountry") || request.headers.get("x-vercel-ip-country") || "XX";
  if (request.cookies.get("sp_country")?.value !== country) {
    response.cookies.set("sp_country", country, {
      path: "/",
      httpOnly: false, // CookieConsent legge il valore nel browser
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
  }
  return response;
}

// ── Middleware ────────────────────────────────────────────────────────────────

export async function middleware(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;
  const ua = request.headers.get("user-agent") || "";
  const hostname = request.headers.get("host") || "";

  // ── Subdomain routing: growth.sammapix.com ────────────────────────────────
  const isGrowthSubdomain = hostname.startsWith("growth.");

  if (isGrowthSubdomain) {
    // On growth subdomain: allow API, static, login page
    if (
      pathname.startsWith("/api/growth") ||
      pathname.startsWith("/api/auth") ||
      pathname.startsWith("/_next/") ||
      pathname === "/favicon.ico" ||
      pathname === "/growth-login"
    ) {
      return NextResponse.next();
    }

    // Check for growth session cookie
    const growthSession = request.cookies.get("growth_session")?.value;
    const expectedSecret = process.env.GROWTH_SESSION_SECRET;
    if (growthSession !== expectedSecret) {
      // Not authenticated — show login page
      if (!pathname.startsWith("/growth-login")) {
        return NextResponse.redirect(new URL("/growth-login", request.url));
      }
      return NextResponse.next();
    }

    // Authenticated — redirect any non-growth path to dashboard
    if (
      !pathname.startsWith("/dashboard/growth") &&
      !pathname.startsWith("/api/") &&
      !pathname.startsWith("/_next/")
    ) {
      return NextResponse.redirect(new URL("/dashboard/growth", request.url));
    }

    return NextResponse.next();
  }

  // ── Main domain: /dashboard/growth requires NextAuth admin session ──────────
  if (pathname.startsWith("/dashboard/growth")) {
    const sessionToken = request.cookies.get("next-auth.session-token")?.value ||
                         request.cookies.get("__Secure-next-auth.session-token")?.value;
    if (!sessionToken) {
      return NextResponse.redirect(new URL("/api/auth/signin?callbackUrl=/dashboard/growth", request.url));
    }
    // Session exists — let the page's server-side auth (checkGrowthAuth) handle admin check
    return NextResponse.next();
  }

  // ── Main domain: skip middleware for API routes (they have their own auth) ──
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // OAuth/MCP discovery metadata must be reachable by non-browser clients
  // (MCP clients, OAuth libraries) — never bot-block or rate-limit these.
  // /oauth/* is the user-facing consent flow: bot-blocking it would break
  // legitimate authorizations, so let it through too.
  if (pathname.startsWith("/.well-known/") || pathname.startsWith("/oauth/")) {
    return NextResponse.next();
  }

  // ── Static assets bypass bot/rate-limit checks ──────────────────────────────
  // Files served from /public (wasm modules, web-worker scripts, images, fonts…)
  // must never be rate-limited or bot-blocked, or in-browser tools break.
  // (Web Worker fetches of /libarchive-worker.js were getting 403'd here.)
  if (/\.(wasm|js|mjs|css|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|otf|mp3|mp4|json|txt|xml|map|hdr|exr)$/i.test(pathname)) {
    return NextResponse.next();
  }

  // ── AI visibility tracking (fire-and-forget, non blocca la response) ────────
  // Registra i fetch dei bot AI e i referrer umani dai motori AI, per misurare
  // la presenza di SammaPix in ChatGPT/Perplexity/Gemini. Vedi lib/ai-tracking.
  const aiSignal =
    detectAiBot(ua) || detectAiReferrer(request.headers.get("referer"));
  if (aiSignal) {
    event.waitUntil(trackAiHit(aiSignal, pathname));
  }

  // ── Referral cookie capture ──────────────────────────────────────────────
  // Capture ?ref=SPIX-XXXX on ANY page, set 30-day cookie.
  // Only set if user is not already logged in and code format is valid.
  const refParam = request.nextUrl.searchParams.get("ref");
  let referralCookieResponse: string | null = null; // Referral code to set as cookie

  if (refParam && /^SPIX-[A-Z0-9]{4}$/.test(refParam)) {
    // Only set if no existing referral cookie (first link wins)
    const existingRef = request.cookies.get("sammapix_ref")?.value;
    if (!existingRef) {
      referralCookieResponse = refParam; // Store code to attach later
    }
  }

  // 0. Honeypot trap — only bots follow hidden links to /sp-trap
  if (pathname === "/sp-trap" || pathname === "/sp-admin") {
    const ip = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ?? "unknown";
    console.warn(`[honeypot] Bot trapped: IP=${ip} UA=${ua.slice(0, 80)} path=${pathname}`);
    // Ban this IP from rate limiter by filling up their bucket
    const entry = rateLimitMap.get(ip);
    if (entry) {
      entry.count = RATE_LIMIT_MAX + 100;
    } else {
      rateLimitMap.set(ip, { count: RATE_LIMIT_MAX + 100, resetAt: Date.now() + 3600_000 });
    }
    return new NextResponse("Not found", { status: 404 });
  }

  // 1. Block suspicious path patterns
  if (hasSuspiciousPatterns(request)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  // 2. Block known scraping user agents
  if (isBlockedBot(ua)) {
    return new NextResponse(
      "Access denied. If you believe this is a mistake, contact support@sammapix.com",
      { status: 403, headers: { "Retry-After": "86400" } }
    );
  }

  // 3. Rate limit unauthenticated requests (skip static assets, API, and allowed bots like Googlebot/SemrushBot)
  if (!pathname.startsWith("/api/") && !pathname.startsWith("/_next/") && !isAllowedBot(ua)) {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const inPage =
      request.headers.get("sec-fetch-dest") === "empty" &&
      request.headers.get("sec-fetch-site") === "same-origin";
    const limited = inPage ? isRateLimited(`${ip}|in-page`, RATE_LIMIT_MAX_IN_PAGE) : isRateLimited(ip);

    if (ip !== "unknown" && limited) {
      return new NextResponse("Too Many Requests. Please slow down.", {
        status: 429,
        headers: {
          "Retry-After": "60",
          "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
        },
      });
    }
  }

  // 4. Check if this is a protected route
  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );

  // Verify JWT token exists (user is logged in)
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // 5. Logged-in users visiting public tool pages -> redirect to dashboard version
  if (token && pathname.startsWith("/tools/") && pathname !== "/tools") {
    const toolSlug = pathname.replace("/tools/", "");
    // Tieni i parametri: ?daypass=active apre la conferma d'acquisto.
    const redirect = NextResponse.redirect(
      new URL(`/dashboard/tools/${toolSlug}${request.nextUrl.search}`, request.url)
    );
    return attachRefCookie(redirect, referralCookieResponse);
  }

  if (!isProtected) {
    const response = attachCountryCookie(NextResponse.next(), request);
    // No "noarchive" on public content: it blocks Bing Copilot / AI grounding
    // (GEO) with zero ranking benefit. API stays noindex,noarchive elsewhere.
    return attachRefCookie(response, referralCookieResponse);
  }

  if (!token) {
    // Anonymous users who want to upgrade should NOT hit a sign-in wall first —
    // send them straight to the public pricing page (guest checkout: Stripe
    // collects the email). This is the money moment; don't add friction.
    if (pathname === "/dashboard/upgrade") {
      const pricing = NextResponse.redirect(new URL("/pricing", request.url));
      return attachRefCookie(pricing, referralCookieResponse);
    }
    // Redirect other unauthenticated users to sign-in
    const signInUrl = new URL("/auth/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    const redirect = NextResponse.redirect(signInUrl);
    // Attach referral cookie even on redirect so it survives OAuth flow
    return attachRefCookie(redirect, referralCookieResponse);
  }

  const response = attachCountryCookie(NextResponse.next(), request);
  response.headers.set("X-Robots-Tag", "noarchive");
  return attachRefCookie(response, referralCookieResponse);
}

export const config = {
  matcher: [
    // Run on all routes except Next.js internals and static files
    // API routes included so growth subdomain middleware works
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
