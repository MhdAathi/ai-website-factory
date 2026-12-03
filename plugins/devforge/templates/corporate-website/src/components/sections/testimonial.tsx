import { Icon } from "@/components/ui/icon";
import { testimonial } from "@/content/services";

export function Testimonial() {
  return (
    <div>
      <figure className="reveal mx-auto max-w-4xl">
        <Icon name="quote" className="size-12 text-accent-ink" />
        <blockquote className="mt-6 font-display text-heading font-medium tracking-tight text-brand">{testimonial.quote}</blockquote>
        <figcaption className="mt-8 text-ink-muted">
          <span className="font-semibold text-ink">{testimonial.name}</span>, {testimonial.role}
        </figcaption>
      </figure>
    </div>
  );
}
