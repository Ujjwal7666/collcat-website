# Development Plan

## Phase 0 — Project Foundation (completed)

- Confirm the existing Next.js development setup.
- Establish permanent project instructions and documentation.
- Preserve the starter implementation; do not add product UI, database, authentication, administration, or production hosting.
- Run available quality checks and correct only issues introduced by this foundation work.

## Proposed next phases

### Phase 1 — Requirements and reference analysis (completed)

- Define goals, users, content, sitemap, functional requirements, constraints, and success measures.
- Confirm approved branding inputs and delivery priorities.
- Analyse the reference website without reusing its implementation; separate observations from inferences and client decisions.
- Confirm the proposed sitemap, active service catalogue, content ownership, enquiry workflow, and future administration needs before technical design.

### Phase 2A — Requirements lock (completed)

- Lock the new website's lead-generation objective, public page scope, dynamic services, case studies, contact/enquiries, and protected minimal admin CMS requirements.
- Document conceptual data/access requirements and MVP priorities without creating Supabase configuration, packages, schema, policies, auth code, or admin/public implementation.
- Resolve remaining client decisions on content, permissions, legal/privacy, notifications, retention, and approved brand assets before technical design.

### Phase 2B — Final sitemap and information architecture (completed)

- Finalize public/admin sitemap, navigation, URL structure, page hierarchy, content relationships, route states, and SEO URL rules.
- Keep the output documentation-only; do not begin visual design or implementation.

### Phase 2C — Final design system (completed)

- Define the final professional visual system: tokens, typography, responsive rules, element states, imagery, motion, and accessibility presentation criteria.
- Keep the output documentation-only; do not create page layouts, wireframes, components, or implementation tokens in code.

### Phase 2D — Page/wireframe specification (completed)

- Specify the page-level hierarchy and wireframes using the approved sitemap and final design system before UI implementation.

### Phase 2E — Component & UI architecture (completed)

- Define the minimum reusable UI modules, public/admin layouts, Server/Client Component boundaries, and required loading/error/empty/access states.
- Keep the output documentation-only; do not create components or technical implementation structures.

### Phase 2F — Final Phase 2 approval (completed)

- Review the locked requirements, information architecture, design system, page specification, and component/UI architecture for consistency.
- Record the final implementation scope, remaining decision gates, and explicit exclusions in `docs/PHASE-2-APPROVAL.md`.

### Phase 3A + 3B — Frontend foundation (completed)

- Implemented the root/public/admin layout foundations, approved local-safe design tokens, responsive global styles, public/admin navigation shells, and the Phase 2E shared presentational UI components.
- Kept content pages, dynamic data, Supabase, authentication, CMS actions, enquiry submission, media storage, and production hosting out of scope.
- Used only narrowly scoped client state for the accessible public mobile-navigation disclosure; all other foundation components remain Server Component compatible.

### Phase 3C + 3D — Public website UI (completed)

- Composed the approved public routes from the shared foundation without changing the locked sitemap, design system, or dynamic-content boundary.
- Added a small, explicitly temporary UI-only mock-content module for Services and Case Studies; it is not a proposed data schema and has no Supabase connection.
- Added browser-local enquiry validation and a non-persistent submission preview. No enquiry is sent, stored, or notified in this phase.

### Phase 3E — Backend decision gates (completed)

- Resolved the conceptual MVP fields and workflows for Services, Case Studies, Enquiries, administrator access, and optional primary media without creating any Supabase resources or schema.
- Kept privacy/consent/retention/deletion, spam protection, final asset rights, and final content as explicit production gates. See `docs/DATABASE.md`.

### Phase 4 — Supabase architecture (completed)

- Defined the implementation-ready entity, access, RLS, Storage, integration, naming, index, constraint, and migration-order architecture in `docs/DATABASE.md` without creating any Supabase resource.
- Phase 5 may begin only after a Supabase project/local development choice and the documented pre-implementation privacy, spam, admin-provisioning, and media-validation gates are resolved or explicitly deferred from the affected capability.

### Phase 5 — Supabase foundation + integration (completed with live-validation blocker)

- Added the official Supabase runtime/SSR packages and CLI, local configuration, sanitized environment template, ordered migrations, RLS/Storage/Auth foundation, and server-only Next.js client/data boundaries.
- Preserved mock-driven public pages and deferred login UI, route enforcement, CMS CRUD, media upload/rendering, public dynamic content, and enquiry persistence.
- Local migration execution is blocked until Docker Desktop/Podman is available; no remote project was created as a workaround. Resolve the documented privacy, spam, provisioning, and media gates before their dependent Phase 6 work.

### Phase 6 — Authentication + security (completed with live-validation blocker)

- Implemented the approved `/admin/login`, server-side sign-in/sign-out, claim-plus-membership authorization, generic access-denied route, safe return paths, protected admin route group, and narrow Next.js 16 session-refresh Proxy.
- Kept the public website and temporary fixtures intact. No CMS page, CRUD, dynamic public query, media upload, persistent enquiry, password recovery, public signup, or additional role was added.
- Build and lint validate the code boundary. Docker/Podman and Supabase credentials remain unavailable, so live Auth/session/RLS testing must occur before Phase 7 uses protected data.

### Phase 7 — Admin CMS (completed with live-validation blocker)

- Implemented protected, server-authorized CMS routes for Services, Case Studies, and private Enquiries, including list/create/edit or inspect/status operations, forms, validation, empty/loading/error states, ordering, feature flags, publication controls, and optional Case Study → Service selection.
- Kept public fixtures intact and excluded media workflow, delete/archive controls, public enquiry intake, notifications, CRM features, and dynamic-public integration.
- Build and lint validate the CMS boundary. A local Supabase stack or approved development project is still required to apply migrations and verify live CRUD, RLS, and administrator membership before any production-like use.

### Backend activation verification (completed — 2026-08-23)

- Activated the checked-in local Supabase stack, replayed the ordered migrations, corrected two configuration/RLS issues found only through live testing, and verified schema, Auth, RLS, Storage, Next.js connectivity, and Administrator CMS data operations.
- Permanent development Administrator provisioning and email/password authentication were completed without committing credentials.

### Pre-Phase-8 requirement addition — Team / Partners

- Update the approved scope and architecture documents, then add the ordered `team_members` migration, published-only RLS, existing private-Storage path convention, protected `/admin/team` CRUD/media workflow, reusable public cards, Home section, and `/team` listing.
- Validate clean migration replay, schema/RLS/Storage behavior, Administrator CRUD, upload/change/remove/delete, optional contacts, ordering, public visibility, public routes, lint, and build.
- Stop after this requirement and readiness report. Do not automatically begin Phase 8.
- **COMPLETED 2026-08-24:** documentation, migration, RLS, private Storage lifecycle, protected CMS CRUD, Home section, `/team`, accessible optional icons, ordering, visibility, lint, build, and live database verification are complete.

### Pre-Phase-8 requirement addition — approved Service content model

- **COMPLETED 2026-08-29:** implemented the client-confirmed Service structure with repeatable ordered Approach/Offering children, optional Client Commitment/Quality Assurance, protected CMS controls, scoped published Service listing/Home/detail integration, removable local sample data, and live migration/RLS/render validation.
- Kept Case Studies, enquiries, separate media-phase work, the broader Dynamic Public Website phase, SEO phase, deployment, and unrelated refactoring out of scope. Phase 8 was not started.

### Pre-Phase-8 requirement addition — final Contact form and Clients

- **COMPLETED 2026-08-29:** migrated the exact approved Contact fields, enabled validated private enquiry insertion and updated admin review; added the minimal Clients schema/RLS, protected CRUD and private-logo lifecycle, and published ordered logo-only Home section.
- Live validation covered enquiry constraints/access, Client administrator and non-administrator behavior, logo upload/change/remove/delete, signed public rendering, order, unpublished filtering, empty state, database lint, TypeScript, lint, and build. Phase 8 was not started.

### Phase 8 — Media / Image Management (completed 2026-09-03)

- Completed optional Service and Case Study primary-image upload, signed admin preview, replacement/removal, alt-text validation, database path persistence, cleanup, and published-content signing using the existing private Supabase Storage architecture.
- No migration was required: the existing content columns, private bucket, Storage RLS, and service-role signing boundary already matched the approved Phase 4 design. Shadow migration replay is drift-free.
- Live local validation passed administrator upload, anonymous/non-admin rejection, published/draft visibility, direct private-download rejection, signed retrieval, replacement isolation, removal, and the alt-text database constraint. TypeScript, lint, production build, database lint, and public Service render checks passed.
- Case Study public pages remain on their approved temporary fixtures; Phase 9 must replace those pages with the now media-capable published repository. Phase 9 was not started.

### Phase 9 — Dynamic Public Website (completed 2026-09-03)

- Connected Home featured Case Studies, both published listings, both slug detail routes, signed primary media, and the existing Case Study ↔ Service relationship to the server-only Supabase repository. The Service pages already connected before Phase 9 were retained and completed with related Case Studies.
- Removed the temporary public fixture module; added listing loading, shared error recovery, honest empty states, and true HTTP 404 behavior for unknown/unpublished slugs.
- Added five fictional, idempotent, removable local Case Study samples alongside the existing five Service samples. Automatic production seeding remains disabled.
- Live checks covered Administrator create/update/publish/unpublish flow, public ordering/features, relationship privacy, signed/private images, listing/detail navigation, draft exclusion, HTTP 404s, database lint, TypeScript, lint, and production build.
- Phase 10 was not started.
- **LOCAL RUNTIME CORRECTION 2026-09-03:** moved the Supabase CLI ports to the reachable `5522x` range after Windows reserved the default `5432x` range. A fresh Supabase and Next.js start now serves Home, both listings, and representative details without repository errors; drafts remain 404.

### Corrective CMS CRUD audit before Phase 10 (completed 2026-09-03)

- Audited Services, repeatable Service children, Case Studies, Team, Clients, and Enquiries across admin UI/actions, database relationships, RLS, public visibility, and private Storage ownership.
- Retained the approved Team/Client confirmed hard-delete controls and hardened their cleanup so an unrelated object can never be removed through a mismatched stored path; cleanup failures now produce an actionable warning.
- Kept Service and Case Study deletion unexposed pending the documented archive-versus-hard-delete decision. Kept Enquiry deletion unavailable pending approved retention/anonymisation/legal authority. No migration or new CMS architecture was required.
- Phase 10 was not started. Resolve the remaining deletion-policy decisions only if Phase 10 depends on them; otherwise the existing safe unpublish/status workflows can remain in place.

- **CLIENT-RESOLVED FOLLOW-UP:** permanent deletion is now approved for every managed-content list. Visible confirmed Delete actions, protected server mutations, scoped media cleanup, relationship-safe Service deletion, Enquiry delete RLS, list refresh, and success feedback are implemented. This supersedes the earlier Service/Case Study/Enquiry UI deferral without starting Phase 10.

### Phase 3 — Implementation

- Resolve the documented decision gates as needed, then implement only the approved public routes, protected admin CMS, dynamic Services/Case Studies/Enquiries, and cross-cutting requirements.
- Design and implement the required Supabase schema, security policies, storage, authentication, server behavior, and testing within the locked Phase 3 scope.
- Do not configure production hosting until it is approved.

### Phase 4 — Incremental implementation

- Build approved features in small, validated increments.
- Update documentation and tests with each materially completed capability.

### Phase 5 — Quality assurance and launch preparation

- Validate accessibility, responsiveness, performance, security, content, and deployment readiness against approved acceptance criteria.

All phase scope beyond Phase 0 is `TODO — To be decided during requirements/design phase.` until requirements are approved.
