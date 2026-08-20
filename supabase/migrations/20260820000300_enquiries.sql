-- Phase 5 foundation: private enquiry review records.
-- Privacy, consent, retention, deletion, and spam controls remain intentionally
-- outside this migration until their business/legal decisions are approved.

create type public.enquiry_status as enum ('new', 'in_review', 'closed');

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (btrim(name) <> ''),
  email text not null check (btrim(email) <> ''),
  organisation text,
  telephone text,
  message text not null check (btrim(message) <> ''),
  status public.enquiry_status not null default 'new',
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  closed_at timestamptz,
  constraint enquiries_closed_at_check
    check (status <> 'closed' or closed_at is not null)
);

create index enquiries_status_submitted_at_idx
on public.enquiries (status, submitted_at desc);

create trigger enquiries_set_updated_at
before update on public.enquiries
for each row execute function public.set_updated_at();
