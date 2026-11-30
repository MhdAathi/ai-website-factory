import type { Metadata } from "next";
import Link from "next/link";
import { login } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth/auth-form";
import { Alert } from "@/components/ui/alert";
import { isSupabaseConfigured } from "@/lib/env";
import { safeNextPath } from "@/lib/routes";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <>
      <h1 className="font-serif text-heading font-semibold text-brand">Sign in</h1>
      <div className="mt-6 space-y-6">
        {error === "link" && <Alert tone="error">That link is invalid or has expired. Please request a new one.</Alert>}
        {!isSupabaseConfigured() && <Alert tone="info">Sign-in is not set up yet. See the <Link className="underline" href="/setup">setup page</Link>.</Alert>}
        <AuthForm action={login} submitLabel="Sign in" passwordAutocomplete="current-password" next={safeNextPath(next)} />
        <p className="space-x-4">
          <Link className="underline underline-offset-4" href="/forgot-password">Forgot your password?</Link>
          <Link className="underline underline-offset-4" href="/signup">Create an account</Link>
        </p>
      </div>
    </>
  );
}
