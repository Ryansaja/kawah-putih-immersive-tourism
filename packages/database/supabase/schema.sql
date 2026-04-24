create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  package_name text not null,
  full_name text not null,
  whatsapp text not null,
  travel_date date,
  pax int default 1,
  notes text,
  created_at timestamptz default now()
);
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  locale text default 'id',
  source text default 'landing-page',
  created_at timestamptz default now()
);
alter table public.bookings enable row level security;
alter table public.newsletter_subscribers enable row level security;
