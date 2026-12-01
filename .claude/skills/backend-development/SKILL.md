---
name: backend-development
description: Design and review the secure server side of a client web app on Supabase Postgres with Next.js. Use for database schema, tables, relationships, constraints and indexes, SQL migrations, Row Level Security policies and grants, Supabase Auth and session handling, roles and permissions, Server Actions and Route Handlers, input validation, storage buckets and policies, Edge Functions, webhooks and third-party integrations, and for reviewing any of this code or migration SQL. Not for static sites with no data or forms, UI components (nextjs-development), or deployment (deployment).
---

# Backend development

Stage 7 of the workflow in `CLAUDE.md`. The security baseline, including the `getClaims()` / `getUser()` / `getSession()` rule, is in `.claude/rules/security-rules.md`. Apply it; don't restate it.

## Inputs
- `docs/plan/requirements.md`, `architecture.md`, and the auth and roles columns of `sitemap.md`.
- `package.json` (versions of `next`, `@supabase/ssr` and `@supabase/supabase-js`) and the existing `supabase/` folder.

## Outputs
- `supabase/migrations/<timestamp>_<name>.sql` and `supabase/seed.sql` (local data only).
- Server code in backend-owned paths, as listed in the backend-developer agent file.
- `docs/api/contracts.md`: each action or endpoint with its input, output, auth requirement and errors.
- New environment variable *names* in `.env.example`.

## Workflow
0. **Confirm a backend is needed.** A brochure site with a contact form may only need one Server Action and an email provider. Check the installed versions and the key type (publishable and secret, or legacy anon and service-role). The version-specific details are in `references/auth-nextjs.md`.
1. **Model the data.** Follow `references/schema-and-rls.md`, and `references/data-and-api-patterns.md` for integrity, indexes, transactions, pagination, caching, audit logs, retention and AI features:
   - Entities, then primary keys, foreign keys with an explicit `on delete`, and `not null` / `unique` / `check` constraints.
   - `timestamptz` for times, and indexes on foreign keys and policy columns.
2. **Write one migration per change** (`supabase migration new <name>` once the CLI is available). Each migration that creates a table also enables RLS, revokes default grants, grants exactly what each role needs, and creates the policies. A table never exists without its protection, even between two migrations.
3. **Write the policies.** Write them per role and per operation (`select`, `insert`, `update`, `delete`) with `(select auth.uid())`. Ownership and role checks follow the patterns in the reference.
4. **Auth.** Follow `references/auth-nextjs.md`: cookie-based `@supabase/ssr` clients, session refresh in the version-correct interceptor, and authorisation inside every action and handler.
5. **Server Actions and Route Handlers.** Follow the API, input-validation and authentication sections of `security-rules.md`. Return a typed result (`{ ok: true, data }` or `{ ok: false, errors }`) and revalidate the affected paths or tags.
6. **Storage.** Use private buckets by default. Write policies on `storage.objects` scoped by bucket and owner path. Public buckets and signed URLs bypass policy checks, so use them only deliberately.
7. **Edge Functions** (only when needed: database webhooks, scheduled jobs, third-party callbacks better kept next to the database).
   - Keep `verify_jwt` on for user-facing functions.
   - Use the RLS-scoped client by default, and the admin client only for work that must cross policies.
   - Local secrets live in `supabase/functions/.env`, which must be git-ignored.
8. **Integrations.** One server-only module per provider. Make webhook handlers idempotent, so retries can't double-charge or double-book. Record the failure behaviour in `architecture.md`.
9. **Document** every action and endpoint in `docs/api/contracts.md` before frontend uses it.
10. **Verify** with the static review in `references/review-checklist.md`, plus lint, type-check and build.

## Migration testing status
The Supabase CLI and Docker are **not installed** in this environment. Until they are, migrations are verified by static review only, so say so in the report.

**Future enhancement:** run `supabase start`, then `supabase db reset` to apply all migrations and seed data. Add policy tests per role, and use `supabase db diff` to catch drift.

## Quality checks
- [ ] Every table in an exposed schema has RLS enabled, explicit grants and at least one policy, in the same migration that creates it.
- [ ] Every new action and endpoint meets `security-rules.md` (secrets, validation, authorisation).
- [ ] Every foreign key has an index and a deliberate `on delete`.
- [ ] Contracts match the code. `.env.example` lists every new variable name, with no values.
- [ ] The report states that migrations were statically reviewed, not executed.

## Reviewing (code-reviewer)
Use `references/review-checklist.md` for both code and migration SQL.

## Report (10 lines or fewer)
Tables and migrations added · policies per table · actions and endpoints · env names added · verification method · open risks.
