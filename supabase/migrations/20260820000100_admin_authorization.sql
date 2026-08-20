-- Phase 5 foundation: administrator membership and shared content state.
-- This migration is intentionally not executed by the application.

create schema if not exists private;
revoke all on schema private from public;

create extension if not exists pgcrypto with schema extensions;

create type public.content_status as enum ('draft', 'published', 'archived');

create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
grant select on table public.admin_users to authenticated;

-- This function is deliberately in a non-exposed schema. It is used only by
-- RLS policies and does not place authorization data in user-editable metadata.
create function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth, pg_temp
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

create policy "Users can read their own administrator membership"
on public.admin_users
for select
to authenticated
using ((select auth.uid()) = user_id);
