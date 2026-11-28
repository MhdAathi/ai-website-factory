# SEO optimisation: research notes

Researched 2026-11-28. Repo profiles are in [repository-comparison.md](repository-comparison.md).

## Sources and what was read
- `GoogleChrome/lighthouse`: README (grepped), `package.json`, `docs/variability.md` (grepped), docs file list, and the source of the INP audit.
- `vercel/next.js` docs: **file existence and headings only** for `sitemap.mdx`, `robots.mdx`, `opengraph-image.mdx`, `app-icons.mdx`, `json-ld.mdx`, `14-metadata-and-og-images.mdx`, `production-checklist.mdx`. Only `json-ld` was read in part.
- `vercel-labs/agent-skills`: `vercel-optimize` and `web-design-guidelines` named only.

## Findings
**Lighthouse (v13.6.0)**
- Requires **Node 22.19 or newer**. Categories: accessibility, best-practices, performance, seo (no PWA category listed).
- Useful flags seen: `--only-categories`, `--form-factor`, `--preset=desktop`, throttling controls. A Node module API exists.
- Official docs warn that **performance scores vary between runs** even without code changes: run it several times before drawing conclusions.
- An INP audit exists in the source, but it declares `supportedModes: ['timespan']`, so a default page-load run does not produce it. Do not claim lab INP from a standard run. Field data would need a separate source. That source was not researched.
- A docs page on user flows and one on authenticated pages exist (unread).

**Next.js metadata and structured data**
- Official file conventions exist for `sitemap`, `robots`, `opengraph-image` and app icons. These match the seo-specialist's owned files (`sitemap.ts`, `robots.ts`).
- JSON-LD guide: render in a `<script type="application/ld+json">`, escape `<` as `\\u003c` (`.replace(/</g, '\\u003c')`). A community typing package, `schema-dts`, is mentioned as optional.
- The production checklist has a "Metadata and SEO" section and a Core Web Vitals section (headings seen, bodies unread).

**Semantic HTML**
- No researched repo is a dedicated source. The Web Interface Guidelines and ui-ux-pro-max's accessibility rules touch it. WCAG and MDN were **not researched**.

## Adopt (as ideas, rewritten)
- Per-page metadata checklist using the Next metadata conventions: title, description, canonical, Open Graph, Twitter.
- JSON-LD type table by page kind, escaped as above, validated before launch.
- Lighthouse as a measurement step: mobile and desktop, at least 3 runs, report the median and the range, run only the categories needed.
- Hand off fixes to the owning agent. The SEO skill audits and writes metadata helpers only.

## Avoid
- Treating one Lighthouse score as a pass or fail, or as a ranking promise.
- Installing Lighthouse globally or running `npx` without approval. A per-project dev dependency is a later decision.
- Adding `schema-dts` unless the project needs strict typing, per the "avoid unnecessary dependencies" rule.
- Keyword stuffing, hidden text, or structured data that misrepresents the page (already forbidden in `seo-specialist.md`).
- Claiming INP or other field metrics from a lab run.

## Gaps
Lighthouse CI (a separate repository), field data tools, international SEO, and content-optimisation methods were not researched. Local Node is **v22.18.0**, which does not meet Lighthouse 13.x's `>=22.19` (checked in Phase 2). See [phase-2-decisions.md](phase-2-decisions.md) decision A.

## Token notes
`SKILL.md` carries the audit flow. JSON-LD types and the page checklist are on-demand references. No scripts in the first version.
