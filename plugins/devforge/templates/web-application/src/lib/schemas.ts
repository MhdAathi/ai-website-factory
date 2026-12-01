import { z } from "zod";

const email = z.string().trim().toLowerCase().max(254).pipe(z.email("Enter a valid email address."));

// Sign-in does not enforce the password policy: it only checks that something was entered.
export const loginSchema = z.strictObject({ email, password: z.string().min(1, "Enter your password.").max(200) });

// Policy: 12 to 72 characters (bcrypt-based hashing ignores anything beyond 72 bytes).
const newPassword = z
  .string()
  .min(12, "Use at least 12 characters.")
  .max(72, "Use 72 characters or fewer.");

export const signupSchema = z.strictObject({ email, password: newPassword });
export const forgotPasswordSchema = z.strictObject({ email });
export const updatePasswordSchema = z.strictObject({ password: newPassword });

export const noteSchema = z.strictObject({
  title: z.string().trim().min(1, "Enter a title.").max(120, "Keep the title under 120 characters."),
  body: z.string().trim().max(2000, "Keep the note under 2000 characters."),
});

export const deleteNoteSchema = z.strictObject({ id: z.coerce.number().int().positive() });
