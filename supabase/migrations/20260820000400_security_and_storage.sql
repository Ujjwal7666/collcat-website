-- Phase 5 foundation: RLS and optional primary-image storage.

alter table public.services enable row level security;
alter table public.case_studies enable row level security;
alter table public.enquiries enable row level security;

grant select on table public.services, public.case_studies to anon, authenticated;
grant insert, update, delete on table public.services, public.case_studies to authenticated;
grant select, update on table public.enquiries to authenticated;

create policy "Published services are publicly readable"
on public.services
for select
to anon, authenticated
using (status = 'published' or (select private.is_admin()));

create policy "Administrators manage services"
on public.services
for all
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "Published case studies are publicly readable"
on public.case_studies
for select
to anon, authenticated
using (status = 'published' or (select private.is_admin()));

create policy "Administrators manage case studies"
on public.case_studies
for all
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "Administrators read enquiries"
on public.enquiries
for select
to authenticated
using ((select private.is_admin()));

create policy "Administrators update enquiries"
on public.enquiries
for update
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

insert into storage.buckets (id, name, public)
values ('content-media', 'content-media', false)
on conflict (id) do update set public = false;

create policy "Administrators manage Collcat content media"
on storage.objects
for all
to authenticated
using (bucket_id = 'content-media' and (select private.is_admin()))
with check (bucket_id = 'content-media' and (select private.is_admin()));
