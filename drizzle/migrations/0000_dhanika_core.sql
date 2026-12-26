create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);
grant all on public.admin_emails to service_role;
alter table public.admin_emails enable row level security;
insert into public.admin_emails (email) values ('xyz@gmail.com');

create or replace function public.grant_admin_for_approved_email()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.email is not null and new.email_confirmed_at is not null
     and exists (select 1 from public.admin_emails where email = lower(new.email)) then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
  return new;
end;
$$;
revoke execute on function public.grant_admin_for_approved_email() from public, anon, authenticated;
create trigger on_auth_user_admin_grant
  after insert or update of email_confirmed_at, email on auth.users
  for each row execute function public.grant_admin_for_approved_email();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  mobile text not null check (char_length(mobile) between 7 and 20),
  service text not null check (char_length(service) between 1 and 60),
  city text not null check (char_length(city) between 1 and 80),
  message text not null default '' check (char_length(message) <= 1000),
  status text not null default 'new' check (status in ('new','contacted','in_progress','closed')),
  notes text not null default '' check (char_length(notes) <= 4000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index enquiries_created_at_idx on public.enquiries (created_at desc);
create index enquiries_status_idx on public.enquiries (status);
grant insert on public.enquiries to anon;
grant select, insert, update, delete on public.enquiries to authenticated;
grant all on public.enquiries to service_role;
alter table public.enquiries enable row level security;
create policy "Visitors can submit enquiries" on public.enquiries for insert to anon, authenticated with check (status = 'new' and notes = '');
create policy "Admins can read enquiries" on public.enquiries for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can update enquiries" on public.enquiries for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can delete enquiries" on public.enquiries for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create trigger enquiries_set_updated_at before update on public.enquiries for each row execute function public.set_updated_at();

create table public.branches (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  area text not null default '' check (char_length(area) <= 120),
  address text not null default '' check (char_length(address) <= 500),
  phone text not null default '' check (char_length(phone) <= 30),
  maps_url text not null default '' check (char_length(maps_url) <= 500),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.branches to anon;
grant select, insert, update, delete on public.branches to authenticated;
grant all on public.branches to service_role;
alter table public.branches enable row level security;
create policy "Public can read active branches" on public.branches for select to anon using (is_active);
create policy "Signed-in can read active, admins all" on public.branches for select to authenticated using (is_active or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can add branches" on public.branches for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can update branches" on public.branches for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can delete branches" on public.branches for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create trigger branches_set_updated_at before update on public.branches for each row execute function public.set_updated_at();

insert into public.branches (name, area, address, sort_order) values
  ('Branch 1 (placeholder)', 'Bengaluru — area to be confirmed', 'Address to be added', 1),
  ('Branch 2 (placeholder)', 'Bengaluru — area to be confirmed', 'Address to be added', 2),
  ('Branch 3 (placeholder)', 'Bengaluru — area to be confirmed', 'Address to be added', 3),
  ('Branch 4 (placeholder)', 'Bengaluru — area to be confirmed', 'Address to be added', 4);

create table public.site_settings (
  id boolean primary key default true check (id),
  gold_rate_24k numeric(12,2) check (gold_rate_24k is null or gold_rate_24k > 0),
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon;
grant select, update on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "Anyone can read settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Admins can update settings" on public.site_settings for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create trigger site_settings_set_updated_at before update on public.site_settings for each row execute function public.set_updated_at();
insert into public.site_settings (id, gold_rate_24k) values (true, null);