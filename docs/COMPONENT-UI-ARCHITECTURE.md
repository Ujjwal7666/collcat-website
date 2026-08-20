# Component and UI Architecture

## Status and scope

This Phase 2E specification defines the minimum reusable UI building blocks and rendering responsibilities for the approved MVP. It is not code, a file/folder layout, a dependency choice, or a detailed page implementation plan.

- **CONFIRMED:** Prefer small reusable components over repeated route markup; keep the public and protected admin shells separate.
- **CONFIRMED:** Server Components are the default in the future Next.js App Router implementation. Client Components are added only where browser interaction or client-only state is necessary.
- **PROPOSED:** Component names below are descriptive implementation targets and may be adjusted for clarity without changing responsibility.
- **TO BE CONFIRMED:** Rich-text editor need, image-upload interaction details, exact admin fields, auth/session UX, and notification behavior.
- **FUTURE:** General-purpose visual builder, advanced data grid, multi-step workflows, analytics widgets, and component-library expansion.

## Shared shells and layouts

| Building block | Responsibility | Rendering default |
| --- | --- | --- |
| `PublicLayout` | Shared public document shell, header, route content, and footer. | Server Component. |
| `PublicHeader` | Brand link, public navigation, active state, and Contact CTA. | Server by default; small client boundary only for mobile disclosure state. |
| `PublicFooter` | Approved public links, verified contact/legal/social content. | Server Component. |
| `AdminLayout` | Protected admin shell, navigation, route content, and account/session controls. | Server Component; protection is enforced server-side in a future phase. |
| `AdminNavigation` | Dashboard, Services, Case Studies, and Enquiries navigation. | Server by default; client boundary only if a responsive disclosure requires it. |

## Shared UI primitives

| Component | Responsibility | Rendering / interaction boundary |
| --- | --- | --- |
| `Container` | Applies the approved content width and responsive gutters. | Server Component. |
| `Section` | Applies semantic section spacing and optional subdued surface. | Server Component. |
| `SectionHeading` | Eyebrow, serif title, and optional supporting text. | Server Component. |
| `Button` | Primary, secondary, tertiary, and destructive action presentation. | Server by default; client only when it owns browser-only interaction. |
| `TextLink` | Accessible inline or navigational link treatment. | Server Component. |
| `StatusBadge` | Text-labelled content/enquiry/publish status. | Server Component. |
| `MediaFrame` | Approved aspect ratio, media fallback, alt-text contract, and safe image treatment. | Server Component. |
| `EmptyState` | Truthful zero-content state with a contextual next action where authorized. | Server Component. |
| `FormField` | Label, control, help text, required/optional indication, and validation message structure. | Server by default; client only when immediate browser feedback is needed. |
| `FeedbackMessage` | Accessible success, warning, error, or informational result state. | Server Component. |

## Content and page modules

| Module | Used by | Responsibility | Rendering default |
| --- | --- | --- | --- |
| `Hero` | Home; optional detail introductions. | Approved page message, supporting copy, CTA group, optional media. | Server Component. |
| `ServiceCard` | Home, Services, related content. | Service summary and route to service detail. | Server Component. |
| `ServiceGrid` | Home, Services. | Published service-card collection or empty state. | Server Component. |
| `ProjectCard` | Home, Case Studies, related content. | Case-study summary and route to detail. | Server Component. |
| `ProjectGrid` | Home, Case Studies, service detail. | Published project-card collection or contextual absence state. | Server Component. |
| `CaseStudyStory` | Case-study detail. | Story, challenge, approach, and outcome sections when data is approved. | Server Component. |
| `CTASection` | Public conversion points. | Clear Contact or contextual destination CTA. | Server Component. |
| `ContactForm` | Contact. | Accessible enquiry fields, validation messaging, submitting/result state. | Client Component around the interactive form; server-side validation/submission remains mandatory. |
| `ContactChannels` | Contact; optional Home prompt. | Approved email/phone/location/contact pathways. | Server Component. |

## Admin modules

| Module | Used by | Responsibility | Rendering default |
| --- | --- | --- | --- |
| `AdminPageHeader` | All admin sections. | Page title, context, and authorized primary action. | Server Component. |
| `ContentList` | Services and Projects admin. | List records with essential identity, status, and management action. | Server Component. |
| `ContentEditorForm` | Service and project create/edit views. | Structured fields, media association, draft/publish control, validation, and feedback. | Client boundary only for required form/media interaction; submission/authorization remains server-side. |
| `PublishStatusControl` | Content editor forms. | Explicit draft/published change. | Client only if immediate interaction is needed. |
| `DestructiveAction` | Content management. | Archive/delete confirmation and feedback. | Client boundary for confirmation; server-side authorization/action. |
| `EnquiryList` | Enquiries admin. | Private enquiry list and current handling status. | Server Component. |
| `EnquiryDetail` | Enquiries admin. | Submitted detail and authorized handling-status action. | Server by default; client only for status interaction. |

## Server and client component rules

### Server Components — CONFIRMED default

- Public layouts, static content, service/case-study listings and details, public cards, related-content regions, empty states, not-found/error content, admin shell, admin navigation, lists, and initial admin record views.
- Benefits: keep data access and authorization near the server, minimise browser JavaScript, and maintain crawlable published public content.

### Client Components — CONFIRMED limited use

- Mobile public/admin navigation disclosure.
- Contact form field interaction, submission-pending state, and accessible immediate feedback.
- Admin content editor interactions that cannot be handled by a standard server-rendered form, such as an approved media-picker interaction, publish-status toggle, or destructive-action confirmation.

### Boundary rules — CONFIRMED

- Keep client boundaries narrow: pass serializable display data into a focused interactive component rather than converting an entire page or layout to a Client Component.
- Client Components do not contain privileged data access, authorization logic, service-role credentials, or the sole validation rule.
- Browser feedback complements—not replaces—server-side validation and authorization.

## Loading, error, empty, and access states

| State | Required behavior |
| --- | --- |
| Public route loading | Use structure-matched loading placeholders where loading UI is warranted; do not display fake records. |
| Public route error | Show concise, recoverable error feedback and a safe next path; preserve public shell where possible. |
| Public dynamic not-found | Show a public not-found page for absent or unpublished service/case-study slugs. |
| Public zero-content | Show an intentional empty state for no published services/case studies; omit optional home feature blocks when appropriate. |
| Contact validation/submission | Associate errors with fields, announce result feedback, prevent duplicate submitting state, and keep entered values where safely appropriate. |
| Admin route loading | Use practical list/detail/form placeholders without exposing record data. |
| Admin access denied | Deny access without revealing protected content; future auth flow determines the exact redirect/message. |
| Admin list/detail error | Explain unavailable data/action without silently failing; retain non-destructive navigation. |
| Admin empty list | Explain no records exist and provide the permitted creation action. |

## Reuse and consistency rules

- **CONFIRMED:** Cards, forms, buttons, media frames, headings, feedback, statuses, and empty states use the Phase 2C design-system tokens rather than one-off styling.
- **CONFIRMED:** Do not create a separate visual component system for Services versus Case Studies when the needs are structurally shared.
- **PROPOSED:** Specialised page modules compose shared primitives; they do not become generic “everything” components.
- **FUTURE:** Pagination controls, filters/search, richer editor modules, image galleries, dashboard analytics, and multi-role permissions are added only if later requirements justify them.
