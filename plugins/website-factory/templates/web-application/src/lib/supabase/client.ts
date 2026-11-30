import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/env";

// Browser client, for Client Components only. Prefer Server Components and Server Actions:
// the template reads and writes data on the server and does not use this file by default.
export function createClient() {
  const env = getSupabaseEnv();
  if (!env) throw new Error("Supabase is not configured.");
  return createBrowserClient(env.url, env.publishableKey);
}
