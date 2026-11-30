"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main"><Container className="py-24">
      <h1 className="font-serif text-display font-semibold text-brand">Something went wrong</h1>
      <p className="mt-6 max-w-prose text-subheading text-ink-muted">Please try again. If the problem continues, contact support.</p>
      <Button className="mt-10" onClick={reset}>Try again</Button>
    </Container></main>
  );
}
