import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { countNotes } from "@/server/notes";
import { requireUser } from "@/server/auth";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const noteCount = await countNotes(user.id);
  return (
    <>
      <h1 className="font-serif text-heading font-semibold text-brand">Dashboard</h1>
      <p className="mt-2 text-ink-muted">Signed in as {user.email ?? "your account"}.</p>
      <div className="mt-8">
        {noteCount === 0 ? (
          <EmptyState title="No notes yet" text="Notes are the worked example of owner-scoped data. Add one to see it work, then replace it with your own data." action={<ButtonLink href="/notes">Add your first note</ButtonLink>} />
        ) : (
          <p className="text-subheading">You have <strong>{noteCount}</strong> {noteCount === 1 ? "note" : "notes"}. <ButtonLink href="/notes" variant="secondary" className="ml-4">View notes</ButtonLink></p>
        )}
      </div>
    </>
  );
}
