import "server-only";
import { createClient } from "@/lib/supabase/server";

export type Note = { id: number; title: string; body: string; created_at: string };

const columns = "id, title, body, created_at";

// Every query filters by owner as well as relying on Row Level Security: the policy is the
// safety net, the filter documents intent and helps the query planner.
export async function listNotes(ownerId: string): Promise<Note[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("notes")
    .select(columns)
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw new Error("Could not load notes.");
  return data ?? [];
}

export async function countNotes(ownerId: string): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("notes")
    .select("id", { count: "exact", head: true })
    .eq("owner_id", ownerId);
  if (error) throw new Error("Could not load notes.");
  return count ?? 0;
}

export async function createNote(ownerId: string, input: { title: string; body: string }): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase.from("notes").insert({ owner_id: ownerId, ...input });
  return !error;
}

export async function deleteNote(ownerId: string, id: number): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase.from("notes").delete().eq("id", id).eq("owner_id", ownerId);
  return !error;
}
