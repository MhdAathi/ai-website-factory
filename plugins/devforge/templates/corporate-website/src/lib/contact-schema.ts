import { z } from "zod";

// Shared by the form (field names) and the Server Action (validation). Unknown fields are rejected.
export const contactSchema = z.strictObject({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Keep the name under 100 characters."),
  email: z.email("Enter a valid email address.").max(200),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(2000, "Keep the message under 2000 characters."),
  // Honeypot: real people never see or fill this field.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<Record<"name" | "email" | "message", string[]>>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: ContactFieldErrors;
      values?: { name: string; email: string; message: string };
    };
