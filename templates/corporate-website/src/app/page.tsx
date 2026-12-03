import type { Metadata } from "next";
import { BentoServices } from "@/components/sections/bento-services";
import { CtaBand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { ProcessSteps } from "@/components/sections/process-steps";
import { SelectedWork } from "@/components/sections/selected-work";
import { StatsBand } from "@/components/sections/stats-band";
import { Testimonial } from "@/components/sections/testimonial";
import { Section } from "@/components/ui/section";
import { clients } from "@/content/services";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: `${siteConfig.name}: strategy, design and engineering for B2B teams` } }; // SAMPLE

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee clients={clients} />
      <Section>
        <BentoServices />
      </Section>
      <StatsBand />
      <Section>
        <ProcessSteps />
      </Section>
      <Section tone="surface">
        <SelectedWork />
      </Section>
      <Section>
        <Testimonial />
      </Section>
      <CtaBand heading="Have something ambitious in mind? Let's make it the one people remember." text="Tell us about it. You'll hear back from a senior person within one working day." />
    </>
  );
}
