# Database and Supabase

## Approved platform

Supabase is the sole approved backend platform. Its PostgreSQL database is the project's database. Supabase Auth and Supabase Storage may be used if and when requirements require them.

## Phase 0 constraints

- No database tables, migrations, schemas, storage buckets, Row Level Security policies, authentication flows, or service clients are created in this phase.
- Do not add a separate database or a database abstraction layer without explicit approval.
- Do not put secrets in source control or expose privileged credentials to client-side code.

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

## Phase 1 analysis impact

- The visible reference suggests possible future records for services, service media, contact details, and enquiries. These are candidates only, not an approved schema.
- Contact-form processing, storage, notification, consent, retention, and access requirements are unknown. Do not create a table, bucket, policy, or integration until they are approved.
- A future content-management or enquiry workflow may require protected roles, but no evidence establishes an admin or authentication requirement.
