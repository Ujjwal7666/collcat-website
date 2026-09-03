# Features

## Team / Partners — confirmed pre-Phase-8 requirement

- Home includes a database-driven Team/Partners section and `/team` provides the dedicated public listing. No individual profile route or slug is required.
- Only published `team_members` records appear publicly, ordered by `display_order` and then name.
- A reusable profile card supports a private-Storage profile photo, full name, position/title, optional short biography, and optional LinkedIn, email, and phone actions.
- Public contact/social actions use recognizable, accessible icons with labels/tooltips. An absent optional value produces no icon, placeholder, or disabled control.
- `/admin/team` supports protected list, create, edit, publish/unpublish, ordering, profile-image upload/change/remove, and delete operations through the existing Administrator authorization and RLS boundaries.
- Team members and `admin_users` are separate concepts: public profiles do not grant CMS access, and CMS administrators are not automatically public profiles.

## Requirements status

The Phase 1 reference inventory remains contextual evidence. The requirements below define the new website MVP; they do not authorize implementation yet.

## Confirmed dynamic content

| Content type | Classification | Required capability |
| --- | --- | --- |
| Services | DYNAMIC / ADMIN-MANAGED | Admin users can create, list, edit, publish/unpublish, and archive/delete services; manage service descriptions, categories, ordering, featured status where used, media, and SEO-friendly URL slugs. |
| Projects / case studies / success stories | DYNAMIC / ADMIN-MANAGED | Admin users can create, list, edit, publish/unpublish, and archive/delete published work; manage related service, content, media, ordering/featured status where used, and SEO-friendly URL slugs. |
| Enquiries | DYNAMIC / ADMIN-MANAGED | Visitors can submit validated enquiries; authorized admins can view, inspect, and update a handling status. |
| Clients | DYNAMIC / ADMIN-MANAGED | Administrators manage a client name, private-Storage logo, publication state, and display order; Home shows published logos only. |
| Company information | CLIENT-CONFIRMATION REQUIRED | Keep static in MVP unless the client confirms content self-management is useful. |
| Site settings/contact details | CLIENT-CONFIRMATION REQUIRED | Keep static in MVP unless the client confirms a small company/settings administration area. |

## Public website requirements

- **Home:** Professional positioning, routes to services and case studies, selected dynamic content, and a clear contact path.
- **About:** Approved company narrative and credibility content. It is static in the MVP unless confirmed otherwise.
- **Services and service detail:** Fully dynamic public discovery of the active service portfolio, with unique readable URLs and direct enquiry CTA.
- **Case Studies (recommended public label):** Fully dynamic published-work listing and detail pages, distinct from services.
- **Contact:** Validated visitor enquiry form and clear approved contact pathways.

## Phase 2B information architecture decisions

- **CONFIRMED:** Services and Case Studies have independent listing and detail routes: `/services` → `/services/[slug]` and `/projects` → `/projects/[slug]`.
- **CONFIRMED:** Public visitors see published dynamic content only; admins manage drafts/published content through the protected admin areas.
- **PROPOSED:** The public label for `/projects` is **Case Studies**. Each case study may optionally reference one primary service in MVP; a service can therefore surface zero or more related case studies.
- **CONFIRMED:** Public service/case-study pages link to Contact for conversion. A submitted contact enquiry becomes an admin-reviewable record; it is never exposed as public content.
- **CONFIRMED:** Unknown or unpublished public slugs need a public not-found response. Empty Services/Case Studies listings and empty admin lists need explicit, truthful empty states.
- **TO BE CONFIRMED:** Multiple related services per case study, filtering/search, pagination, featured-content selection rules, and changed-slug redirect policy.

## MVP case-study model recommendation

Use **Case Studies** as the preferred visitor-facing label because it communicates evidence of completed work and distinguishes the area from Services. “Projects” can be used instead if preferred by the client.

Minimum required editorial fields should be decided before schema design. The recommended MVP candidate set is:

- Title and URL slug.
- Short summary.
- Related service.
- Story/description.
- Challenge, approach/solution, and outcome/result sections when the information is available.
- Client name only when permission exists; otherwise an anonymised industry/context label.
- Date/year, featured status, publish status, and selected image/media with alt text.

No field is final until the client confirms content availability and confidentiality requirements. Do not require unverified metrics, client identities, or every story section for all records.

## Admin CMS requirements

The admin is a protected, minimal CMS for non-technical client users. It must provide clear navigation, simple labelled forms, validation, success/error feedback, image/media selection/upload when required, explicit publish state, and confirmation before destructive actions.

| Admin section | Purpose | Required actions |
| --- | --- | --- |
| `/admin` | Orient the user and route them to work. | View concise content/enquiry summary if useful; navigate to Services, Case Studies, and Enquiries. No advanced analytics is required. |
| `/admin/services` | Manage the active public service catalogue. | Create; list/read; edit; publish/unpublish; archive or delete with confirmation; associate/manage approved media. |
| `/admin/projects` | Manage public case studies/projects. | Create; list/read; edit; publish/unpublish; archive or delete with confirmation; link related service; associate/manage approved media. |
| `/admin/enquiries` | Review incoming leads. | List/read; view submitted detail; update handling status. Deletion/retention process is CLIENT-CONFIRMATION REQUIRED. |
| `/admin/clients` | Manage the Home client-logo collection. | Create; edit; publish/unpublish; order; upload/change/remove logo; delete with confirmation. |

- Protected access is required for all admin routes.
- Basic rich text/content editing may be used if justified during design; advanced workflows, revisions, scheduling, granular permissions, analytics, and bulk operations are not MVP requirements.
- The admin should be usable on common smaller screens where practical, but desktop-first content management is acceptable unless the client specifies otherwise.

## Authentication and authorization requirements

- Public visitors access public content only.
- Authorized administrators access the admin dashboard and manage dynamic content.
- Supabase Auth is the approved authentication mechanism to evaluate in technical design.
- Basic route protection and authorization are required. Exact roles, invitation/onboarding flow, password policy, and multi-admin permissions are CLIENT-CONFIRMATION REQUIRED.

## Contact and enquiry requirements

- A visitor enquiry form is required.
- Form inputs require server-side validation, clear inline feedback, success/failure feedback, and spam-protection consideration.
- Valid enquiries must be available to authorized admins in `/admin/enquiries`.
- Enquiry status should support at least a practical review workflow; exact labels are to be defined during technical design.
- Email notification, recipient(s), confirmation email, consent wording, privacy policy, retention period, and deletion/archival rules are CLIENT-CONFIRMATION REQUIRED.
- **CLIENT CONFIRMED 2026-08-29:** required fields are First Name, Last Name, Email Address, Title, and Company. Business Phone, Questions/Comments, and Country are optional. No additional Contact form fields are approved.

## Non-functional requirements

- **Responsive design:** mobile-first public pages; administration usable on practical smaller screens.
- **Accessibility:** semantic structure, keyboard operation, focus visibility, labelled controls, text alternatives, contrast, reduced motion, and accessible form errors.
- **Performance:** optimise images, avoid unnecessary client JavaScript, preserve fast public navigation, and define image sizes/alt text.
- **SEO:** readable unique service/project URLs, page-specific metadata, semantic headings, crawlable published content, and no indexing of admin routes.
- **Security:** protected admin routes, Supabase authorization/RLS design before implementation, server-side validation, least privilege, no privileged secret exposure.
- **Maintainability:** reusable content templates, clear publishing rules, typed boundaries, documented content model, and no unnecessary dependencies.
- **Error handling:** public not-found/error states and actionable admin/form errors.

## Requirement priority

### Must have

- Professional responsive public site: Home, About, Services/detail, Case Studies/detail, Contact.
- Dynamic, admin-managed services and case studies.
- Protected admin dashboard: Services, Projects/Case Studies, Enquiries.
- Supabase-backed dynamic content and protected admin authentication/authorization in the future implementation phase.
- Validated contact form, enquiry storage/review, core accessibility, SEO, responsive behavior, image optimisation, and error states.

### Should have

- Featured/order controls, publish/unpublish controls, related service on case studies, media management, enquiry-status workflow, and email notification if confirmed.

### Nice to have

- Editable company information/settings, richer content editing, selected dashboard summaries, and enhanced smaller-screen admin optimisation.

### Future

- Multiple granular roles, content revisions, scheduled publishing, advanced reporting/analytics, blog/news, testimonials, booking, payments, customer accounts, client portal, localization, and other integrations.

## Content inventory

| Content type | Evidence in reference | Classification |
| --- | --- | --- |
| Company information | About narrative, mission, vision. | DYNAMIC CANDIDATE |
| Consultancy services | Eleven named service categories and detailed subservice descriptions. | DYNAMIC CANDIDATE |
| Service imagery | A hero image and multiple contextual images on service-detail pages. | DYNAMIC CANDIDATE |
| Contact information | Email, phone, and Kathmandu location. | DYNAMIC CANDIDATE |
| Contact enquiry | Name, company, contact number, email address, and query fields. | UNKNOWN |
| Social links | Facebook, Instagram, and X icons are visible in the footer. Destinations were not confirmed. | UNKNOWN |
| Legal links | Privacy Policy and Terms & condition links are visible without destinations. | UNKNOWN |
| Projects / case studies | A Projects page lists service categories; no individual project/case-study records were observed. | UNKNOWN |

No visible blog, news, testimonials, careers, ecommerce catalogue, checkout, customer account, or client portal was observed.

## Phase 1 reference context

| Candidate | Why dynamic | Information to store | Likely manager / cadence | Admin likely? |
| --- | --- | --- | --- | --- |
| Service categories and details | The portfolio is extensive and may evolve; a single source avoids repeated manual edits. | Name, slug, summary, body, subservices, ordering, status, SEO fields. | Marketing/content owner; occasional changes. | Likely if the client wants self-service edits. |
| Service images | Visual assets pair with individual service topics and may be refreshed. | Asset, alt text, caption/association, ordering, usage rights. | Marketing/content owner; occasional. | Likely alongside service editing. |
| Company/about content | Mission, vision, and company facts can change. | Approved narrative, credentials, leadership content if approved. | Management/marketing; infrequent. | Optional. |
| Contact details and social links | Accuracy directly affects enquiries. | Email, phones, address, map/social URLs, availability. | Management/marketing; infrequent but high-impact. | Optional. |
| Enquiries | A visible form suggests a lead-capture intent, but its current processing is not established. | Submitted fields, consent, status, recipient/audit metadata only if approved. | Sales/admin; ongoing. | Likely if storing/tracking enquiries is approved. |
| Projects/case studies | The current route could evolve into a portfolio, but no records were observed. | Title, summary, services, media, permissions, publishing status. | Marketing/project team; occasional. | Only if case studies are approved. |

## Feature decisions still required

- TODO — To be decided during requirements/design phase: approved active Services, final content, service priority, and final public terminology if “Case Studies” is not retained.
- TODO — To be decided during requirements/design phase: enquiry consent, retention, deletion/anonymisation, and anti-spam requirements; notifications remain future scope.
- TODO — To be decided during requirements/design phase: administrator provisioning/recovery, media validation/rights workflow, and optional company/settings management.
- TODO — To be decided during requirements/design phase: Case Study confidentiality decisions, blog, testimonial, booking, payment, customer authentication, and client-portal scope.
- TODO — To be decided during requirements/design phase: analytics, legal, localization, and production hosting requirements.

## Feature documentation rule

Before implementation, add each approved feature's purpose, intended users, acceptance criteria, data needs, access rules, and relevant dependencies here or in a linked feature brief.

## Phase 3E — MVP workflow decisions

This is a feature-level decision record; the conceptual fields and Phase 4 technical-design input are maintained in `docs/DATABASE.md`.

### Services and Case Studies

- **CONFIRMED 2026-08-29:** Services require title, slug, summary, publication state, listing order, and flexible ordered Approach and internal Offering items. Client Commitment and Quality Assurance are optional and disappear entirely when empty. Home-featured selection remains optional; SEO overrides and one optional primary image are not required to publish.
- **CONFIRMED:** Case Studies require title, slug, summary, story, publication state, and listing order. The primary related Service, challenge, approach, outcome, client/context, date/year, media, and SEO overrides are optional so unapproved evidence is never implied.
- **CONFIRMED:** A Case Study may optionally relate to one primary Service. Services and Case Studies remain independent content types and lists.
- **FUTURE:** Multiple related Services, filtering, search, pagination, galleries, revisions, scheduling, and richer content blocks.

### Administration and access

- **CONFIRMED:** All admin routes and mutations require an authenticated, authorized administrator. A signed-in account without administrator authorization must not receive private content.
- **PROPOSED:** The MVP has one Administrator access level and a non-navigational `/admin/login` entry. Unauthenticated visitors redirect to sign in; unauthorized signed-in users receive a generic access-denied state.
- **FUTURE:** Invitations, editors/reviewers, SSO, granular permissions, and audit-log tooling.

### Enquiries

- **CONFIRMED 2026-08-29:** capture required First Name, Last Name, Email Address, Title, and Company; Business Phone, Questions/Comments, and Country are optional. Authorized administrators can view every supplied value and move the enquiry through **New**, **In review**, and **Closed**.
- **CONFIRMED:** This is a private, lightweight enquiry review flow—not a CRM. Closing an enquiry does not delete it.
- **TO BE CONFIRMED before persistent public submission:** privacy/consent wording and basis, retention duration, deletion/anonymisation procedure, deletion authority, and spam protection.
- **FUTURE:** Notifications, auto-replies, assignment, notes, tags, exports, and CRM integrations.

### Media

- **CONFIRMED:** Services and Case Studies may have one optional primary image in MVP. An authorized administrator will manage it in a future admin flow; meaningful media needs descriptive alt text.
- **CONFIRMED:** Supabase Storage is the intended future MVP solution for this optional media.
- **TO BE CONFIRMED before production publication:** asset ownership, licence, client permission, and confidentiality confirmation.
- **FUTURE:** Galleries, video, documents, focal-point controls, and a shared asset library.

## Phase 4 architecture decisions

- **CONFIRMED:** The public Services and Case Studies features are backed by separate records and public reads may return only published records. A Case Study's optional primary-Service reference provides the only MVP relationship.
- **CONFIRMED:** Enquiries are private. A visitor does not receive database read access or an enquiry-management capability; authorized administrators review and update the three approved statuses.
- **CONFIRMED IMPLEMENTED 2026-08-29:** The public form submits to a validated Next.js server boundary rather than directly to Supabase. Production privacy/retention and spam safeguards remain launch gates.
- **PROPOSED:** Primary images remain optional content fields. Administrators upload/manage them through a private Storage workflow; published public pages receive time-limited server-generated URLs rather than a public bucket listing.
- **TO BE CONFIRMED:** The policy required to enable persistent public enquiry submission and exact image upload restrictions.

## Phase 5 foundation status

- **CONFIRMED IMPLEMENTED:** The future Services/Case Studies public data boundary exists but is not attached to any page, preserving the approved temporary fixture experience until the dynamic-public phase.
- **CONFIRMED IMPLEMENTED IN MIGRATIONS:** published-only public reads, private Enquiries, the optional Case Study → Service relationship, and administrator-managed content/storage boundaries.
- **DEFERRED:** Admin dashboard functionality, login UI and route enforcement, CRUD, media selection/upload, signed-media rendering, and all Enquiry submission/review UI behavior.

## Phase 6 authentication feature status

- **CONFIRMED IMPLEMENTED:** Administrators can use `/admin/login` to sign in, receive an internal-only return path, access the protected `/admin` foundation route after membership verification, and sign out.
- **CONFIRMED IMPLEMENTED:** an authenticated account that is not an administrator sees the generic access-denied result and can sign out to use a different account.
- **DEFERRED:** the dashboard remains an access-confirmation placeholder; Services, Case Studies, and Enquiries management are still Phase 7 CMS work.

## Phase 7 CMS feature status

- **CONFIRMED IMPLEMENTED:** Services and Case Studies each have protected list, empty, create, edit, validation, error, publication-state, ordering, and featured-selection experiences. Case Studies retain one optional primary Service relationship.
- **CONFIRMED IMPLEMENTED:** Enquiries have protected list, empty, unavailable, inspection, and status-update experiences. The approved Contact form now creates privately reviewable records through the server-only insertion boundary.
- **CONFIRMED IMPLEMENTED 2026-08-29:** Contact intake is active through browser/server validation and a least-privilege server-only insert boundary. Direct anonymous Enquiry access remains disabled.
- **CONFIRMED IMPLEMENTED 2026-08-29:** Clients have protected list/create/edit/delete routes, publication/order controls, private logo lifecycle, published-only signed Home rendering, and a public empty state. No detail routes or additional Client content exist.
- **TO BE CONFIRMED:** archive versus hard-delete policy before any destructive control is added; media validation and rights before primary-image controls are added.
- **DEFERRED:** CMS media upload, galleries, public dynamic rendering, enquiry intake, notifications, CRM features, and all advanced roles.

## Phase 8 media feature status — completed 2026-09-03

- **CONFIRMED IMPLEMENTED:** protected Service and Case Study forms support one optional primary image, required alt text when an image exists, current-image preview, replacement, and removal.
- **CONFIRMED IMPLEMENTED:** uploads are server-validated and administrator-authorized, stored privately, referenced by path in PostgreSQL, and never exposed as permanent public URLs. Public delivery is signed server-side only after a published-content query.
- **CONFIRMED IMPLEMENTED:** upload/database failures clean newly created objects; replacement/removal targets only the previous path belonging to that record. Image absence never blocks draft or publication.
- **PROPOSED:** JPEG, PNG, WebP and 5 MiB are current technical safeguards pending final media rules. Exact dimensions, optimisation, retention/reconciliation, and rights/confidentiality approval remain **TO BE CONFIRMED**.
- **EXCLUDED/FUTURE:** galleries, multiple-image relationships, shared media search/library, focal points, documents/video, automated transformations, and Case Study public dynamic integration.

## Phase 9 dynamic public feature status — completed 2026-09-03

- **CONFIRMED IMPLEMENTED:** published, ordered Services and Case Studies drive Home feature regions, listing pages, and reusable slug detail pages. Draft/archived records never appear and cannot resolve publicly.
- **CONFIRMED IMPLEMENTED:** Service and Case Study cards use stored summaries and signed primary images; detail pages use metadata overrides/fallbacks, accessible images, optional sections, breadcrumbs, and existing CTA treatments.
- **CONFIRMED IMPLEMENTED:** Case Study details link an optional published related Service. Service details show ordered published related Case Studies and omit the region when empty.
- **CONFIRMED IMPLEMENTED:** listing empty states, listing loading placeholders, recoverable public query errors, and HTTP 404 states exist without fabricated content.
- **REMOVED:** the Phase 3 temporary Service/Case Study public mock module. Manual local `sample-*` database records replace it for development viewing and remain explicitly removable.
- **EXCLUDED/FUTURE:** filters, search, pagination, multiple Service relationships, galleries, changed-slug redirects, revisions, scheduling, analytics, and Phase 10 work.

## Pre-Phase-10 CMS CRUD and deletion-safety audit — 2026-09-03

| Entity | Create | Read | Update | Delete | Current / recommended behavior |
| --- | --- | --- | --- | --- | --- |
| Services | Yes | Yes | Yes | Not exposed | Keep draft/unpublish available. Hard-delete versus archive is **TO BE CONFIRMED** because deletion would cascade Approach/Offering items, detach related Case Studies, and require primary-image cleanup. |
| Service Approach items | Yes, in Service editor | Yes | Yes/reorder | Yes, on Save | Replace the owning Service's ordered collection transactionally; these are dependent content, not independent top-level records. |
| Service Offering items | Yes, in Service editor | Yes | Yes/reorder | Yes, on Save | Replace the owning Service's ordered collection transactionally; these are dependent content, not independent top-level records. |
| Case Studies / Projects | Yes | Yes | Yes | Not exposed | Keep draft/unpublish available. Hard-delete versus archive and primary-image cleanup are **TO BE CONFIRMED**. |
| Team | Yes | Yes | Yes | Yes | Confirmed permanent delete. Delete the row first, then remove only media owned by `team-members/<id>/profile/`; report cleanup failure without risking another record's object. |
| Clients | Yes | Yes | Yes | Yes | Confirmed permanent delete. Delete the row first, then remove only media owned by `clients/<id>/logo/`; report cleanup failure without risking another record's object. |
| Enquiries | Public validated submission | Admin list/detail | Status only | No | Keep deletion unavailable until retention, anonymisation, deletion authority, and legal/privacy requirements are approved. Closing is workflow state, not deletion. |

- Every admin read and mutation remains behind Administrator route/action checks and RLS. Confirmation is mandatory for the two permanent-delete controls.
- Deleting Team or Client content immediately removes it from public queries after route revalidation. Database deletion is not rolled back if subsequent private-Storage cleanup fails; the CMS reports the possible orphan for later reconciliation.
- Services and Case Studies deliberately remain without a destructive control. The database relationship is already safe (`Service` children cascade; `Case Study.service_id` becomes null), but that technical behavior does not resolve the editorial deletion policy.
- No other admin-managed content collection exists. `admin_users` is authorization membership, not CMS content, and is outside this CRUD matrix.

### Client-resolved CRUD correction

The later client instruction requiring actual deletion supersedes the earlier Service/Case Study/Enquiry deferral above.

| Entity | Create | Read | Update | Delete |
| --- | --- | --- | --- | --- |
| Services | Yes | Yes | Yes | Yes, confirmed from list |
| Service Approach / Offering items | Yes | Yes | Yes/reorder | Yes through Service editing or parent cascade |
| Case Studies / Projects | Yes | Yes | Yes | Yes, confirmed from list |
| Team | Yes | Yes | Yes | Yes, confirmed from list |
| Clients | Yes | Yes | Yes | Yes, confirmed from list |
| Enquiries | Public intake | Admin list/detail | Status update | Yes, confirmed from list |

- Every admin list places a visible Delete icon/action beside Edit or Inspect. A modal confirmation separates opening the destructive action from submitting it, and every Server Action independently verifies the confirmation and Administrator authorization.
- Successful deletion returns to the refreshed list with success feedback. Published records disappear from public queries through database deletion and route revalidation.
- Permanent Enquiry deletion is now client-approved CMS behavior. This resolves CMS deletion authority, but the production retention duration, privacy wording, request-verification procedure, and anonymisation requirements remain **TO BE CONFIRMED**.
