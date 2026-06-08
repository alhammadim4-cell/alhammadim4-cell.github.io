# Phase 0 Research: Bilingual Professional Portfolio

All Technical Context items were resolvable from the approved design brief, the deep research conducted
during brainstorming (2026 portfolio best practices; Arabic/RTL best practices; Spec Kit workflow), and
the constitution. No `NEEDS CLARIFICATION` markers remain.

## R1. Site generator

- **Decision**: Astro 5.x as a static site generator.
- **Rationale**: Ships zero JavaScript by default → the LCP/INP/CLS budget (Principle IV) is met by
  construction; first-class file-based routing and built-in i18n; component model with scoped styles;
  `astro build` produces a static `dist/` deployable to GitHub Pages for free.
- **Alternatives considered**: Next.js (heavier; static export needs extra config and ships a React
  runtime); plain HTML/CSS (no i18n routing → bilingual content duplicated by hand, no type safety,
  poor maintainability — violates Principle V).

## R2. Bilingual routing (EN/AR)

- **Decision**: Astro built-in i18n. Config: `defaultLocale: 'en'`, `locales: ['en','ar']`,
  `routing: { prefixDefaultLocale: false }` → English served at `/`, Arabic at `/ar/`. Two thin page
  entries (`pages/index.astro`, `pages/ar/index.astro`) each render the same components with their locale.
- **Rationale**: Per-locale URLs are required by FR-011 and are the correct foundation for `hreflang`,
  canonical, and sitemap (matches the RTL/SEO research). Root-served English keeps the primary URL clean.
- **Alternatives considered**: Query-string locale (`?lang=ar`) — poor for SEO/sharing; single page with
  JS-swapped strings — breaks no-JS readability (spec edge case) and SEO.

## R3. RTL strategy

- **Decision**: One stylesheet for both directions using **CSS logical properties**
  (`margin-inline`, `padding-inline`, `inset-inline-*`, `text-align: start/end`, `border-inline-*`).
  Direction set once via `<html dir="rtl">` on Arabic pages. Physical `left/right` only for genuinely
  symmetric effects. A handful of `:where([dir="rtl"])` overrides cover icon flips (e.g., the hero
  scroll/arrow) and any background that must mirror.
- **Rationale**: Logical properties make mirroring automatic and prevent the "every directional variable
  must be inverted" failure mode highlighted in the RTL research; satisfies Principle II with one source.
- **Alternatives considered**: Separate `rtl.css` (duplication, drift risk); a PostCSS-RTL flip step
  (extra build complexity for a small site).

## R4. Typography (free, self-hosted)

- **Decision**: Self-host via Fontsource — **Oswald** (condensed display, 600/700), **Inter** (Latin
  body, 400/700), **Tajawal** (Arabic display + body, 400/500/700). All exposed behind `--font-display`,
  `--font-body`, `--font-arabic` tokens. `font-display: swap`; preload the hero display weight.
- **Rationale**: Proxima Nova / Proxima Nova Condensed are paid; these are the closest free, commanding
  matches and pair well with Arabic. Self-hosting removes a third-party runtime dependency (Principle IV)
  and keeps fonts on the critical path under control. One token change swaps in Proxima Nova later.
- **Alternatives considered**: Google Fonts CDN (extra origin, privacy/perf cost); Cairo instead of
  Tajawal (kept as documented fallback).

## R5. Image optimization

- **Decision**: Astro `<Image>`/`<Picture>` backed by `sharp`; emit AVIF + WebP with explicit
  `width`/`height` and responsive `srcset`; hero image marked high-priority and preloaded; everything
  else lazy-loaded. Meaningful `alt` on all images.
- **Rationale**: Directly serves CLS=0 (reserved dimensions) and LCP (optimized, preloaded hero) targets
  and the image-policy best practice from the research; `alt` satisfies Principle III.

## R6. Content modeling

- **Decision**: Typed, locale-keyed data modules in `src/data/*.ts`. A `Localized<T>` shape
  (`{ en: T; ar: T }`) holds parallel copy; a `t(locale)` helper selects the active language. Static UI
  strings (buttons, aria-labels) live in `src/i18n/ui.ts`.
- **Rationale**: Pure structured data (no markdown bodies) is simplest and type-safe as TS modules;
  co-locating `en`/`ar` makes parity (SC-002) reviewable at a glance and impossible to forget a field.
- **Alternatives considered**: Astro content collections (great for markdown bodies, heavier than needed
  for short structured fields); a JSON/CMS (out of scope, Principle V).

## R7. Language toggle that preserves the section

- **Decision**: The toggle is a real anchor link to the alternate locale's URL. A ~15-line inline script
  (a) keeps the link's `#section` hash in sync with the current scroll position and (b) carries the hash
  across the locale switch. With no JS, it still links to the alternate locale (degrades to top-of-page).
- **Rationale**: Satisfies FR-010 (stay on current section) as a progressive enhancement without a
  framework; honors the no-JS edge case.

## R8. SEO

- **Decision**: `@astrojs/sitemap` (both locales); a `SEO.astro` head partial emits per-locale `<title>`,
  meta description, OpenGraph/Twitter, reciprocal `hreflang` (`en`, `ar`, `x-default`), and a self
  `canonical`. `site` is configurable; until the GitHub username/domain is set, internal links are
  root-relative so the build is origin-independent.
- **Rationale**: Matches the hreflang/canonical best practice from the research and the root-site
  clarification; keeps the build deployable before the final origin is known.

## R9. Deployment

- **Decision**: GitHub Actions using the official `withastro/action` to build, then `actions/deploy-pages`
  to publish. `astro.config.mjs`: `base: '/'`, `site: 'https://<username>.github.io'` (filled at deploy).
  A separate quality workflow runs `astro check`, `pa11y`/`axe`, and Lighthouse CI budget gates on PRs.
- **Rationale**: Free, reproducible, and enforces the constitution's Definition-of-Done gates in CI.
- **Open item**: GitHub username (for `site` + the `<username>.github.io` repo name) is provided at
  deployment; does not block development.
