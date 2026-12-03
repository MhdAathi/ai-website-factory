"use client";

import type { ComponentProps, PointerEvent } from "react";

type BentoCardProps = ComponentProps<"article"> & { tone?: "light" | "dark" };

const tones = {
  light: "border-line bg-surface hover:border-ink",
  dark: "on-dark border-brand-line bg-brand text-on-brand hover:border-accent",
} as const;

// Bento tile with a pointer-following highlight. The highlight is decoration: mouse only, and
// hidden under reduced motion (see .spotlight in globals.css). Content comes in as children.
export function BentoCard({ tone = "light", className = "", children, ...props }: BentoCardProps) {
  const track = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  };
  return (
    <article
      onPointerMove={track}
      className={`group relative flex flex-col overflow-hidden rounded-panel border p-8 transition-colors duration-200 ${tones[tone]} ${className}`}
      {...props}
    >
      <div aria-hidden="true" className="spotlight pointer-events-none absolute inset-0" />
      <div className="relative flex flex-1 flex-col">{children}</div>
    </article>
  );
}
