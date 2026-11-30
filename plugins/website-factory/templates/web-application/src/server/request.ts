import "server-only";
import { headers } from "next/headers";

// Best-effort client address for rate limiting. Behind a trusted proxy only; do not use it
// for anything security-critical on its own.
export async function getClientKey(): Promise<string | null> {
  const requestHeaders = await headers();
  return requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || null; // no address, no per-address limit (never a shared bucket)
}
