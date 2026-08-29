# Design System

## Team / Partner profile cards

- Use the existing surface, border, radius, spacing, type, focus, and responsive-grid tokens. Profile photography uses a consistent portrait crop without inventing a new visual token family.
- Name and position/title form the primary hierarchy; biography is optional supporting copy.
- Optional LinkedIn, email, and phone actions appear as compact recognizable symbols (`in`, envelope, and telephone) rather than primary text labels. Every action has an accessible name and tooltip/title.
- Render an action only when its value exists. Do not show empty placeholders, disabled icons, or icon-selection controls in the CMS.

## Client logo grid

- Home presents published Client logos in a responsive two/three/five-column grid using existing surface, border, radius, spacing, and focus/contrast tokens.
- Logo frames use a neutral white surface and `object-contain` treatment so varied logo proportions remain legible without cropping. Client names supply meaningful image alternatives but are not visible captions.
- If no published usable logos exist, render the shared truthful empty state. Do not invent client names, links, descriptions, testimonials, or decorative placeholders.

## Phase 2C status

This is the final visual-system specification for the approved Phase 2A/2B MVP. It preserves Collcat's deep-plum, serif-led consultancy identity while defining a cleaner, restrained corporate system for public and admin surfaces. It is a design specification only; no tokens, fonts, components, layouts, or dependencies are implemented in this phase.

### Decision classification

- **CONFIRMED:** Deep-plum identity; serif display headings; sans-serif body copy; white/light neutral public surfaces; responsive, accessible, and professional visual direction.
- **CONFIRMED:** The concrete token values and interaction rules in this document are the implementation baseline for the MVP.
- **PROPOSED:** “Case Studies” is the preferred public label for the `/projects` content area, consistent with Phase 2B.
- **CONFIRMED:** The official header logo is stored unchanged at `public/brand/collcat-logo.png` and is rendered as the accessible Collcat logo link in the public header.
- **TO BE CONFIRMED:** Any additional logo usage rules, approved image assets/rights, legal footer content, social destinations, and required visual brand collateral.
- **FUTURE:** Dark mode, a custom commissioned typeface, advanced data visualisation, and extra component variants are out of MVP scope.

## Brand character

- **CONFIRMED:** The visual character is confident, considered, professional, and advisory—not ornamental or overly technological.
- **CONFIRMED:** The lion/wordmark remains the recognisable identity anchor. Use the approved source asset when supplied; do not redraw, distort, recolour arbitrarily, or substitute a generic mark.
- **CONFIRMED:** Public and admin experiences share core colour, type, spacing, focus, form, and status rules. The public experience may be more editorial; the admin experience should be more utilitarian and information-dense without becoming a separate brand.

## Design tokens

Token names describe semantic intent, not a specific implementation technology. The exact names may be mapped to Tailwind/CSS in a future implementation phase.

### Color tokens

| Token | Value | Use |
| --- | --- | --- |
| `color.brand.900` | `#3D0B43` | Deepest plum: footer, strong dark surfaces, primary-hover. |
| `color.brand.800` | `#4A0D50` | Primary brand/plum identity. |
| `color.brand.700` | `#5B1762` | Primary CTA/default emphasis. |
| `color.brand.600` | `#74247C` | Hover/active supportive plum where contrast permits. |
| `color.brand.200` | `#E7D5E9` | Soft plum surface and focus-adjacent decoration. |
| `color.brand.100` | `#F5EDF6` | Light branded background. |
| `color.accent.700` | `#8A5A12` | Restrained warm-gold accent; use sparingly for nonessential highlights. |
| `color.surface.canvas` | `#FCFAFC` | Primary page background. |
| `color.surface.default` | `#FFFFFF` | Cards, forms, header surfaces. |
| `color.surface.subtle` | `#F6F2F6` | Alternate bands and subdued panels. |
| `color.text.primary` | `#211923` | Main text. |
| `color.text.secondary` | `#5E5560` | Supporting/muted text. |
| `color.text.inverse` | `#FFFFFF` | Text on dark surfaces. |
| `color.border.default` | `#D9CFDA` | Default border/divider. |
| `color.border.strong` | `#AFA0B1` | Stronger non-error boundary. |
| `color.status.success` | `#1E6B45` | Success state. |
| `color.status.warning` | `#9A6700` | Warning state. |
| `color.status.error` | `#B42318` | Error/destructive state. |
| `color.status.info` | `#1D4ED8` | Informational state. |
| `color.focus.ring` | `#8D4A94` | Visible focus ring. |

#### Color application rules

- **CONFIRMED:** Use `brand.700` for primary CTAs, `brand.900` for their hover/active state, and white label text. Do not use the warm accent as a primary action colour.
- **CONFIRMED:** Text and interactive colours must meet WCAG AA contrast: at least 4.5:1 for normal text and 3:1 for large text/UI boundaries. Validate final combinations during implementation.
- **CONFIRMED:** Focus is a 3px `focus.ring` outline with a 2px offset; focus must never rely on colour change alone.
- **CONFIRMED:** Error, warning, success, and info communicate through icon/text/label as well as colour.
- **PROPOSED:** `surface.subtle` and `brand.100` alternate quiet sections; reserve large plum fields for a small number of high-emphasis areas such as footer or an intentional CTA band.

### Typography tokens

| Role | Family / fallback | Weight | Size and line height |
| --- | --- | --- | --- |
| Display headings | `Georgia, Cambria, "Times New Roman", serif` | 600–700 | H1 `clamp(2.5rem, 5vw, 4rem) / 1.08`; H2 `clamp(2rem, 3.5vw, 3rem) / 1.15`; H3 `2rem / 1.2`; H4 `1.5rem / 1.25`; H5 `1.25rem / 1.3`; H6 `1.125rem / 1.35`. |
| Body / interface | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | 400–600 | Base `1rem / 1.6`; lead `1.25rem / 1.55`; small `0.875rem / 1.5`; caption `0.75rem / 1.45`. |
| Labels / navigation | Body stack | 600 | `0.875rem–1rem / 1.3`; navigation and controls do not use display type. |

- **CONFIRMED:** Use the local-safe serif and system sans stacks above; do not introduce a network-loaded font dependency.
- **CONFIRMED:** H1/H2 use `-0.02em` tracking; H3–H6 and body use normal tracking. All-caps labels, if needed, use `0.06em` tracking and remain brief.
- **CONFIRMED:** Use sentence case for navigation, buttons, field labels, and most headings. Do not use all caps as a primary hierarchy mechanism.
- **FUTURE:** A licensed/self-hosted custom serif may replace the display stack only after brand approval and performance review.

### Spacing, layout, and breakpoint tokens

| Token group | Values / rules |
| --- | --- |
| Spacing scale | `4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128px`; use this scale before introducing a one-off value. |
| Content width | `1200px` maximum for standard content; readable prose/content blocks use `720px` maximum. |
| Horizontal gutters | `20px` mobile; `32px` tablet; `48px` desktop and above. Containers center within the maximum content width. |
| Section spacing | `64px` mobile; `80px` tablet; `96px` desktop; `128px` only for deliberate major transitions. |
| Grids | 4 columns on mobile, 8 on tablet, 12 on desktop/large desktop. Default gaps: `16px` mobile, `24px` tablet, `32px` desktop. |
| Breakpoints | Mobile `0–639px`; tablet `640–1023px`; desktop `1024–1439px`; large desktop `1440px+`. |

- **CONFIRMED:** Layout is mobile-first, fluid between breakpoints, and constrained by readable line lengths rather than a page-specific fixed composition.
- **CONFIRMED:** Do not create page layouts in this phase. These tokens govern future page and admin layouts, not wireframes.

### Radius, border, and elevation tokens

| Token | Value / rule |
| --- | --- |
| `radius.sm` | `4px` — compact status or small utility surfaces. |
| `radius.md` | `8px` — inputs, buttons, small cards. |
| `radius.lg` | `12px` — standard cards and media frames. |
| `radius.xl` | `16px` — reserved for major featured surfaces. |
| `border.default` | `1px solid color.border.default`. |
| `shadow.1` | `0 1px 2px rgba(33, 25, 35, 0.08)` — quiet raised control. |
| `shadow.2` | `0 8px 24px rgba(33, 25, 35, 0.10)` — card hover/modal-level emphasis. |
| `shadow.3` | `0 16px 40px rgba(33, 25, 35, 0.14)` — limited overlay/dialog use. |

- **CONFIRMED:** Avoid excessive pills, heavy shadows, gradients, and rounded rectangles. Use full-pill radius only for compact status badges, not standard buttons or cards.

## UI element rules

### Buttons and links

- **CONFIRMED:** Primary button: `brand.700` fill, white text, `radius.md`, minimum 44px height, medium/semibold body-sans label. Hover/active uses `brand.900`; focus uses the standard focus ring.
- **CONFIRMED:** Secondary button: white/default surface with `brand.700` text and `border.strong`; hover uses `brand.100`. Tertiary action is a text link with visible underline on hover/focus.
- **CONFIRMED:** Destructive controls use the error token and require explicit confirmation in admin flows.
- **CONFIRMED:** Links remain visibly distinguishable from surrounding text and do not rely solely on colour; body-copy links are underlined or acquire an underline on hover/focus.

### Cards, badges, and status

- **CONFIRMED:** Standard cards use `surface.default`, `radius.lg`, `border.default`, and no default heavy shadow. Add `shadow.1` or a subtle border change only for an interactive hover state.
- **CONFIRMED:** Service and case-study cards prioritise title, concise summary, optional media, and one clear destination; they must not be used as decorative containers for unrelated content.
- **CONFIRMED:** Status badges are compact, text-labelled, and pair status colour with a clear word such as Draft, Published, New, In review, Resolved, or Error. Exact enquiry status vocabulary remains **TO BE CONFIRMED**.

### Forms

- **CONFIRMED:** Inputs, selects, and textareas use `surface.default`, `border.default`, `radius.md`, 44px minimum control height (textareas taller), and clear top/adjacent labels.
- **CONFIRMED:** Default, hover, focus, disabled, validation-error, and success states must be visually distinct. Error copy appears next to the relevant field and describes how to correct it.
- **CONFIRMED:** Do not use placeholder text as the sole label. Required/optional indication and any privacy/consent copy must be clear and readable.

### Section headings, icons, images

- **CONFIRMED:** Section headings pair a serif heading with an optional short sans-serif eyebrow or supporting introduction; the title alone must remain understandable.
- **CONFIRMED:** Icons are simple, consistent-stroke or solid icons with accessible names when interactive. Do not use icon-only controls without an accessible label.
- **CONFIRMED:** Images use `radius.lg` when framed as card/media content. Do not apply decorative overlays that reduce legibility or obscure subject matter.

### Navigation and footer

- **CONFIRMED:** Desktop header is a calm light surface with the approved logo, body-sans navigation, an unambiguous active state, and one primary Contact CTA. It uses a bottom divider rather than a floating heavy shadow.
- **CONFIRMED:** Mobile navigation uses an explicitly labelled, keyboard-operable disclosure; it preserves the same route order and the Contact CTA. It must not rely on hover.
- **CONFIRMED:** Active navigation uses text weight plus a visible plum indicator or underline; it is not colour-only.
- **CONFIRMED:** Footer is `brand.900` with inverse text, the approved logo treatment, required public links, approved contact details, and only verified social/legal links. The footer must remain legible and is not a duplicate full navigation menu by default.

## Image and media direction

- **CONFIRMED:** Use authentic, professional photography or commissioned/approved illustrations that convey advisory work, collaboration, analysis, technology, or tangible project context. Avoid generic clichés, low-resolution imagery, and unrelated stock imagery.
- **CONFIRMED:** Hero imagery supports the message rather than carrying essential text. If text overlays media, apply a restrained deep-plum/neutral overlay only after contrast validation; the text remains readable without dependence on image detail.
- **CONFIRMED:** Service images use a consistent `4:3` editorial/card ratio. Case-study feature images use `16:10`; detail supporting media may use `4:3` or natural ratio when the content requires it. Hero media uses `16:9` or `3:2` according to available approved assets.
- **CONFIRMED:** Every meaningful image has purpose-specific alt text. Decorative imagery has empty alternative text and must not carry information.
- **CONFIRMED:** Preserve layout with an aspect-ratio frame and use a neutral `surface.subtle` fallback when media fails or is unavailable; the title, summary, and CTA remain usable.
- **TO BE CONFIRMED:** Final asset library, client/project imagery permissions, illustration use, and whether any brand photography exists.

## Responsive rules

- **CONFIRMED:** Start with the mobile breakpoint, then enhance through tablet, desktop, and large desktop tokens. No interaction critical to mobile may depend on hover.
- **CONFIRMED:** At smaller widths, stack content and preserve 20px gutters; never shrink touch targets or form labels to fit a row.
- **CONFIRMED:** At tablet and above, use the grid to create comparison and listing density while retaining readable copy widths. At large desktop, cap content at 1200px instead of allowing lines or cards to become excessively wide.
- **CONFIRMED:** Header navigation condenses to the accessible mobile disclosure below the desktop threshold; detailed placement belongs to Phase 2D.
- **TO BE CONFIRMED:** Browser support matrix and any device-specific client constraints.

## Animation and motion

- **CONFIRMED:** Motion is optional and serves feedback, orientation, or state change—not decoration. Prefer CSS transitions; introduce Motion only for interactions that demonstrably need it.
- **CONFIRMED:** Hover/focus transitions use 150–200ms; small disclosure/dialog transitions use 200–250ms; use `ease-out` for entries and `ease-in-out` for state changes.
- **PROPOSED:** Small card elevation/border transitions and a concise mobile-nav disclosure are appropriate. Large parallax, autoplay movement, looping decorative motion, and animation that delays content are excluded.
- **CONFIRMED:** Respect `prefers-reduced-motion`: disable nonessential movement, remove transforms/reveals, and preserve immediate content availability.
- **FUTURE:** Section/page reveal animation may be evaluated only after the static public experience is implemented and measured.

## Accessibility requirements

- **CONFIRMED:** Meet WCAG 2.2 AA contrast requirements as a minimum implementation target, including text, UI boundaries, and focus indicators.
- **CONFIRMED:** Keyboard focus is visible, consistent, and never clipped; interactive targets are at least 44 × 44px where practical.
- **CONFIRMED:** Form states use label, message, icon where appropriate, and colour. Validation errors identify the field and corrective action; success states do not disappear before they can be understood.
- **CONFIRMED:** Semantic heading order, landmark structure, control labels, alt text, and reduced motion are required system constraints.
- **TO BE CONFIRMED:** Formal accessibility audit scope, assistive-technology/browser test matrix, and any required legal accessibility statement.

## Implementation guardrails for later phases

- **CONFIRMED:** Implement the semantic tokens first; do not scatter raw colour, spacing, radius, shadow, or duration values across components.
- **CONFIRMED:** Use the existing local-safe font stacks unless a future approved/self-hosted font change is documented.
- **CONFIRMED:** The system supports both the approved public sitemap and protected admin routes but does not prescribe page wireframes, detailed component architecture, data schema, or implementation order.
