# Collcat Website — Project Overview

## Status

**Current phase:** Phase 1 — Requirements and Reference Analysis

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

- **TODO — To be decided during requirements/design phase:** No public evidence establishes an admin dashboard requirement.
- If approved, a minimal protected content-management area may be needed for services, service detail content/media, contact details, and enquiries. Its routes, roles, and scope must be decided before architecture or database work.

## Client questions / to confirm

1. Which of the 11 visible service categories and subservices are currently active and should appear on the new site?
2. What is the approved primary positioning: finance, technology, integrated consultancy, or another focus?
3. Are the displayed contact details, office location, and social profiles current and approved for publication?
4. Is “Projects” intended to be a service listing, a case-study portfolio, or both? Are there approved project/case-study assets and permissions?
5. Which content should the client edit after launch, and who will manage it?
6. Is an admin dashboard required, or is a developer-managed/static initial launch sufficient?
7. Should enquiries be stored, emailed, both, or neither? Who receives notifications and what consent/retention rules apply?
8. Are customer authentication, payments, online sales, appointment booking, or client portals required now or later?
9. Are there legal, regulatory, professional-disclaimer, privacy, terms, cookie, SEO, accessibility, language, or analytics requirements?
10. Which logo files, fonts, image assets, brand guidelines, and usage rights are approved for the new site?
11. What future expansion is expected: new services, offices, markets, languages, recruitment, articles, or case studies?

## Open requirements

- TODO — To be decided during requirements/design phase: business goals, audiences, content, sitemap, and page requirements.
- TODO — To be decided during requirements/design phase: brand assets and final visual design system.
- TODO — To be decided during requirements/design phase: dynamic content, roles, administration, authentication, and integrations.
- TODO — To be decided during requirements/design phase: analytics, legal, SEO, performance, and hosting requirements.

## Source of truth

- `AGENTS.md`: permanent implementation rules.
- `docs/ARCHITECTURE.md`: approved application structure and boundaries.
- `docs/DESIGN-SYSTEM.md`: visual and interaction decisions.
- `docs/DATABASE.md`: Supabase and data decisions.
- `docs/FEATURES.md`: approved feature scope.
- `docs/DEVELOPMENT-PLAN.md`: phased delivery plan.
- `docs/DECISIONS.md`: decision log.
