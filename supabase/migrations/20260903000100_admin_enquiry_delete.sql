-- Client-confirmed CMS CRUD correction: Administrators may permanently delete enquiries.

grant delete on table public.enquiries to authenticated;

create policy "Administrators delete enquiries"
on public.enquiries
for delete
to authenticated
using ((select private.is_admin()));
