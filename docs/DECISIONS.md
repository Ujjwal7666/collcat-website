# Decision Log

Record material architectural, product, design, data, security, and dependency decisions here. Each entry should state the date, decision, rationale, consequences, and links to affected documentation.

## 2026-08-20 — Independent implementation

- **Decision:** Build the new Collcat website from scratch.
- **Rationale:** The existing public website is reference-only for approved brand and content direction.
- **Consequences:** Do not copy, migrate, modify, or infer implementation details from the existing site.

## 2026-08-20 — Core application stack

- **Decision:** Use Next.js with the App Router, React, TypeScript, and Tailwind CSS.
- **Rationale:** Provided project technology direction.
- **Consequences:** Follow current local Next.js documentation before implementing framework-specific work.

## 2026-08-20 — Backend platform

- **Decision:** Use Supabase as the backend platform and its PostgreSQL offering as the project's database.
- **Rationale:** Provided project technology direction.
- **Consequences:** Do not introduce a separate database without explicit approval. Use Supabase Auth and Storage only when requirements call for them.

## 2026-08-20 — Delivery environment

- **Decision:** Develop locally; do not configure production hosting.
- **Rationale:** Production hosting has not been selected.
- **Consequences:** `TODO — To be decided during requirements/design phase.`

## 2026-08-20 — Reference analysis is not a requirements approval

- **Decision:** Use the current public Collcat website solely as evidence for product, content, UX, and brand analysis.
- **Rationale:** The new website is an independent implementation; visible reference content can identify topics to discuss but cannot establish client requirements or implementation choices.
- **Consequences:** Phase 1 findings are labelled observed, inferred, or to be confirmed. No architecture, Supabase schema, authentication, administration, or production-hosting decision follows from the analysis alone.

## 2026-08-20 — Protected admin CMS and dynamic content are required

- **Decision:** The new website requires a protected admin dashboard. Services, projects/case studies, and enquiries are dynamic admin-managed content.
- **Rationale:** Confirmed client requirement: non-technical users must manage website content without editing source code; the site must demonstrate completed work and support enquiry review.
- **Consequences:** Supabase-backed content and Supabase Auth evaluation are in scope for future technical design. The MVP admin areas are `/admin`, `/admin/services`, `/admin/projects`, and `/admin/enquiries`. No schema, configuration, auth code, UI, package, or integration is authorized in Phase 2A.

## 2026-08-20 — Case studies are distinct from services

- **Decision:** Model completed work as a separate dynamic content type from Services. Recommend “Case Studies” as the public label, subject to client preference.
- **Rationale:** Services explain Collcat's offer; case studies/projects demonstrate prior work, challenge, approach, and outcome.
- **Consequences:** Do not duplicate service listings in the Projects area. Exact terminology, field set, client attribution, confidentiality, and media permissions remain to be confirmed.

## 2026-08-20 — Final public and admin information architecture

- **Decision:** Use the confirmed public route map `/`, `/about`, `/services`, `/services/[slug]`, `/projects`, `/projects/[slug]`, and `/contact`; use the confirmed admin route map `/admin`, `/admin/services`, `/admin/projects`, and `/admin/enquiries`.
- **Rationale:** It directly supports the Phase 2A MVP without adding unapproved content areas. Separate service and project namespaces keep the offer and proof-of-work content distinct.
- **Consequences:** Public navigation includes Home, About, Services, Case Studies, and Contact. `/projects` may be labelled “Case Studies” publicly. Admin create/edit path details and authentication entry paths are still unselected.

## 2026-08-20 — MVP service/case-study relationship

- **Decision:** In MVP, a case study may optionally relate to one primary service; a service may have zero or more related case studies.
- **Rationale:** The relationship enables relevant proof-of-work on service pages without requiring multiple-service tagging or a larger editorial workflow.
- **Consequences:** Multi-service case-study tagging, filtering, and pagination are not required in MVP. Exact field/schema implementation remains a future technical-design decision.

## 2026-08-20 — Final visual-system direction

- **Decision:** Use a refined deep-plum visual system with light neutral surfaces, serif display headings, local-safe system sans-serif interface/body text, restrained elevation, and accessible mobile-first interaction rules.
- **Rationale:** It preserves Collcat's recognisable lion/plum/serif brand direction while improving clarity, consistency, contrast, responsive behaviour, and practical implementation without a network font dependency.
- **Consequences:** The token values and UI rules in `docs/DESIGN-SYSTEM.md` are the MVP design baseline. Official logo assets and photography rights must still be confirmed. No page wireframes, UI code, font installation, or Tailwind configuration is authorized by this decision.

## 2026-08-20 — Page and UI architecture baseline

- **Decision:** Define public pages through a shared public shell with route-specific content regions, and define the CMS through a separate protected admin shell. Use reusable primitives/cards/forms/media/feedback states and default future Next.js rendering to Server Components.
- **Rationale:** The approved sitemap has repeated public and admin patterns. This keeps the MVP consistent and performant without creating a large component library or making full routes client-rendered.
- **Consequences:** Mobile navigation, contact-form interaction, and focused admin interactions are the only expected Client Component candidates. Detail routes require not-found handling; lists require honest empty states. Exact folder layout, form transport, auth, and database implementation remain technical-design work.

## 2026-08-20 — Phase 2 approved with implementation decision gates

- **Decision:** Approve the Phase 2 MVP scope and enter Phase 3 only within the documented implementation boundary.
- **Rationale:** Requirements, sitemap/IA, design system, page specification, and component architecture agree. Several technical/business decisions remain, but they are clearly bounded prerequisites rather than unresolved scope.
- **Consequences:** `docs/PHASE-2-APPROVAL.md` is the implementation scope lock. Exact fields, authentication flow/roles, enquiry policy, media workflow, legal/privacy conditions, and approved assets must be resolved before their dependent implementation work. Future items remain excluded.

## 2026-08-20 — Phase 3A/3B frontend foundation

- **Decision:** Implement the shared public and admin shells plus the approved visual tokens and presentational component foundation before composing page-specific UI or adding backend behavior.
- **Rationale:** The approved Phase 2 component architecture calls for reusable primitives, separate public/admin layouts, and a narrow client boundary for the mobile navigation disclosure.
- **Consequences:** The foundation uses the local-safe typography and semantic colour/spacing rules from `docs/DESIGN-SYSTEM.md`; no services, case studies, enquiries, Supabase configuration, authentication, or CMS behavior has been introduced. Official logo/assets remain pending and are represented only by an accessible text fallback.

## 2026-08-20 — Phase 3C/3D public UI preview content

- **Decision:** Compose the approved public routes with a small, separated module of clearly fictionalised mock Services and Case Studies, plus a browser-only enquiry-form preview.
- **Rationale:** The public experience needs representative content to validate hierarchy, cards, detail relationships, navigation, and form states before the backend decision gates are resolved.
- **Consequences:** Mock content is not a schema or approved business content. The form validates locally and explicitly states that it does not send or store data. Supabase, CMS behavior, email, storage, authentication, and privacy persistence remain unimplemented.

## 2026-08-20 — Official public-header logo asset

- **Decision:** Use the supplied `Collcat-logo.png` as the public-header brand link without modification.
- **Rationale:** The client supplied this as the official Collcat logo and requested that it replace the temporary text fallback.
- **Consequences:** An unchanged project copy is stored at `public/brand/collcat-logo.png`. The public header renders it with intrinsic `363 × 363` dimensions, responsive 48px display sizing, and `Collcat logo` alternative text. No other asset, page, backend, or navigation architecture has changed.

## 2026-08-20 — Phase 3E backend decision gates

- **Decision:** Establish the conceptual MVP content, access, enquiry, and media boundaries before designing Supabase.
- **Rationale:** The public UI has confirmed which information is needed, but schema, security, and storage architecture must follow a deliberate content/workflow decision rather than temporary mock data.
- **Consequences:** Services require title/slug/summary/description/publication/order; Case Studies require title/slug/summary/story/publication/order and may optionally relate to one Service. Enquiries use a minimal `New` → `In review` → `Closed` review flow. The proposed MVP uses a single Administrator access level and `/admin/login`; Supabase Storage is intended for optional primary media. Privacy/retention/deletion, consent, spam protection, exact upload limits, final asset permissions, and final content remain decision gates before dependent production behavior.

## 2026-08-20 — Phase 4 Supabase architecture

- **Decision:** Use four application entities—`services`, `case_studies`, `enquiries`, and `admin_users`—with Supabase `auth.users` as the administrator identity source.
- **Rationale:** This is the smallest model that supports independent dynamic Services and Case Studies, a private enquiry workflow, and the approved single Administrator authorization boundary without introducing a general-purpose CMS or RBAC system.
- **Consequences:** A Case Study has a nullable primary-Service foreign key; published-only public visibility and private enquiry access are enforced by RLS. The private `content-media` bucket is accessed by administrators under RLS, while server-rendered public pages obtain time-limited signed URLs only for published associated content. A server-only service-role boundary is permitted only for validated public enquiry insertion and media signing. No schema, policy, bucket, client, or migration has been created by this architecture phase.

## 2026-08-20 — Phase 5 Supabase foundation and integration

- **Decision:** Implement the approved Supabase foundation as version-controlled migrations plus typed, server-only Next.js boundaries, while retaining the mock-driven public UI.
- **Rationale:** The foundation must establish data/security contracts before later CMS and dynamic-public work, without enabling unresolved enquiry or media workflows prematurely.
- **Consequences:** Added `@supabase/supabase-js`, `@supabase/ssr`, and the official Supabase CLI; created local CLI configuration, `.env.example`, four migrations, RLS policies, a private media bucket definition, and service/admin/content helpers. No credentials, remote project, migration execution, live database access, page data replacement, login UI, CMS, upload, or enquiry persistence was added. Docker/Podman absence blocks local runtime validation.

## 2026-08-20 — Phase 6 Administrator authentication boundary

- **Decision:** Use Supabase cookie-based email/password sessions with a single `admin_users` membership check to protect the Administrator area.
- **Rationale:** This implements the approved MVP without public registration, metadata-based roles, a second authentication system, or unapproved RBAC complexity.
- **Consequences:** `/admin/login` signs in through a Server Action; `/admin` verifies Auth claims and membership; unverified callers go to login and signed-in non-members receive a generic access-denied route. A narrow Next.js 16 Proxy refreshes `/admin` sessions but does not replace server-side checks or RLS. Password recovery and account provisioning remain deferred. Live verification remains blocked without a Supabase environment.

## 2026-08-20 — Phase 7 minimal Administrator CMS

- **Decision:** Implement the approved Service, Case Study, and Enquiry administration interfaces through server-authorized Supabase data boundaries while leaving public mock content in place.
- **Rationale:** This supplies the required non-technical content-management workflow without prematurely enabling public dynamic data, media, destructive actions, or legally gated enquiry intake.
- **Consequences:** The CMS supports only approved fields and actions. Services and Case Studies remain separate; Case Studies may select one optional Service. Enquiries are private and status-only. Every query/mutation rechecks administrator access and relies on RLS after migration. Delete/archive, media, public enquiry creation, CRM behavior, and live database verification remain deferred or blocked.

## 2026-08-23 — Local backend activation corrections

- **Decision:** Keep the existing Supabase architecture and add one forward-only migration granting `anon` permission to invoke the existing `private.is_admin()` helper used by public read policies. Keep global Auth signup disabled while enabling the email provider for already-provisioned users. Disable the unconfigured seed step instead of creating fixture seed data.
- **Rationale:** Live anonymous REST requests showed that published-content policies failed before row filtering because `anon` could not execute their helper. Live Auth testing also showed that disabling `auth.email.enable_signup` disabled email/password login as well as email registration. The project has no approved seed content.
- **Consequences:** Published rows are readable anonymously while drafts remain filtered; the helper still returns false for callers without an Auth identity and exposes no membership rows. Existing email/password Administrators can sign in, but public registration remains rejected by global `auth.enable_signup = false`. Clean resets apply five ordered migrations without a missing-seed warning. Optional local analytics is disabled because its Vector collector cannot reach Docker Desktop's log API and is not an application dependency.

## Open decisions

- TODO — To be decided during requirements/design phase: exact validation/slug/archive details, administrator provisioning/recovery, spam control, privacy/consent/retention/deletion requirements, approved final content/assets and rights, testing strategy, integrations, and production hosting.

## 2026-08-24 — Add dynamic Team / Partner profiles before Phase 8

- **Decision:** Add a separate admin-managed `team_members` content collection, a Home section, `/team` listing, and `/admin/team` CRUD/media workflow before Phase 8. Use the existing private Supabase Storage bucket and Administrator/RLS architecture.
- **Rationale:** Team/Partner profiles are a newly identified website requirement that was absent from the original reference-derived scope and documentation. A reusable collection avoids hard-coding one Managing Partner and supports multiple ordered profiles.
- **Consequences:** Public team data is database-driven and published-only. Team profiles do not grant CMS access. Profile photos use private Storage and server-side signed delivery. LinkedIn, email, and phone remain optional and generate accessible icons only when present. No member slug/detail route, second backend/CMS/auth system, hosting decision, or Phase 8 work is introduced.

## 2026-08-29 — Client-approved Service content structure before Phase 8

- **Decision:** Model each Service with its existing basic/publishing/media/SEO fields, dedicated repeatable Approach and internal Offering child tables, and nullable Client Commitment / Quality Assurance fields. Rename the overlapping required `description` column to `client_commitment`, preserving existing values for editorial review instead of keeping duplicate long-form fields.
- **Rationale:** Dedicated child entities support flexible counts and ordering without fixed numbered columns or a generic page builder. Nullable top-level sections exactly match the approved omission behavior.
- **Consequences:** The Service CMS can add, edit, remove, reorder, and save both collections. Published Service pages render only populated collections/optional sections. Child RLS follows the published parent for reads and the existing Administrator boundary for writes. Five removable manual local samples exercise variable counts and optional states. This is a scoped pre-Phase-8 requirement addition; Phase 8 has not started.

## 2026-08-29 — Final Contact fields and Home Clients collection

- **Decision:** Replace the legacy enquiry field shape with the exact client-approved Contact fields and enable validated private insertion through the pre-designed server-only boundary. Add a minimal `clients` collection and protected logo CMS using the existing private Storage/RLS architecture.
- **Rationale:** The final Contact requirements cannot be represented cleanly by the old combined name/organisation/message model. Client logos are ordered public content and need editorial visibility independent of code, while no richer Client profile is approved.
- **Consequences:** Contact requires First Name, Last Name, Email Address, Title, and Company; Business Phone, Questions/Comments, and Country are optional. Historical enquiries are preserved with explicit legacy markers. Home renders only published ordered logos with accessible names. Production privacy/retention wording and spam controls remain launch decisions; no extra fields or next-phase work were added.

## 2026-09-03 — Complete Phase 8 primary-image management

- **Decision:** Complete the already-designed single primary-image workflow for Services and Case Studies without adding a media entity or changing their schemas. Reuse the private `content-media` bucket, authenticated Administrator Storage policy, database path references, server-only signing boundary, and the existing Team/Client validation conventions.
- **Rationale:** The Phase 4 schema and RLS already express the approved zero-or-one relationship. A generic asset library, public bucket, or binary column would add unapproved scope and weaken the direct ownership/lifecycle model.
- **Consequences:** Administrators can upload, preview, replace, remove, and edit required alt text. New objects are uniquely owned beneath the content ID; failed writes are cleaned up and successful changes delete only superseded objects. Published repositories return one-hour signed URLs after published-only queries. The existing 5 MiB JPEG/PNG/WebP rule is a **PROPOSED technical safeguard**, not a final client business limit; dimensions, transformations, retention reconciliation, and asset rights remain **TO BE CONFIRMED**.
- **Boundary:** The database-backed Service pages continue to render their primary media. Case Study signing is ready at the repository boundary, but replacing its intentionally mock-driven public listing/detail pages is Phase 9 and was not started.

## 2026-09-03 — Complete Phase 9 dynamic public Services and Case Studies

- **Decision:** Replace the final public Case Study fixtures with the existing server-only Supabase repository, retain the already-dynamic Service paths, and add only the approved published relationship reads, feature selection, states, and signed media mapping.
- **Rationale:** Phase 7 already owns editing, Phase 8 already owns media, and the Phase 4 schema/RLS already owns publication and relationships. Server Components and explicit published filters provide the smallest secure bridge from CMS records to the approved UI.
- **Consequences:** Home, both listings, and both detail patterns are database-driven. Admin order and feature flags control public presentation; unknown/draft slugs return HTTP 404; a draft related Service cannot leak through a published Case Study. The mock module is removed, while manual idempotent sample SQL provides removable local viewing data.
- **Boundary:** No migration, new content field, public client query, CMS change, redesigned component system, filter/search, gallery, redirect system, or Phase 10 functionality was added.

## 2026-09-03 — Use reachable local Supabase ports on Windows

- **Decision:** Change only the checked-in local Supabase CLI ports from `5432x` to `5522x` and align the ignored `.env.local` API URL.
- **Rationale:** Windows reserves the range containing `54320`–`54324` on the development machine, preventing Docker from publishing the database/API ports. The resulting unavailable local backend caused every dynamic public query to fail.
- **Consequences:** Local API, database, shadow database, Studio, mail, pooler, and vector ports use their corresponding `5522x` values. This is local development configuration only; it changes no remote/production URL, credential, schema, RLS policy, or application data flow.

## 2026-09-03 — Preserve approved deletion boundaries before Phase 10

- **Decision:** Retain confirmed hard deletion only for Team and Clients, with mandatory confirmation and record-scoped private-media cleanup. Do not add Service, Case Study, or Enquiry delete controls during the corrective CRUD audit.
- **Rationale:** Team and Client deletion is already explicitly implemented and documented. Service/Case Study archive-versus-hard-delete remains unresolved, while Enquiry deletion depends on unapproved legal retention, anonymisation, and authority rules. Database foreign keys make a possible Service deletion structurally predictable but cannot decide the business policy.
- **Consequences:** Team/Client deletion now warns about Storage cleanup failures and refuses to remove a path outside the deleted record's ownership prefix. Services and Case Studies can be unpublished safely while deletion remains **TO BE CONFIRMED**. Enquiries retain the status-only review workflow and no database delete permission. No schema, RLS, new archive model, or Phase 10 functionality is introduced.

## 2026-09-03 — Client resolves CMS deletion as permanent full CRUD

- **Decision:** Supersede the preceding deletion deferral and provide confirmed permanent deletion from every managed-content list: Services, Case Studies, Team, Clients, and Enquiries.
- **Rationale:** The client explicitly requires complete Create → Read → Update → Delete behavior and a list-level Delete icon with confirmation, rather than making deletion dependent on opening the editor.
- **Consequences:** Service deletion uses existing child cascades and preserves related Case Studies by nulling their Service relationship. Image-bearing records clean only record-owned paths. Enquiry deletion gains a narrow Administrator-only RLS policy through migration 10. All actions recheck Administrator access and confirmation server-side, refresh affected routes, and return success feedback. Production enquiry retention timing and legal/privacy procedure remain separate launch decisions.
