import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { proofPoints, services, steps } from "@/content/services";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: `${siteConfig.name}: [[what you do, where]]` } };

export default function HomePage() {
  return (
    <>
      {/* Hero: value proposition and one primary action above the fold. */}
      <div className="bg-surface py-16 md:py-24">
        <Container className="grid items-end gap-12 lg:grid-cols-[3fr_2fr]">
          <div>
            <h1 className="font-serif text-display font-semibold text-brand">[[Headline that says what you do, for whom, and the result]]</h1>
            <p className="mt-6 max-w-prose text-subheading text-ink-muted">{siteConfig.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/contact">[[Primary action]]</ButtonLink>
              <ButtonLink href="/services" variant="secondary">See our services</ButtonLink>
            </div>
          </div>
          <dl className="grid gap-6 border-l-4 border-accent pl-6">
            {proofPoints.map((point) => (
              <div key={point.label}>
                <dt className="text-ink-muted">{point.label}</dt>
                <dd className="font-serif text-heading font-semibold text-brand">{point.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Section>
        <h2 className="max-w-prose font-serif text-heading font-semibold text-brand">What we do</h2>
        <ol className="mt-10 divide-y divide-line border-y border-line">
          {services.map((service, index) => (
            <li key={service.slug} className="grid gap-4 py-8 md:grid-cols-[4rem_1fr_1fr]">
              <span aria-hidden="true" className="font-serif text-heading text-accent">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-subheading font-semibold">{service.title}</h3>
                <p className="mt-2 max-w-prose text-ink-muted">{service.summary}</p>
              </div>
              <p className="font-medium text-brand md:text-right">{service.outcome}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className="font-serif text-heading font-semibold text-brand">How we work</h2>
          <ol className="space-y-8">
            {steps.map((step, index) => (
              <li key={step.title} className="max-w-prose">
                <p className="text-ink-muted">Step {index + 1}</p>
                <h3 className="text-subheading font-semibold">{step.title}</h3>
                <p className="mt-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaBand heading="[[Closing call to action]]" text="[[One sentence on what happens after they get in touch.]]" />
    </>
  );
}
