import type { Metadata } from "next";
import { requireRole } from "@/server/auth";

export const metadata: Metadata = { title: "Admin" };

// Role-checked on the server. Non-admins get a 404. Extend with admin-only queries that
// use RLS policies scoped to the admin role; do not reach for the secret key by default.
export default async function AdminPage() {
  await requireRole("admin");
  return (
    <>
      <h1 className="font-serif text-heading font-semibold text-brand">Admin</h1>
      <p className="mt-4 max-w-prose text-ink-muted">[[Admin tools go here. Grant the admin role by updating public.profiles.role from the Supabase dashboard or a migration.]]</p>
    </>
  );
}
