import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

// Closing band: oversized type, one accent action.
export function CtaBand({ heading, text, label = "Start a conversation" }: { heading: string; text: string; label?: string }) {
  return (
    <Section tone="brand" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-96 rounded-full border border-brand-line" />
      <div aria-hidden="true" className="absolute -right-48 -top-48 -z-10 size-[40rem] rounded-full border border-brand-line" />
      <h2 className="max-w-4xl font-display text-display font-semibold tracking-tight">{heading}</h2>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <ButtonLink href="/contact" variant="accent">
          {label}
          <Icon name="arrow-up-right" className="size-5 transition-transform duration-150 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
        </ButtonLink>
        <p className="max-w-md text-brand-muted">{text}</p>
      </div>
    </Section>
  );
}
