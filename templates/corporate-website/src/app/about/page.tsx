import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageIntro } from "@/components/sections/page-intro";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "About",
  description: "[[150 to 160 characters about the company and its people]]",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro title="About us" lead="[[Who the company is and why it exists, in two sentences.]]" />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="max-w-prose space-y-6">
            <h2 className="font-display text-heading font-semibold text-brand">[[Our story]]</h2>
            <p>[[The company history and what makes its approach different. Use real facts from the client.]]</p>
            <p>[[Credentials, certifications, awards or named clients that build trust.]]</p>
          </div>
          <aside className="rounded-panel border border-line bg-surface p-6">
            <h2 className="text-subheading font-semibold">[[Facts]]</h2>
            <ul className="mt-4 space-y-2 text-ink-muted">
              <li>[[Founded in year]]</li>
              <li>[[Team size and locations]]</li>
              <li>[[Accreditations]]</li>
            </ul>
          </aside>
        </div>
      </Section>
      <CtaBand heading="[[Want to work with us?]]" text="[[One sentence that makes the next step easy.]]" />
    </>
  );
}
