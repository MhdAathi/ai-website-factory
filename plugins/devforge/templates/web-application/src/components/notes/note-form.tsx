"use client";

import { useActionState, useEffect, useRef } from "react";
import { addNote } from "@/app/(app)/notes/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { idleState } from "@/lib/form-state";

export function NoteForm() {
  const [state, formAction, isPending] = useActionState(addNote, idleState);
  const formRef = useRef<HTMLFormElement>(null);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? state.values : undefined;

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-6">
      {state.status === "error" && <Alert tone="error">{state.message}</Alert>}
      {state.status === "success" && <Alert tone="success">{state.message}</Alert>}
      <FormField name="title" label="Title" required maxLength={120} defaultValue={values?.title} error={errors.title?.[0]} />
      <FormField name="body" label="Note" multiline rows={4} defaultValue={values?.body} error={errors.body?.[0]} />
      <Button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Add note"}</Button>
    </form>
  );
}
