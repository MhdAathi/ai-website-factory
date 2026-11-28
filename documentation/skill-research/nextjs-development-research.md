# Next.js development: research notes

Researched 2026-11-28. Repo profiles are in [repository-comparison.md](repository-comparison.md).

## Sources and what was read
- `vercel/next.js`: `docs/01-app/` file list; `16-proxy.mdx`, `json-ld`, `data-security` and `environment-variables` guides (grepped, not read whole); `skills/` directory with the first lines of three skills. Root `AGENTS.md` and `REVIEW.md` exist and were **not read**.
- `vercel-labs/agent-skills` `react-best-practices`: `SKILL.md` first 50 lines. The compiled `AGENTS.md` is 108 KB and was **not read**. `composition-patterns` was **not read**.
- `vercel/examples`: listings only.

## Key findings
1. **Next.js now ships official skills.** `skills/` holds `next-bundle-optimizer`, `next-cache-components-adoption`, `next-cache-components-optimizer`, `next-dev-loop`, and two partial-prefetching skills, served through a `.claude-plugin` marketplace. They are task-specific (adoption and optimisation), not general development guides.
2. **`next-dev-loop` depends on external tooling** (`/_next/mcp` plus `agent-browser`, requiring a running `next dev`). Do not adopt it.
3. **Middleware is now Proxy.** Starting with Next.js 16, `middleware.ts` is `proxy.ts`. Our `backend-developer.md` and `security-rules.md` still say `middleware.ts`. See the comparison file for the fix recommendation.
4. **The caching model has changed.** Cache Components and the `use cache` directive exist, and `fetch` options such as `next.revalidate` do not cache inside Proxy. Our `coding-standards.md` caching bullet is generic and still valid, but a skill must check the project's installed Next.js version before giving caching advice.
5. **Performance priorities (react-best-practices, Vercel Engineering):** eliminate waterfalls and cut bundle size first (both CRITICAL), then server-side performance, client data fetching, re-renders, rendering, JS micro-optimisations. 70 rules in 8 categories. Examples seen: `Promise.all` for independent work, defer `await` into branches, Suspense to stream, avoid barrel imports.
6. **Server/client data security (official guide):** a data access layer, `import 'server-only'`, passing only needed data to client components, and optional `experimental.taint`. Only `NEXT_PUBLIC_` variables are inlined into the client bundle at build time. `.env` files should be git-ignored (create-next-app does this).
7. **JSON-LD:** the official guide warns that `JSON.stringify` does not prevent XSS and shows `.replace(/</g, '\\u003c')`. Our security rules already match this.
8. Getting-started docs cover installation, project structure, layouts and pages, linking, server and client components, data fetching, mutating data, caching, revalidating, error handling, CSS, images, fonts, metadata, route handlers, proxy, deploying and upgrading.

## Adopt (as ideas, rewritten)
- Priority order for performance work: waterfalls, bundle, server, then the rest.
- A distilled set of roughly 15 rules, not all 70.
- Server versus client decision rules and the data access layer pattern (shared with the backend skill by reference, not copy).
- A first step: read the project's `package.json` for the installed Next.js version and `next.config.*` before advising.

## Avoid
- Pasting or paraphrasing the 108 KB `AGENTS.md`.
- Cache Components migration flows by default. Use them only when a project opts in.
- `next-dev-loop` and any skill needing an MCP or external browser agent.
- Version-blind advice. The docs were read from `canary`.
- Pages Router guidance.

## Gaps
React Server Components internals, composition patterns, partial prefetching and project-architecture patterns were not read in depth.

## Token notes
`SKILL.md` for decisions and the verification gate (lint, type-check, build). Perf priorities and server/client rules as separate on-demand references. Three code snippets at most.
