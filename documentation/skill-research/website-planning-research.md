# Website planning: research notes

Researched 2026-11-28. Repo profiles are in [repository-comparison.md](repository-comparison.md).

## Sources and what was read
- `quitecommlt/product-manager-skill`: roadmap, MVP and feature-brief artifacts **listed by name only**. Workflow and framework table read (see [client-discovery-research.md](client-discovery-research.md)).
- `vercel/examples`: README and directory listings only. No example code was read.
- `vercel/next.js` docs: file list of `docs/01-app/`, the `02-project-structure.mdx` headings, `17-deploying.mdx` headings, `16-proxy.mdx`.

## Key findings
1. **`vercel/examples` is example code, not planning material.** It has no sitemap or information-architecture guidance. Its value is as a source of reference architectures at the architecture step. Directories seen: `solutions/` (for example `blog`, `on-demand-isr`, `platforms-slate-supabase`, `subdomain-auth`, `testing`), `starter/`, `storage/`, `ci-cd/`, `flags-sdk/`, `microfrontends/`. None of these was opened.
2. **The Next.js project-structure doc is the best source for sitemap structure.** It covers routing files, nested and dynamic routes, route groups, private folders, parallel and intercepted routes, colocation, `src`, and metadata file conventions. A sitemap can therefore be planned as a route tree that maps one-to-one onto `app/`.
3. **No researched repo covers navigation planning or user journeys.** `quitecommlt` lists "user story mapping" and "JTBD" as frameworks only. We need an original, short template.
4. **"Sitemap" means two different things.** The planning sitemap is a page and navigation outline. `sitemap.xml` is an SEO output (Next metadata file convention). Keep them separate.

## Next.js facts relevant to architecture planning
- Deployment options per the official doc: Node.js server, Docker, static export, adapters. Feature support differs between them, so decide before design.
- Middleware is now **Proxy** (`proxy.ts`) since Next.js 16. Proxy is not meant for slow data fetching, and it is not a full auth solution.
- `docs/01-app/02-guides/production-checklist.mdx` has sections on routing, data fetching and caching, UI, security, metadata and SEO, type safety, Core Web Vitals and bundles. It is usable as an architecture review checklist.
- Docs were read from the `canary` branch (package version 16.5.0-canary.71). Stable behaviour may differ, so verify against each project's installed version.

## Adopt (as ideas, rewritten)
- Route table as the single planning artifact: path, purpose, page type, rendering strategy, auth, data source, SEO type, template.
- Architecture notes written as decisions only (ADR style): rendering per route, data and auth approach, hosting, integrations, risks. Record only deviations from the default stack.
- MVP and Out of Scope sections from the discovery material.
- The production checklist as a review list, not copied text.

## Avoid
- Treating `vercel/examples` as a template source. Examples are demos with their own dependencies and styling packages (`@vercel/examples-ui`).
- Generating `sitemap.xml` here. That belongs to SEO.
- Essay-style framework comparisons. Pick the default stack unless requirements force a change.

## Gaps
Navigation, IA and user-journey method: none found. Content planning (page copy, content ownership): none found.

## Token notes
The skill reads only `requirements.md`. Use a table template. Write architecture only where it differs from the default stack.
