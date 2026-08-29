-- Client-approved Contact fields and database-driven Home Clients collection.

alter table public.enquiries rename column name to first_name;
alter table public.enquiries rename column organisation to company;
alter table public.enquiries rename column telephone to business_phone;
alter table public.enquiries rename column message to questions_comments;

alter table public.enquiries
drop constraint if exists enquiries_name_check,
drop constraint if exists enquiries_message_check;

alter table public.enquiries
add column last_name text,
add column title text,
add column country text;

update public.enquiries
set
  last_name = 'Not captured (legacy)',
  title = 'Not captured (legacy)',
  company = coalesce(nullif(btrim(company), ''), 'Not captured (legacy)'),
  business_phone = nullif(btrim(business_phone), ''),
  questions_comments = nullif(btrim(questions_comments), '');

alter table public.enquiries
alter column last_name set not null,
alter column title set not null,
alter column company set not null,
alter column questions_comments drop not null,
add constraint enquiries_first_name_check check (btrim(first_name) <> '' and char_length(first_name) <= 100),
add constraint enquiries_last_name_check check (btrim(last_name) <> '' and char_length(last_name) <= 100),
add constraint enquiries_email_length_check check (btrim(email) <> '' and char_length(email) <= 254),
add constraint enquiries_title_check check (btrim(title) <> '' and char_length(title) <= 150),
add constraint enquiries_company_check check (btrim(company) <> '' and char_length(company) <= 200),
add constraint enquiries_business_phone_check check (business_phone is null or (btrim(business_phone) <> '' and char_length(business_phone) <= 30)),
add constraint enquiries_questions_comments_check check (questions_comments is null or (btrim(questions_comments) <> '' and char_length(questions_comments) <= 5000)),
add constraint enquiries_country_check check (country is null or (btrim(country) <> '' and char_length(country) <= 100));

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> '' and char_length(name) <= 200),
  logo_path text,
  display_order integer not null default 0 check (display_order >= 0),
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clients_logo_path_check check (
    logo_path is null
    or logo_path ~ '^clients/[0-9a-f-]{36}/logo/[^/]+$'
  ),
  constraint clients_published_logo_check check (status <> 'published' or logo_path is not null)
);

create index clients_published_listing_idx
on public.clients (display_order asc, name asc)
where status = 'published';

create trigger clients_set_updated_at
before update on public.clients
for each row execute function public.set_updated_at();

alter table public.clients enable row level security;

grant select on table public.clients to anon, authenticated;
grant insert, update, delete on table public.clients to authenticated;

create policy "Published clients are publicly readable"
on public.clients
for select
to anon, authenticated
using (status = 'published' or (select private.is_admin()));

create policy "Administrators manage clients"
on public.clients
for all
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));
