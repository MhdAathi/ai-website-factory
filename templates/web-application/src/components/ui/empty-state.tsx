import type { ReactNode } from "react";

// Shown when a list has nothing in it yet. Say what the area is for and offer the next step.
export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="rounded-panel border border-dashed border-field bg-surface p-8 text-center">
      <h2 className="text-subheading font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-prose text-ink-muted">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
