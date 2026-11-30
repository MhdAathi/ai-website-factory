import Link from "next/link";
import { SiteNav } from "@/components/sections/site-nav";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { navItems, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="relative border-b border-line bg-surface">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="font-serif text-xl font-semibold text-brand">
          {siteConfig.name}
        </Link>
        <div className="flex items-center gap-4">
          <SiteNav items={navItems} />
          <ButtonLink href="/contact" className="hidden md:inline-flex">
            Get in touch
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}
