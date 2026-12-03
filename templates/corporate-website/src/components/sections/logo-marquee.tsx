"use client";

import { Icon } from "@/components/ui/icon";
import { useState } from "react";

// Client names scroll slowly. A pause button is provided (WCAG 2.2.2) and the motion is off under
// reduced motion, where the list simply wraps.
export function LogoMarquee({ clients }: { clients: readonly string[] }) {
  const [isPaused, setIsPaused] = useState(false);
  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className={`flex shrink-0 items-center gap-12 pr-12 motion-reduce:w-full motion-reduce:flex-wrap ${hidden ? "motion-reduce:hidden" : ""}`}>
      {clients.map((client) => (
        <li key={client} className="whitespace-nowrap font-display text-subheading font-medium text-brand-muted">
          {client}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="on-dark border-t border-brand-line bg-brand text-on-brand">
      <div className="mx-auto flex max-w-page items-center gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <p className="hidden shrink-0 text-sm text-brand-muted md:block">Trusted by teams at</p>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max motion-safe:animate-marquee motion-reduce:w-full" style={{ animationPlayState: isPaused ? "paused" : "running" }}>
            {list(false)}
            {list(true)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-pressed={isPaused}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-brand-line hover:border-on-brand motion-reduce:hidden"
        >
          {isPaused ? <Icon name="play" className="size-4" /> : <Icon name="pause" className="size-4" />}
          <span className="sr-only">{isPaused ? "Play client names" : "Pause client names"}</span>
        </button>
      </div>
    </div>
  );
}
