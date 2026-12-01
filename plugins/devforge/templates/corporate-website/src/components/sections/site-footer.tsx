import Link from "next/link";
import { Container } from "@/components/ui/container";
import { footerLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface py-12">
      <Container className="grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-semibold text-brand">{siteConfig.name}</p>
          <p className="mt-2 max-w-prose text-ink-muted">{siteConfig.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-1">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="not-italic text-ink-muted">
          <p>{siteConfig.address}</p>
          <p className="mt-2">
            <a className="underline underline-offset-4" href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>{siteConfig.phone}</a>
          </p>
          <p>
            <a className="underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
          <p className="mt-2">{siteConfig.hours}</p>
        </address>
      </Container>
      <Container className="mt-10 border-t border-line pt-6 text-sm text-ink-muted">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
