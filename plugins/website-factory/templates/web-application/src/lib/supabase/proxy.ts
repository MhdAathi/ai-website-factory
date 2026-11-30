import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "@/lib/env";
import { isProtectedPath, safeNextPath } from "@/lib/routes";

// Refreshes the session token and passes it on. Follows the official Supabase SSR guide.
// This is NOT the authorisation check. Pages, Server Actions and Route Handlers verify the
// user themselves (src/server/auth.ts). The redirect below is only an early, optimistic one.
export async function updateSession(request: NextRequest) {
  const env = getSupabaseEnv();
  if (!env) return NextResponse.next({ request });

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(env.url, env.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
        // Cache headers stop a CDN from caching a response that carries a session cookie.
        Object.entries(headers).forEach(([key, value]) => supabaseResponse.headers.set(key, value));
      },
    },
  });

  // Run nothing between createServerClient and getClaims(): it refreshes the token, and
  // skipping it can sign users out at random.
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims && isProtectedPath(request.nextUrl.pathname)) {
    const url = request.nextUrl.clone();
    // Remember where they were going. The redirect starts a fresh response, so any cookies
    // refreshed above are dropped: harmless here, because there is no session to refresh.
    const next = safeNextPath(request.nextUrl.pathname);
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(next)}`;
    return NextResponse.redirect(url);
  }

  // Return supabaseResponse as it is, or the browser and server fall out of sync.
  return supabaseResponse;
}
