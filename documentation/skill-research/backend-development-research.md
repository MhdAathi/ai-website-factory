# Backend development: research notes

Researched 2026-11-28. Repo profiles are in [repository-comparison.md](repository-comparison.md).

## Sources and what was read
- `supabase/supabase` docs (Apache-2.0), grepped for key lines: `database/postgres/row-level-security.mdx`, `database/secure-data.mdx`, `auth/server-side.mdx` and `server-side/creating-a-client.mdx`, `storage/security/access-control.mdx`, `deployment/managing-environments.mdx`, `deployment/going-into-prod.mdx`. File lists of `auth/` and `deployment/`.
- `vercel/examples`: directory names only (`platforms-slate-supabase`, `subdomain-auth`, `auth-with-ory` exist, **unread**).
- Next.js `data-security` guide (see [nextjs-development-research.md](nextjs-development-research.md)).

## Findings
**Row Level Security**
- A table in an exposed schema without RLS is readable and writable by any role with a grant. Enable RLS on every exposed table.
- On projects that still grant `anon` and `authenticated` by default, **revoke those grants**. Adding policies does not remove them.
- A policy acts like a `WHERE` clause on every query. The docs' pattern wraps the call as `(select auth.uid())`, and a missing grant raises `42501` before any policy runs.
- `service_role` bypasses RLS and must stay server-side.

**Keys**
- Current naming is **publishable key** (safe to expose when RLS is on) and **secret key**. Older projects show `anon` and `service_role` keys, which behave the same way. Secret and service-role keys are never safe in client code.

**Auth in Next.js**
- Use `@supabase/ssr` so the session lives in cookies. The docs label the package **beta** with a possibly unstable API.
- On the server, use **`supabase.auth.getClaims()`**, which verifies the token signature. **Never trust `getSession()` in server code**, because it reads the cookie without revalidating and the cookie can be forged.
- A migration guide from `auth-helpers` exists, which indicates the older helpers are superseded.

**Storage**
- By default Storage allows no uploads without RLS policies. Policies on `storage.objects` govern upload, download, list, move, copy, update, delete and signed URLs. Public-bucket downloads and signed-URL access skip the policy check.

**Migrations and environments**
- Supabase CLI flow: `supabase link`, `supabase migration new`, migration files in `supabase/migrations/`, local database per developer or branch, GitHub Actions for releases.

**Production checklist (`going-into-prod`)**
- Covers RLS, SSL and network restrictions, account access, rate limits, custom SMTP (default auth-email limits apply), backups (not downloadable on the Free plan), PITR for databases expected to exceed 4 GB or needing a low recovery point, and the Performance and Security Advisors.

**Server Actions and APIs**
- Mutation, route handler and forms patterns exist in Next docs (`07-mutating-data`, `15-route-handlers`, `forms` guide). Titles confirmed, content not read.

## Adopt (as ideas, rewritten)
- RLS on every exposed table plus revoking default grants.
- `(select auth.uid())` policy pattern, ownership and role policies, and a policy test per table.
- `getClaims()` for server auth, never `getSession()`.
- Schema changes only through migration files. Local to staging to production order.
- Storage policies written explicitly, never assumed.
- Data access layer plus `server-only` (cross-reference the Next.js skill, don't duplicate it).

## Avoid
- The Supabase MCP server (`.mcp.json` points to a hosted endpoint). Do not install.
- Legacy `auth-helpers`.
- Dashboard-only schema edits with no migration trail.
- Running commands against a remote database without approval. This already follows `security-rules.md`.
- Using the secret key in any client-reachable file.

## Phase 2 update
Database design, relationships, indexes, migrations, Edge Functions and the auth-method guidance have since been researched. See [phase-2-decisions.md](phase-2-decisions.md) §4–5. The remaining gaps are Realtime, PostgREST specifics, the restore procedure, and non-Supabase Postgres.

## Gaps (as of Phase 1)
Database design guidance (naming, relations, indexes beyond RLS performance), Edge Functions, Realtime, PostgREST API specifics, backup and restore procedure details, and non-Supabase Postgres paths. If needed, read these before Phase 2 writes the skill.

## Token notes
`SKILL.md` carries the decision flow (need a backend? schema, then RLS, then grants, then auth, then API). RLS patterns, SSR auth and migrations go in separate references. The skill is skipped entirely for static sites.
