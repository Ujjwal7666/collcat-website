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
- This does not authorize Supabase implementation. Phase 4 defines the MVP entity, access, RLS, Storage, and server-boundary architecture; actual clients, Route Handlers/Server Actions, migrations, and policies wait for the gated implementation phase.

## Phase 2B information-architecture impact

- **CONFIRMED public route map:** `/`, `/about`, `/services`, `/services/[slug]`, `/projects`, `/projects/[slug]`, `/team`, and `/contact`.
- **CONFIRMED admin route map:** `/admin`, `/admin/services`, `/admin/projects`, `/admin/team`, and `/admin/enquiries`. The admin area is protected and separate from public content navigation.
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
- **SUPERSEDED BY PHASE 4:** The entity, policy, session, media, and form-transport architecture is now recorded in `docs/DATABASE.md`. Exact admin edit paths and the outstanding legal/privacy, spam, media-limit, and provisioning decisions remain technical gates—not permission to alter the Phase 2 product scope.

## Phase 3A + 3B implementation baseline

- **CONFIRMED:** The root layout supplies global document metadata and styles. The public route group supplies the shared public header, main landmark, and footer; `app/admin/layout.tsx` supplies a separate admin shell.
- **CONFIRMED:** Reusable presentational components live in `app/_components`. They are Server Component compatible by default; `PublicHeader` is the only current Client Component because it owns the accessible mobile-navigation disclosure state.
- **CONFIRMED:** This baseline contains no Supabase integration, API routes, authentication, authorization, storage, enquiry transport, or production data model. Page-specific route composition remains Phase 3C + 3D work.

## Phase 3E decision-gate impact

- **CONFIRMED:** Phase 4 must keep Services, Case Studies, Enquiries, administrator authorization, and optional primary media as distinct technical concerns. Services and Case Studies are separate entities; the Case Study side owns the optional single primary-Service relationship.
- **CONFIRMED:** The future admin boundary requires both an authenticated Supabase Auth session and server-side Administrator authorization. Public routes must continue to receive only published content; Enquiries remain private.
- **PROPOSED:** `/admin/login` is a non-navigational authentication entry. It is not a new public or admin content area.
- **CONFIRMED:** Future media architecture targets one optional primary image per Service or Case Study through Supabase Storage, with descriptive alt text and publication-rights confirmation.
- **TO BE CONFIRMED before dependent implementation:** retention/deletion/consent and spam requirements for persistent enquiries; exact media validation limits; final asset permissions; and any alternate authentication requirement.

## Phase 4 Supabase architecture

- **CONFIRMED:** Supabase PostgreSQL will expose only the separate `services`, `case_studies`, `enquiries`, and `admin_users` application entities; Supabase-managed `auth.users` remains the identity source. Dynamic content and administrative identity are not represented by the temporary public UI fixtures.
- **CONFIRMED:** A `case_studies.service_id` foreign key is nullable and points to one Service. Public reads use published-only data; the reverse related-case-study display is resolved from this key.
- **CONFIRMED:** RLS is enabled on every application table and relevant Storage objects. Public content reads are restricted to published rows; enquiry access is limited to administrators; a server-only controlled boundary creates enquiries after validation.
- **PROPOSED:** Future Next.js integration uses Supabase's cookie-oriented SSR client for administrator sessions and an isolated server-only service-role client only for narrowly justified tasks such as validated public enquiry creation and short-lived public-media URLs. No privileged key reaches the browser.
- **PROPOSED:** Primary content images live in one private `content-media` Storage bucket. Server-rendered public pages obtain only short-lived signed URLs after confirming that the associated Service or Case Study is published.
- **TO BE CONFIRMED before implementation:** the final admin login credential/provisioning procedure, enquiry privacy and retention policy, spam defence, exact media validation limits, and whether the local team can run the Supabase CLI/Docker stack.

## Phase 5 implemented foundation

- **CONFIRMED IMPLEMENTED:** `app/_lib/supabase` contains typed database definitions plus server-only environment, cookie-oriented SSR client, service-role, and administrator-membership helpers. `app/_lib/content/published-content.ts` is an intentionally unused server-only published-content repository for a later dynamic-public phase.
- **CONFIRMED IMPLEMENTED:** `supabase/config.toml` initializes the local development convention with public sign-up disabled, and `supabase/migrations/` contains four ordered foundation migrations. The current frontend has no import of these repositories and remains mock-driven.
- **CONFIRMED IMPLEMENTED WHEN MIGRATIONS RUN:** the migrations create the separate data entities, indexes/constraints, private `content-media` bucket, RLS policies, and least-privilege grants defined by Phase 4.
- **BLOCKED:** no local Supabase runtime can start because Docker Desktop/Podman is unavailable. No remote project was created or configured as a workaround, so live connection, migration, RLS, Auth, and Storage verification remain pending.
- **DEFERRED:** Route protection, login UI, session-refresh proxy, CRUD, media uploads/signing use, and contact persistence belong to their approved later phases.

## Phase 6 implemented authentication boundary

- **CONFIRMED IMPLEMENTED:** the protected `/admin` layout and dashboard call `requireAdministrator()` at render time. The helper verifies claims with Supabase Auth, then checks the caller's own `admin_users` membership under RLS; it distinguishes unauthenticated from authenticated-but-unauthorized callers.
- **CONFIRMED IMPLEMENTED:** `/admin/login` is deliberately outside the protected route group. It uses a Server Action for server-side email/password submission, returns generic sign-in failure feedback, and redirects only to a normalized internal `/admin` path. `/admin/access-denied` is also outside the protected group so an authenticated non-member can receive a generic safe result and sign out.
- **CONFIRMED IMPLEMENTED:** root `proxy.ts` delegates only `/admin/:path*` requests to the Supabase session refresher. The refresher calls `getClaims()`—not `getSession()`—and forwards returned no-cache headers when it writes cookies. Proxy is a session-refresh optimization; every protected render and future mutation must continue to enforce server-side authorization and RLS.
- **DEFERRED:** future admin pages and Server Actions must call `requireAdministrator()` close to their data/mutation boundary, rather than depending only on the shared layout. Password recovery and account provisioning are not implemented because they are not approved MVP requirements.

## Phase 7 implemented CMS boundary

- **CONFIRMED IMPLEMENTED:** `app/_lib/admin/data.ts` is a server-only CMS read boundary. Every query calls `requireAdministrator()` before using the cookie-oriented RLS client. Each create/update/status Server Action repeats the authorization check before mutation.
- **CONFIRMED IMPLEMENTED:** nested admin routes are `/admin/services/new`, `/admin/services/[id]`, `/admin/projects/new`, `/admin/projects/[id]`, and `/admin/enquiries/[id]`. These are protected operational routes, not new primary admin navigation areas.
- **CONFIRMED IMPLEMENTED:** Services and Case Studies use separate forms and mutation actions. The Case Study form can optionally choose one existing Service; Enquiries expose only private inspection and the approved `New` / `In review` / `Closed` update.

### 2026-08-29 approved Service extension

- **CONFIRMED IMPLEMENTED:** a Service owns zero or more ordered `service_approach_items` and `service_offerings`; these are dedicated children, not fixed columns, separate top-level Services, or generic builder blocks.
- **CONFIRMED IMPLEMENTED:** Client Commitment and Quality Assurance are nullable Service fields. Public components conditionally render them and query only published parent/child content.
- **CONFIRMED IMPLEMENTED:** administrator saves use server validation plus a security-invoker transactional child-replacement function under existing RLS. The public Service list, featured Home section, and detail route now use the published Service data boundary solely to verify this approved model.
- **CONFIRMED IMPLEMENTED:** a shared protected loading state, error state, explicit empty states, generic data-unavailable messages, keyboard-labelled forms, and visible native/design-system focus styles support the administrator experience.
- **HISTORICAL PHASE-7 BOUNDARY:** no delete/media/public-enquiry behavior existed at that point. Later approved Team, Service, Contact, and Clients additions are documented below; unrelated destructive controls and broader media work remain deferred.

## Local backend activation — 2026-08-23

- **CONFIRMED LIVE:** the existing local Supabase architecture is active. Clean migration replay, schema lint, REST/RLS boundary tests, Auth tests, private Storage tests, and Administrator CMS data operations succeeded.
- **CORRECTED:** a fifth forward migration grants `anon` only the helper execution required by the existing published-content policies. This fixes public published reads without exposing drafts, memberships, Enquiries, or private Storage.
- **CORRECTED:** global signup remains disabled while the email provider is enabled for trusted pre-provisioned identities. The absent, unapproved seed step is disabled.
- **CONFIRMED LIVE:** the permanent local development Auth identity and matching `admin_users` membership are provisioned and email/password authentication was verified.

## Pre-Phase-8 Team / Partners addition

- `/team` and the Home Team section are Server Component compositions backed only by published `team_members` rows. A shared profile-card/grid presentation renders signed private-media URLs and optional contact actions.
- `/admin/team`, `/admin/team/new`, and `/admin/team/[id]` follow the existing protected route, server-action, data-boundary, validation, empty/error-state, and RLS patterns.
- `team_members` is public editorial content, not identity or authorization data. `admin_users` remains the sole Administrator membership boundary.
- Profile-image upload/change/remove stays server-side and uses the existing private `content-media` bucket. No browser service-role access, second storage system, new authentication mechanism, or individual member-detail route is introduced.
- **CONFIRMED IMPLEMENTED:** the migration, typed data boundaries, public Home/Team rendering, protected CMS routes/actions, signed image delivery, optional icon actions, and image lifecycle are implemented and live-verified locally.

## Pre-Phase-8 Contact and Clients addition — 2026-08-29

- The Contact form is a focused Client Component for immediate validation and feedback; its Server Action repeats validation and inserts through the existing isolated service-role client. That role has only a column-limited Enquiry `INSERT` grant. Public callers never receive the key or direct table access.
- `clients` is a dedicated content entity with name, private logo path, display order, publication status, and timestamps only. `/admin/clients` follows the Team route/action/data patterns and rechecks administrator membership at every read/mutation.
- Client logo upload/change/remove/delete uses authenticated Storage RLS under `clients/<id>/logo/<filename>`. Public Home queries published rows first and signs private objects server-side. Names are used for accessible alternatives but not visible logo captions.
- No Client detail route, description, external URL, testimonial, Case Study relationship, second bucket/backend, or general media library was introduced. This was a pre-Phase-8 milestone.

## Phase 8 — Media / Image Management (completed 2026-09-03)

- Service and Case Study create/edit actions now own the complete optional-primary-image lifecycle through the existing authenticated Supabase SSR client and private `content-media` bucket. Paths follow `services/<id>/primary/<uuid>.<ext>` and `case-studies/<id>/primary/<uuid>.<ext>`; PostgreSQL stores only the path and alt text.
- The protected forms support upload, signed preview, replacement, removal, and accessible validation feedback. A new file is uploaded before its database reference is changed; failed database writes remove the new object, and a successful replacement/removal deletes only the former path.
- Published-content queries confirm publication through RLS before the server-only signing boundary creates a one-hour URL. Service pages already consume this data. The Case Study repository now returns the same signed image shape, while its still-mock public pages remain deliberately unchanged until Phase 9.
- `next/image` accepts only the configured Supabase signed-object path. Private/local-IP image optimisation is enabled only when the configured Supabase host is `localhost` or `127.0.0.1`; production hosts do not inherit that allowance.
- No media table, gallery, picker/library, transformation service, binary database storage, public bucket, new dependency, or new service-role browser path was added.

## Phase 9 — Dynamic Public Website (completed 2026-09-03)

- `app/_lib/content/published-content.ts` is the sole public Service/Case Study data boundary. Every listing, detail, feature, and relationship query explicitly filters `status = 'published'` even when an administrator happens to browse the public site with an authenticated cookie.
- Home filters the already ordered published results by `is_featured`. `/services` and `/projects` render complete published lists in `sort_order`, then title order. Detail routes resolve one published slug or call the shared public not-found boundary.
- Case Study cards/details use the optional one-Service relationship only when the related Service is itself published. Service details query the reverse direction from `case_studies.service_id` and omit the region when no published related record exists.
- Media signing occurs only after the associated published record is returned. Signed URLs and alt text are mapped into the existing `MediaFrame`, Service card, and Project card components.
- Listing-only route groups isolate loading placeholders from detail routes so unknown/unpublished slugs return HTTP 404 rather than a streamed not-found body with status 200. A shared public error boundary provides retry behavior without exposing query details.
- No client-side database access, schema/RLS change, CMS redesign, filter, search, pagination, gallery, or Phase 10 work was introduced.
