-- Pre-Phase-8 requirement addition: public Team / Partner profiles.

create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  title text not null check (btrim(title) <> ''),
  bio text,
  image_path text,
  linkedin_url text,
  email text,
  phone text,
  display_order integer not null default 0 check (display_order >= 0),
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint team_members_bio_check check (bio is null or btrim(bio) <> ''),
  constraint team_members_image_path_check check (
    image_path is null
    or image_path ~ '^team-members/[0-9a-f-]{36}/profile/[^/]+$'
  ),
  constraint team_members_linkedin_url_check check (
    linkedin_url is null or linkedin_url ~ '^https://([a-z0-9-]+\.)*linkedin\.com/'
  ),
  constraint team_members_email_check check (email is null or btrim(email) <> ''),
  constraint team_members_phone_check check (phone is null or btrim(phone) <> '')
);

create index team_members_published_listing_idx
on public.team_members (display_order asc, name asc)
where status = 'published';

create trigger team_members_set_updated_at
before update on public.team_members
for each row execute function public.set_updated_at();

alter table public.team_members enable row level security;

grant select on table public.team_members to anon, authenticated;
grant insert, update, delete on table public.team_members to authenticated;

create policy "Published team members are publicly readable"
on public.team_members
for select
to anon, authenticated
using (status = 'published' or (select private.is_admin()));

create policy "Administrators manage team members"
on public.team_members
for all
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));
