import { Container } from "@/components/ui/container";

// Heading block for inner pages. Renders the page's single h1.
export function PageIntro({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="border-b border-line bg-surface py-14 md:py-20">
      <Container>
        <h1 className="max-w-3xl font-display text-display font-semibold text-brand">{title}</h1>
        <p className="mt-6 max-w-prose text-subheading text-ink-muted">{lead}</p>
      </Container>
    </div>
  );
}
