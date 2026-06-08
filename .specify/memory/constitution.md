<!--
Sync Impact Report
==================
Version change: (template) → 1.0.0
Ratification: initial adoption (2026-06-08)
Modified principles: N/A (first ratification)
Added sections:
  - Core Principles I–V (Design-System Fidelity; Bilingual & RTL Parity;
    Accessibility First; Performance Budget; Content-Data Separation & Static Simplicity)
  - Additional Constraints: Technology & SEO Standards
  - Development Workflow & Quality Gates
  - Governance
Removed sections: none
Templates requiring updates:
  - .specify/templates/plan-template.md ........ ✅ aligned (generic Constitution Check references this file)
  - .specify/templates/spec-template.md ........ ✅ aligned (no constitution-specific edits required)
  - .specify/templates/tasks-template.md ....... ✅ aligned (task categories cover a11y/perf/i18n)
Follow-up TODOs: none
-->

# Mohammed Al Hammadi Portfolio Constitution

## Core Principles

### I. Design-System Fidelity
The CR7-inspired design system (`www.cristianoronaldo.com-DESIGN.md`) is the single source of
visual truth. All colors, typography scale, spacing, border-radii, depth, and component styling
MUST match it. The only sanctioned deviation is font substitution: where the paid Proxima Nova
families are unavailable, the documented free, self-hosted substitutes (Oswald, Inter, Tajawal)
are used, swappable via a single token change. New accent colors, light page backgrounds, thin
font weights, and subtle grey borders are PROHIBITED. The orange `#FF671F` accent is reserved for
exactly one primary action per section.
**Rationale:** A pre-approved design system removes ambiguity and guarantees a premium, consistent
result; uncontrolled deviation is the most common cause of visual drift.

### II. Bilingual & RTL Parity (NON-NEGOTIABLE)
Every piece of content and every interactive control MUST exist in both English (LTR) and Arabic
(RTL). Arabic pages MUST set `lang="ar"` and `dir="rtl"`. Layout direction MUST be expressed with
CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`) so
a single stylesheet serves both directions — physical left/right values for directional layout are
PROHIBITED. The language toggle MUST use native labels (العربية / English) and preserve the user's
current location. Reciprocal `hreflang` (en, ar, x-default) and correct `canonical` tags are required.
**Rationale:** The audience is bilingual; partial translation or broken mirroring would undermine
credibility for the primary Arabic-speaking audience.

### III. Accessibility First (WCAG 2.2 AA)
Output MUST meet WCAG 2.2 AA. Required: semantic HTML with landmarks and a correct heading order;
visible focus indicators with ≥3:1 contrast; interactive targets ≥24×24px (≥48px on mobile);
full keyboard operability; meaningful `alt` text on every image; no information conveyed by color
alone. Text/background contrast MUST clear AA (the design's white-on-dark already targets AAA).
**Rationale:** Accessibility is both an ethical baseline and legally enforceable (EAA/ADA/Section 508),
and it directly improves SEO and overall UX.

### IV. Performance Budget
The site MUST ship minimal JavaScript (zero by default; JS only for the language toggle and mobile
nav). Field/lab targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Images MUST be responsive and served as
AVIF/WebP with explicit dimensions to prevent layout shift. Fonts MUST be self-hosted with
`font-display: swap` and preloaded for the hero. Render-blocking resources MUST be minimized.
**Rationale:** Speed is a first-class feature for credibility and SEO; a static, JS-light build makes
the targets achievable by construction rather than by later optimization.

### V. Content-Data Separation & Static Simplicity
Profile content (bio, experience, initiatives, contact) MUST live in structured, editable data
(Astro content collections or typed data files), never hardcoded inside presentational markup.
The site MUST build to fully static output deployable to GitHub Pages with no server-side runtime.
Features beyond the agreed scope (CMS, blog, backend forms, auth, analytics dashboards) are OUT of
scope (YAGNI) and require a constitution amendment or a new spec to add.
**Rationale:** Separating content from layout keeps the site editable by a non-developer and keeps
the architecture as simple as the requirements demand.

## Additional Constraints: Technology & SEO Standards

- **Stack:** Astro (static site generator) + vanilla CSS design tokens + minimal vanilla JS.
- **Fonts:** Self-hosted (Oswald, Inter, Tajawal); no external font-CDN runtime dependency.
- **Hosting:** GitHub Pages via GitHub Actions (`astro build` → deploy `dist/`).
- **SEO:** Semantic markup, descriptive `<title>`/meta per locale, OpenGraph/Twitter cards,
  `hreflang` alternates, and an XML sitemap covering both locales.
- **No secrets in the repo;** `.claude/` runtime/credential artifacts stay untracked.

## Development Workflow & Quality Gates

- **Spec-driven:** Work follows the Spec Kit flow — constitution → specify → clarify → plan → tasks
  → implement. Implementation MUST trace back to `spec.md` and `plan.md`.
- **Constitution Check:** Each plan MUST include a Constitution Check; any violation is either
  removed or explicitly justified in a Complexity Tracking note.
- **Definition of Done (per feature):** production build passes; both locales render with correct
  direction; keyboard + screen-reader pass on key flows; Lighthouse a11y & performance budgets met;
  no bracketed placeholders left in shipped content (real CV data or an explicit TODO).

## Governance

This constitution supersedes ad-hoc practices for this project. Amendments MUST be documented in the
Sync Impact Report, versioned per semantic versioning (MAJOR = principle removal/redefinition,
MINOR = new principle/section, PATCH = clarifications), and dated. Every spec, plan, and task list
MUST be reviewed for compliance with these principles before implementation proceeds; deviations
require written justification. Use `CLAUDE.md` and the active plan for runtime development guidance.

**Version**: 1.0.0 | **Ratified**: 2026-06-08 | **Last Amended**: 2026-06-08
