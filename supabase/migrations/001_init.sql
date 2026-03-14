-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Businesses table
create table businesses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  type text not null check (type in ('digital_products', 'affiliate_site')),
  status text not null default 'building' check (status in ('building', 'live', 'failed')),
  progress_step int not null default 0,
  progress_total int not null default 5,
  site_url text,
  stripe_product_id text,
  stats jsonb not null default '{"revenue": 0, "visitors": 0, "sales": 0}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Jobs table (one row per agent step)
create table jobs (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid references businesses(id) on delete cascade not null,
  step text not null check (step in ('research', 'build', 'publish')),
  status text not null default 'pending' check (status in ('pending', 'running', 'done', 'failed')),
  output jsonb,
  error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS policies
alter table businesses enable row level security;
alter table jobs enable row level security;

create policy "Users can only see their own businesses"
  on businesses for all using (auth.uid() = user_id);

create policy "Users can see jobs for their businesses"
  on jobs for all using (
    exists (select 1 from businesses where businesses.id = jobs.business_id and businesses.user_id = auth.uid())
  );

-- Updated_at trigger
create or replace function update_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger businesses_updated_at before update on businesses for each row execute function update_updated_at();
create trigger jobs_updated_at before update on jobs for each row execute function update_updated_at();
