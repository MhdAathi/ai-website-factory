import type { Metadata } from "next";
import Link from "next/link";
import { requestPasswordReset } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Reset your password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="font-serif text-heading font-semibold text-brand">Reset your password</h1>
      <div className="mt-6 space-y-6">
        <AuthForm action={requestPasswordReset} submitLabel="Send reset link" />
        <p><Link className="underline underline-offset-4" href="/login">Back to sign in</Link></p>
      </div>
    </>
  );
}
