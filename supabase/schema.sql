create table admins (user_id uuid primary key references auth.users on delete cascade);
alter table admins enable row level security;
create function is_admin() returns boolean language sql security definer set search_path = public
as $$ select exists(select 1 from admins where user_id = auth.uid()) $$;
create table content (id text primary key check (id in ('draft','published')), data jsonb not null);
alter table content enable row level security;
create policy "public reads published" on content for select using (id = 'published');
create policy "admin content" on content for all using (is_admin()) with check (is_admin());
create table inquiries (id bigint generated always as identity primary key, created_at timestamptz default now(),
  name text not null check (length(name) <= 100), email text not null check (length(email) <= 200),
  service text check (length(service) <= 100), budget text check (length(budget) <= 100), message text not null check (length(message) <= 5000));
alter table inquiries enable row level security;
create policy "anyone sends" on inquiries for insert with check (true);
create policy "admin reads" on inquiries for select using (is_admin());
insert into storage.buckets (id, name, public) values ('media','media',true);
create policy "admin uploads" on storage.objects for insert with check (bucket_id = 'media' and is_admin());
