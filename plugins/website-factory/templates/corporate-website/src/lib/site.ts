// One place for site-wide facts. Replace every [[placeholder]] before launch:
//   grep -rn "\[\[" src docs
export const siteConfig = {
  name: "[[Company name]]",
  tagline: "[[One sentence on what you do and for whom]]",
  description:
    "[[150 to 160 characters: what the company does, where, and the main reason to get in touch]]",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-GB",
  phone: "[[+44 0000 000000]]",
  email: "[[hello@example.com]]",
  address: "[[Street, City, Postcode]]",
  hours: "[[Mon to Fri, 09:00 to 17:30]]",
} as const;

export const isIndexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const navItems = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavItem = (typeof navItems)[number];

export const footerLinks = [
  ...navItems,
  { href: "/privacy", label: "Privacy" },
] as const;
