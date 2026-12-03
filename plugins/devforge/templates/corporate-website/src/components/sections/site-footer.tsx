import Link from "next/link";
import { Container } from "@/components/ui/container";
import { footerLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-brand-strong py-16 text-on-brand">
      <Container className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-heading font-semibold tracking-tight">{siteConfig.name}</p>
          <p className="mt-4 max-w-sm text-brand-muted">{siteConfig.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-1">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-accent hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="not-italic text-brand-muted">
          <p>{siteConfig.address}</p>
          <p className="mt-2">
            <a className="underline underline-offset-4 hover:text-accent" href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>{siteConfig.phone}</a>
          </p>
          <p>
            <a className="underline underline-offset-4 hover:text-accent" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
          <p className="mt-2">{siteConfig.hours}</p>
        </address>
      </Container>
      <Container className="mt-12 border-t border-brand-line pt-6 text-sm text-brand-muted">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
