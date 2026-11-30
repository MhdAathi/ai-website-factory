import type { Metadata } from "next";
import Link from "next/link";
import { signup } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Create an account" };

export default function SignupPage() {
  return (
    <>
      <h1 className="font-serif text-heading font-semibold text-brand">Create an account</h1>
      <div className="mt-6 space-y-6">
        <AuthForm action={signup} submitLabel="Create account" passwordAutocomplete="new-password" passwordHint="12 to 72 characters." />
        <p>Already have an account? <Link className="underline underline-offset-4" href="/login">Sign in</Link></p>
      </div>
    </>
  );
}
