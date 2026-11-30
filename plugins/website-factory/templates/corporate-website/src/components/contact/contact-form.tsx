"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import type { ContactState } from "@/lib/contact-schema";

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "mt-2 block w-full rounded-control border border-field bg-surface px-4 py-3 text-base text-ink";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-panel border border-success bg-surface p-6">
        <p className="font-semibold text-success">Message sent</p>
        <p className="mt-2">Thank you. We will reply within [[number]] working days.</p>
      </div>
    );
  }

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? state.values : undefined;

  return (
    <form action={formAction} noValidate className="space-y-6">
      {state.status === "error" && (
        <p role="alert" className="rounded-control border border-error bg-surface p-4 font-medium text-error">
          {state.message}
        </p>
      )}

      <div>
        <label htmlFor="name" className="font-semibold">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required defaultValue={values?.name}
          aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={fieldClass} />
        {errors.name && <p id="name-error" className="mt-2 text-error">{errors.name[0]}</p>}
      </div>

      <div>
        <label htmlFor="email" className="font-semibold">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={values?.email}
          aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={fieldClass} />
        {errors.email && <p id="email-error" className="mt-2 text-error">{errors.email[0]}</p>}
      </div>

      <div>
        <label htmlFor="message" className="font-semibold">How can we help?</label>
        <textarea id="message" name="message" rows={6} required defaultValue={values?.message}
          aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className={fieldClass} />
        {errors.message && <p id="message-error" className="mt-2 text-error">{errors.message[0]}</p>}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
