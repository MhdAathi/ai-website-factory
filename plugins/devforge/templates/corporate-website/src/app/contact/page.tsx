import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { PageIntro } from "@/components/sections/page-intro";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Contact" lead="[[Say how quickly you reply and what to include in the message.]]" />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
          <ContactForm />
          <address className="not-italic">
            <h2 className="text-subheading font-semibold">Prefer to call or write?</h2>
            <ul className="mt-4 space-y-2 text-ink-muted">
              <li><a className="underline underline-offset-4" href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>{siteConfig.phone}</a></li>
              <li><a className="underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li>{siteConfig.address}</li>
              <li>{siteConfig.hours}</li>
            </ul>
          </address>
        </div>
      </Section>
    </>
  );
}
