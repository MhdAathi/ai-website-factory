---
name: nextjs-development
description: Build and review Next.js App Router frontends correctly for the project's installed Next.js version. Use when creating or refactoring pages, layouts, route groups and components, choosing Server versus Client Components, fetching data, setting caching or revalidation, wiring forms to Server Actions, handling loading, error and not-found states, optimising images, fonts and bundle size, or reviewing React, TypeScript or Tailwind code in a Next.js project. Not for database schema, auth internals or API implementation (backend-development), metadata and structured data (seo-optimization), or visual design decisions (ui-ux-design).
---

# Next.js development

Stage 7 of the workflow in `CLAUDE.md`. The baseline (App Router only, strict TypeScript, component and naming rules, quality gates) is in `.claude/rules/coding-standards.md`. This skill adds the version-specific decisions.

## Inputs
- `docs/design/` (tokens, wireframes) and `docs/plan/sitemap.md` (routes, rendering, auth).
- `docs/api/contracts.md` for every Server Action or endpoint the UI calls.
- `package.json` and `next.config.*`.

## Outputs
- Code in frontend-owned paths, as listed in the frontend-developer agent file.
- A handoff note: files changed, components added, open issues.

## Workflow
0. **Check the versions first.** Read the `next`, `react` and `tailwindcss` versions, and whether `next.config` sets `cacheComponents`. The answers change the APIs below. When unsure, check the official docs for that exact version rather than relying on memory.
1. **Reuse before creating.** Search `src/components/` first. Extend by props or composition.
2. **Use the route files.** `layout`, `page`, `loading`, `error` and `not-found` per route group. Use route groups for shared layouts and keep `_private` folders for non-route code.
3. **Server by default.** Add `"use client"` only on the smallest leaf that needs state, effects or browser APIs. Pass server-rendered content into client components as `children` instead of converting the parent.
4. **Data.**
   - Fetch in Server Components. Start independent requests together with `Promise.all`, and stream slow sections with `<Suspense>`.
   - Next.js 15+: `params`, `searchParams`, `cookies()` and `headers()` are async, so `await` them.
   - Mutations call the backend-owned Server Actions named in the contract. Don't write database or auth logic in UI code.
5. **Caching.** Follow the rendering decided in `sitemap.md`:
   - **`cacheComponents` enabled (16+):** data is dynamic unless cached. Use `'use cache'` with `cacheLife` and `cacheTag`. The segment options `revalidate`, `dynamic` and `fetchCache` are removed in this mode.
   - **Not enabled:** use segment config (`export const revalidate = N`) and `fetch` options (`next: { revalidate, tags }`). From 15 onward, `fetch` is not cached by default.
6. **UI states and forms.**
   - Every async view gets loading, empty, error and success states, matching the wireframes.
   - Forms show pending state, field errors and keep the user's input.
7. **Assets.**
   - `next/image` with `width`/`height` or `fill` plus `sizes`.
   - The LCP image loads eagerly: on 16+ use `loading="eager"` or `fetchPriority="high"`, because `priority` is deprecated; on 15 and earlier use `priority`.
   - Fonts through `next/font`.
8. **Adding a library.** Only those named in `docs/design/design-system.md` or `architecture.md`, at the version and with the rules in the ui-ux-design library catalogue. Put the import in a client leaf; load 3D, charts, Rive and smooth scroll with `next/dynamic`; honour `prefers-reduced-motion`; clean up animations on unmount; for shadcn, run `add --dry-run` first and never overwrite a project file unread. Check route sizes after `npm run build`.
9. **Styling.** Use design tokens only. Tailwind 4 defines tokens in CSS (`@theme`); Tailwind 3 uses `tailwind.config`. Follow whichever the project has.
10. **Performance pass.** Apply `references/performance.md` in priority order: waterfalls, then bundle, then server, then client.
11. **Verify.**
    - `npm run lint`, `npx tsc --noEmit` and `npm run build`.
    - Check the screens at 375, 768, 1280 and 1536 px.
    - Run the UI checklist from ui-ux-design.

## Interceptor and metadata boundaries
- The interceptor (`proxy.ts` on 16+, `middleware.ts` on 15 and earlier) belongs to backend-developer.
- Metadata, `sitemap.ts`, `robots.ts` and JSON-LD helpers belong to seo-specialist. Leave `generateMetadata` calling their helpers.
- Open Graph images (`opengraph-image.*`) are built here, to the spec in `docs/seo/`.

## Quality checks
- [ ] Lint, type-check and build pass, with no new warnings.
- [ ] No `"use client"` on a page or layout without a written reason.
- [ ] No server-only module (`server-only`, database, secrets) reachable from client code.
- [ ] Every async view has its four states, and every image has dimensions.
- [ ] Requests that are independent run in parallel, not sequentially.
- [ ] Animations follow the design system's motion spec: CSS first, one engine, `transform` and `opacity` only, interruptible, reduced-motion safe, cleaned up on unmount.
- [ ] Every new dependency is in the library catalogue and recorded in `architecture.md`.
- [ ] The screens match the wireframes at all breakpoints.

## Reviewing (code-reviewer)
Use `references/review-checklist.md`. Report findings with severity and owner, as the agent file describes.

## Report (10 lines or fewer)
Routes and components built · versions targeted · checks run and results · open issues.
