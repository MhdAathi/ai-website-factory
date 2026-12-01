import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/page-intro";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Privacy", description: "How we collect and use personal data." };

// Placeholder only. Replace with a policy approved by the client (and their legal adviser).
export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy policy" lead="[[Replace this page with the client's approved privacy policy before launch.]]" />
      <Section>
        <div className="max-w-prose space-y-4">
          <p>[[What personal data the site collects: contact form name, email and message.]]</p>
          <p>[[Why it is collected, how long it is kept, who it is shared with, and how to ask for deletion.]]</p>
          <p>[[If analytics or marketing scripts are added, describe them and add cookie consent for UK and EU visitors.]]</p>
        </div>
      </Section>
    </>
  );
}
