import type { ComponentProps } from "react";
import { Container } from "@/components/ui/container";

type SectionProps = ComponentProps<"section"> & { tone?: "paper" | "surface" | "brand" };

const tones = {
  paper: "bg-paper text-ink",
  surface: "bg-surface text-ink",
  brand: "bg-brand text-on-brand",
} as const;

// One vertical rhythm for every section on every page.
export function Section({ tone = "paper", className = "", children, ...props }: SectionProps) {
  return (
    <section className={`py-16 md:py-24 ${tones[tone]} ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
