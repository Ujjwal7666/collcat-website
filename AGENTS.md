# Collcat Website — Project Instructions

## Project scope

- Build a new Collcat website from scratch. The existing public website is reference material only for approved brand, content, and structural context; never copy, migrate, or modify its implementation.
- The project is currently in **Phase 0 — Project Foundation**. Do not build website UI, database tables, authentication, an admin dashboard, or production deployment until the relevant requirements are approved.
- Do not invent client requirements. Record unknown information as `TODO — To be decided during requirements/design phase.`

## Required technology decisions

- Next.js with the App Router, React, TypeScript, and Tailwind CSS.
- Use Motion only where an approved interaction benefits from it.
- Use Next.js server-side functionality for backend behavior.
- Supabase is the only approved backend platform and provides the project's PostgreSQL database, Auth, and Storage when needed. Do not add another database without explicit approval.
- Develop locally. Production hosting is `TODO — To be decided during requirements/design phase.` Do not configure a hosting provider.

## Before significant implementation

1. Inspect the repository.
2. Read this file.
3. Read the relevant files in `docs/`.
4. Identify the affected files.
5. Make a concise implementation plan.
6. Implement the smallest clean solution.
7. Run appropriate checks.
8. Fix errors caused by the change.
9. Update documentation when necessary.

Do not make major architectural decisions silently, rewrite unrelated working code, install unnecessary dependencies, or change an established design decision without documenting the reason in `docs/DECISIONS.md`.

## Code and component standards

- Use TypeScript strictly. Prefer explicit, domain-meaningful types at public boundaries; avoid `any`.
- Prefer Server Components. Add `"use client"` only for browser APIs, local interaction, or client-only libraries.
- Keep route files focused on route composition. Place route-specific supporting code in private `_components` or `_lib` folders; introduce shared component directories only when reuse is established.
- Use App Router file conventions (`page`, `layout`, `loading`, `error`, `not-found`, and `route`) correctly. Route Handlers belong under `app/` and must not conflict with a `page` at the same segment.
- Favor small, composable components, semantic HTML, and clear names. Avoid premature abstraction.

## Design, accessibility, and responsive behavior

- Follow the approved design system in `docs/DESIGN-SYSTEM.md`. Do not establish final visual tokens before the design phase.
- Maintain visual consistency through shared tokens and components once approved; do not use arbitrary one-off visual values without a documented reason.
- Build mobile-first responsive layouts and verify relevant small, medium, and large viewport behavior.
- Meet accessible baseline expectations: semantic landmarks, keyboard access, visible focus, labeled controls, sufficient contrast, meaningful image alternatives, and motion that respects reduced-motion preferences.

## Data, security, and environment variables

- Keep Supabase access behind well-defined server-side boundaries unless an approved client use case requires otherwise.
- Never expose Supabase service-role credentials or other secrets to the browser. Only intentionally public values may use `NEXT_PUBLIC_`; those values are bundled at build time.
- Validate all untrusted input on the server, enforce authorization in the data layer, and use Row Level Security for user-accessible Supabase data once a schema exists.
- Keep secrets in ignored `.env*` files. Do not commit credentials. Provide a sanitized `.env.example` only after environment variables are defined.
- Do not create schema, migrations, buckets, policies, or auth flows until requirements are approved. See `docs/DATABASE.md`.

## Quality, documentation, and dependencies

- Run the relevant available checks after changes. At minimum, run `npm run lint`; run `npm run build` for changes that affect application integration when practical. Add tests when test tooling and acceptance criteria are approved.
- Keep `docs/` aligned with implemented decisions, architecture, feature scope, and data changes.
- Before adding a dependency, confirm the platform cannot reasonably cover the need, prefer a maintained minimal package, and document consequential choices in `docs/DECISIONS.md`.
- Do not modify lockfiles except as part of an intentional dependency change.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
