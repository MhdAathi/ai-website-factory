# Backend review checklist

For backend-developer (self-check) and code-reviewer. Cite `file:line`, give severity and owner. `security-rules.md` is the standard for anything security-related.

## Migration SQL (static review)
- [ ] Every new table in an exposed schema: `enable row level security`, `revoke` of the default grants, explicit `grant`, and policies for each operation the app uses, all in the same migration. **Blocking** if missing.
- [ ] Policies use `(select auth.uid())`. `update` policies have both `using` and `with check`. No policy is `using (true)` on private data.
- [ ] Role checks read a table users can't write, through a `security definer` function with `set search_path = ''`.
- [ ] Foreign keys have a deliberate `on delete` and an index. Columns that policies filter on are indexed.
- [ ] Constraints (`not null`, `check`, `unique`) express the business rules.
- [ ] Destructive statements (`drop`, `truncate`, type changes, removed columns) are flagged for approval, with a data plan: backfill, then switch, then remove. **Blocking** without approval.
- [ ] New `not null` columns on existing tables have a default or a backfill.
- [ ] `seed.sql` contains no real personal data.

## Server code
- [ ] Meets the API, input-validation, authentication and secrets sections of `security-rules.md`. Violations are **blocking**. Look first for authorisation based on `getSession()` and for any secret reachable from client code.
- [ ] The admin or secret-key client lives only in a `server-only` module and is used only where crossing RLS is intended.
- [ ] Queries also filter by owner or tenant, so RLS is not the only guard.
- [ ] Webhook handlers are idempotent. Retries can't double-charge or double-book.
- [ ] Actions return typed results, and the interceptor file matches the Next.js version and only refreshes sessions and redirects.

## Contracts and configuration
- [ ] `docs/api/contracts.md` matches each action's input, output, auth and errors.
- [ ] `supabase/functions/.env` is git-ignored, and new variable names appear in `.env.example`.
- [ ] Storage buckets are private unless the brief says public, and policies are scoped to bucket and owner.

## Report line
State: "Migrations statically reviewed, not executed (Supabase CLI not installed)" until local testing exists.
