"use server";

import { revalidatePath } from "next/cache";
import { readValues, type FormState } from "@/lib/form-state";
import { deleteNoteSchema, noteSchema } from "@/lib/schemas";
import { createNote, deleteNote } from "@/server/notes";
import { requireUser } from "@/server/auth";

// Every Server Action is a public endpoint: authenticate, validate, then act on the user's own rows.
export async function addNote(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const values = readValues(formData, ["title", "body"]);
  const parsed = noteSchema.safeParse({ title: formData.get("title"), body: formData.get("body") ?? "" });
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors, values };
  }
  if (!(await createNote(user.id, parsed.data))) {
    return { status: "error", message: "We could not save the note. Please try again.", values };
  }
  revalidatePath("/notes");
  revalidatePath("/dashboard");
  return { status: "success", message: "Note saved." };
}

export async function removeNote(formData: FormData): Promise<void> {
  const user = await requireUser();
  const parsed = deleteNoteSchema.safeParse({ id: formData.get("id") });
  if (!parsed.success) return;
  await deleteNote(user.id, parsed.data.id);
  revalidatePath("/notes");
  revalidatePath("/dashboard");
}
