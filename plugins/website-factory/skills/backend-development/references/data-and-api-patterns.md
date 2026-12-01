# Data and API patterns

Applies on top of `schema-and-rls.md` and `.claude/rules/security-rules.md`. **Mandatory** items apply to every project with a database. **Typical** items apply when the feature exists.

## Schema and integrity (mandatory)
- Every table has a primary key, `created_at`, and `updated_at` where rows change. Use `timestamptz`, store time in UTC, and convert to a time zone only for display.
- Store money as integer minor units with a currency code. Never floats.
- Express rules as constraints: `not null`, `unique`, `check`, foreign keys with a deliberate `on delete`. App code is a second line of defence, not the first.
- Index every foreign key and every column used in a `where`, `order by` or join. Check with `explain` on the real query before release. Remove indexes nothing uses.
- Use a transaction, or one database function, for any change that touches more than one row or table (booking plus payment record, order plus stock). A double-booking or oversell is prevented by a constraint or lock, not by checking first.

## Queries (mandatory)
- No N+1: fetch related rows with one joined query or one `in (...)` query, never inside a loop.
- Select named columns only. Never `select *` into a response.
- Every list endpoint paginates on the server (cursor or limit and offset, maximum page size enforced), and sorts and filters only on an allowlist of columns. Reject anything else.
- Return a stable, typed shape: `{ data, nextCursor }` or `{ data, total, page }`, with correct status codes.

## Caching (typical)
- Cache reads that are the same for everyone (public content) with `revalidate` tags and invalidate on write. Never cache per-user data in a shared cache. State each cache and its invalidation in `docs/api/contracts.md`.

## Admin and audit (typical, mandatory for admin dashboards and SaaS)
- Write an audit log for sensitive actions (role change, delete, export, payment or refund, login on admin): who, what, when, target id. Never log secrets or personal content.
- Exports are authorised on the server, limited to what the role may see, and rate limited.
- Destructive actions are confirmed in the UI, and the server checks the role again. Prefer soft delete where the data may need to come back.

## Retention, deletion and migrations (mandatory)
- Record in `architecture.md` how long each kind of personal data is kept, and how a person's data is deleted or exported on request.
- One reviewed migration per change, tested on a disposable copy, with a forward-fix plan. Large data moves (from an old site) get a dry run, a row-count check and a rollback plan.
- Backups: confirm the plan's backups, and **restore one into a throwaway project before launch**. A backup that was never restored is not a backup.

## Search (typical)
- Start with Postgres full-text search (`tsvector` plus a GIN index) or `ilike` on a small table. Add an external search service only when the volume or the brief requires it.

## Webhooks and integrations (mandatory when present)
- Verify the signature, process idempotently, answer fast, and queue slow work. Each integration has a timeout, a retry limit and a defined failure behaviour, so a provider outage does not lose the user's input.

## AI features (only when the brief asks)
- Calls go through a server-only module. The key never reaches the browser.
- Treat prompts and model output as untrusted input: validate with a schema, escape before rendering, never run model output as code, SQL or a shell command.
- Give the model only the data this user may see. Never put other users' data, secrets or system prompts in its context.
- Rate limit and set a spend limit per user. Log metadata, not content with personal data.
- A human reviews any output that reaches customers, changes data, sends money or makes a decision about a person. Say so in the UI.
