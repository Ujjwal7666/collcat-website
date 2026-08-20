-- Phase 5 foundation: separate Service and Case Study content entities.

create table public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null check (btrim(title) <> ''),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (btrim(summary) <> ''),
  description text not null check (btrim(description) <> ''),
  status public.content_status not null default 'draft',
  sort_order integer not null default 0 check (sort_order >= 0),
  is_featured boolean not null default false,
  primary_image_path text,
  primary_image_alt text,
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint services_primary_image_alt_check
    check (primary_image_path is null or btrim(coalesce(primary_image_alt, '')) <> ''),
  constraint services_published_at_check
    check (status <> 'published' or published_at is not null)
);

create table public.case_studies (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references public.services (id) on delete set null,
  title text not null check (btrim(title) <> ''),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (btrim(summary) <> ''),
  story text not null check (btrim(story) <> ''),
  challenge text,
  approach text,
  outcome text,
  client_name text,
  client_context text,
  project_year integer check (project_year is null or project_year between 1900 and 2100),
  status public.content_status not null default 'draft',
  sort_order integer not null default 0 check (sort_order >= 0),
  is_featured boolean not null default false,
  primary_image_path text,
  primary_image_alt text,
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint case_studies_primary_image_alt_check
    check (primary_image_path is null or btrim(coalesce(primary_image_alt, '')) <> ''),
  constraint case_studies_published_at_check
    check (status <> 'published' or published_at is not null)
);

create index services_published_listing_idx
on public.services (sort_order asc, title asc)
where status = 'published';

create index services_published_featured_idx
on public.services (sort_order asc, title asc)
where status = 'published' and is_featured = true;

create index case_studies_service_id_idx
on public.case_studies (service_id);

create index case_studies_published_listing_idx
on public.case_studies (sort_order asc, title asc)
where status = 'published';

create index case_studies_published_featured_idx
on public.case_studies (sort_order asc, title asc)
where status = 'published' and is_featured = true;

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger services_set_updated_at
before update on public.services
for each row execute function public.set_updated_at();

create trigger case_studies_set_updated_at
before update on public.case_studies
for each row execute function public.set_updated_at();
