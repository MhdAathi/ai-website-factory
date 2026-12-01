"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured, siteUrl } from "@/lib/env";
import { readValues, type ErrorState, type FormState } from "@/lib/form-state";
import { isOver, isRateLimited, recordHit } from "@/lib/rate-limit";
import { safeNextPath } from "@/lib/routes";
import { forgotPasswordSchema, loginSchema, signupSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/server";
import { getClientKey } from "@/server/request";

const NOT_CONFIGURED: ErrorState = { status: "error", message: "Sign-in is not set up yet. See the setup page." };
const TOO_MANY: ErrorState = { status: "error", message: "Too many attempts. Please wait a few minutes and try again." };
const GENERIC: ErrorState = { status: "error", message: "Something went wrong. Please try again." };

async function isLimitedByClient(action: string): Promise<boolean> {
  const clientKey = await getClientKey();
  return clientKey ? isRateLimited(`${action}:${clientKey}`, 5) : false;
}

export async function login(_previous: FormState, formData: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;
  const values = readValues(formData, ["email"]);
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors, values };
  }
  // Throttle failed attempts by address and by account. Successful sign-ins are not counted.
  const clientKey = await getClientKey();
  const keys = [`login-email:${parsed.data.email}`, ...(clientKey ? [`login-ip:${clientKey}`] : [])];
  if (keys.some((key) => isOver(key, 8))) return { ...TOO_MANY, values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // One message for every failure: never reveal whether the account exists.
  if (error) {
    keys.forEach(recordHit);
    return { status: "error", message: "The email or password is incorrect.", values };
  }

  const next = formData.get("next");
  redirect(safeNextPath(typeof next === "string" ? next : null));
}

export async function signup(_previous: FormState, formData: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;
  const values = readValues(formData, ["email"]);
  const parsed = signupSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors, values };
  }
  if (await isLimitedByClient("signup")) return { ...TOO_MANY, values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    ...parsed.data,
    options: { emailRedirectTo: `${siteUrl}/auth/confirm?next=/dashboard` },
  });
  // Same answer whether or not the address is already registered.
  if (error && error.code !== "user_already_exists") {
    console.error("[auth] sign-up failed", error.code ?? error.status);
    return { ...GENERIC, values };
  }
  return { status: "success", message: "Check your email to confirm your account, then sign in." };
}

export async function requestPasswordReset(_previous: FormState, formData: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return NOT_CONFIGURED;
  const values = readValues(formData, ["email"]);
  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors, values };
  }
  if (await isLimitedByClient("reset")) return { ...TOO_MANY, values };

  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, { redirectTo: `${siteUrl}/auth/confirm?next=/update-password` });
  // Always the same answer, so the form cannot be used to find registered addresses.
  return { status: "success", message: "If that address has an account, we have sent a reset link." };
}
