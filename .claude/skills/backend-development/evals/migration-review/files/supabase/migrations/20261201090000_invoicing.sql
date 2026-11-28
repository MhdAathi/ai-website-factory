-- Invoicing module for Harbourside Physio

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'client'
);
alter table public.profiles enable row level security;
create policy "own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "update own profile" on public.profiles
  for update to authenticated using ((select auth.uid()) = id);

create table public.invoices (
  id bigint generated always as identity primary key,
  client_id uuid not null references public.profiles (id),
  amount_pence integer not null,
  notes text,
  status text not null default 'draft',
  created_at timestamptz default now()
);
alter table public.invoices enable row level security;
create policy "clients read own invoices" on public.invoices
  for select to authenticated using (auth.uid() = client_id);
create policy "staff manage invoices" on public.invoices
  for all to authenticated
  using ((select role from public.profiles where id = (select auth.uid())) in ('staff', 'admin'));

create table public.invoice_notes (
  id bigint generated always as identity primary key,
  invoice_id bigint not null references public.invoices (id) on delete cascade,
  body text not null
);
alter table public.invoice_notes enable row level security;
create policy "notes readable" on public.invoice_notes for select using (true);

create function public.is_staff() returns boolean
language sql security definer as $$
  select exists (select 1 from public.profiles
                 where id = (select auth.uid()) and role in ('staff', 'admin'));
$$;

alter table public.invoices drop column notes;

create policy "invoice files" on storage.objects
  for select to authenticated using (name like (select auth.uid())::text || '/%');
