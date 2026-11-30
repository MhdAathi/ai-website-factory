"use server";

import { headers } from "next/headers";
import { contactSchema, type ContactState } from "@/lib/contact-schema";
import { isRateLimited } from "@/lib/rate-limit";
import { sendContactMessage } from "@/server/send-contact-message";

const GENERIC_ERROR = "We could not send your message. Please try again, or contact us by phone or email.";

export async function submitContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    website: formData.get("website") ?? "",
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    // Honeypot filled: pretend success so bots learn nothing.
    if (typeof raw.website === "string" && raw.website.length > 0) return { status: "success" };
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: {
        name: typeof raw.name === "string" ? raw.name : "",
        email: typeof raw.email === "string" ? raw.email : "",
        message: typeof raw.message === "string" ? raw.message : "",
      },
    };
  }

  const requestHeaders = await headers();
  const client = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  // No address means no per-address limit: never a shared bucket that locks everyone out together.
  if (client && isRateLimited(client)) {
    return { status: "error", message: "Too many messages. Please wait a few minutes and try again.", values: parsed.data };
  }

  try {
    const result = await sendContactMessage(parsed.data);
    return result.ok ? { status: "success" } : { status: "error", message: GENERIC_ERROR, values: parsed.data };
  } catch {
    // The real error is logged by the provider wrapper without personal data.
    return { status: "error", message: GENERIC_ERROR, values: parsed.data };
  }
}
