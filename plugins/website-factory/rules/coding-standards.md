# Coding Standards

Applies to every project in `projects/` (corporate websites and full-stack web apps).

## Next.js App Router
- Use the App Router (`src/app/`). No Pages Router.
- Server Components by default. Add `"use client"` only to the smallest component that needs state, effects, or browser APIs.
- Fetch data in Server Components or Route Handlers, not in `useEffect`.
- Use the conventions: `layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `route.ts`.
- Use `next/image`, `next/font` and `next/link`. No raw `<img>` or `<a>` for internal links.
- Set caching deliberately: static where possible, `revalidate` for content that changes, dynamic only when it must be per-request.
- Mutations go through Server Actions or Route Handlers. Business logic lives in `src/server/` or `src/lib/`, not in components.

## TypeScript
- `strict: true`. No `any` (use `unknown` and narrow). No `@ts-ignore` without a comment explaining why.
- Type props and function returns at module boundaries. Let inference handle locals.
- Share types from one place. Derive them from Zod schemas (`z.infer`) where input is validated.
- Prefer `type` for unions and props, `interface` only when extending.

## React
- Function components and hooks only. Keep components small and single-purpose (aim under ~150 lines).
- Derive values during render. Don't copy props into state, and don't use `useEffect` for what render or an event handler can do.
- Stable `key`s from data ids, not array index.
- Lift state only as far as needed. Prefer URL state (search params) for filters, tabs and pagination.

## Reusable components
- Check `src/components/` before creating anything. Extend by props or composition, not by copy-paste.
- Layout: `components/ui/` (generic primitives), `components/sections/` (page sections), `components/<feature>/` (feature-specific).
- Extract a component on the second real use, not the first.
- Components take data through props. No hidden fetching or global access inside `ui/` primitives.

## Naming and structure
- Components and types: `PascalCase`. Functions and variables: `camelCase`. Constants: `UPPER_SNAKE_CASE`. Files and folders: `kebab-case` (components may use `PascalCase.tsx` if the project already does, so stay consistent).
- Booleans read as questions: `isOpen`, `hasError`. Functions start with a verb: `getUser`, `formatPrice`.
- Names say what, not how. No `data2`, `temp`, `handleStuff`.
- One export per component file. Avoid barrel files that re-export entire folders.
- Comments explain why, not what. Delete commented-out code.

## Error handling
- Add `error.tsx` and `not-found.tsx` at the app root and for each major route group.
- Validate at boundaries and fail with a typed result or a specific error. Never swallow errors with an empty `catch`.
- Server: log the real error server-side, return a generic message to the client.
- Every async UI shows loading, error, and empty states.
- Forms: show field-level errors, keep user input on failure, and disable submit while pending.

## Performance
- Ship less JavaScript: Server Components, dynamic `import()` for heavy client-only widgets.
- Images through `next/image` with explicit `width`/`height` or `fill` plus `sizes`. Keep the default lazy loading for every image except the LCP image, and boost only that one, only when it renders above the fold:
  - **Next.js 16+:** in most cases use `loading="eager"` or `fetchPriority="high"`. Use `preload` only to start the download from `<head>` before the body is parsed. Never combine it with `loading` or `fetchPriority`, and skip it when a different image can be the LCP element at different viewports. `priority` is deprecated.
  - **Next.js 15 and earlier:** use `priority` on that one image.
- Fonts through `next/font` with `display: swap`.
- Avoid request waterfalls: run independent fetches with `Promise.all`.
- Memoise (`useMemo`, `useCallback`, `memo`) only after measuring a problem.
- Query only the columns you need, add indexes for filtered columns, avoid N+1 queries.
- Targets: LCP < 2.5s, CLS < 0.1, INP < 200ms.

## Dependencies
- Before adding a package: can the platform, React, Next.js, Tailwind or an installed package already do it? If yes, don't add it.
- Add a dependency only if it saves substantial code and is maintained, typed, and tree-shakeable. State the reason in the handoff note.
- No duplicate libraries for one job (one date library, one validation library, one icon set).
- Pin through the lockfile and commit it. Run `npm audit` before release.

## Quality gates
Before handoff: `npm run lint`, `npx tsc --noEmit` and `npm run build` pass with no new warnings.
