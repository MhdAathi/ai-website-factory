"use server";

import { redirect } from "next/navigation";
import type { FormState } from "@/lib/form-state";
import { updatePasswordSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/server";
import { requireConfirmedUser, requireUser } from "@/server/auth";

export async function signOut(): Promise<void> {
  await requireUser();
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function updatePassword(_previous: FormState, formData: FormData): Promise<FormState> {
  // Sensitive action: confirm the session with the Auth server, not just the token.
  await requireConfirmedUser();
  const parsed = updatePasswordSchema.safeParse({ password: formData.get("password") });
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { status: "error", message: "We could not update the password. Please try again." };
  return { status: "success", message: "Password updated." };
}
