-- Pizza Paradise Supabase Schema & RLS Policies

create table if not exists public.contact_messages (
  id text primary key,
  name text not null,
  email text not null,
  message text not null,
  date_label text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  customer_name text not null,
  phone text not null,
  address text not null,
  payment_method text not null default 'cod',
  items jsonb not null default '[]'::jsonb,
  total numeric(12, 2) not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.customer_signins (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  device text not null default 'Computer',
  signed_in_at timestamptz not null default now()
);

create table if not exists public.page_visits (
  id text primary key,
  page text not null,
  device text not null default 'Computer',
  visited_at text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id text primary key,
  author text not null,
  area text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  dish text not null,
  comment text not null,
  date_label text not null,
  image text,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
alter table public.orders enable row level security;
alter table public.customer_signins enable row level security;
alter table public.page_visits enable row level security;
alter table public.reviews enable row level security;

create policy "Allow public insert contact_messages" on public.contact_messages for insert with check (true);
create policy "Allow public select contact_messages" on public.contact_messages for select using (true);

create policy "Allow public insert orders" on public.orders for insert with check (true);
create policy "Allow public select orders" on public.orders for select using (true);

create policy "Allow public insert signins" on public.customer_signins for insert with check (true);
create policy "Allow public select signins" on public.customer_signins for select using (true);
create policy "Allow public delete signins" on public.customer_signins for delete using (true);

create policy "Allow public insert visits" on public.page_visits for insert with check (true);
create policy "Allow public select visits" on public.page_visits for select using (true);
create policy "Allow public delete visits" on public.page_visits for delete using (true);

create policy "Allow public insert reviews" on public.reviews for insert with check (true);
create policy "Allow public select reviews" on public.reviews for select using (true);
