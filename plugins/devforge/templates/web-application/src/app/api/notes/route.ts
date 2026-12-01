import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth";
import { listNotes } from "@/server/notes";

// Example Route Handler. Every handler is a public endpoint, so it authenticates itself:
// the proxy is not enough. Only the methods exported here exist (others get 405).
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401, headers: { "Cache-Control": "no-store" } });

  try {
    const notes = await listNotes(user.id);
    return NextResponse.json({ notes }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    // Real error is logged server-side by the data layer; the client gets a generic one.
    return NextResponse.json({ error: "Could not load notes" }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
