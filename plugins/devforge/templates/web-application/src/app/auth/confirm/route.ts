import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";
import { safeNextPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";

// Email links (sign-up confirmation, password reset) land here with a one-time token hash.
// Email templates must point to: {{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard
// (use type=recovery and next=/update-password for the reset email). See the README.
const allowedTypes: readonly EmailOtpType[] = ["email", "recovery", "signup", "invite", "magiclink", "email_change"];

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = allowedTypes.find((allowed) => allowed === searchParams.get("type"));
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"));

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (tokenHash && type) {
      const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
      if (!error) return NextResponse.redirect(new URL(next, origin));
    } else if (code) {
      // Supabase's default email template sends a PKCE code instead of a token hash.
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(new URL(next, origin));
    }
  }
  // One generic failure page; never say why the link failed.
  return NextResponse.redirect(new URL("/login?error=link", origin));
}
