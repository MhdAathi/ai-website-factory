// Shared result type for Server Actions used with useActionState.
export type FieldErrors = Record<string, string[] | undefined>;

export type FormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors; values?: Record<string, string> };

export type ErrorState = Extract<FormState, { status: "error" }>;

export const idleState: FormState = { status: "idle" };

// Keep what the user typed (never passwords) so a failed submit does not wipe the form.
export function readValues(formData: FormData, names: readonly string[]): Record<string, string> {
  const values: Record<string, string> = {};
  for (const name of names) {
    const value = formData.get(name);
    values[name] = typeof value === "string" ? value : "";
  }
  return values;
}
