"use client";

import { Button } from "@/components/ui/button";

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert">
      <h1 className="font-serif text-heading font-semibold text-brand">Something went wrong</h1>
      <p className="mt-4 max-w-prose text-ink-muted">We could not load this page. Please try again.</p>
      <Button className="mt-6" onClick={reset}>Try again</Button>
    </div>
  );
}
