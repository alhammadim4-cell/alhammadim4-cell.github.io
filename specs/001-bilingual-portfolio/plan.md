# Implementation Plan: Bilingual Professional Portfolio

**Branch**: `001-bilingual-portfolio` | **Date**: 2026-06-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-bilingual-portfolio/spec.md`

## Summary

A static, content-driven portfolio for Mohammed Al Hammadi delivered as a single page per locale
(English at `/`, Arabic at `/ar/`) with full RTL mirroring. It applies the approved CR7-inspired dark
design system and presents Hero, About & Skills, Experience (+ Education/Certifications), Key Initiatives,
and Contact. Built with **Astro** (zero JS by default) so the performance and accessibility budgets are
met by construction; content lives in typed, locale-keyed data modules so it is editable without touching
layout; deployed free to **GitHub Pages** at the site root.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 24 (build-time only); output is static HTML/CSS + a few KB of vanilla JS
**Primary Dependencies**: Astro 5.x (SSG + built-in i18n routing); `@astrojs/sitemap`; `sharp` (AVIF/WebP); Fontsource self-hosted fonts (Oswald, Inter, Tajawal)
**Storage**: N/A — content authored as typed data modules in `src/data/` (no database, no CMS)
**Testing**: `astro check` (types) + `pa11y`/`axe-core` (WCAG 2.2 AA) + Lighthouse CI (perf/a11y budgets) + Playwright (language-toggle, RTL mirroring, keyboard nav smoke tests)
**Target Platform**: Static hosting (GitHub Pages user site, base `/`); evergreen browsers, mobile-first
**Project Type**: Web application — single static frontend project (no backend)
**Performance Goals**: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; JS payload <10 KB gzipped; hero image as LCP, preloaded
**Constraints**: Bilingual EN/AR full parity; complete RTL mirroring via CSS logical properties; WCAG 2.2 AA; self-hosted fonts (no font-CDN runtime dep); fully static & origin-independent build (root-relative URLs)
**Scale/Scope**: 1 page × 2 locales; 5 content sections; ~8 initiatives, 3 roles, ~4 certifications, ~8 skills

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Plan compliance | Status |
|-----------|-----------------|--------|
| I. Design-System Fidelity | All styles derive from design tokens transcribed from the CR7 design MD into `src/styles/tokens.css`; one orange CTA per section enforced in component design; free fonts isolated behind font tokens, swappable to Proxima Nova in one place. | ✅ PASS |
| II. Bilingual & RTL Parity (NON-NEGOTIABLE) | Astro built-in i18n routing (`en` at `/`, `ar` at `/ar/`); `<html lang dir>` per locale; layout uses CSS logical properties only; content stored as parallel `{ en, ar }` data; hreflang + canonical per page. | ✅ PASS |
| III. Accessibility First (WCAG 2.2 AA) | Semantic landmarks + heading order; visible focus tokens (≥3:1); ≥24px targets (≥48px mobile); keyboard-operable toggle/menu; `alt` on all images; `pa11y`/`axe` + Lighthouse a11y in CI. | ✅ PASS |
| IV. Performance Budget | Astro ships zero JS by default; only toggle + mobile-nav as tiny vanilla scripts; `sharp` AVIF/WebP with explicit dimensions; self-hosted fonts with `font-display: swap` + hero preload; Lighthouse CI budget gate. | ✅ PASS |
| V. Content-Data Separation & Static Simplicity | Content in typed `src/data/*.ts` modules; components are presentational; `astro build` → static `dist/`; no backend, no CMS, no analytics (out of scope per spec). | ✅ PASS |

**Result**: No violations. Complexity Tracking not required.

## Project Structure

### Documentation (this feature)

```text
specs/001-bilingual-portfolio/
├── plan.md              # This file
├── research.md          # Phase 0 output — decisions & rationale
├── data-model.md        # Phase 1 output — content entities
├── quickstart.md        # Phase 1 output — run/build/deploy
├── contracts/           # Phase 1 output — content schema + routes/SEO contract
│   ├── content-schema.md
│   └── routes-and-seo.md
├── checklists/
│   └── requirements.md  # Spec quality checklist (from /speckit-specify)
└── tasks.md             # Phase 2 output (/speckit-tasks)
```

### Source Code (repository root)

```text
mohammed-portfolio/
├── astro.config.mjs            # site, base '/', i18n (en default, ar), integrations (sitemap, sharp)
├── package.json
├── tsconfig.json
├── public/
│   ├── cv/mohammed-al-hammadi-cv.pdf   # downloadable CV (provided)
│   ├── images/                          # portrait + section imagery (AVIF/WebP sources)
│   ├── favicon.svg
│   └── CNAME                            # only if a custom domain is later added
├── src/
│   ├── data/                   # typed, locale-keyed content (the editable source of truth)
│   │   ├── profile.ts          # name, tagline, bio, contact, portrait
│   │   ├── skills.ts           # expertise areas + languages
│   │   ├── experience.ts       # roles (reverse-chronological)
│   │   ├── education.ts        # education + certifications
│   │   ├── initiatives.ts      # key initiatives / achievements
│   │   └── nav.ts              # section ids + labels
│   ├── i18n/
│   │   ├── ui.ts               # static UI strings (buttons, aria-labels) per locale
│   │   └── utils.ts            # getLocale, t(), localized path + alternate helpers
│   ├── styles/
│   │   ├── tokens.css          # design tokens from the CR7 design MD (colors, type, space, radius)
│   │   ├── global.css          # base + logical-property layout + RTL rules
│   │   └── fonts.css           # @font-face (self-hosted Oswald/Inter/Tajawal)
│   ├── components/
│   │   ├── Nav.astro           # sticky nav + active-section + lang toggle
│   │   ├── LangToggle.astro    # العربية / English, preserves current #section
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Skills.astro
│   │   ├── Experience.astro
│   │   ├── Initiatives.astro
│   │   ├── Contact.astro
│   │   ├── Footer.astro
│   │   └── SEO.astro           # title/meta/OG + hreflang + canonical per locale
│   ├── layouts/
│   │   └── BaseLayout.astro    # <html lang dir>, head, font preload, skip-link, slots
│   └── pages/
│       ├── index.astro         # English (/)
│       └── ar/index.astro      # Arabic (/ar/)
├── scripts/                    # tiny progressive-enhancement JS (scroll-spy, mobile menu)
├── tests/
│   ├── e2e/                    # Playwright: toggle, RTL, keyboard, no-overflow
│   └── a11y/                   # pa11y/axe config
└── .github/workflows/
    ├── deploy.yml              # build + deploy to GitHub Pages
    └── quality.yml             # astro check + a11y + Lighthouse CI budgets
```

**Structure Decision**: Single static frontend project (Astro). No backend/frontend split is needed
because there is no server-side application — the only "data layer" is typed content modules consumed at
build time. Presentation (`components/`, `layouts/`, `styles/`) is strictly separated from content
(`data/`, `i18n/`) to satisfy Constitution Principle V and to keep both locales in lockstep.

## Complexity Tracking

> No Constitution violations — section intentionally empty.
