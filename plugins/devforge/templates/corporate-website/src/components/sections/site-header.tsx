import Link from "next/link";
import { SiteNav } from "@/components/sections/site-nav";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navItems, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-brand-line bg-brand text-on-brand">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <div className="flex items-center gap-4">
          <SiteNav items={navItems} />
          <ButtonLink href="/contact" variant="accent" className="min-h-11 py-2 max-md:hidden">
            Get in touch
          </ButtonLink>
        </div>
      </Container>
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent" />
    </header>
  );
}
