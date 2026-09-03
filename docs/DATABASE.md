# Database and Supabase

## Approved platform

Supabase is the sole approved backend platform. Its PostgreSQL database is the project's database. Supabase Auth and Supabase Storage may be used if and when requirements require them.

## Planning-phase constraints

- No database tables, migrations, schemas, storage buckets, Row Level Security policies, authentication flows, or service clients are created in this phase.
- Do not add a separate database or a database abstraction layer without explicit approval.
- Do not put secrets in source control or expose privileged credentials to client-side code.

## Confirmed conceptual data requirements

The following early conceptual summary is superseded by the implementation-ready Phase 4 design below. It remains as requirements history; it is not an implemented schema.

| Entity | Purpose | Key relationships / concerns |
| --- | --- | --- |
| Services | Publish the active consultancy catalogue and its detail pages. | Ordering, featured/published state, optional primary media, and SEO slug are defined in the Phase 4 architecture. |
| Projects / case studies | Publish completed-work stories independently from Services. | In the MVP, may optionally relate to one primary service; a service may be related to zero or more case studies. Client identity and outcomes require permissions/verification; includes published/featured state, media, and SEO slug. |
| Enquiries | Enable admins to review visitor contact submissions. | Required submission/workflow fields are defined in the Phase 4 architecture; legal retention/privacy fields remain pending. |
| Media/assets | Supply approved service/project media. | Alt text, associations, access control, file limits, and retention must be defined before Storage use. |
| Admin identity | Protect administration. | Supabase Auth identity plus a single Administrator membership boundary; future roles are excluded. |
| Company information | Optional MVP entity. | Only needed if the client confirms admin editing of company/contact/settings content. |

### Conceptual access requirements

- Published services and case studies are readable on the public website.
- Draft/unpublished content, enquiries, and admin-management actions are accessible only to authorized administrators.
- Visitors may submit enquiries through an approved server-side flow, but do not gain access to enquiry records.
- The later schema/policy design must apply least privilege and Row Level Security before any production-like data handling.
- Public dynamic routes must resolve published services/case studies only; absent or unpublished slugs result in a not-found response rather than data exposure.

## Security baseline for future implementation

- Use server-side boundaries for privileged operations.
- Only intentionally public configuration can use a `NEXT_PUBLIC_` name. Treat all such values as browser-visible.
- Keep the Supabase service-role key server-only and use it only for explicitly justified administrative tasks.
- Define and test Row Level Security alongside every user-accessible table or storage path.
- Validate untrusted input and enforce authorization before data mutations.

## Remaining implementation gates

- TODO — To be decided during requirements/design phase: Supabase project selection and whether the team can use a local CLI/Docker workflow.
- TODO — To be decided during requirements/design phase: legal/privacy, consent, retention/deletion/anonymisation and spam requirements for persistent enquiries.
- TODO — To be decided during requirements/design phase: initial administrators, provisioning/recovery procedure, exact image validation limits, and asset rights/confidentiality approval.
- TODO — To be decided during requirements/design phase: final validation/slug-normalisation/archive details, backup expectations, and the implemented `.env.example` values.

## Phase 1 and 2A requirements impact

- Services, projects/case studies, enquiries, media/assets, and protected admin identity are confirmed conceptual needs. This is still not an approved schema.
- Contact-form processing, notifications, consent, retention, media limits, and optional company settings remain undecided. The Phase 4 architecture resolves the MVP entity/access model but does not authorize creating a table, bucket, policy, or integration.
- Supabase Auth is the approved future authentication mechanism; authentication code and Supabase configuration are out of scope for Phase 2A.

## Phase 2 final approval gate

- **CONFIRMED:** Phase 3 may design and implement only the Supabase capabilities necessary for Services, Case Studies, Enquiries, approved media, and protected administrator access.
- **SUPERSEDED BY PHASE 4:** MVP content/enquiry fields, enquiry statuses, the single Administrator boundary, RLS model, and Storage structure are now architected below. Legal/privacy, media limits, spam, and provisioning remain implementation gates.
- **FUTURE:** Email notification, additional dynamic company settings, and any unapproved integration are not assumed by the schema or platform design.

## Phase 3E — Backend decision gates

This section resolves the conceptual MVP inputs for Phase 4. It is not a database schema: it does not prescribe tables, column names, data types, constraints, indexes, policies, or storage paths.

### Services — MVP content model

Services describe Collcat's current offer. They are not completed-work records and do not own repeated Case Study data.

| Classification | Content or system information | Why it is needed |
| --- | --- | --- |
| **CONFIRMED required** | Title, public slug, card summary, draft/published state, listing order, repeatable Approach items, repeatable internal Offerings, and created/updated audit timestamps. | Supports the approved Service listing/detail structure, admin editing, stable public URLs, publishing, and flexible ordered content. |
| **CONFIRMED required capability** | Optional selection for Home-featured presentation. | Home may show selected published Services, but no Service is required to be featured. |
| **CONFIRMED required behavior** | Related Case Studies are resolved from the Case Study's optional primary-Service relationship. | Preserves the one-Service-to-many-Case-Studies MVP relationship without duplicating relationships on Service records. |
| **PROPOSED optional** | SEO title and description overrides; use title and summary when absent. | Supports page-specific metadata without making extra editorial fields mandatory. |
| **PROPOSED optional** | One primary Service image with alt text. | Supports approved media treatment; a Service remains publishable without media. |
| **PROPOSED optional** | A short category/eyebrow label. | May aid editorial grouping, but no category navigation, filtering, or schema is approved. |
| **FUTURE** | Subservice collections, flexible content blocks, multiple images, revisions, scheduling, multi-language content, and redirects for changed slugs. | Not required by approved MVP routes. |

### Case Studies — MVP content model

Case Studies represent completed work or success stories. They remain structurally and editorially separate from Services.

| Classification | Content or system information | Why it is needed |
| --- | --- | --- |
| **CONFIRMED required** | Title, public slug, listing summary, main story/narrative, draft/published state, listing order, and created/updated audit timestamps. | Supports the Case Studies listing, a meaningful detail page, stable public URLs, publishing, and admin management. |
| **CONFIRMED optional** | One primary related Service. | Enables contextual linking and related Case Studies on Service details; a Case Study can be published without a relationship. |
| **CONFIRMED optional** | Challenge, approach/solution, and outcome/result. | A detail page renders each section only when approved content exists; none may be fabricated. |
| **CONFIRMED optional** | Client name, anonymised client/context label, year/date, and primary image with alt text. | Each depends on permissions, confidentiality, content availability, and approved assets. |
| **CONFIRMED required capability** | Optional selection for Home-featured presentation. | Supports selected published Case Studies without requiring one to be featured. |
| **PROPOSED optional** | SEO title and description overrides; use title and summary when absent. | Supports page metadata while keeping the basic editorial form small. |
| **FUTURE** | Multiple Service relationships, filters, search, pagination, galleries, metrics as a structured data feature, revisions, scheduling, and changed-slug redirects. | Excluded from the approved MVP. |

### Enquiries — MVP information and workflow

Enquiries are a simple private lead-review workflow, not a CRM.

| Classification | Decision |
| --- | --- |
| **CLIENT-CONFIRMED required capture — 2026-08-29** | First Name, Last Name, Email Address, Title, and Company. Submission time and the current handling status are system-managed information. |
| **CLIENT-CONFIRMED optional capture — 2026-08-29** | Business Phone, Questions/Comments, and Country. They do not block submission. |
| **CONFIRMED workflow** | An accepted enquiry begins as **New**. Authorized admins may change it to **In review** or **Closed**. Closing records the handling state only; it does not itself delete the enquiry. |
| **CONFIRMED admin actions** | List, inspect private details, and change handling status. No CRM pipeline, assignment, notes, bulk operation, or automated communication is in MVP. |
| **CONFIRMED validation** | Validate required fields, a well-formed email, practical input limits, and clear server-side error feedback. Browser validation complements—not replaces—the server-side rules. |
| **TO BE CONFIRMED — production gate** | Privacy notice wording, lawful basis/consent requirement, retention period, deletion/anonymisation procedure, and who may action deletion requests. These must be approved before production enquiry storage is enabled. |
| **TO BE CONFIRMED — production gate** | Spam-protection approach. It must be selected before public submission is enabled. |
| **FUTURE** | Email notifications, confirmation emails, lead assignment, tags, internal notes, exports, and CRM integration. |

### Admin authentication and access

| Classification | Decision |
| --- | --- |
| **CONFIRMED** | Supabase Auth is the intended MVP authentication provider; an active authenticated session is required for every `/admin` route and admin mutation. |
| **CONFIRMED** | Public visitors have no access to admin routes or private content. An authenticated user must also pass the future server-side administrator authorization boundary; signing in alone is insufficient. |
| **PROPOSED** | Provide a non-navigational `/admin/login` entry route. An unauthenticated request for an admin route redirects there with a safe return path; a signed-in but unauthorized user receives a generic access-denied result without protected data. |
| **PROPOSED** | Use one MVP access level: **Administrator**. It can manage Services, Case Studies, and Enquiries. This avoids unapproved granular roles while keeping authorization explicit. |
| **FUTURE** | Invitations, multiple editorial roles, SSO, password-policy customization, audit-log UI, and granular content/enquiry permissions. |

### Media workflow

| Classification | Decision |
| --- | --- |
| **CONFIRMED** | Services and Case Studies may each have zero or one optional primary image in MVP. A record is not blocked from publication solely because it has no image. |
| **CONFIRMED** | The future admin workflow must let an authorized administrator choose/upload the primary image and provide meaningful alt text for informative media. Intentionally decorative media uses empty alt text only when it carries no information. |
| **CONFIRMED** | Supabase Storage is the intended MVP storage solution when upload support is implemented. Storage is not configured in this phase. |
| **PROPOSED** | Accept common web image formats and reject non-image files, unsafe dimensions, and oversized files with clear feedback. Exact allowed formats, size limits, dimension limits, and optimisation process are Phase 4 technical-design inputs. |
| **TO BE CONFIRMED — production gate** | The client/content publisher is responsible for confirming asset ownership, licences, client permissions, and any confidentiality restrictions before publication. |
| **FUTURE** | Multiple-image galleries, image reordering, focal-point editing, video, documents, automated transformations, and asset-library reuse management. |

### Content and asset blockers

| Item | Current classification | Effect |
| --- | --- | --- |
| Official header logo | **CONFIRMED available** | Does not block Phase 4 or launch. The supplied asset is already used in the public header. |
| Final company copy, service copy, and Case Study content | **CONTENT POPULATION BLOCKER** | Does not block Phase 4 architecture; blocks replacing the preview content and production publication. |
| Approved Case Study attribution, outcomes, and confidentiality decisions | **CONTENT PUBLICATION BLOCKER** | Does not block the model; blocks publication of each affected Case Study. |
| Approved primary images and rights | **CONTENT QUALITY/PUBLICATION BLOCKER** | Does not block the technical workflow; media remains optional, but missing approved assets may block intended visual publication. |
| Direct contact details | **PRODUCTION CONTACT BLOCKER** | Does not block architecture; blocks publishing final contact pathways. |
| Privacy notice, consent decision, retention/deletion policy, and spam approach | **PRODUCTION ENQUIRY BLOCKER** | Does not block the approved local implementation; must be resolved before production enquiry collection is launched. |
| Legal/footer links and social destinations | **PRODUCTION LAUNCH BLOCKER if required** | Does not block the content/admin architecture; blocks final legal/social publication when applicable. |
| Hosting decision | **DEPLOYMENT BLOCKER ONLY** | Does not block local technical design or implementation. |

### Phase 4 technical-design input

Phase 4 must design, but not assume beyond this decision record:

- A Services persistence model for the required editorial/publishing/ordering data, with optional metadata and primary-media support.
- A separate Case Studies persistence model, with the optional single primary-Service relationship and optional story sections/context/media.
- A private Enquiries model for required/optional capture, the `New` → `In review` → `Closed` workflow, and approved retention/deletion behavior.
- Supabase Auth integration for `/admin/login`, protected routes, authenticated sessions, and the single Administrator authorization boundary.
- Supabase Storage structure for optional primary Service/Case Study images, access rules, validation, and alt-text/rights workflow.
- Tables, columns, relationships, constraints, indexes, RLS/security policies, storage paths, authentication architecture, and migration order are defined below; they remain unimplemented until the next approved phase.

## Phase 4 — Implementation-ready Supabase architecture

This architecture records the approved technical design only. It does **not** create a Supabase project, schema, migration, bucket, policy, user, environment file, or application integration.

### Decision classification

- **CONFIRMED:** Supabase provides the sole PostgreSQL database, Auth, and Storage platform. Services, Case Studies, and Enquiries are separately managed dynamic concerns. A Case Study may reference one optional primary Service. Published content alone is public; Enquiries are private; the MVP has one Administrator access boundary; each content record may have zero or one primary image.
- **PROPOSED:** The entity, RLS, private-media, SSR integration, and migration design below is the smallest practical implementation of those confirmed requirements. It should be adopted for Phase 5 unless a documented blocker changes it.
- **TO BE CONFIRMED:** Legal basis/notice/consent, retention/deletion/anonymisation rules, spam defence, administrator provisioning and recovery procedure, exact media limits, rights/confidentiality confirmation, and local Supabase CLI/Docker availability.
- **FUTURE:** Multiple roles, invitations, SSO, audit-log UI, customer accounts, multiple Service relationships, galleries, media-library reuse, scheduling, revisions, full-text search, analytics, notifications, and CRM integration.

### Entities and naming

| Entity | Proposed physical name | Purpose | Access boundary |
| --- | --- | --- | --- |
| Service | `public.services` | The active consultancy offer and its public detail data. | Published rows public-read; Administrators manage all states. |
| Case Study | `public.case_studies` | A completed-work story, kept editorially separate from Services. | Published rows public-read; Administrators manage all states. |
| Enquiry | `public.enquiries` | Private visitor lead-review record; not a CRM. | Administrators only, except controlled server insertion. |
| Administrator membership | `public.admin_users` | Allows one Supabase Auth identity to access the MVP admin area. | No public access; membership is used by authorization checks. |
| Auth identity | `auth.users` | Supabase-managed administrator identity and session source. | Managed by Supabase Auth; not an application profile table. |

**CONFIRMED:** table names are plural `snake_case`; identifiers are UUIDs; timestamps use `timestamptz`; foreign keys use `<referenced_singular>_id`; booleans use `is_` prefixes; and enum values are lower `snake_case`. Human-facing status labels remain title case in the UI.

**PROPOSED:** application tables live in the `public` schema, while any RLS helper is placed in a non-exposed `private` schema. No generic `projects`, `media`, `profiles`, category, tag, join, or CMS tables are needed for the MVP.

### Services schema design

| Field | Purpose | Classification |
| --- | --- | --- |
| `id` | Stable UUID primary key. | **CONFIRMED** |
| `title` | Public and admin-facing Service name. | **CONFIRMED** |
| `slug` | Unique, stable public URL segment for `/services/[slug]`. | **CONFIRMED** |
| `summary` | Concise listing/card and default SEO-description source. | **CONFIRMED** |
| `client_commitment` | Optional Client Commitment copy; omitted publicly when null. The former required `description` column was renamed to preserve existing content without retaining an overlapping field. Migrated content requires editorial review. | **CONFIRMED IMPLEMENTED 2026-08-29** |
| `quality_assurance` | Optional Quality Assurance copy; omitted publicly when null. | **CONFIRMED IMPLEMENTED 2026-08-29** |
| `status` | `draft`, `published`, or proposed `archived`; only `published` is public. | **CONFIRMED** for draft/published; **PROPOSED** for archived |
| `sort_order` | Deterministic listing order. | **CONFIRMED** |
| `is_featured` | Optional Home selection. | **CONFIRMED** |
| `primary_image_path`, `primary_image_alt` | Optional private-bucket object path and meaningful alternative text. | **CONFIRMED** |
| `seo_title`, `seo_description` | Optional overrides; title/summary remain fallbacks. | **CONFIRMED** |
| `published_at`, `created_at`, `updated_at` | Publication and basic audit timestamps. | **CONFIRMED** for created/updated; **PROPOSED** for published-at |
| `eyebrow` / category label | Optional editorial grouping/display label, not a separate taxonomy. | **PROPOSED** |

### Case Studies schema design

| Field | Purpose | Classification |
| --- | --- | --- |
| `id` | Stable UUID primary key. | **CONFIRMED** |
| `title`, `slug`, `summary`, `story` | Listing, detail, and stable `/projects/[slug]` support. | **CONFIRMED** |
| `service_id` | Nullable foreign key to `services.id`; the sole MVP primary-Service relationship. | **CONFIRMED** |
| `challenge`, `approach`, `outcome` | Optional story sections; absent content must not be fabricated. | **CONFIRMED** |
| `client_name`, `client_context`, `project_year` | Optional permitted attribution/context/year. | **CONFIRMED** |
| `status`, `sort_order`, `is_featured` | Publication, deterministic listing order, and optional Home selection. | **CONFIRMED** |
| `primary_image_path`, `primary_image_alt` | Optional one-image support. | **CONFIRMED** |
| `seo_title`, `seo_description` | Optional metadata overrides. | **CONFIRMED** |
| `published_at`, `created_at`, `updated_at` | Publication and audit timestamps. | **CONFIRMED** for created/updated; **PROPOSED** for published-at |

**CONFIRMED relationship:** `case_studies.service_id` is nullable, indexed, and uses `ON DELETE SET NULL`. A Service can therefore have zero or more Case Studies, while a Case Study can remain public without a Service. It is not a join table and does not imply multiple-service tagging.

### Enquiries schema design

| Field | Purpose | Classification |
| --- | --- | --- |
| `id` | Stable UUID primary key. | **PROPOSED** |
| `first_name`, `last_name`, `email`, `title`, `company` | Required visitor contact and organisational information. | **CLIENT CONFIRMED / IMPLEMENTED 2026-08-29** |
| `business_phone`, `questions_comments`, `country` | Optional visitor-provided contact/context. | **CLIENT CONFIRMED / IMPLEMENTED 2026-08-29** |
| `status` | `new`, `in_review`, or `closed`, rendered as **New**, **In review**, and **Closed**. | **CONFIRMED** |
| `submitted_at`, `updated_at`, `closed_at` | Submission, workflow, and closure timestamps. | **CONFIRMED** for submitted-at; **PROPOSED** for updated/closed-at |
| privacy/consent/retention fields | Must match an approved legal/privacy decision before collection begins. | **TO BE CONFIRMED** |

**CONFIRMED:** an enquiry is never publicly listed or read. “Closed” is a review state, not deletion. No notes, assignee, tags, exports, notifications, or CRM fields belong to MVP.

### Clients schema design — approved 2026-08-29

`public.clients` contains only `id`, required management/accessibility `name`, nullable private-Storage `logo_path`, non-negative `display_order`, `content_status`, and timestamps. A published Client must have a logo. There are no detail pages, descriptions, links, testimonials, case-study relationships, or other Client fields.

Public queries return published rows ordered by `display_order ASC, name ASC`. Administrators manage all states through the existing session/RLS boundary. Deleting a Client also removes its logo through the CMS action; logo changes/removals clean up the prior object.

### Publishing, integrity, and indexing

**CONFIRMED integrity rules**

- Use unique slugs per entity and require nonblank trimmed titles, summaries, descriptions/stories, names, emails, and messages where the Phase 3E model marked them required.
- Restrict content and enquiry statuses to their approved values. Require a non-negative `sort_order`.
- If `primary_image_path` is present, require a nonblank alternative text unless the content publisher explicitly records the image as decorative in a later approved workflow. An image itself never becomes mandatory for publication.
- Enforce the Case Study foreign key and preserve the Case Study with a null relationship when its Service is deleted.
- Treat client name, client context, year, challenge, approach, outcome, media, and SEO overrides as nullable optional content. Do not populate them from temporary fixtures.

**PROPOSED indexes**

- Unique B-tree index on `services.slug` and on `case_studies.slug`.
- Partial published-listing indexes ordered by `sort_order` (and a stable secondary key) for Services and Case Studies.
- Partial published-featured indexes for `is_featured = true` when the Home query requires them.
- B-tree index on `case_studies.service_id` for related Case Study lookups.
- Enquiry admin-list index on `(status, submitted_at DESC)`.
- The primary key on `admin_users.user_id` supports authorization membership checks; no premature search index is required.

**TO BE CONFIRMED:** final text lengths, exact slug normalisation/redirect policy, exact year range, archive-versus-hard-delete policy, and the content validation contract used by the admin form. These choices affect migrations and must be fixed before schema implementation, but do not alter the MVP entity boundary.

### Authentication and authorization architecture

- **CONFIRMED:** Supabase Auth is the administrator identity/session provider. Public users have no account requirement and no access to `/admin`.
- **PROPOSED:** administrators use an email-and-password login at `/admin/login`; public self-registration is disabled. A trusted operator provisions allowed Auth users and inserts/removes the matching `admin_users.user_id` membership outside the public CMS.
- **CONFIRMED:** every `/admin` request and admin mutation verifies a current authenticated session **and** active `admin_users` membership on the server. Unauthenticated requests redirect to `/admin/login` with a validated internal return URL. Authenticated non-members receive a generic access-denied result without private data.
- **CONFIRMED:** membership itself is the single MVP Administrator level; no role column, application-controlled role claim, or advanced RBAC model is required.
- **TO BE CONFIRMED:** initial administrator identities, recovery/reset procedure, and whether email/password is accepted for production. An alternate approved provider would replace the login mechanism, not the membership/RLS boundary.

### RLS and security architecture

**CONFIRMED:** enable RLS on every application table and use database policy enforcement as a defense-in-depth boundary. Do not rely on route protection or UI visibility alone.

| Resource | Public/anonymous access | Authenticated Administrator access | Server-only exception |
| --- | --- | --- | --- |
| `services` | `SELECT` published rows only. | Read and create/update/archive/delete all rows. | None by default. |
| `case_studies` | `SELECT` published rows only. | Read and create/update/archive/delete all rows. | None by default. |
| `clients` | `SELECT` published rows only. | Read and create/update/publish/unpublish/order/delete all rows. | Signed logo URL creation after a published-row query. |
| `enquiries` | No direct database access. | Read/list and update approved workflow fields; deletion remains disabled until policy is approved. | Validated public form insertion only. |
| `admin_users` | No access. | No general CMS management in MVP. | Trusted provisioning/revocation only. |
| `storage.objects` in `content-media` | No direct object listing or reading. | Upload/read/update/delete only within the approved bucket/path convention. | Generate short-lived URLs after published-content verification. |

**PROPOSED:** policies call a schema-qualified, non-exposed `private.is_admin()` security-definer helper that checks `admin_users` using `auth.uid()`. It avoids recursive membership policies and keeps authorization data out of user-editable metadata. The helper must have a fixed safe search path and no public execute exposure. Policies should use `(select private.is_admin())` and explicit authenticated checks where appropriate.

**PROPOSED:** the public enquiry endpoint/server action validates input, applies the approved anti-spam control, and uses a server-only service-role client for insertion. There is intentionally no permissive anonymous insert RLS policy. The service-role key is never sent to the browser and is not used for ordinary admin content mutations.

### Storage architecture

- **CONFIRMED:** use the private Supabase Storage bucket for approved content media, including Service/Case Study primary images, Team photos, and Client logos.
- **CONFIRMED IMPLEMENTED:** one private bucket named `content-media` is used. Client logos use `clients/<client-id>/logo/<filename>`; public delivery is signed only after the Client row is confirmed published.
- **PROPOSED:** administrator uploads are authorized by Storage RLS; public pages do not read the bucket directly. Server-side code first verifies published associated content, then issues a short-lived signed URL for rendering. This prevents draft media from becoming generally discoverable merely because it was uploaded.
- **TO BE CONFIRMED:** allowed MIME types, maximum file size, maximum dimensions, image optimisation/transformation approach, signed-URL lifetime, and whether a decorative-image flag is needed.
- **TO BE CONFIRMED before publication:** asset ownership, licence, client permission, and confidentiality approval. Storage preserves a file; it does not establish publication rights.

### Migration order (design only)

1. **Foundation:** establish UUID/timestamp conventions, content/enquiry status types, and the non-exposed authorization-helper schema.
2. **Administrator boundary:** add `admin_users` referencing Supabase `auth.users`; implement the safe authorization helper and trusted provisioning process.
3. **Content:** add `services`, then `case_studies` with its nullable foreign key, validation constraints, timestamps, and indexes.
4. **Enquiries:** add `enquiries`, its approved workflow status, validation constraints, timestamps, and admin-list index. Do not add privacy fields until the legal decision is approved.
5. **RLS:** enable and test table policies for public published-only reads, administrator mutations, private enquiries, and membership isolation.
6. **Storage:** create the private `content-media` bucket with its approved restrictions and `storage.objects` policies; test administrator access and server-generated public signed URLs.
7. **Integration and data:** add Next.js clients/server boundaries, then replace UI fixtures only with approved content. No fixture import is assumed.

**CONFIRMED:** this is an ordering plan, not a request to create migrations or Supabase resources now. Each future migration must be version-controlled, reversible where practical, and tested against a clean local database before shared-environment use.

### Local development and Next.js boundary

- **PROPOSED:** use a local Supabase CLI/Docker stack for development once the team confirms it is available; keep schema/policy/storage configuration as reviewed migrations. A separate non-production Supabase project may be used only if local development is unavailable and the client/team approves it.
- **PROPOSED:** future `.env.local` uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for intentional public configuration, plus a server-only `SUPABASE_SERVICE_ROLE_KEY`. These values are not created or configured in this phase; a sanitized `.env.example` follows only when the values are implemented.
- **CONFIRMED:** create a cookie-based SSR Supabase client for server-rendered admin/session work. Keep browser data access minimal; ordinary public content and admin mutations pass through typed server-side repository/action boundaries. The service-role client is isolated in a server-only module.
- **CONFIRMED:** no browser component receives a service-role key, no route trusts client-supplied administrator state, and no mock object is treated as a database record.

### Security review

- **CONFIRMED:** RLS protects all application data; route guards supplement rather than replace it. Public read policies are explicitly state-scoped, so drafts, archived content, and Enquiries cannot leak through a direct API request.
- **CONFIRMED:** the authorization decision comes from controlled membership data, not user-editable metadata. All privileged work rechecks session and membership server-side.
- **CONFIRMED:** public enquiry creation is a narrowly scoped server capability with validation; no enquiry reads or updates are exposed publicly.
- **PROPOSED:** log only operational errors without enquiry message/body or secret values, return generic authorization failures, and validate all slug, form, status, and storage-path input at server boundaries.
- **TO BE CONFIRMED:** legal privacy requirements, retention/deletion process, spam/rate-limit provider or mechanism, incident/backup expectations, and production hosting/security configuration.

### Exact Phase 5 prerequisites

1. Confirm a Supabase project and whether the team can run the local CLI/Docker workflow; obtain development credentials through a secure channel.
2. Approve or defer from the first release the privacy notice/basis, consent wording, retention/deletion/anonymisation procedure and authority, and spam control required before persistent enquiries are enabled.
3. Confirm the administrator provisioning/login and recovery procedure, including the initial authorized account(s).
4. Confirm media formats, size/dimension limits, signed-URL lifetime, and rights/confidentiality checks for uploaded assets.
5. Resolve the archive-versus-hard-delete and final validation/slug-normalisation details before applying the content-management migrations to a shared environment or building the dependent CMS workflow.

## Phase 5 — Implemented foundation

### Supabase tooling and environment

- **CONFIRMED IMPLEMENTED:** `@supabase/supabase-js`, `@supabase/ssr`, and the official `supabase` CLI are installed. The CLI initialized `supabase/config.toml` for the local workspace; local public sign-up is disabled and the local redirect allow-list uses `http://127.0.0.1:3000`.
- **CONFIRMED IMPLEMENTED:** `.env.example` documents exactly `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY`. `.env.local` remains ignored and no values were added.
- **CONFIRMED IMPLEMENTED:** the application does not instantiate a Supabase client until its relevant helper is called, so missing local credentials do not disrupt the existing mock-driven public build.

### Migration implementation

| Order | Migration | Contents |
| --- | --- | --- |
| 1 | `20260820000100_admin_authorization.sql` | UUID support, `content_status`, `admin_users`, and the non-exposed `private.is_admin()` helper. |
| 2 | `20260820000200_content.sql` | `services` and `case_studies`, optional Case Study Service foreign key, constraints, indexes, and timestamp triggers. |
| 3 | `20260820000300_enquiries.sql` | Private `enquiries`, approved status values, integrity checks, index, and timestamp trigger. |
| 4 | `20260820000400_security_and_storage.sql` | RLS, explicit table grants, published-content policies, private-enquiry policies, private `content-media` bucket, and administrator-only Storage policy. |
| 5 | `20260823000100_allow_anon_admin_helper_for_public_rls.sql` | Allows anonymous public-read policies to evaluate the private Administrator helper without exposing membership data. |
| 6 | `20260824000100_team_members.sql` | Adds Team/Partner profiles, validation, published ordering, timestamp trigger, grants, and published/admin RLS policies. |
| 7 | `20260829000100_service_content_structure.sql` | Approved optional Service sections, repeatable `service_approach_items` / `service_offerings`, indexes, timestamp triggers, transactional replacement function, grants, and published-parent/admin RLS. |
| 8 | `20260829000200_contact_and_clients.sql` | Final Contact fields, legacy-enquiry preservation, `clients`, integrity/index/trigger, and published/admin RLS. |
| 9 | `20260829000300_allow_service_role_enquiry_insert.sql` | Column-limited `service_role` enquiry insert grant for the validated server action; no anonymous policy or read access. |
| 10 | `20260903000100_admin_enquiry_delete.sql` | Grants authenticated callers the table privilege needed for deletion while an Administrator-only RLS policy remains the deciding authorization boundary. |

- **CONFIRMED IMPLEMENTED IN MIGRATIONS:** direct anonymous access is limited to published Services and Case Studies; there is no anonymous Enquiry policy. Authenticated non-administrators can only read their own administrator-membership row and published content.
- **CONFIRMED IMPLEMENTED IN APPLICATION BOUNDARIES:** the service-role client is server-only and reserved for later validated enquiry insertion and verified signed-media URLs. Ordinary content mutations are intended to use the cookie session and RLS, not the service role.
- **BLOCKED:** `npx supabase start` cannot run because `docker` and `podman` are unavailable. Consequently, migration execution, live RLS/Storage/Auth testing, and connection verification have not been claimed as complete.

### Deferred safeguards and workflow

- **CONFIRMED IMPLEMENTED 2026-08-29:** the approved Contact form inserts through a validated server action and a column-limited server-only grant. Direct anonymous enquiry reads/writes remain denied. Privacy notice, retention/deletion, and production spam controls remain launch decisions.
- **DEFERRED:** the Storage bucket has no final MIME, size, dimension, transformation, or signed-URL-lifetime configuration because those inputs remain unapproved. No UI can upload to it in this phase.
- **HISTORICAL PHASE-6 BOUNDARY:** no public route consumed database content at that point. The 2026-08-29 approved Service extension now connects only Home Services, the Service listing, and Service details to published database records; other mock-driven public content remains unchanged.

## Phase 8 media implementation — 2026-09-03

- **CONFIRMED IMPLEMENTED:** existing nullable `services.primary_image_path` / `primary_image_alt` and `case_studies.primary_image_path` / `primary_image_alt` columns are now managed by the protected CMS. Existing constraints continue to require non-blank alt text whenever a path exists. Images remain optional, including for published records.
- **CONFIRMED — NO MIGRATION REQUIRED:** migration `20260820000200_content.sql` already supplied the correct references and constraints, and `20260820000400_security_and_storage.sql` already supplied the private `content-media` bucket plus Administrator-only object policy. Phase 8 introduced no schema or policy change; clean shadow replay reports no drift.
- **CONFIRMED IMPLEMENTED:** object paths are unique per upload beneath the owning record. Replacement updates the row before deleting only the prior object; removal clears both columns before object deletion; a failed insert/update cleans the newly uploaded object. This favours a valid database reference over aggressive cleanup if Storage itself is temporarily unavailable.
- **PROPOSED technical safeguard:** Service and Case Study uploads accept JPEG, PNG, or WebP, verify MIME plus leading file signature, and allow at most 5 MiB. The Server Action body limit remains 6 MiB to accommodate form overhead.
- **TO BE CONFIRMED before production publication:** final allowed formats, maximum file size, minimum/maximum dimensions or aspect ratios, optimisation policy, orphan-retention/reconciliation procedure, asset ownership/licence, client permission, and confidentiality approval. No dimension/transformation rule was invented in Phase 8.

## Phase 9 published-content implementation — 2026-09-03

- **CONFIRMED IMPLEMENTED:** public Service and Case Study listing/detail queries use the cookie-oriented server client under existing RLS and also include explicit `status = 'published'` filters. This prevents an authenticated Administrator session from widening public page results.
- **CONFIRMED IMPLEMENTED:** lists order by `sort_order`, then title. Home selects `is_featured` only after published results are returned. Detail queries use unique slugs; absent and unpublished records resolve to HTTP 404.
- **CONFIRMED IMPLEMENTED:** Case Study → Service and reverse Service → Case Study reads are separate published-only queries. A draft related Service is never exposed through a published Case Study.
- **CONFIRMED — NO MIGRATION REQUIRED:** Phase 9 uses the existing entities, indexes, relationship, publication fields, media references, grants, and RLS policies. Database lint and the Phase 8 drift-free migration replay remain valid.
- `supabase/dev-samples/services.sql` and `supabase/dev-samples/case-studies.sql` are manual, idempotent local fixtures. The latter contains five fictional `sample-*` Case Studies with varied optional sections, relationships, ordering, featured state, and one draft record. Neither file is automatic production seed data.

## Pre-Phase-10 CRUD/deletion audit — 2026-09-03

- **NO MIGRATION REQUIRED:** existing RLS already restricts Team and Client deletion to `private.is_admin()`. Anonymous and authenticated non-administrator mutations remain denied. Enquiries intentionally have no `DELETE` grant or policy, including for Administrators.
- Team and Client are the only top-level CMS entities with approved permanent-delete UI. Each requires explicit form confirmation and a fresh server-side Administrator check. The application deletes the database row first, revalidates affected public/admin routes, and then removes only the record-owned private object path.
- Media deletion is limited to `team-members/<team-id>/profile/` or `clients/<client-id>/logo/`. A mismatched legacy/corrupt path is never removed. Storage cleanup failure leaves a private orphan and returns a visible warning; it cannot restore the already-deleted row. A future orphan reconciliation/retention procedure remains **TO BE CONFIRMED**.
- Service deletion remains unexposed pending the archive-versus-hard-delete decision. If later approved, the existing foreign keys would cascade its Approach/Offering children and set related `case_studies.service_id` to null; its owned primary image would also need scoped cleanup. Case Study deletion likewise remains unexposed pending the same policy and would require scoped primary-image cleanup.
- Enquiry deletion/anonymisation, retention duration, and authorized deletion-request workflow remain **TO BE CONFIRMED** production decisions. `Closed` does not delete a record.

### Client-resolved full CRUD deletion behavior

- **CONFIRMED:** the client subsequently required actual list-level deletion for Services, Case Studies, Team, Clients, and Enquiries. Migration 10 adds only the missing authenticated Enquiry `DELETE` privilege and Administrator-only RLS policy; anonymous and non-administrator deletion remains denied.
- Service deletion cascades only its owned Approach/Offering rows and sets related Case Study `service_id` values to null. Case Studies themselves remain intact. Service and Case Study primary images are removed only when their stored path matches the record-specific managed prefix.
- Team and Client deletion retains the existing row-first, record-owned private-media cleanup. No deletion action receives or uses a service-role credential.
- Enquiry deletion permanently removes the private row and has no media or dependent relationship. CMS deletion authority is resolved; production retention timing, legal/privacy wording, request identity verification, and anonymisation policy remain **TO BE CONFIRMED**.

## Phase 6 — Authentication and security implementation

- **CONFIRMED IMPLEMENTED:** email/password sign-in uses the cookie-oriented server Supabase client and an Administrator-only Server Action. There is no public registration, no client-side service-role usage, and no user enumeration in sign-in feedback.
- **CONFIRMED IMPLEMENTED:** `getAdministratorAccess()` calls `auth.getClaims()` to validate the current identity and then checks `admin_users`. `requireAdministrator()` redirects unauthenticated callers to `/admin/login` and authenticated non-members to `/admin/access-denied`.
- **CONFIRMED IMPLEMENTED:** `safeAdminReturnPath()` accepts only `/admin` or `/admin/...`, preventing external/open redirect destinations. Sign-out invalidates the local Supabase session and redirects to login.
- **CONFIRMED IMPLEMENTED:** `proxy.ts` runs only for `/admin` paths and refreshes cookie-based Auth sessions with `getClaims()`. Responses that receive refreshed Auth cookies preserve Supabase-provided cache-prevention headers.
- **TO BE CONFIRMED / BLOCKED:** no `.env.local`, local Supabase runtime, or approved remote development project exists. Therefore actual sign-in, membership, sign-out, migration, RLS, and Storage behavior cannot be live-tested yet.
- **DEFERRED:** password recovery, password-reset email configuration, account provisioning/recovery UI, multi-factor authentication, multiple roles, and all CMS/content/enquiry capabilities.

## Phase 7 — CMS data-access implementation

- **CONFIRMED IMPLEMENTED:** administrator-only server actions create/update Services and Case Studies with the migration-defined fields used by the MVP CMS: required editorial content, slug, draft/published state, listing order, featured selection, optional SEO overrides, and Case Study's optional single `service_id`.

### Approved Service content-model extension — 2026-08-29

- **CLIENT CONFIRMED:** each top-level Service contains title, summary, ordered Approach items, ordered internal Service Offerings, and optional Client Commitment / Quality Assurance copy. Offerings are children of one Service, not separate top-level Services.
- `service_approach_items` and `service_offerings` each own `id`, required `service_id`, title, description, non-negative `display_order`, and timestamps. Both use `ON DELETE CASCADE`, ordering indexes, and the shared updated-at trigger.
- Anonymous/authenticated public reads are permitted only when the parent Service is published. Authenticated writes require `private.is_admin()`; the replacement RPC is authenticated-only, security-invoker, and therefore keeps RLS active.
- The CMS validates repeatable items server-side and supports add, edit, remove, explicit order, move up/down, and one Save action. Empty optional top-level fields are stored as null and omitted from public output.
- `supabase/dev-samples/services.sql` is a manual, idempotent development fixture containing five clearly marked `sample-*` records with 2–5 Approach and 2–6 Offering items, mixed optional fields, draft/published state, and one test image path. Automatic seeding remains disabled; replace/remove these records before client content entry.

### Approved Contact and Clients extension — 2026-08-29

- **CONTACT:** the browser and server validate the exact approved fields. The server-only service-role client can insert only the eight enquiry columns; anonymous callers have no table policy, grant, read, or write capability. Admin list/detail views expose the submitted fields and retain the existing New/In review/Closed workflow.
- **LEGACY ENQUIRIES:** prior `name`, `organisation`, `telephone`, and `message` data are preserved through column renames. Required fields absent from historical records receive explicit `Not captured (legacy)` markers rather than fabricated business values.
- **CLIENTS:** `/admin/clients` supports create, edit, draft/published state, order, logo upload/change/remove, and confirmed deletion. JPEG/PNG/WebP files up to 5 MiB are signature-checked and stored privately under the Client path convention.
- **PUBLIC:** Home displays logos only, with Client names used as image alternative text. Only published ordered rows are queried; signed URLs expire after one hour, and an explicit empty state appears when no approved logos exist.
- **CONFIRMED LIVE:** migrations 8–9, database lint, administrator/non-administrator RLS, public visibility/order, signed rendering, logo lifecycle cleanup, enquiry insertion, and anonymous enquiry denial were exercised locally. Production privacy/retention and spam-control decisions remain unresolved launch gates.
- **CONFIRMED IMPLEMENTED:** enquiry actions can update only the approved status and closure timestamp. They do not create enquiries, add notes/assignments, or expose data to public users.
- **CONFIRMED IMPLEMENTED:** all CMS reads/mutations use the session/RLS client after `requireAdministrator()`; the service-role client remains unused by CMS work. Database constraints and RLS remain the final enforcement layer once migrations are applied.
- **DEFERRED:** primary-image path/alt-text fields are intentionally absent from CMS forms until the approved media workflow. Deletion is intentionally absent until the archive-versus-hard-delete policy is decided. Privacy/consent/retention/deletion and spam decisions still block public persistent enquiry submission.
- **BLOCKED:** no database connection is configured, so the migration-defined constraints, indexes, RLS policies, Storage policy, and actual CRUD behavior have not been exercised against Supabase.

## 2026-08-23 — Local backend activation verification

- **CONFIRMED LIVE:** Docker Desktop and the project-scoped Supabase CLI run the local PostgreSQL, Auth, REST, Storage, Studio, Realtime, and required supporting services. Optional local analytics is disabled because its log collector is incompatible with the available Docker log endpoint and is not used by the application. All five migrations replay successfully from a clean reset and database lint reports no schema errors.
- **CONFIRMED LIVE:** `services`, `case_studies`, `enquiries`, and `admin_users` exist with the approved constraints, indexes, triggers, foreign keys, RLS policies, and private helper. The `content-media` bucket exists and is private.
- **CONFIRMED LIVE:** anonymous callers read published Services and Case Studies only. Draft content is filtered; Enquiries and Administrator membership are not readable; content writes fail. Authenticated non-members cannot read draft/admin/enquiry data or perform protected writes.
- **CONFIRMED LIVE:** an ephemeral provisioned Administrator exercised Service and Case Study create/edit/publish/order/feature/relationship operations, Enquiry read/status transitions, constraint validation, and private Storage access under RLS. The account was deleted after verification.
- **CONFIRMED LIVE:** public signup is rejected while provisioned email/password identities can sign in. A permanent development Administrator still requires a trusted operator to create an Auth identity and add its UUID to `admin_users`; no password is stored in code, migrations, documentation, or Git.
- **CONFIRMED LIVE:** `.env.local` contains only CLI-issued local values and is ignored by Git. The service-role key remains server-only. Service public routes are now database-driven; unrelated public mock content remains intentionally unchanged.

## Pre-Phase-8 requirement change — Team / Partners

- `team_members` is a dedicated public-content entity and is never derived from `admin_users`. Required fields are `name`, `title`, `display_order`, and `status`; `bio`, `image_path`, `linkedin_url`, `email`, and `phone` are nullable.
- The existing `content_status` enum supplies draft/published visibility. Public/anonymous reads return published rows only; authenticated Administrators may create, read, update, publish/unpublish, and delete through `private.is_admin()` policies.
- Published listings order by `display_order ASC, name ASC`. `updated_at` uses the existing trigger function. No slug, individual route, role model, or extra relationship is required.
- Profile images remain in the private `content-media` bucket at `team-members/<member-id>/profile/<filename>`. Administrator uploads use the existing authenticated Storage RLS policy. Public pages query published records first, then use the existing server-only signing boundary; they never make the bucket public.
- Application validation accepts JPEG, PNG, or WebP images up to 5 MiB. A record can exist without an image. Changing/removing/deleting a profile cleans up the prior object where applicable.
- LinkedIn, email, and phone are optional. Empty strings are normalized to null and missing values produce no public action.
- **CONFIRMED LIVE:** migration 6 applied successfully. Catalog inspection and database lint verified constraints, index, trigger, grants, and RLS. Anonymous/non-admin callers see published rows only and cannot mutate; Administrators can create, edit, publish/unpublish, order, and delete.
- **CONFIRMED LIVE:** Administrator upload, replacement, removal, signed delivery, and delete cleanup succeeded in the private bucket. Anonymous direct reads and non-admin uploads failed as intended.
