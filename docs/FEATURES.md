# Features

## Requirements status

The Phase 1 reference inventory remains contextual evidence. The requirements below define the new website MVP; they do not authorize implementation yet.

## Confirmed dynamic content

| Content type | Classification | Required capability |
| --- | --- | --- |
| Services | DYNAMIC / ADMIN-MANAGED | Admin users can create, list, edit, publish/unpublish, and archive/delete services; manage service descriptions, categories, ordering, featured status where used, media, and SEO-friendly URL slugs. |
| Projects / case studies / success stories | DYNAMIC / ADMIN-MANAGED | Admin users can create, list, edit, publish/unpublish, and archive/delete published work; manage related service, content, media, ordering/featured status where used, and SEO-friendly URL slugs. |
| Enquiries | DYNAMIC / ADMIN-MANAGED | Visitors can submit validated enquiries; authorized admins can view, inspect, and update a handling status. |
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

- TODO — To be decided during requirements/design phase: approved active services, primary journeys, acceptance criteria, service priority, and final public terminology.
- TODO — To be decided during requirements/design phase: enquiry notification, consent, retention, deletion/archival, and anti-spam requirements.
- TODO — To be decided during requirements/design phase: administrator roles, publishing authority, media workflow, and optional company/settings management.
- TODO — To be decided during requirements/design phase: case-study field set, confidentiality rules, blog, testimonial, booking, payment, customer authentication, and client-portal scope.
- TODO — To be decided during requirements/design phase: analytics, legal, SEO, accessibility, and localization requirements.

## Feature documentation rule

Before implementation, add each approved feature's purpose, intended users, acceptance criteria, data needs, access rules, and relevant dependencies here or in a linked feature brief.
