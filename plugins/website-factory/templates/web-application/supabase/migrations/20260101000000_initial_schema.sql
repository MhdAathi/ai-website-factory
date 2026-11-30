-- Initial schema: user profiles with a role, and an example owner-scoped table (notes).
-- REVIEWED BUT NOT YET EXECUTED against a database. Run it first on a local or disposable
-- Supabase project, then check the verification queries at the bottom, before any real project.
-- Every table: RLS on, default grants revoked, only the grants each role needs.

-- Profiles: one row per user. The role lives here, in a table users cannot write.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

create policy "users read own profile" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);
-- No insert, update or delete policy for users: roles change only through the dashboard,
-- a migration, or a server-only module that uses the secret key.

-- Create the profile when a user signs up. SECURITY DEFINER with an empty search_path.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Notes: the worked example of owner-scoped data. Copy this pattern for real tables.
create table public.notes (
  id bigint generated always as identity primary key,
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  body text not null default '' check (char_length(body) <= 2000),
  created_at timestamptz not null default now()
);

create index notes_owner_id_created_at_idx on public.notes (owner_id, created_at desc);

alter table public.notes enable row level security;
revoke all on table public.notes from anon, authenticated;
grant select, insert, delete on table public.notes to authenticated;

create policy "owners read own notes" on public.notes
  for select to authenticated
  using ((select auth.uid()) = owner_id);

create policy "owners create own notes" on public.notes
  for insert to authenticated
  with check ((select auth.uid()) = owner_id);

create policy "owners delete own notes" on public.notes
  for delete to authenticated
  using ((select auth.uid()) = owner_id);

-- Verify after running (read-only). Every table must show rowsecurity = true and a policy:
--   select tablename, rowsecurity from pg_tables where schemaname = 'public';
--   select tablename, policyname, roles, cmd from pg_policies where schemaname = 'public';
