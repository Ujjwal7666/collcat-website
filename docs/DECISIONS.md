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

## Open decisions

- TODO — To be decided during requirements/design phase: detailed field sets, admin roles/authentication flow, data schema, policy model, testing strategy, integrations, legal/privacy requirements, approved assets, and production hosting.
