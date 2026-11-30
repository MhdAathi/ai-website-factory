import Link from "next/link";
import type { ComponentProps } from "react";

// Variants: primary, secondary, inverse (for use on the brand colour). States: default, hover, focus (global ring), active, disabled.
// Always at least 44px tall for touch targets.
type Variant = "primary" | "secondary" | "inverse";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-control px-5 py-2.5 text-base font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:bg-brand-strong active:bg-brand-strong",
  inverse: "bg-surface text-brand hover:bg-paper active:bg-paper",
  secondary: "border border-brand text-brand hover:bg-brand hover:text-on-brand active:bg-brand-strong active:text-on-brand",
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
