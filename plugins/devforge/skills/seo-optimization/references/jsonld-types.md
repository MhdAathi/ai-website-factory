# JSON-LD by page type

Use schema.org types that describe what the page actually shows. Search engines decide which types earn rich results, and that list changes. Check Google's current structured-data documentation before promising any visual result to a client.

| Page | Type(s) | Key properties |
|---|---|---|
| Home (any business) | `Organization` + `WebSite` | name, url, logo, sameAs (social profiles), contactPoint |
| Local business home or contact | `LocalBusiness` or a subtype (`Bakery`, `Dentist`, `Physiotherapy`, `LegalService`…) | name, address (`PostalAddress`), telephone, openingHoursSpecification, geo, url, image, priceRange |
| Each branch or shop | one `LocalBusiness` per location | as above, with a distinct address and `@id` |
| Service page | `Service` | name, description, provider (reference the business `@id`), areaServed |
| Product page | `Product` + `Offer` | name, image, description, offers (price, priceCurrency, availability) |
| Article or blog post | `Article` or `BlogPosting` | headline, datePublished, dateModified, author, image |
| Any nested page | `BreadcrumbList` | itemListElement with position, name, item |
| Event | `Event` | name, startDate, location, offers, eventStatus |

## Rules
- Use one `@id` per entity (for example `https://domain/#organization`) and reference it, instead of repeating the business on every page.
- Leave out properties you can't support with visible content. Never add ratings or reviews that aren't shown on the page and collected from real customers.
- Use `FAQPage` only when the page shows the questions and answers. Rich-result eligibility for FAQ markup is limited, so don't promise it.
- Prices and opening hours must match what the page displays. When they change, update both.

## Builder shape (in `src/lib/seo/json-ld.ts`)
```ts
export function jsonLdScript(data: Record<string, unknown>) {
  return { __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }
}
// usage in a Server Component:
// <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(localBusiness)} />
```
Typing with `schema-dts` is optional. Add it only if the project wants strict types, following the dependency rule in `coding-standards.md`.

## Validate
Check each type with the Schema.org validator and Google's Rich Results Test, on the preview URL. Record the results in `audit.md`.
