# Contract: Routes & SEO

The public URL surface and per-page head contract. Origin is configurable; paths are root-relative.

## Routes

| Locale | Path | `<html lang>` | `<html dir>` | Source |
|--------|------|---------------|--------------|--------|
| English (default) | `/` | `en` | `ltr` | `src/pages/index.astro` |
| Arabic | `/ar/` | `ar` | `rtl` | `src/pages/ar/index.astro` |

- Sections are in-page anchors shared by both locales: `#about`, `#experience`, `#initiatives`,
  `#contact` (the hero is the top of the page). The hero CTA targets `#initiatives`.
- The language toggle on `/` links to `/ar/` and vice-versa, preserving the active `#section`.

## Per-page `<head>` contract (emitted by `SEO.astro`)

For a page at locale `L` and path `P` (origin `O` = `site` config):

- `<title>` — localized: name + role, per locale.
- `<meta name="description">` — localized summary.
- `<link rel="canonical" href="{O}{P}">` — self.
- hreflang alternates (reciprocal, on BOTH pages):
  - `<link rel="alternate" hreflang="en" href="{O}/">`
  - `<link rel="alternate" hreflang="ar" href="{O}/ar/">`
  - `<link rel="alternate" hreflang="x-default" href="{O}/">`
- OpenGraph: `og:title`, `og:description`, `og:type=website`, `og:locale` (`en_US` / `ar_AE`),
  `og:locale:alternate`, `og:image` (preview), `og:url`.
- Twitter card: `summary_large_image`.

## Sitemap

- `@astrojs/sitemap` emits `/sitemap-index.xml` covering `/` and `/ar/` with localized alternates.

## Build/origin rule

- `astro.config.mjs`: `base: '/'`, `site: 'https://<username>.github.io'`.
- Internal links use Astro path helpers (root-relative) so the build is valid before `site` is finalized;
  absolute URLs (canonical/hreflang/OG/sitemap) derive from `site` at build time.
- Switching to a custom domain later changes only `site` (and adds `public/CNAME`).

## Acceptance mapping

- FR-009 ↔ `lang`/`dir` table above.
- FR-011 ↔ per-locale URLs + reciprocal hreflang + canonical + sitemap.
- FR-010 ↔ toggle preserves `#section` (see content-schema `altPath` + scroll-spy script).
