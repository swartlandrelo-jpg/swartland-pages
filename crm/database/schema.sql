-- Swartland Relocations CRM: database schema with role-based security (Supabase / PostgreSQL)
-- Roles: sales, bookings, accounting, admin.
-- Sales agents can see the COST of each job but never WHO the subcontractor is.

create type app_role as enum ('sales','bookings','accounting','admin');
create type job_stage as enum ('new_lead','quote_sent','reserved','confirmed','scheduled','in_transit','delivered','closed');
create type pay_kind as enum ('reservation','balance');
create type pay_status as enum ('pending','due','paid');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  role app_role not null,
  timezone text not null default 'Africa/Johannesburg',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create function auth_role() returns app_role
language sql stable security definer set search_path = public as
$$ select role from profiles where id = auth.uid() and active $$;

create table clients (
  id uuid primary key default gen_random_uuid(),
  first_name text not null, surname text not null,
  email text not null, mobile text not null,
  privacy_accepted_at timestamptz, privacy_version text,
  created_at timestamptz not null default now()
);

create table jobs (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  client_id uuid not null references clients,
  from_address text, to_address text, distance_km int,
  extra_stops jsonb not null default '[]',
  move_date date, move_date_to date,
  stage job_stage not null default 'new_lead',
  quote_version int not null default 1,
  quote_sent_at timestamptz,
  discount_pct numeric not null default 6,
  property_notes text, truck_access text, internal_notes text,
  booking_confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

create table job_items (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references jobs on delete cascade,
  room text, name text not null, quantity int not null default 1,
  wrap boolean default false, crate boolean default false, dismantle boolean default false,
  declared_value numeric
);

create table quote_lines (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references jobs on delete cascade,
  version int not null, label text not null, amount numeric not null
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references jobs on delete cascade,
  kind pay_kind not null, amount numeric not null,
  status pay_status not null default 'pending', received_at timestamptz
);

-- Subcontractors and what we pay them. Sales has NO access to these two tables.
create table subcontractors (
  id uuid primary key default gen_random_uuid(),
  company text not null, contact_name text, phone text, areas text, rating numeric
);
create table job_costs (
  job_id uuid primary key references jobs on delete cascade,
  subcontractor_id uuid references subcontractors,
  cost_amount numeric not null default 0,
  paid boolean not null default false, paid_at timestamptz
);

create table audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid, user_name text, action text not null, job_id uuid
);

-- What sales may see about cost: the amount only, never the subcontractor.
create view sales_job_costs with (security_invoker = false) as
  select job_id, cost_amount from job_costs
  where auth_role() in ('sales','admin');
revoke all on sales_job_costs from anon;
grant select on sales_job_costs to authenticated;

-- Row level security
alter table profiles enable row level security;
alter table clients enable row level security;
alter table jobs enable row level security;
alter table job_items enable row level security;
alter table quote_lines enable row level security;
alter table payments enable row level security;
alter table subcontractors enable row level security;
alter table job_costs enable row level security;
alter table audit_log enable row level security;

create policy own_profile on profiles for select using (id = auth.uid() or auth_role() = 'admin');
create policy admin_profiles on profiles for all using (auth_role() = 'admin');

-- Client, job, items: every internal role can read. Sales and admin edit quotes and move details.
create policy read_clients on clients for select using (auth_role() is not null);
create policy edit_clients on clients for update using (auth_role() in ('sales','admin'));
create policy read_jobs on jobs for select using (auth_role() is not null);
create policy edit_jobs_sales on jobs for update using (auth_role() in ('sales','bookings','admin'));
create policy read_items on job_items for select using (auth_role() is not null);
create policy edit_items on job_items for all using (auth_role() in ('sales','admin'));
create policy read_lines on quote_lines for select using (auth_role() is not null);
create policy edit_lines on quote_lines for all using (auth_role() in ('sales','admin'));

-- Payments: everyone can read the status, only accounting and admin change them.
create policy read_pay on payments for select using (auth_role() is not null);
create policy edit_pay on payments for all using (auth_role() in ('accounting','admin'));

-- Subcontractors and costs: never visible to sales.
create policy subs_read on subcontractors for select using (auth_role() in ('bookings','accounting','admin'));
create policy subs_write on subcontractors for all using (auth_role() in ('bookings','admin'));
create policy costs_read on job_costs for select using (auth_role() in ('bookings','accounting','admin'));
create policy costs_write on job_costs for all using (auth_role() in ('bookings','admin'));

create policy audit_read on audit_log for select using (auth_role() = 'admin');
create policy audit_insert on audit_log for insert with check (auth_role() is not null);

-- Extra protection: sales agents may not move a job past the reservation stage.
create function guard_stage() returns trigger language plpgsql as $$
begin
  if auth_role() = 'sales' and new.stage > 'quote_sent' and new.stage is distinct from old.stage then
    raise exception 'Sales cannot change a job beyond quote_sent';
  end if;
  return new;
end $$;
create trigger jobs_guard before update on jobs for each row execute function guard_stage();

-- New leads arrive from the public online quote through a server function (service role),
-- which inserts clients, jobs, job_items, quote_lines and a reservation payment row.
