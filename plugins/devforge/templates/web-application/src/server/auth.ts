import "server-only";
import { notFound, redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type CurrentUser = { id: string; email: string | undefined };
export type Role = "user" | "admin";

// Identity for ordinary requests: the token's signature is verified (getClaims).
// Never use getSession() for this on the server: it trusts the cookie.
export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) return null;
  return { id: data.claims.sub, email: typeof data.claims.email === "string" ? data.claims.email : undefined };
}

// For protected pages and actions. Default deny.
export async function requireUser(): Promise<CurrentUser> {
  if (!isSupabaseConfigured()) redirect("/setup");
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

// For sensitive actions (password change, account deletion, payments): asks the Auth
// server, so a revoked session is detected. getClaims() alone would not notice.
export async function requireConfirmedUser(): Promise<CurrentUser> {
  await requireUser();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) redirect("/login");
  return { id: data.user.id, email: data.user.email };
}

// Roles live in public.profiles, which users cannot write (see the migration). Never read a
// role from user_metadata: users can edit it themselves.
export async function getRole(userId: string): Promise<Role> {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
  return data?.role === "admin" ? "admin" : "user";
}

// Unauthorised users get a 404, not a 403, so the admin area does not reveal itself.
export async function requireRole(role: Role): Promise<CurrentUser> {
  const user = await requireUser();
  if ((await getRole(user.id)) !== role) notFound();
  return user;
}
