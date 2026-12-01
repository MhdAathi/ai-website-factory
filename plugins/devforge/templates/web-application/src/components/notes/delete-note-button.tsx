"use client";

import { removeNote } from "@/app/(app)/notes/actions";
import { Button } from "@/components/ui/button";

// Destructive action: ask before deleting.
export function DeleteNoteButton({ id, title }: { id: number; title: string }) {
  return (
    <form
      action={removeNote}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="secondary" aria-label={`Delete note: ${title}`}>Delete</Button>
    </form>
  );
}
