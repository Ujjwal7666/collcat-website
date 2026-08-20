# Phase 2 Final Review and Implementation Scope Lock

## Approval status

**APPROVED WITH BLOCKERS**

Phase 2 planning is internally consistent and the MVP scope is locked. The project may enter **Phase 3 — Implementation** only after the listed implementation prerequisites are resolved at the appropriate point in Phase 3. Those prerequisites do not authorize scope expansion.

## Review outcome

### Requirements — approved

- **CONFIRMED:** Collcat is a professional, lead-generation website for a multi-disciplinary consultancy.
- **CONFIRMED:** Services and Case Studies are separate dynamic concepts: Services describe the offer; Case Studies describe completed work or success stories.
- **CONFIRMED:** A protected admin CMS is required for Services, Case Studies/Projects, and Enquiries.
- **CONFIRMED:** Contact enquiries require validated submission and authorized admin review.
- **CONFIRMED:** No unapproved product area is part of the MVP.

### Sitemap and information architecture — approved

- **CONFIRMED public routes:** `/`, `/about`, `/services`, `/services/[slug]`, `/projects`, `/projects/[slug]`, `/contact`.
- **CONFIRMED admin routes:** `/admin`, `/admin/services`, `/admin/projects`, `/admin/enquiries`.
- **CONFIRMED:** Published content is public; drafts, enquiries, and admin actions are protected. Detail pages have not-found handling and dynamic lists have truthful empty states.
- **PROPOSED:** `/projects` is labelled **Case Studies** in public navigation; Contact receives visual emphasis in primary navigation.

### Design system — approved

- **CONFIRMED:** The deep-plum/light-neutral palette, serif display/system-sans body typography, spacing grid, component states, media rules, accessibility baseline, and motion principles are the MVP design baseline.
- **CONFIRMED:** The system is responsive, professional/corporate, accessible by design, and compatible with the approved public/admin structures.
- **TO BE CONFIRMED:** Official logo/media assets and legal/social-footer content.

### Page specification — approved

- **CONFIRMED:** Every approved public route and admin area has a documented content hierarchy.
- **CONFIRMED:** Public/admin loading, empty, error, access-denied, form-feedback, and not-found states are specified where needed.
- **CONFIRMED:** No extra pages or admin modules were introduced.

### Component and UI architecture — approved

- **CONFIRMED:** Public and admin use distinct shared layouts; shared primitives and content modules avoid duplication.
- **CONFIRMED:** Server Components are the future default. Client Components are limited to mobile disclosure, contact-form interaction, and narrowly scoped admin interactions.
- **CONFIRMED:** Components use the Phase 2C design system and support the required route states.

## Final classification

### Confirmed — implementation-ready decisions

- Next.js App Router, React, TypeScript, Tailwind CSS, Next.js server-side functionality, and Supabase as the only backend platform/PostgreSQL database.
- Local development; no production-hosting configuration at this stage.
- The complete public/admin route map above.
- Public navigation: Home, About, Services, Case Studies, Contact; protected admin navigation: Dashboard, Services, Case Studies, Enquiries.
- Dynamic, admin-managed Services, Case Studies, and Enquiries; published-only public visibility.
- Optional single primary Service relationship per Case Study in MVP; a Service can have zero or more related Case Studies.
- Protected admin access, server-side validation/authorization, future Supabase Auth evaluation, and future RLS/least-privilege design.
- Responsive/mobile-first design, WCAG 2.2 AA implementation target, SEO foundations, image optimisation, error/not-found/empty states, and reduced-motion support.
- Phase 2C design tokens and the Phase 2D/2E page/component baseline.

### Proposed — acceptable unless business approval changes it

- Public label **Case Studies** for `/projects`.
- Flat public primary navigation with a visually emphasized Contact CTA.
- Lowercase hyphenated slugs unique within their content namespace.
- One optional primary Service per Case Study in MVP; no filters/search/pagination/multi-service tagging.
- Home feature blocks show published featured records and use omission/truthful fallback when no records exist.
- Local-safe Georgia/system-sans typography; restrained card elevation and motion.

### To be confirmed — Phase 3 decision gates

| Item | Classification | Implementation impact |
| --- | --- | --- |
| Exact Service and Case Study fields | Blocks dynamic schema, admin forms, and production content records. Decide before implementing those data flows. |
| Exact admin create/edit URLs | Can be decided during implementation before admin route work; does not change top-level sitemap. |
| Authentication entry/session flow and admin role model | Blocks protected-admin implementation. Decide early in Phase 3. |
| Enquiry status vocabulary | Blocks final enquiry workflow/form management behavior; decide before implementing Enquiries admin. |
| Enquiry retention, deletion, consent, and privacy requirements | Blocks enabling production enquiry collection; decide before contact data is stored or launched. |
| Media workflow, limits, and rights | Blocks storage/upload implementation; decide before media administration is implemented. |
| Final approved public content, logo, and imagery | Does not block structural development; blocks approved publishing and launch. |
| Legal/privacy pages and footer content | Does not block core route structure; blocks legal-link publication and contact-form launch if required by applicable policy. |
| Email notifications/recipients | Can safely remain future scope; not required for admin enquiry review unless later confirmed. |
| Production hosting | Can safely remain future scope; blocks deployment only, not local implementation. |

### Future — explicitly outside MVP

- Admin company/settings modules, multiple granular roles, revisions, scheduled publishing, advanced analytics/dashboard KPIs, search/filter/pagination, multi-service case-study tagging, blog/news, testimonials, booking, payments, customer accounts, client portal, localization, dark mode, custom font replacement, and integrations not yet approved.

## Phase 3 implementation scope

### Phase 3 will implement

Subject to resolving the relevant decision gates before each dependent work item:

- The approved public routes: Home, About, Services/detail, Case Studies/detail, and Contact.
- The approved public/shared UI and design-system baseline: responsive design, accessibility requirements, SEO foundations, image optimisation/fallbacks, loading/error/empty/not-found states, and restrained motion where appropriate.
- The protected admin shell and the required admin Dashboard, Services, Case Studies/Projects, and Enquiries areas.
- Supabase integration only as needed for the approved dynamic content: PostgreSQL records, authentication/authorization, storage/media, and Row Level Security after their Phase 3 decisions are defined.
- Service and Case Study CRUD/publish visibility, contact/enquiry submission with validation and admin review, and the approved media workflow.
- Proportionate tests and verification for public routes, protected access, content states, form validation, and build/lint quality.

### Phase 3 will not implement

- Any route, data model, admin module, integration, or UI feature outside the confirmed MVP.
- A second database, CMS, authentication provider, or production hosting configuration.
- Email notifications unless confirmed.
- Legal/privacy content, publishing of unapproved client information/assets, or unverified case-study outcomes.
- Future capabilities listed above, including payments, booking, customer accounts, client portal, blog/news, analytics, advanced editor workflows, and localization.
- Dark mode or a custom font without a later approved design decision.

## Phase 3 execution rules

- Resolve each decision gate before implementing the dependent schema, auth, storage, form, or content-publishing flow.
- Record technical choices, schema/policy design, and any approved dependency in `docs/DECISIONS.md` before materially changing the established architecture.
- Preserve the Phase 2 sitemap, design system, page specification, and component boundaries unless a documented requirement change justifies revision.
- Do not treat proposed/future items as confirmed scope.
