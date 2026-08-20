# Database and Supabase

## Approved platform

Supabase is the sole approved backend platform. Its PostgreSQL database is the project's database. Supabase Auth and Supabase Storage may be used if and when requirements require them.

## Planning-phase constraints

- No database tables, migrations, schemas, storage buckets, Row Level Security policies, authentication flows, or service clients are created in this phase.
- Do not add a separate database or a database abstraction layer without explicit approval.
- Do not put secrets in source control or expose privileged credentials to client-side code.

## Confirmed conceptual data requirements

No schema is defined in this document. The following entities are conceptual requirements for later technical design:

| Entity | Purpose | Key relationships / concerns |
| --- | --- | --- |
| Services | Publish the active consultancy catalogue and its detail pages. | May have category/subservice structure, ordering, featured/published state, service media, and SEO slug. Exact fields TBD. |
| Projects / case studies | Publish completed-work stories independently from Services. | In the MVP, may optionally relate to one primary service; a service may be related to zero or more case studies. Client identity and outcomes require permissions/verification; includes published/featured state, media, and SEO slug. |
| Enquiries | Enable admins to review visitor contact submissions. | Includes validated submitted data, review status, timestamps, retention/privacy rules, and limited authorized access. Exact fields TBD. |
| Media/assets | Supply approved service/project media. | Alt text, associations, access control, file limits, and retention must be defined before Storage use. |
| Admin identity | Protect administration. | Supabase Auth identity and authorization boundary; exact roles/permissions TBD. |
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

## To define

- TODO — To be decided during requirements/design phase: Supabase project setup and local development workflow.
- TODO — To be decided during requirements/design phase: schema, entities, relationships, migrations, and seed data.
- TODO — To be decided during requirements/design phase: authentication needs, user roles, and authorization model.
- TODO — To be decided during requirements/design phase: dynamic content model, storage needs, retention, and backup expectations.
- TODO — To be decided during requirements/design phase: required environment variable names and `.env.example` contents.

## Phase 1 and 2A requirements impact

- Services, projects/case studies, enquiries, media/assets, and protected admin identity are confirmed conceptual needs. This is still not an approved schema.
- Contact-form processing, notifications, consent, retention, exact fields, role model, media limits, and optional company settings remain undecided. Do not create a table, bucket, policy, or integration until technical design is approved.
- Supabase Auth is the approved future authentication mechanism; authentication code and Supabase configuration are out of scope for Phase 2A.

## Phase 2 final approval gate

- **CONFIRMED:** Phase 3 may design and implement only the Supabase capabilities necessary for Services, Case Studies, Enquiries, approved media, and protected administrator access.
- **TO BE CONFIRMED before dependent implementation:** exact content/enquiry fields, enquiry statuses and retention, admin roles, Row Level Security policy model, media upload/retention constraints, and consent/privacy requirements.
- **FUTURE:** Email notification, additional dynamic company settings, and any unapproved integration are not assumed by the schema or platform design.
