# Collcat Website — Project Overview

## Status

**Current phase:** Phase 9 complete — Dynamic Public Website

**Backend activation:** Complete. Local Supabase, migrations, RLS, Auth, Storage, Next.js connectivity, Administrator provisioning, CMS operations, primary-media management, and published public Services/Case Studies were verified through Phase 9.

**Pre-Phase-8 requirement change:** Team/Partner profiles are now confirmed. Published profiles are database-driven on Home and `/team`; authorized administrators manage the separate `team_members` collection at `/admin/team`, including private Supabase Storage profile photos. This requirement does not make public team members CMS administrators and does not begin Phase 8.

**Pre-Phase-8 Service requirement change (completed 2026-08-29):** the client confirmed the final Service content structure. Repeatable Approach and internal Offering items, optional Client Commitment / Quality Assurance, CMS management, scoped published rendering, and removable local samples are implemented and validated. This milestone preceded the now-completed Phase 8.

**Pre-Phase-8 Contact/Clients change (completed 2026-08-29):** Contact uses the final approved eight-field set with validated private storage and admin review. A separate administrator-managed Clients collection supplies ordered published logos to Home through private signed Storage delivery. No Client detail/content features were added; this milestone preceded the now-completed Phase 8.

This repository is the independent implementation of the new Collcat website. The existing public website is reference-only for the company's branding, logo, visual identity, content direction, and general structure. Its source code, implementation, architecture, and deployment are out of scope.

## Confirmed decisions

- Frontend: Next.js, React, TypeScript, Tailwind CSS, and the App Router.
- Animation: Motion when appropriate and approved.
- Server-side functionality: Next.js.
- Backend platform: Supabase.
- Database: Supabase PostgreSQL; no second database is approved.
- Authentication: Supabase Auth when requirements call for it.
- File storage: Supabase Storage when requirements call for it.
- Development environment: localhost.
- Production hosting: TODO — To be decided during requirements/design phase.
- A protected admin dashboard is required. It must enable non-technical client users to manage services and projects/case studies/success stories without source-code changes.
- Contact enquiries are part of the required admin scope for review and management.
- Team/Partner profiles are a reusable, admin-managed public collection. Optional LinkedIn, email, and phone values render as accessible icons only when present.
- Clients are a minimal admin-managed collection of name, logo, display order, and publication state; Home visibly renders logos only.

## Phase 2A — Locked requirements

### Business objective

The new website is a professional, lead-generation website for a multi-disciplinary consultancy. It must communicate Collcat's approved capabilities, help visitors discover relevant services, demonstrate credibility through completed work, generate enquiries, and provide clear contact pathways.

### Public website requirements

| Page | Purpose and visitor goal | Major content | Primary CTA | Content status |
| --- | --- | --- | --- | --- |
| Home | Establish credibility and help visitors choose a next step. | Approved positioning, featured services, selected case studies, trust/company cues, contact prompt. | Explore services or make an enquiry. | Mixed: approved brand shell/static copy plus dynamic featured services/projects. |
| About | Help visitors understand Collcat and assess fit. | Approved company story, mission/vision, and credentials if approved. | View services or contact Collcat. | Static for MVP unless company editing is approved. |
| Services | Help visitors browse the active consultancy offer. | Service categories/cards, summaries, imagery, optional featured ordering. | View a service. | Dynamic, admin-managed. |
| Service detail `/services/[slug]` | Help a visitor understand one service and enquire. | Approved description, related subservices/content, media, related projects where applicable. | Make an enquiry. | Dynamic, admin-managed. |
| Projects / Case Studies | Demonstrate credibility through completed work. | Published case-study cards, summaries, related services, selected imagery. | View a case study. | Dynamic, admin-managed. |
| Project detail `/projects/[slug]` | Explain a single completed engagement or success story. | Story, challenge, approach, outcome, approved client attribution, media, related service. | Discuss a similar need / contact Collcat. | Dynamic, admin-managed. |
| Contact | Let a visitor initiate contact confidently. | Approved contact channels, location if approved, enquiry form, privacy notice if required. | Send enquiry. | Mixed: contact details may be admin-managed; enquiry submission is dynamic. |

### Phase 2B — Final sitemap and information architecture

#### Final public sitemap — CONFIRMED

```text
/
├── /about
├── /services
│   └── /services/[slug]
├── /projects                 (public label: Case Studies)
│   └── /projects/[slug]
├── /team
└── /contact
```

The required public information hierarchy is Home → section listing → detail page for dynamic Services and Case Studies. About, Team, and Contact are top-level destinations. Team is a listing only; no individual member route is required.

#### Final admin sitemap — CONFIRMED

```text
/admin                        Dashboard
├── /admin/services            Services
├── /admin/projects            Projects / Case Studies
├── /admin/team                Team / Partners
└── /admin/enquiries           Enquiries
```

These are the required top-level admin destinations. Create/edit views are necessary to perform the confirmed CRUD scope, but their exact nested route pattern is **PROPOSED** for the later technical-design phase; they are not additional admin navigation areas. `/admin/company` and `/admin/settings` remain **TO BE CONFIRMED** and are excluded from the MVP sitemap.

#### Navigation structure

- **CONFIRMED:** Public navigation must provide direct access to Home, About, Services, Case Studies, Team, and Contact.
- **PROPOSED:** Use a flat primary navigation rather than a service dropdown. The listing page is the service discovery entry point; each service detail is reached from that page, featured content, or relevant CTA.
- **PROPOSED:** Label `/projects` as **Case Studies** in public navigation while retaining the confirmed `/projects` URL namespace. This preserves a concise URL and makes the content's completed-work purpose clear.
- **PROPOSED:** Give Contact visual emphasis as the global conversion route. Footer navigation should repeat the same required public destinations and approved contact/legal links only.
- **CONFIRMED:** Admin navigation is separate from public navigation and is visible only to authorized administrators.

#### URL and slug rules

- **CONFIRMED:** Static public URLs are `/`, `/about`, `/services`, `/projects`, `/team`, and `/contact`. Dynamic service URLs use `/services/[slug]`; dynamic case-study URLs use `/projects/[slug]`. Team members do not have profile-detail URLs.
- **PROPOSED:** Slugs are human-readable, lowercase, hyphen-separated, unique within their content type, and derived from approved editorial titles. A service and a case study may use the same slug because their namespaces differ.
- **PROPOSED:** Reserved static segments must not be used as dynamic slugs. Published content receives page-specific metadata; unpublished content has no public detail page.
- **CONFIRMED:** Admin URLs are not public-content URLs and must not be indexed.

#### Page hierarchy and content state

| Page | Hierarchy role | Content classification | Required state |
| --- | --- | --- | --- |
| Home | Root / discovery | Mixed static shell plus selected dynamic content | Show only published featured items; use an intentional empty fallback if no featured items exist. |
| About | Top-level trust page | STATIC in MVP | Approved company content; no admin area unless separately confirmed. |
| Services | Dynamic-content listing | DYNAMIC / ADMIN-MANAGED | Show published services; provide an empty state if none are published. |
| Service detail | Service child | DYNAMIC / ADMIN-MANAGED | Render only a published matching service; unknown/unpublished slug resolves to public not-found. |
| Case Studies | Dynamic-content listing | DYNAMIC / ADMIN-MANAGED | Show published case studies; provide an honest empty state if none are published. |
| Case-study detail | Case-study child | DYNAMIC / ADMIN-MANAGED | Render only a published matching case study; unknown/unpublished slug resolves to public not-found. |
| Team / Partners | Top-level people listing | DYNAMIC / ADMIN-MANAGED | Show published profiles in approved display order; omit missing optional contact actions. |
| Contact | Top-level conversion page | Mixed static contact details plus DYNAMIC enquiry submission | Provide validation, submission success/error feedback, and a clear completion state. |
| Admin sections | Protected management | DYNAMIC / ADMIN-MANAGED | Unauthorized access is denied; empty lists explain that no records exist and retain the relevant creation path. |

#### Content relationships and flows

- **PROPOSED — Services → Case Studies:** A service may have zero or more related case studies. A case study may optionally name one primary related service in MVP. Do not introduce multiple-service tagging in MVP unless later confirmed.
- **CONFIRMED — public visibility:** Only published services, case studies, and team members appear in public listings, feature areas, and detail routes where applicable. Draft/unpublished content remains admin-only.
- **CONFIRMED — Admin → public content:** Authorized administrators manage the source content in Services, Projects/Case Studies, and Team/Partners; publishing controls whether that content is visible on public routes.
- **CONFIRMED — Contact → enquiry:** A visitor reaches Contact through direct navigation or a CTA, submits a validated enquiry, receives a completion/success-or-error state, and authorized administrators review the resulting enquiry in `/admin/enquiries`.
- **TO BE CONFIRMED:** Enquiry notification delivery, recipients, retention/deletion, and the exact submission confirmation wording.

#### Required absence, empty, and error structures

- **CONFIRMED:** A public not-found response is required for unknown or unpublished service and case-study slugs.
- **CONFIRMED:** Services and Case Studies listings require an empty state when there are no published records; the state must not imply nonexistent work or services.
- **CONFIRMED:** Admin Services, Projects, and Enquiries require an empty-list state and actionable validation/error feedback.
- **PROPOSED:** Administrative detail records that are missing or no longer accessible should show a clear unavailable state rather than expose data or fail silently.
- **TO BE CONFIRMED:** Whether legal pages become public routes; they are excluded until their content is approved.

#### SEO information-architecture considerations

- **CONFIRMED:** Public services and case studies need stable, readable, unique URLs and page-specific metadata.
- **CONFIRMED:** Published content is crawlable; admin routes, drafts, unpublished records, and enquiry data are not indexable.
- **PROPOSED:** Use canonical URLs based on the final public paths and maintain a route-level not-found response for absent content. Redirect policy for changed published slugs is **FUTURE** until editorial migration requirements are known.

### Client confirmation items

- Choose public terminology: **recommended MVP label: “Case Studies”**, with “Projects” acceptable if the client prefers simpler language. The content must represent completed work or success stories, not duplicate services.
- Confirm the active services, subservices, approved claims, final copy, service order, and which services are featured.
- Confirm case-study availability, client-name permissions, result/metric evidence, confidentiality rules, and media rights.
- Confirm company content editing needs, legal pages, contact details, social links, enquiry recipients, notifications, retention, consent wording, and spam-protection requirements.
- Confirm admin users/roles, whether there is one administrator or multiple content editors, and the required mobile-admin expectation.
- TODO — To be decided during requirements/design phase: approved logo/media asset source and rights, analytics, localization, hosting, and future expansion needs.

## Reference-analysis status

The analysis below is based on the publicly rendered reference website reviewed on 2026-08-20. It does not authorize copying its code, content, design, technical architecture, or deployment. It records what was visible at review time and distinguishes evidence from recommendations.

### Observed website summary

- **OBSERVED:** Collcat presents itself as a multi-disciplinary consultancy, covering funding, investment, management, information technology, marketing and branding, legal, financial, accounting, tax, engineering, and aviation services.
- **OBSERVED:** The visible public experience has a common header, a service-led navigation model, a common contact conversion section, and a multi-column footer.
- **OBSERVED:** The home page leads with the message “unlocking financial success and technological innovation,” a contact CTA, a service-card grid, and a contact enquiry form.
- **OBSERVED:** The displayed business contact details are `info@collcat.com`, `+977 98123456789`, and Dillibazar, Kathmandu. These must be confirmed before reuse.
- **INFERRED:** The reference is primarily a lead-generation and credibility website, rather than an authenticated product or ecommerce application.
- **TO BE CONFIRMED:** The active service catalogue, exact client messages, business contact details, and the new site's conversion goals.

## Reference page inventory

The following routes were visibly reachable from the reference navigation or its home-page service links. “Dynamic candidate” is a future-content assessment, not evidence of the reference implementation.

| Page / route | Purpose and main sections | Important visible content and media | CTAs | Dynamic candidate |
| --- | --- | --- | --- | --- |
| Home `/` | Brand introduction; hero, service overview, contact section, footer. | Consultancy positioning; 11 service cards; blurred office hero image; contact details. | Primary: Contact us. Secondary: Learn more per service; Send Message. | Yes — services and contact details; enquiry handling to confirm. |
| About us `/about` | Explain company identity, mission, and vision. | “Who are we?”, company profile, mission, vision. No main-page imagery observed. | No dedicated in-content CTA observed. | Yes — narrative and leadership/company facts may change. |
| Projects `/projects` | Showcase the service portfolio. | “We Provide Best in Class Finance & Business Solutions”; service-name list with directional arrows; hero image. | No clearly labeled primary CTA observed. | Yes — likely a service catalogue; actual project/case-study intent to confirm. |
| Contact `/contact` | Generate enquiries. | Contact form; email, phone, and location; hero image. | Primary: Send Message. | Yes — contact details and enquiry destination/processing. |
| Funding Consultancy `/service/funding-consultancy` | Describe funding offer. | Private equity / joint venture; loans; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Investment Consultancy `/service/investment-consultancy` | Describe investment offer. | Project identification, PMS, M&A, valuation, venture funding; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Management Consultancy `/service/management-consultancy` | Describe management offer. | Management, HR, restructuring, risk, business modelling, structure, policy; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Information Technology `/service/information-technology` | Describe IT offer. | Software, web design, hardware/networking, cloud, storage, analysis, ERP; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Marketing and Branding `/service/marketing-and-branding` | Describe marketing offer. | Marketing and branding consultancy, AI digital marketing, website development, video/content creation; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Legal Consultancy `/service/legal-consultancy` | Describe legal offer. | Corporate legal, registration/licensing, liquidation, tax disputes, suits, compliance, solicitor work; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Financial Consultancy `/service/financial-consultancy` | Describe financial offer. | Cost, ratios, risk, investment planning, budgeting, due diligence, feasibility, restructuring; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Accounting Consultancy `/service/accounting-consultancy` | Describe accounting offer. | Accounting, training, tax returns, audit support, software implementation, reporting, compliance; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Tax Consultancy `/service/tax-consultancy` | Describe tax offer. | Tax planning, tax consultancy, full-audit support; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Engineering Consulting `/service/engineering-consulting` | Describe engineering offer. | Design, BOQ, DPR, IEF/EIA reports, property valuation; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |
| Aviation Consulting `/service/aviation-consulting` | Describe aviation offer. | Parts, aircraft/sector analysis, cost management, planning, receivables/payables, payroll; service images; shared contact section. | Primary: Send Message. | Yes — service and subservice copy/images. |

### Navigation, structure, and UX observations

- **OBSERVED:** Desktop header includes the Collcat lion mark and wordmark, Home, About us, a Services disclosure, Projects, and a visually emphasized Contact Us control.
- **OBSERVED:** At a narrow viewport, primary links are replaced by a hamburger control. The expanded mobile menu was not inspected, so its menu behavior is **TO BE CONFIRMED**.
- **OBSERVED:** The footer repeats the logo, social icons, quick links, categorised service links, and placeholder-looking Privacy Policy and Terms & condition links with no destination.
- **OBSERVED:** Each service detail page follows a repeating pattern: category hero, subservice content with contextual images, then the shared contact section.
- **OBSERVED:** No rendered CSS animation was detected during review. The service area showed duplicated/oversized presentation in a full-page capture, so robust layout behaviour is an improvement opportunity, not an intentional effect to preserve.
- **INFERRED:** A new website should prioritise predictable navigation and a short, clear path from a service to enquiry.

## Keep / improve / remove for the new website

### Keep

- **Keep the Collcat name and lion-mark direction, subject to asset approval.** It is the clearest recognisable identity cue.
- **Keep the broad consultancy portfolio structure.** The visible services establish the company’s cross-disciplinary proposition.
- **Keep service-to-enquiry pathways.** Category detail pages and contact CTAs support the apparent lead-generation purpose.
- **Keep the core contact information pattern.** Email, telephone, and location are useful trust and conversion cues, after confirmation.

### Improve

- **Improve service hierarchy and naming.** Eleven high-level offerings are difficult to scan; group and prioritise active services after client confirmation.
- **Improve message clarity.** The homepage mixes finance and IT while the portfolio is much broader; define a concise, approved value proposition.
- **Improve content quality and consistency.** Several visible descriptions vary in length, terminology, and polish; use an editorial review and consistent service template.
- **Improve conversion design.** Give every key page one unambiguous primary CTA, clarify form expectations, and add confirmation/error states when implemented.
- **Improve responsive and layout resilience.** The mobile navigation exists, but the full-page desktop view exposed an oversized/duplicated services presentation that should not be carried forward.
- **Improve accessibility.** Use explicit labels, keyboard-operable disclosures, meaningful social-link labels, valid legal links, and contrast/focus verification.

### Remove

- **Remove empty legal-link destinations until approved content exists.** Links with no destination create a broken expectation.
- **Remove repeated boilerplate where it obscures page-specific value.** Keep conversion content, but make it concise and intentional.
- **Remove unconfirmed service claims and outdated contact details.** They must not be assumed from the reference.

## Proposed sitemap for the new website

### Public pages

- Home — introduce the approved proposition and direct visitors to services or enquiry.
- About — present approved company story, mission, vision, and credentials.
- Services — provide an overview and routes into approved active service categories.
- Service detail `/services/[slug]` — one reusable route pattern for each approved service; avoids unnecessary one-off pages.
- Contact — provide approved contact channels and a contact form if confirmed.
- Privacy Policy — only if required and approved.
- Terms & Conditions — only if required and approved.

### Admin pages

The Phase 1 proposed sitemap has been superseded by the Phase 2A confirmed protected admin areas above. Administration is a confirmed requirement; its exact roles and optional company/settings modules remain to be confirmed.

## Client questions / to confirm

1. Which of the 11 visible service categories and subservices are currently active and should appear on the new site?
2. What is the approved primary positioning: finance, technology, integrated consultancy, or another focus?
3. Are the displayed contact details, office location, and social profiles current and approved for publication?
4. Is “Projects” intended to be a service listing, a case-study portfolio, or both? Are there approved project/case-study assets and permissions?
5. Which content beyond services, case studies, and enquiries should the client edit after launch, and who will manage it?
6. How many admin users/roles are required, and who is authorised to publish content?
7. Should enquiries be stored, emailed, both, or neither? Who receives notifications and what consent/retention rules apply?
8. Are customer authentication, payments, online sales, appointment booking, or client portals required now or later?
9. Are there legal, regulatory, professional-disclaimer, privacy, terms, cookie, SEO, accessibility, language, or analytics requirements?
10. Which logo files, fonts, image assets, brand guidelines, and usage rights are approved for the new site?
11. What future expansion is expected: new services, offices, markets, languages, recruitment, articles, or case studies?

## Open requirements

- TODO — To be decided during requirements/design phase: final company positioning, approved company/service/case-study copy, direct contact details, and publishable case-study attribution/outcomes.
- TODO — To be decided during requirements/design phase: exact administrator provisioning/recovery procedure, initial authorized accounts, and any future notification/integration requirement.
- TODO — To be decided during requirements/design phase: privacy/consent/retention/deletion requirements, spam protection, media validation limits and rights, analytics, legal, and production hosting.

## Phase 4 architecture impact

- **CONFIRMED:** The MVP will use separate `services`, `case_studies`, and private `enquiries` data entities, together with Supabase Auth identities and an administrator-membership boundary. A Case Study may hold one optional primary Service relationship; the relationship never merges the two content types.
- **CONFIRMED:** Public routes can only read records in the published state. Enquiries have no public read path. The approved public URL structure remains `/services/[slug]` and `/projects/[slug]`.
- **PROPOSED:** `/admin/login` remains the entry route for a cookie-backed Supabase Auth session. Only accounts present in the administrator-membership boundary may access `/admin` or mutate dynamic content.
- **TO BE CONFIRMED before persistent public enquiries or production launch:** the privacy notice/basis, consent wording, retention period, deletion/anonymisation procedure and authority, spam protection, and final content/assets/rights.
- **FUTURE:** Multiple admin roles, customer accounts, CRM integration, multiple Service relationships, galleries, and all scope excluded by the Phase 2 implementation lock.

## Phase 5 foundation status

- **CONFIRMED IMPLEMENTED:** Version-controlled Supabase migrations, a local Supabase CLI configuration, an ignored local environment strategy, typed server-only Supabase clients, administrator-membership helpers, and unpublished public-content repositories now exist.
- **CONFIRMED UNCHANGED:** Public routes still use their explicit UI-only mock data. The contact form remains local-only and no remote Supabase project, credentials, enquiry persistence, admin CMS, admin login UI, or media upload workflow has been configured.
- **BLOCKED:** Migrations and RLS cannot be executed against a local stack until Docker Desktop or Podman is installed and available on PATH, or a separately approved non-production Supabase project is supplied.

## Phase 6 authentication and security status

- **CONFIRMED IMPLEMENTED:** `/admin/login` provides the email/password Administrator login entry; `/admin` uses a protected route group, verified Supabase claims, and `admin_users` membership. A server-side logout is available in the protected navigation and access-denied state.
- **CONFIRMED IMPLEMENTED:** unauthenticated requests are redirected to login with a validated internal `/admin` return path. Authenticated users without an `admin_users` row receive `/admin/access-denied` and no protected content.
- **CONFIRMED IMPLEMENTED:** a Next.js 16 `proxy.ts` refreshes cookie sessions only for `/admin` paths. Authorization remains server-side and is never delegated solely to Proxy.
- **DEFERRED:** password recovery, administrator provisioning UI, CMS workflows, and public dynamic data. Live Auth/RLS verification remains blocked until a local stack or approved development project/credentials is available.

## Phase 7 Admin CMS status

- **CONFIRMED IMPLEMENTED:** protected administrator routes now include Services listing/create/edit, Case Studies listing/create/edit, and private Enquiries listing/inspection/status updates. Services and Case Studies remain separate types; `/projects` remains the public Case Studies namespace.
- **CONFIRMED IMPLEMENTED:** CMS mutations validate on the server and independently call `requireAdministrator()` before using the session/RLS client. Draft/published state, listing order, Home-featured selection, optional Case Study → Service relationship, and approved SEO/story fields are supported.
- **DEFERRED:** delete/archive controls, primary-image/media controls, enquiry creation, notifications, and public dynamic content replacement. The unresolved archive/delete policy and enquiry privacy/spam gates remain unchanged.
- **BLOCKED:** no local or approved remote Supabase environment is configured, so live CMS/Auth/RLS validation has not occurred.

## Source of truth

- `AGENTS.md`: permanent implementation rules.
- `docs/ARCHITECTURE.md`: approved application structure and boundaries.
- `docs/DESIGN-SYSTEM.md`: visual and interaction decisions.
- `docs/DATABASE.md`: Supabase and data decisions.
- `docs/FEATURES.md`: approved feature scope.
- `docs/DEVELOPMENT-PLAN.md`: phased delivery plan.
- `docs/DECISIONS.md`: decision log.
- `docs/PAGE-SPECIFICATION.md`: Phase 2D page hierarchy and cross-page state specification.
- `docs/COMPONENT-UI-ARCHITECTURE.md`: Phase 2E reusable UI and rendering-boundary specification.
- `docs/PHASE-2-APPROVAL.md`: Phase 2 final review, decision classification, blockers, and Phase 3 scope boundary.

## Current implementation status — 2026-09-03

- **Phase 8 Media / Image Management is complete.** Services and Case Studies use their existing optional primary-image path/alt columns, private Supabase Storage, protected CMS upload/replace/remove controls, and signed server-side retrieval.
- No Phase 8 database migration was required. The existing bucket, RLS policies, content constraints, and service-role signing boundary were retained and live-verified.
- Phase 8 completed the private primary-media lifecycle and signed delivery boundary that Phase 9 now consumes.

## Phase 9 dynamic public status — completed 2026-09-03

- Home featured Services and Case Studies, `/services`, `/services/[slug]`, `/projects`, and `/projects/[slug]` now resolve published CMS data through the server-only published-content repository. The temporary public mock module has been removed.
- Listings use `sort_order`, Home uses `is_featured`, detail routes use published slugs, and unknown or unpublished slugs return the shared public HTTP 404 state. Listings retain truthful empty states and structure-matched loading UI.
- Primary images keep the Phase 8 private-path/signed-URL flow. Case Studies expose their optional published related Service; Service details expose ordered published Case Studies related through `case_studies.service_id`.
- Five idempotent, removable development Services and five fictional development Case Studies support local visual testing. One record of each type remains draft for visibility testing. They are not production content and must be replaced or removed before approved client publication.
- Phase 10 has not started.
- **Local development note:** the checked-in Supabase CLI configuration uses `5522x` ports because Windows reserves the former default `5432x` range on the development machine. `.env.local` points to `http://127.0.0.1:55221` and remains ignored.
