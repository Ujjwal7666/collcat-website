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

- TODO — To be decided during requirements/design phase: Next.js route-group implementation and private supporting-folder layout for the confirmed route map.
- TODO — To be decided during requirements/design phase: shared component, utility, and domain-module structure.
- TODO — To be decided during requirements/design phase: data-fetching, caching, revalidation, and error-handling strategy.
- TODO — To be decided during requirements/design phase: integration boundaries, observability, and production runtime.

## Phase 1 analysis impact

- The visible reference has a shared public shell, service listing/detail content, and contact lead capture. This supports evaluating reusable public layouts and a service-content model in the later technical-design phase.

## Phase 2A requirements impact

- A protected admin dashboard is required for services, projects/case studies, and enquiries. Future public route requirements include service and project detail routes with SEO-friendly slugs; future admin routes include `/admin`, `/admin/services`, `/admin/projects`, and `/admin/enquiries`.
- Dynamic services, projects/case studies, and enquiries require Supabase-backed content. Supabase Auth must be evaluated for protected administrative access.
- This does not yet determine folder structure, route-group implementation, server/client boundaries, API/Route Handler shape, Supabase client configuration, schema, policies, media storage, or exact roles. Those remain Phase 3 technical-design decisions.

## Phase 2B information-architecture impact

- **CONFIRMED public route map:** `/`, `/about`, `/services`, `/services/[slug]`, `/projects`, `/projects/[slug]`, and `/contact`.
- **CONFIRMED admin route map:** `/admin`, `/admin/services`, `/admin/projects`, and `/admin/enquiries`. The admin area is protected and separate from public content navigation.
- **CONFIRMED route behavior:** Public detail routes resolve published content only and return not-found for absent/unpublished slugs. Public listings and admin lists need explicit empty states.
- **PROPOSED route behavior:** Admin create/edit detail views will be nested below their respective confirmed section when implementation is designed; no route naming convention is selected yet.
- **TO BE CONFIRMED:** Authentication entry route, admin role model, nested create/edit URLs, redirect policy for changed slugs, filtering/pagination URLs, and the exact caching/data-fetching design.

## Phase 2D/2E planning impact

- **CONFIRMED:** Public and protected admin experiences use separate shared layouts. Reusable public content modules cover services, case studies, conversion, media, feedback, and empty states; admin modules cover content lists/editing and enquiry review.
- **CONFIRMED:** Future Next.js implementation defaults to Server Components. Client Components are limited to focused browser interactions such as navigation disclosure, contact-form feedback, and approved admin form controls.
- **CONFIRMED:** Public detail routes need not-found handling; public/admin listings need honest empty states; contact/admin actions need actionable validation and error feedback.
- **TO BE CONFIRMED:** Actual folder conventions, nested admin create/edit paths, server action/Route Handler design, Supabase client boundary, data-loading/revalidation approach, and auth redirect flow.

## Phase 2 final approval impact

- **CONFIRMED:** The Phase 2 route, layout, rendering-boundary, state-handling, and design-system decisions are the implementation baseline.
- **CONFIRMED:** Phase 3 may add Supabase/PostgreSQL, Supabase Auth, Supabase Storage, and Next.js server-side behavior only to implement the locked dynamic Services, Case Studies, Enquiries, media, and protected admin requirements.
- **TO BE CONFIRMED:** Exact schema/fields, policy model, auth entry/session flow, nested admin edit paths, media workflow, and form transport are technical decision gates—not permission to alter the Phase 2 product scope.

## Phase 3A + 3B implementation baseline

- **CONFIRMED:** The root layout supplies global document metadata and styles. The public route group supplies the shared public header, main landmark, and footer; `app/admin/layout.tsx` supplies a separate admin shell.
- **CONFIRMED:** Reusable presentational components live in `app/_components`. They are Server Component compatible by default; `PublicHeader` is the only current Client Component because it owns the accessible mobile-navigation disclosure state.
- **CONFIRMED:** This baseline contains no Supabase integration, API routes, authentication, authorization, storage, enquiry transport, or production data model. Page-specific route composition remains Phase 3C + 3D work.
