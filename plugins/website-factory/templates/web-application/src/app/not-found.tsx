import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main id="main"><Container className="py-24">
      <h1 className="font-serif text-display font-semibold text-brand">Page not found</h1>
      <p className="mt-6 max-w-prose text-subheading text-ink-muted">The page you are looking for has moved or does not exist.</p>
      <ButtonLink href="/" className="mt-10">Back to the home page</ButtonLink>
    </Container></main>
  );
}
