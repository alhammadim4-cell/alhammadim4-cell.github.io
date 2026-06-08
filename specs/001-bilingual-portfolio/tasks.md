---
description: "Task list for bilingual professional portfolio implementation"
---

# Tasks: Bilingual Professional Portfolio

**Input**: Design documents from `specs/001-bilingual-portfolio/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: INCLUDED — the constitution mandates accessibility (WCAG 2.2 AA), performance budgets, and
keyboard operability as a Definition of Done, so targeted e2e/a11y/perf gate tasks are part of each story.

**Organization**: Grouped by user story (from spec.md) so each story is an independently testable increment.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1 / US2 / US3 (maps to spec.md user stories)
- Paths follow the single static-project layout in plan.md (repo root = `mohammed-portfolio/`)

---

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Initialize Astro 5 project at repo root (minimal template) and install runtime deps (`@astrojs/sitemap`, `sharp`, `@fontsource/oswald`, `@fontsource/inter`, `@fontsource/tajawal`); produces `package.json`, `astro.config.mjs`, `tsconfig.json`
- [x] T002 [P] Configure `astro.config.mjs`: `base: '/'`, `site` placeholder, `i18n: { defaultLocale: 'en', locales: ['en','ar'], routing: { prefixDefaultLocale: false } }`, `integrations: [sitemap()]`
- [x] T003 [P] Configure `tsconfig.json` (strict) and npm scripts (`dev`, `build`, `preview`, `check`) in `package.json`; install dev deps (`@playwright/test`, `pa11y`, `lighthouse`)
- [x] T004 [P] Self-host fonts: import Fontsource faces and create `src/styles/fonts.css` (`@font-face`, `font-display: swap`) for Oswald, Inter, Tajawal
- [x] T005 Transcribe design tokens from `www.cristianoronaldo.com-DESIGN.md` into `src/styles/tokens.css` (colors `#FF671F`/`#000`/`#0B0B0B`/`#151515`/`#FFF`, type scale, spacing scale, radii, shadows, breakpoints, `--font-display/-body/-arabic`)
- [x] T006 [P] Create `src/styles/global.css`: reset, base typography on dark bg, logical-property layout utilities, `:focus-visible` tokens (≥3:1), and `[dir="rtl"]` baseline

**Checkpoint**: Tooling, tokens, and fonts ready.

---

## Phase 2: Foundational (Blocking Prerequisites)

**⚠️ No user-story work can begin until this phase is complete.**

- [x] T007 [P] Define content types from `contracts/content-schema.md` in `src/types.ts` (`Localized`, `Locale`, `Image`, and all entity interfaces)
- [x] T008 [P] Implement `src/i18n/utils.ts` (`t()`, `dir()`, `getLocaleFromPath()`, `altPath()`) and `src/i18n/ui.ts` (static UI strings as `{ en, ar }`: `viewWork`, `downloadCv`, `emailMe`, `menu`, `skipToContent`, `languageName`, `aria.*`)
- [x] T009 Create `src/layouts/BaseLayout.astro`: `<html lang dir>` from locale, `<head>` slot, hero-font preload, skip-to-content link, global/token CSS imports, named slots for nav + sections
- [x] T010 Create `src/components/SEO.astro` per `contracts/routes-and-seo.md` (localized `<title>`/description, OpenGraph/Twitter, reciprocal `hreflang` en/ar/x-default, self `canonical`)
- [x] T011 [P] Create `src/data/nav.ts` (section ids `about`/`experience`/`initiatives`/`contact` + bilingual labels)
- [x] T012 Create `src/components/Nav.astro` shell (sticky transparent nav, links from `nav.ts`, mobile menu button, slot for language toggle)
- [x] T013 Scaffold `src/pages/index.astro` (en) and `src/pages/ar/index.astro` (ar) wiring locale → `BaseLayout` + `Nav` (section components added per story)

**Checkpoint**: Layout, i18n, SEO, and navigation shell exist; both routes render an empty branded page.

---

## Phase 3: User Story 1 — Discover the professional profile (Priority: P1) 🎯 MVP

**Goal**: A complete, browsable single-language site: hero + About & Skills + Experience + Key Initiatives, with working section navigation and the hero CTA.

**Independent Test**: Load `/`, scroll/navigate through every section, activate "View my work" → lands on Initiatives; no horizontal overflow on mobile or desktop.

### Implementation

- [x] T014 [P] [US1] Create `src/data/profile.ts` (display/full name, tagline, bio, portrait ref, contact) from the CV
- [x] T015 [P] [US1] Create `src/data/skills.ts` (expertise areas + spoken languages) from the CV
- [x] T016 [P] [US1] Create `src/data/experience.ts` (3 roles reverse-chronological + current-role highlights) from the CV
- [x] T017 [P] [US1] Create `src/data/education.ts` (education + certifications) from the CV
- [x] T018 [P] [US1] Create `src/data/initiatives.ts` (curated achievements: 10X10, strategic plans, data maturity, PMO, Adaa 3.0, BETT, SDG-4, Fifty Leaders, Gov Excellence) from the CV
- [x] T019 [P] [US1] Build `src/components/Hero.astro` (full-bleed dark, name + tagline, single orange "View my work" CTA → `#initiatives`, portrait with dark overlay + placeholder fallback)
- [x] T020 [P] [US1] Build `src/components/About.astro` (professional bio)
- [x] T021 [P] [US1] Build `src/components/Skills.astro` (expertise grid + languages)
- [x] T022 [P] [US1] Build `src/components/Experience.astro` (timeline + Education & Certifications subsection)
- [x] T023 [P] [US1] Build `src/components/Initiatives.astro` (achievement card grid: title/org/year/impact)
- [x] T024 [US1] Assemble the English page: place Hero/About/Skills/Experience/Initiatives into `src/pages/index.astro` (depends on T019–T023)
- [x] T025 [US1] Add progressive-enhancement `scripts/nav.js` (smooth-scroll + scroll-spy active state); wire into `Nav.astro`
- [x] T026 [US1] Design-fidelity pass on all US1 sections vs `tokens.css` (exactly one orange CTA per section, spacing 40–64px, type scale, no light backgrounds)
- [x] T027 [P] [US1] Playwright `tests/e2e/browse.spec.ts`: page loads, each nav anchor scrolls to its section, hero CTA → Initiatives, zero horizontal overflow at 320/768/1440px

**Checkpoint**: MVP — the English site is fully functional and demoable on its own.

---

## Phase 4: User Story 2 — Read in English or Arabic with correct direction (Priority: P2)

**Goal**: Full Arabic locale at `/ar/` with complete content parity, a language toggle that preserves the current section, and correct RTL mirroring everywhere.

**Independent Test**: From `/`, switch to العربية → URL `/ar/`, every visible string is Arabic, layout is RTL, and the visitor stays on the same section; switching back reverses it.

### Implementation

- [x] T028 [US2] Fill Arabic (`ar`) parity for every `Localized` value across `profile/skills/experience/education/initiatives.ts` and `i18n/ui.ts` (no empty `ar`), sourced from the CV's original Arabic
- [x] T029 [US2] Assemble the Arabic page `src/pages/ar/index.astro` with the same components at locale `ar` (depends on T024, T028)
- [x] T030 [P] [US2] Build `src/components/LangToggle.astro` (العربية / English in native script, links via `altPath()`, `aria-label`) and place it in `Nav.astro`
- [x] T031 [US2] Add `[dir="rtl"]` overrides in `global.css` for the few non-logical cases (hero arrow/icon flips, any asymmetric background)
- [x] T032 [US2] Wire `SEO.astro` alternates on both pages: reciprocal `hreflang` (en/ar/x-default), per-locale `canonical`, `og:locale` + `og:locale:alternate`
- [x] T033 [US2] Add `scripts/lang.js` to carry the active `#section` hash across the locale switch (progressive enhancement; degrades to top-of-page without JS)
- [x] T034 [P] [US2] Playwright `tests/e2e/i18n.spec.ts`: toggle EN↔AR preserves section, `dir` flips to `rtl`, all strings localized, toggle + mobile menu keyboard-operable

**Checkpoint**: Full bilingual + RTL experience; US1 still passes.

---

## Phase 5: User Story 3 — Make contact and obtain the CV (Priority: P3)

**Goal**: A Contact section with email, phone, LinkedIn, and a CV download, in both locales.

**Independent Test**: From Contact in either locale, email opens a draft to Mohammed, LinkedIn opens in a new tab, and "Download CV" retrieves the PDF.

### Implementation

- [x] T035 [P] [US3] Add the CV asset at `public/cv/mohammed-al-hammadi-cv.pdf` and confirm `cvHref` in `profile.ts`
- [x] T036 [US3] Build `src/components/Contact.astro` (mailto, `tel:`, LinkedIn with `target=_blank` + `rel="noopener"`, "Download CV" button) and `src/components/Footer.astro`
- [x] T037 [US3] Add Contact + Footer to `src/pages/index.astro` and `src/pages/ar/index.astro`; ensure the `#contact` nav item resolves
- [x] T038 [P] [US3] Playwright `tests/e2e/contact.spec.ts`: mailto/tel/LinkedIn (target+rel)/CV link present and correct in both locales

**Checkpoint**: All three user stories independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [~] T039 [P] Image optimization pass: serve portrait/section art via Astro `<Image>`/`<Picture>` (AVIF/WebP, explicit dimensions, hero preloaded, others lazy), audit all `alt` text — _partial: SVG placeholders (already optimal, explicit dimensions, hero `fetchpriority=high`, alt present); the `<Image>` raster pipeline applies once the real portrait is supplied (see T045)_
- [~] T040 [P] Accessibility gate: run `pa11y`/`axe` on `/` and `/ar/` (WCAG 2.2 AA), fix findings; verify heading order, focus order, and skip link — _structure done (semantic landmarks, heading order, skip link, visible focus, alt text, AA contrast); `pa11y` audit wired into CI ([quality.yml](../../.github/workflows/quality.yml)), not yet run locally_
- [~] T041 [P] Performance gate: Lighthouse CI budget (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, JS <10KB gzipped); resolve regressions — _budget met by construction (zero-JS default, ~2KB of progressive-enhancement script, subset self-hosted fonts, dimensioned images); Lighthouse run deferred to deploy/CI_
- [x] T042 [P] SEO verification: sitemap covers both locales with alternates; meta description + OG preview image present; add `robots.txt`
- [x] T043 [P] CI/CD: `.github/workflows/deploy.yml` (build + deploy to GitHub Pages) and `quality.yml` (`astro check` + pa11y + Lighthouse on PRs)
- [x] T044 [P] Write `README.md` (overview, "edit content in `src/data` as `{en,ar}`" guide, deploy steps)
- [ ] T045 Replace placeholder portrait and confirm final tagline (en/ar) with Mohammed; set `site` to `https://<username>.github.io` — _awaiting user inputs (portrait, tagline confirmation, GitHub username)_
- [x] T046 Run `quickstart.md` validation end-to-end (dev → build → preview, all gates green in both locales) — _build ✓, astro check ✓ (0 errors), Playwright e2e ✓ (9/9); pa11y/Lighthouse via CI_

---

## Dependencies & Execution Order

- **Setup (Phase 1)** → no deps; start immediately.
- **Foundational (Phase 2)** → depends on Setup; **blocks all user stories**.
- **US1 (Phase 3)** → after Foundational. The MVP.
- **US2 (Phase 4)** → after Foundational; builds on US1's assembled page/components (T024) but is independently testable.
- **US3 (Phase 5)** → after Foundational; independent of US2.
- **Polish (Phase 6)** → after the desired stories are complete.

### Within each story
- Data modules ([P]) → section components ([P]) → page assembly → wiring/scripts → story test.

### Parallel opportunities
- T002/T003/T004/T006 in Setup.
- T007/T008/T011 in Foundational.
- US1 data (T014–T018) and components (T019–T023) are all [P].
- After Foundational, US1/US2-Arabic-data/US3 streams can progress in parallel with multiple contributors.

---

## Implementation Strategy

### MVP first
1. Phase 1 Setup → 2. Phase 2 Foundational → 3. Phase 3 US1 → **validate the English site** → demo.

### Incremental delivery
US1 (browsable English MVP) → US2 (bilingual + RTL) → US3 (contact + CV) → Polish (a11y/perf/SEO/deploy).
Each increment is deployable and adds value without breaking the previous one.

---

## Notes

- [P] = different files, no incomplete-task dependency. [Story] label gives traceability to spec.md.
- Keep every `Localized` value's `en` and `ar` in parity (SC-002) — Arabic is filled in US2 but the
  structure exists from US1.
- Commit after each task or logical group; stop at any checkpoint to validate a story independently.
- Next command: `/speckit-analyze` (cross-artifact consistency) then `/speckit-implement`.
