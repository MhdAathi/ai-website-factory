# Next.js review checklist

For code-reviewer. Cite `file:line` for each finding, give its severity (blocking, should-fix or nit) and its owner. Security findings use `security-rules.md` as the standard.

## Correctness and version fit
- [ ] APIs match the installed Next.js version: async `params`, `searchParams`, `cookies()` and `headers()` on 15+; `proxy.ts` versus `middleware.ts`; `preload`, `loading` or `fetchPriority` versus the deprecated `priority`; caching APIs that match whether `cacheComponents` is on.
- [ ] Route files are complete. Each route group has `error`, `loading` and `not-found` where the wireframes need them.
- [ ] Server Actions are called as the contract in `docs/api/contracts.md` defines.
- [ ] No hydration risks: no `Date.now()`, `Math.random()` or `window` reads during server render without a guard.

## Server and client boundary (blocking if violated)
- [ ] Client Components import no server-only code: database clients, secret-reading modules, files marked `server-only`.
- [ ] No secret or non-`NEXT_PUBLIC_` environment variable is referenced from client code.
- [ ] Props passed to Client Components contain only what the UI needs, and no full database rows.
- [ ] `dangerouslySetInnerHTML` appears only with sanitised content or escaped JSON-LD.

## Performance
- [ ] No sequential awaits of independent data.
- [ ] `"use client"` sits at the leaves, not on pages or layouts without a reason.
- [ ] No barrel imports of large folders, and no heavy library loaded eagerly below the fold.
- [ ] Images have dimensions; only the LCP image loads eagerly.

## Maintainability
- [ ] Existing components were reused, with no near-duplicates.
- [ ] Types are strict: no `any` and no unexplained `@ts-ignore`.
- [ ] Design tokens are used; no hard-coded colours or spacing.
- [ ] Every async view has loading, empty and error states.
- [ ] The design is no more complex than the task needs: no speculative abstraction or unused props.
