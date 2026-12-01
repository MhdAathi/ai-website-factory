import type { Metadata } from "next";
import { updatePassword } from "@/app/(app)/actions";
import { AuthForm } from "@/components/auth/auth-form";
import { requireUser } from "@/server/auth";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function UpdatePasswordPage() {
  await requireUser(); // verified here as well as in the layout and the action
  return (
    <div className="max-w-prose">
      <h1 className="font-serif text-heading font-semibold text-brand">Choose a new password</h1>
      <div className="mt-6">
        <AuthForm action={updatePassword} submitLabel="Update password" withEmail={false} passwordAutocomplete="new-password" passwordHint="12 to 72 characters." />
      </div>
    </div>
  );
}
