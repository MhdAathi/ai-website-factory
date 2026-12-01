---
name: seo-optimization
description: Make client websites discoverable and correctly understood by search engines and social platforms. Use for page titles and meta descriptions, canonical URLs, Open Graph and social preview requirements, JSON-LD structured data and schema.org types, sitemap.xml and robots.txt in Next.js, indexing rules for preview and production, semantic HTML audits, Lighthouse audits, Core Web Vitals reporting, and on-page content optimisation. Use it whenever someone asks how a site will look in Google or when shared, or whether it is ready for search. Not for deciding which pages exist (website-planning), changing layouts or components (nextjs-development), or functional testing.
---

# SEO optimisation

Stage 9 of the workflow in `CLAUDE.md`. The seo-specialist audits and writes SEO helpers. Page markup changes go to frontend-developer through the project manager.

## Inputs
- `docs/plan/sitemap.md`: routes, SEO type, which routes are indexable.
- The built pages, on local or preview.
- Business details from `brief.md`: name, address, phone, opening hours, social profiles.
- The production domain.

## Outputs
| Output | Owner |
|---|---|
| `src/lib/seo/metadata.ts`: helper returning `Metadata` per route | seo-specialist |
| `src/lib/seo/json-ld.ts`: typed builders and a safe serialiser | seo-specialist |
| `src/app/sitemap.ts` and `src/app/robots.ts` | seo-specialist |
| `docs/seo/audit.md`: metadata table, Open Graph spec, issues with owners, Lighthouse results | seo-specialist |
| `opengraph-image.*` files and page markup fixes | frontend-developer, built to the spec |

## Workflow
1. **Plan metadata per route** in `audit.md`.
   - **Titles:** about 60 characters at most, unique, with the primary term first and the brand last.
   - **Descriptions:** about 155 characters at most, unique, written as a reason to click.
   - **Canonical** URL, and whether the route is indexed.
2. **Write the metadata helper.** Set `metadataBase` to the production domain. Pages call `buildMetadata({...})` from `generateMetadata` or `metadata`, which sets the title, description, `alternates.canonical`, `openGraph`, `twitter` and `robots`.
3. **Specify Open Graph images.** For each route type: 1200×630 px, a text-safe area, brand elements, and `alt` text. Frontend builds them as `opengraph-image.tsx` or static files, and the audit verifies them.
4. **Structured data.** Choose types from `references/jsonld-types.md`.
   - Every value must match visible page content. Markup that claims what the page doesn't show breaks search guidelines and can cost rich results.
   - Serialise with `JSON.stringify(data).replace(/</g, '\\u003c')` inside `<script type="application/ld+json">`.
5. **`sitemap.ts`.** List indexable routes only. Use real `lastModified` dates where they're known, and generate dynamic routes from data.
6. **`robots.ts`.** Allow crawling only in production (`process.env.VERCEL_ENV === 'production'`), disallow it everywhere else, and point to the sitemap. Preview URLs must never be indexed.
7. **Semantic audit** on each route:
   - one `h1`; headings in order; landmarks (`header`, `nav`, `main`, `footer`)
   - `lang` set
   - descriptive link text, meaningful `alt` text, and no content that exists only inside images
8. **Lighthouse.** Follow `references/lighthouse.md`: production build, mobile and desktop, at least 3 runs, median and range.
9. **Content recommendations.** Cover the search intent per page, missing questions customers ask, and internal links between related pages. Recommend copy; frontend applies it.
10. **Launch readiness.** Favicon and web manifest set; custom 404 page and redirects for any changed URLs; `hreflang` and per-locale metadata on multilingual sites; `LocalBusiness` JSON-LD and consistent name, address and phone for local businesses; Search Console verification and sitemap submission prepared for the client (the user does the submitting); internal links reach every indexable page; no duplicate content across URLs.
11. **Report** every issue in `audit.md` with its route, severity and owner.

## Quality checks
- [ ] Every indexable route has a unique title, description and canonical URL, and production `metadataBase` is set.
- [ ] Every Open Graph spec has size and alt text, and the built images are checked.
- [ ] JSON-LD is valid for its type, matches visible content, and is escaped.
- [ ] `sitemap.ts` lists exactly the indexable routes. `robots.ts` blocks non-production.
- [ ] Each page has one `h1` and ordered headings, and `lang` is set.
- [ ] Lighthouse results state the versions, runs, median and range, with no lab-INP claims.
- [ ] No keyword stuffing, hidden text, or markup that misrepresents the page.

## Report (10 lines or fewer)
Routes covered · JSON-LD types · sitemap and robots status · Lighthouse medians (mobile/desktop) · issues by owner.
