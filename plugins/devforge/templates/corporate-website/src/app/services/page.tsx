import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageIntro } from "@/components/sections/page-intro";
import { Section } from "@/components/ui/section";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description: "[[150 to 160 characters describing the services]]",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Services" lead="[[One paragraph that frames the services and who they are for.]]" />
      <Section>
        <div className="space-y-16">
          {services.map((service) => (
            <article key={service.slug} id={service.slug} className="grid gap-6 md:grid-cols-[1fr_2fr]">
              <h2 className="font-display text-heading font-semibold text-brand">{service.title}</h2>
              <div className="max-w-prose space-y-4">
                <p>{service.summary}</p>
                <p className="font-medium text-brand">{service.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand heading="[[Not sure which service fits?]]" text="[[Invite them to describe the problem and say how fast you reply.]]" />
    </>
  );
}
