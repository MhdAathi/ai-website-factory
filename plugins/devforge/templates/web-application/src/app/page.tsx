import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { appConfig } from "@/lib/app-config";

export default function HomePage() {
  return (
    <main id="main">
      <Container className="py-24">
        <p className="font-serif text-xl font-semibold text-brand">{appConfig.name}</p>
        <h1 className="mt-6 max-w-3xl font-serif text-display font-semibold text-brand">[[Headline that says what the app does and for whom]]</h1>
        <p className="mt-6 max-w-prose text-subheading text-ink-muted">{appConfig.description}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/signup">Create an account</ButtonLink>
          <ButtonLink href="/login" variant="secondary">Sign in</ButtonLink>
        </div>
        <p className="mt-10 text-ink-muted">
          Setting this template up? Start with the <Link className="underline underline-offset-4" href="/setup">setup page</Link>.
        </p>
      </Container>
    </main>
  );
}
