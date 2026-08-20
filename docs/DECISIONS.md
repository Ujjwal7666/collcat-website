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

## Open decisions

- TODO — To be decided during requirements/design phase: requirements, sitemap, design system, data schema, admin needs, authentication, dynamic content model, testing strategy, and production hosting.
