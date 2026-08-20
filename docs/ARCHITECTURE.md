# Architecture

## Current foundation

The application uses the Next.js App Router at the repository root. The present starter structure is intentionally left in place during Phase 0:

- `app/`: App Router routes, root layout, and global styles.
- `public/`: static public assets.
- `docs/`: project documentation and development context.
- Root configuration: Next.js, TypeScript, Tailwind/PostCSS, ESLint, and npm package metadata.

## Approved architectural direction

- Pages and layouts use Next.js App Router conventions.
- Server Components are the default. Client Components are limited to interaction and browser-only concerns.
- Next.js server-side capabilities and Route Handlers will contain approved application server behavior.
- Supabase is the approved platform for PostgreSQL, authentication, and storage. It is not a separate database from PostgreSQL.
- Route-specific code may be colocated in private folders such as `_components` and `_lib`; no folder taxonomy beyond the existing starter structure is established yet.

## Boundaries and constraints

- Do not copy, migrate, inspect for implementation reuse, or modify the existing public Collcat website.
- Do not introduce another database, ORM, CMS, API layer, hosting provider, or state-management framework without an approved requirement and a documented decision.
- Do not add an API route merely to proxy server component data access; choose server-side boundaries deliberately when requirements exist.
- Environment variables remain at the repository root; non-public values stay server-only.

## Future decisions

- TODO — To be decided during requirements/design phase: route map and route groups.
- TODO — To be decided during requirements/design phase: shared component, utility, and domain-module structure.
- TODO — To be decided during requirements/design phase: data-fetching, caching, revalidation, and error-handling strategy.
- TODO — To be decided during requirements/design phase: integration boundaries, observability, and production runtime.

## Phase 1 analysis impact

- The visible reference has a shared public shell, service listing/detail content, and contact lead capture. This supports evaluating reusable public layouts and a service-content model in the later technical-design phase.
- This analysis does **not** establish that the new site needs a CMS, database-backed content, a form-submission store, email delivery, an admin area, authentication, or any new route structure.
- No architecture changes are approved in Phase 1. Confirmed requirements must precede any component, route, Supabase, or server-boundary decisions.
