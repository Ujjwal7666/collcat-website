-- Permit only the server-only service-role boundary to create validated public
-- enquiries. This does not grant anonymous access or enquiry reads.

grant insert (
  first_name,
  last_name,
  email,
  title,
  company,
  business_phone,
  questions_comments,
  country
) on table public.enquiries to service_role;
