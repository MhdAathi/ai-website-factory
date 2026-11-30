"use client";

import { useActionState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { idleState, type FormState } from "@/lib/form-state";

type Action = (previous: FormState, formData: FormData) => Promise<FormState>;

// One form for sign-in, sign-up, password reset and password update.
export function AuthForm({
  action,
  submitLabel,
  withEmail = true,
  passwordAutocomplete,
  passwordHint,
  next,
}: {
  action: Action;
  submitLabel: string;
  withEmail?: boolean;
  passwordAutocomplete?: "current-password" | "new-password";
  passwordHint?: string;
  next?: string;
}) {
  const [state, formAction, isPending] = useActionState(action, idleState);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? state.values : undefined;

  if (state.status === "success") return <Alert tone="success">{state.message}</Alert>;

  return (
    <form action={formAction} noValidate className="space-y-6">
      {state.status === "error" && <Alert tone="error">{state.message}</Alert>}
      {next && <input type="hidden" name="next" value={next} />}
      {withEmail && (
        <FormField name="email" label="Email" type="email" autoComplete="email" required defaultValue={values?.email} error={errors.email?.[0]} />
      )}
      {passwordAutocomplete && (
        <FormField name="password" label="Password" type="password" autoComplete={passwordAutocomplete} required hint={passwordHint} error={errors.password?.[0]} />
      )}
      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "Please wait..." : submitLabel}
      </Button>
    </form>
  );
}
