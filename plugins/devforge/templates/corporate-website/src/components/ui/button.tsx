import Link from "next/link";
import type { ComponentProps } from "react";

// Variants: primary (dark, on light surfaces), accent (lime, on dark surfaces), secondary (outline on light),
// ghost (outline on dark), inverse (light, on dark). States: default, hover, focus (global ring),
// active (presses to 0.97), disabled. Always at least 44px tall for touch targets.
type Variant = "primary" | "accent" | "secondary" | "ghost" | "inverse";

const base =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 py-3 text-base font-semibold transition duration-150 ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:bg-brand-raised",
  accent: "bg-accent text-on-accent hover:bg-accent-strong",
  inverse: "bg-on-brand text-brand hover:bg-surface",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-on-brand",
  ghost: "border border-brand-line text-on-brand hover:border-on-brand",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClasses(variant, className)} {...props} />;
}
