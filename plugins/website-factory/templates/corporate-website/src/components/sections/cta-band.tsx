import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function CtaBand({ heading, text, label = "Get in touch" }: { heading: string; text: string; label?: string }) {
  return (
    <Section tone="brand">
      <div className="grid items-center gap-8 md:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="font-serif text-heading font-semibold">{heading}</h2>
          <p className="mt-4 max-w-prose text-subheading">{text}</p>
        </div>
        <div className="md:justify-self-end">
          <ButtonLink href="/contact" variant="inverse">
            {label}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
