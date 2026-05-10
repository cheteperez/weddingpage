-- Tabla principal de bodas
create table public.weddings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  slug text unique not null,
  bride_name text not null,
  groom_name text not null,
  wedding_date date,
  venue_name text,
  venue_address text,
  venue_lat double precision,
  venue_lng double precision,
  church_name text,
  church_address text,
  church_lat double precision,
  church_lng double precision,
  bank_account text,
  bank_holder text,
  custom_message text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Solo el dueño puede leer/escribir su boda
alter table public.weddings enable row level security;

create policy "Owner full access"
  on public.weddings
  for all
  using (auth.uid() = user_id);

-- Cualquiera puede leer una boda por su slug (página pública)
create policy "Public read by slug"
  on public.weddings
  for select
  using (true);
