# Schema design and Row Level Security

Based on the official Supabase docs (Apache-2.0): tables, cascade deletes, indexes, RLS and RLS performance.

## Tables
```sql
create table public.bookings (
  id bigint generated always as identity primary key,
  patient_id uuid not null references auth.users (id) on delete cascade,
  practitioner_id bigint not null references public.practitioners (id) on delete restrict,
  starts_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz not null default now()
);
create index on public.bookings (patient_id);
create index on public.bookings (practitioner_id, starts_at);
```
- Use `bigint ... identity` keys for internal tables and `uuid` where the ID is exposed or comes from `auth.users`.
- Enforce rules in the database: `not null`, `unique`, `check`, and foreign keys. App-only rules drift.
- Choose `on delete` deliberately:
  - `cascade` for owned children
  - `restrict` (or `no action`, which can be deferred) for referenced records
  - `set null` for optional links
- Index every foreign key and every column that policies or common filters use. Verify with `explain`.
- Put profile data in `public.profiles` keyed to `auth.users (id)`. Never edit `auth.*` tables directly.

## Protect every table in the same migration
```sql
alter table public.bookings enable row level security;
revoke all on table public.bookings from anon, authenticated;
grant select, insert, update on table public.bookings to authenticated;
```
A table in `public` is reachable through the Data API. Policies don't remove the default grants, so revoke them explicitly, then grant exactly what each role needs.

## Policy patterns
```sql
-- Owner reads and changes own rows
create policy "patients read own bookings" on public.bookings
  for select to authenticated using ((select auth.uid()) = patient_id);
create policy "patients create own bookings" on public.bookings
  for insert to authenticated with check ((select auth.uid()) = patient_id);
create policy "patients update own pending bookings" on public.bookings
  for update to authenticated
  using ((select auth.uid()) = patient_id and status = 'pending')
  with check ((select auth.uid()) = patient_id and status in ('pending','cancelled'));
```
- Write one policy per operation and role. `update` needs both `using` (which rows) and `with check` (what they may become).
- Wrap `auth.uid()` as `(select auth.uid())` so it is evaluated once per query, not once per row.
- **Roles (staff, admin):** keep the role in a table the user can't write (for example `public.user_roles`), and check it through a `security definer` function in a non-exposed schema with `set search_path = ''`. That avoids recursive policies and keeps users from granting themselves a role.
- **Public read data** (published services): `for select to anon, authenticated using (published)`.
- Keep the filter in the client query as well (`.eq('patient_id', userId)`). Policies are a safety net, and a filter helps the planner.

## Verify (read-only queries)
```sql
select tablename, rowsecurity from pg_tables where schemaname = 'public';
select tablename, policyname, roles, cmd from pg_policies where schemaname = 'public';
```
Every table should show `rowsecurity = true` and at least one policy. A request failing with `42501` means a missing grant; fix the grant before you touch the policy.

## Storage
Policies on `storage.objects` control upload, download, list, move, copy, update, delete and signed URLs. Scope them by `bucket_id` and the owner's folder, for example `(storage.foldername(name))[1] = (select auth.uid())::text`.
