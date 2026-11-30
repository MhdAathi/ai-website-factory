import type { Metadata } from "next";
import { DeleteNoteButton } from "@/components/notes/delete-note-button";
import { NoteForm } from "@/components/notes/note-form";
import { EmptyState } from "@/components/ui/empty-state";
import { requireUser } from "@/server/auth";
import { listNotes } from "@/server/notes";

export const metadata: Metadata = { title: "Notes" };

export default async function NotesPage() {
  const user = await requireUser();
  const notes = await listNotes(user.id);
  return (
    <>
      <h1 className="font-serif text-heading font-semibold text-brand">Notes</h1>
      <div className="mt-8 grid gap-12 lg:grid-cols-[2fr_3fr]">
        <section aria-labelledby="new-note"><h2 id="new-note" className="mb-4 text-subheading font-semibold">New note</h2><NoteForm /></section>
        <section aria-labelledby="your-notes">
          <h2 id="your-notes" className="mb-4 text-subheading font-semibold">Your notes</h2>
          {notes.length === 0 ? (
            <EmptyState title="Nothing here yet" text="Your notes will appear here once you add one." />
          ) : (
            <ul className="space-y-4">
              {notes.map((note) => (
                <li key={note.id} className="flex items-start justify-between gap-4 rounded-panel border border-line bg-surface p-4">
                  <div>
                    <h3 className="font-semibold">{note.title}</h3>
                    {note.body && <p className="mt-1 max-w-prose whitespace-pre-line text-ink-muted">{note.body}</p>}
                  </div>
                  <DeleteNoteButton id={note.id} title={note.title} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
