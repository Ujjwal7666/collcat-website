# Page and Wireframe Specification

## Status and boundaries

This document completes Phase 2D planning for the Phase 2A/2B MVP. It specifies content hierarchy and functional regions, not visual mockups, pixel layouts, copy, or implementation.

- **CONFIRMED:** Public routes are Home, About, Services/detail, Case Studies/detail, and Contact. Admin routes are Dashboard, Services, Projects/Case Studies, and Enquiries.
- **CONFIRMED:** Public dynamic content is published-only; admin routes are protected.
- **PROPOSED:** Public pages share a header, conversion-aware content structure, and footer. Admin uses a distinct protected application shell rather than the public footer/header.
- **TO BE CONFIRMED:** Final content, service priority, credibility proof, case-study assets/permissions, contact details, legal notice, and enquiry confirmation text.
- **FUTURE:** Additional public pages, dashboard analytics, filters/search, and extra admin modules.

## Public page specifications

### Home `/`

**Visitor goal:** Understand Collcat's value and choose Services, Case Studies, or Contact.

```text
Public header
├── Hero
│   ├── Approved positioning and concise supporting statement
│   └── Primary contact CTA + secondary services CTA
├── Company introduction
│   └── Brief approved company/credibility summary → About
├── Services
│   └── Published featured services → Service detail / Services listing
├── Featured case studies
│   └── Published featured case studies → Case-study detail / Case Studies listing
├── Why Collcat
│   └── Approved differentiators only; no invented metrics or claims
├── Conversion CTA
│   └── Clear route to Contact
├── Contact prompt
│   └── Approved contact channels and/or Contact CTA; not a duplicate full form by default
└── Public footer
```

- **CONFIRMED:** Featured content shows published records only.
- **PROPOSED:** If no featured service/case study exists, use a truthful fallback or omit that feature block; do not fabricate placeholders.
- **TO BE CONFIRMED:** Final hero message, approved trust proof, and whether home contact prompt includes any form fields.

### About `/about`

**Visitor goal:** Assess Collcat's identity, credibility, and fit.

```text
Public header
├── Page introduction
├── Company story
├── Mission and vision / approved values
├── Approved credibility or leadership content, if supplied
├── Services or Contact CTA
└── Public footer
```

- **CONFIRMED:** Static MVP content unless company administration is later approved.
- **TO BE CONFIRMED:** Leadership, credentials, awards, partner logos, statistics, and imagery.

### Services `/services`

**Visitor goal:** Browse the active consultancy offer and select a relevant service.

```text
Public header
├── Page introduction
├── Published service listing
│   └── Service card → /services/[slug]
├── Contact CTA
└── Public footer
```

- **CONFIRMED:** Services are dynamic and admin-managed; only published records appear.
- **CONFIRMED:** Empty state is explicit if no services are published.
- **PROPOSED:** No filtering or search in MVP; ordering follows approved admin-managed order when that control is implemented.

### Service detail `/services/[slug]`

**Visitor goal:** Understand the service and make an enquiry.

```text
Public header
├── Service introduction
│   ├── Name, approved summary, and approved hero media
│   └── Contact CTA
├── Service description and approved subservice/content areas
├── Related case studies (if published and related)
│   └── Case-study card → /projects/[slug]
├── Conversion CTA
└── Public footer
```

- **CONFIRMED:** Unknown or unpublished slug returns public not-found.
- **PROPOSED:** Omit the related-case-studies region if no published relationship exists.
- **TO BE CONFIRMED:** Final service field set and service-detail media availability.

### Case Studies `/projects`

**Visitor goal:** Review completed work or success stories that demonstrate capability.

```text
Public header
├── Page introduction
├── Published case-study listing
│   └── Case-study card → /projects/[slug]
├── Services or Contact CTA
└── Public footer
```

- **CONFIRMED:** This is distinct from Services and contains completed work only.
- **CONFIRMED:** Empty state is explicit if no case studies are published.
- **TO BE CONFIRMED:** Final public label (“Case Studies” recommended), listing order, and whether any future filtering is needed.

### Case-study detail `/projects/[slug]`

**Visitor goal:** Understand a specific completed engagement and contact Collcat about a similar need.

```text
Public header
├── Case-study introduction
│   ├── Title, approved summary, and approved feature media
│   └── Related service link, when present
├── Story / project description
├── Challenge
├── Approach or solution
├── Outcome or result
├── Supporting media, when approved
├── Conversion CTA
└── Public footer
```

- **CONFIRMED:** Unknown or unpublished slug returns public not-found.
- **PROPOSED:** Challenge, approach, and outcome appear only when the approved record includes them; the detail page must not imply unavailable evidence.
- **TO BE CONFIRMED:** Client attribution, results/metrics, confidentiality handling, and available supporting media.

### Contact `/contact`

**Visitor goal:** Submit an enquiry or use an approved direct contact channel.

```text
Public header
├── Page introduction
├── Approved contact channels
├── Enquiry form
│   ├── Clear field labels and validation feedback
│   ├── Required privacy/consent copy, if approved
│   └── Submit action
├── Submission result
│   └── Success or actionable error state
└── Public footer
```

- **CONFIRMED:** Valid submitted enquiries become private admin-reviewable records.
- **TO BE CONFIRMED:** Exact fields, notifications, consent/privacy text, spam protection, and post-submit wording.

## Admin page specifications

### Admin dashboard `/admin`

**Admin goal:** Navigate quickly to the required content and enquiry work.

```text
Protected admin shell
├── Admin navigation
├── Dashboard title and concise orientation
├── Direct actions → Services / Case Studies / Enquiries
├── Optional current-work summary when real data exists
└── Account/session controls
```

- **CONFIRMED:** No public header/footer appears in the admin shell.
- **PROPOSED:** Do not invent KPI charts or analytics. If a summary exists, it only reflects real available content/enquiry data.

### Admin Services `/admin/services`

**Admin goal:** Manage the public service catalogue.

```text
Protected admin shell
├── Section title and create action
├── Service list
│   ├── Status and essential identification
│   └── Edit/manage action
├── Empty-list state when no records exist
└── Create/edit service form view
```

### Admin Projects / Case Studies `/admin/projects`

**Admin goal:** Manage published-work stories.

```text
Protected admin shell
├── Section title and create action
├── Case-study list
│   ├── Status, title, and related service when present
│   └── Edit/manage action
├── Empty-list state when no records exist
└── Create/edit case-study form view
```

### Admin Enquiries `/admin/enquiries`

**Admin goal:** Review submitted leads safely and update their handling status.

```text
Protected admin shell
├── Section title
├── Enquiry list
│   └── Open enquiry detail
├── Enquiry detail
│   ├── Submitted information
│   └── Handling-status action
└── Empty-list and unavailable/error states
```

- **CONFIRMED:** Create/edit detail views are required functional structures but not additional top-level sitemap destinations.
- **TO BE CONFIRMED:** Exact admin form fields, content-editor role permissions, enquiry statuses, retention/deletion flow, and notification indicators.

## Required cross-page states

- **CONFIRMED:** Public not-found for absent/unpublished dynamic detail content.
- **CONFIRMED:** Empty listing states for Services, Case Studies, and each admin list.
- **CONFIRMED:** Public form validation, submission success, and actionable error feedback for Contact.
- **CONFIRMED:** Protected-route denied/unavailable state for Admin.
- **PROPOSED:** Loading placeholders match final content structure but must never masquerade as actual services, case studies, or enquiries.
