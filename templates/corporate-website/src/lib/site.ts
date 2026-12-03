// One place for site-wide facts. SAMPLE values below show the design at its best;
// replace every SAMPLE and [[placeholder]] before launch:
//   grep -rn "SAMPLE\|\[\[" src docs
export const siteConfig = {
  name: "Meridian Works", // SAMPLE
  tagline: "An independent studio turning ambitious B2B ideas into products people choose.", // SAMPLE
  description:
    "Meridian Works is an independent strategy, design and engineering studio helping B2B companies launch sharper products and websites that grow pipeline.", // SAMPLE
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-GB",
  phone: "+44 20 0000 0000", // SAMPLE
  email: "hello@example.com", // SAMPLE
  address: "12 Example Street, London, EC1A 1AA", // SAMPLE
  hours: "Mon to Fri, 09:00 to 17:30", // SAMPLE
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
