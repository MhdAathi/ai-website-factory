import { z } from "zod";

const supabaseEnvSchema = z.object({
  url: z.url(),
  publishableKey: z.string().min(1),
});

// NEXT_PUBLIC_ variables must be read as literal `process.env.NEXT_PUBLIC_X` expressions
// so Next.js can inline them into the browser bundle.
export function getSupabaseEnv() {
  const parsed = supabaseEnvSchema.safeParse({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
  return parsed.success ? parsed.data : null;
}

// Supabase is optional. Everything that needs it checks this first.
export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const isIndexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";
