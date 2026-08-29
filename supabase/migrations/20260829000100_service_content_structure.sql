-- Approved Service content structure: repeatable Approach/Offering items and
-- optional Client Commitment / Quality Assurance sections.

alter table public.services
rename column description to client_commitment;

alter table public.services
alter column client_commitment drop not null;

alter table public.services
drop constraint if exists services_description_check;

update public.services
set client_commitment = null
where btrim(coalesce(client_commitment, '')) = '';

alter table public.services
add column quality_assurance text,
add constraint services_client_commitment_check
  check (client_commitment is null or btrim(client_commitment) <> ''),
add constraint services_quality_assurance_check
  check (quality_assurance is null or btrim(quality_assurance) <> '');

create table public.service_approach_items (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  title text not null check (btrim(title) <> ''),
  description text not null check (btrim(description) <> ''),
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.service_offerings (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services (id) on delete cascade,
  title text not null check (btrim(title) <> ''),
  description text not null check (btrim(description) <> ''),
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index service_approach_items_service_order_idx
on public.service_approach_items (service_id, display_order asc, created_at asc);

create index service_offerings_service_order_idx
on public.service_offerings (service_id, display_order asc, created_at asc);

create trigger service_approach_items_set_updated_at
before update on public.service_approach_items
for each row execute function public.set_updated_at();

create trigger service_offerings_set_updated_at
before update on public.service_offerings
for each row execute function public.set_updated_at();

alter table public.service_approach_items enable row level security;
alter table public.service_offerings enable row level security;

grant select on table public.service_approach_items, public.service_offerings to anon, authenticated;
grant insert, update, delete on table public.service_approach_items, public.service_offerings to authenticated;

create policy "Published Service Approach items are publicly readable"
on public.service_approach_items
for select
to anon, authenticated
using (
  exists (
    select 1 from public.services
    where services.id = service_approach_items.service_id
      and (services.status = 'published' or (select private.is_admin()))
  )
);

create policy "Administrators manage Service Approach items"
on public.service_approach_items
for all
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "Published Service Offerings are publicly readable"
on public.service_offerings
for select
to anon, authenticated
using (
  exists (
    select 1 from public.services
    where services.id = service_offerings.service_id
      and (services.status = 'published' or (select private.is_admin()))
  )
);

create policy "Administrators manage Service Offerings"
on public.service_offerings
for all
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

-- Replace both repeatable collections in one transaction after server-side
-- validation. Security-invoker behavior keeps the table RLS policies active.
create function public.replace_service_items(
  target_service_id uuid,
  approach_items jsonb,
  offering_items jsonb
)
returns void
language plpgsql
set search_path = public, pg_temp
as $$
begin
  delete from public.service_approach_items where service_id = target_service_id;
  delete from public.service_offerings where service_id = target_service_id;

  insert into public.service_approach_items (service_id, title, description, display_order)
  select target_service_id, item.title, item.description, item.display_order
  from jsonb_to_recordset(approach_items) as item(title text, description text, display_order integer);

  insert into public.service_offerings (service_id, title, description, display_order)
  select target_service_id, item.title, item.description, item.display_order
  from jsonb_to_recordset(offering_items) as item(title text, description text, display_order integer);
end;
$$;

revoke all on function public.replace_service_items(uuid, jsonb, jsonb) from public;
grant execute on function public.replace_service_items(uuid, jsonb, jsonb) to authenticated;
