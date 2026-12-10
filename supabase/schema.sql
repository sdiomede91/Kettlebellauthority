-- Kettlebell Authority: database schema (Supabase / Postgres)
-- Run in the Supabase SQL editor. Phase 1 uses only `subscribers` and `submissions`;
-- the directory tables are ready for moving listings out of lib/data.

create extension if not exists postgis;

-- ---------- Phase 1: inbound ----------
create table if not exists subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  source text,
  created_at timestamptz not null default now()
);

create table if not exists submissions (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('listing', 'event')),
  name text not null,
  type text not null,
  city text,
  state char(2),
  event_date date,
  website text,
  styles text[] not null default '{}',
  certifications text[] not null default '{}',
  description text,
  contact_name text not null,
  contact_email text not null,
  claim_slug text,
  plan_interest text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Only the server (service role key) writes to these. No public access.
alter table subscribers enable row level security;
alter table submissions enable row level security;

-- ---------- Phase 2: directory ----------
create table if not exists cities (
  id bigint generated always as identity primary key,
  slug text not null,
  name text not null,
  state char(2) not null,
  geo geography(point),
  unique (state, slug)
);

create table if not exists listings (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  type text not null check (type in ('gym', 'coach', 'club', 'online')),
  tier text not null default 'basic' check (tier in ('basic', 'pro', 'featured')),
  verified boolean not null default false,
  tagline text,
  description text,
  city_id bigint references cities(id),
  neighborhood text,
  address text,
  geo geography(point),
  online boolean not null default false,
  in_person boolean not null default true,
  styles text[] not null default '{}',
  specialties text[] not null default '{}',
  drop_in_price numeric(6,2),
  website text,
  instagram text,
  phone text,
  claimed_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists listings_geo_idx on listings using gist (geo);
create index if not exists listings_city_idx on listings (city_id);

create table if not exists certifications (
  code text primary key,
  name text not null,
  body text not null
);

create table if not exists listing_certifications (
  listing_id bigint references listings(id) on delete cascade,
  cert_code text references certifications(code),
  proof_url text,
  verified boolean not null default false,
  primary key (listing_id, cert_code)
);

create table if not exists leads (
  id bigint generated always as identity primary key,
  listing_id bigint references listings(id) on delete cascade,
  kind text not null check (kind in ('view', 'click_book', 'click_web', 'message')),
  created_at timestamptz not null default now()
);

create table if not exists events (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  kind text not null check (kind in ('competition', 'certification', 'workshop')),
  starts_on date not null,
  city text,
  state char(2),
  organizer text,
  url text,
  boosted boolean not null default false
);

create table if not exists subscriptions (
  listing_id bigint primary key references listings(id) on delete cascade,
  stripe_customer_id text,
  plan text,
  status text,
  current_period_end timestamptz
);

alter table listings enable row level security;
create policy "Listings are public" on listings for select using (true);
alter table events enable row level security;
create policy "Events are public" on events for select using (true);
alter table cities enable row level security;
create policy "Cities are public" on cities for select using (true);
alter table certifications enable row level security;
create policy "Certifications are public" on certifications for select using (true);
alter table listing_certifications enable row level security;
create policy "Listing certifications are public" on listing_certifications for select using (true);
alter table leads enable row level security;
alter table subscriptions enable row level security;
