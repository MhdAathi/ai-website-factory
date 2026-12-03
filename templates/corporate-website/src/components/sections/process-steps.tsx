import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import { steps } from "@/content/services";

// The intro stays pinned (CSS sticky) while the steps scroll past on large screens.
export function ProcessSteps() {
  return (
    <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
      <div className="self-start lg:sticky lg:top-28">
        <h2 className="font-display text-heading font-semibold tracking-tight text-brand">A process you can see, every week.</h2>
        <p className="mt-6 max-w-md text-ink-muted">Four stages, one team and a preview link from week one. You approve each stage before the next begins.</p>
        <ButtonLink href="/contact" variant="primary" className="mt-10">
          Talk through your project
          <Icon name="arrow-up-right" className="size-5 transition-transform duration-150 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
        </ButtonLink>
      </div>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title} className="reveal grid gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 sm:grid-cols-[5rem_1fr]">
            <span aria-hidden="true" className="font-display text-heading font-semibold text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="font-display text-heading font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 max-w-prose text-subheading text-ink-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
