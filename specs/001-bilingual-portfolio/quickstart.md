# Quickstart: Bilingual Professional Portfolio

## Prerequisites

- **Node.js 24** (already installed) and npm.
- Git (repo already initialized on branch `001-bilingual-portfolio`).

## First-time setup (run once, during implementation)

```powershell
# from mohammed-portfolio/
npm create astro@latest -- --template minimal --no-install --no-git --yes .
npm install
npm install @astrojs/sitemap sharp
npm install @fontsource/oswald @fontsource/inter @fontsource/tajawal
# dev tooling
npm install -D @playwright/test pa11y lighthouse
```

`astro.config.mjs` is then configured with:

```js
export default defineConfig({
  site: 'https://<username>.github.io',   // set at deploy time
  base: '/',
  i18n: { defaultLocale: 'en', locales: ['en', 'ar'], routing: { prefixDefaultLocale: false } },
  integrations: [sitemap()],
});
```

## Everyday commands

```powershell
npm run dev        # local dev server with hot reload (http://localhost:4321)
npm run build      # static build -> dist/
npm run preview    # serve the production build locally
npx astro check    # type-check content + components
```

## Quality gates (match the constitution Definition of Done)

```powershell
npx playwright test          # language toggle, RTL mirroring, keyboard nav, no horizontal overflow
npx pa11y http://localhost:4321/ ; npx pa11y http://localhost:4321/ar/   # WCAG 2.2 AA
npx lighthouse http://localhost:4321/ --only-categories=performance,accessibility,best-practices,seo
```

Targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, Lighthouse a11y = 100, zero untranslated strings.

## Editing content (no code needed)

All text lives in `src/data/*.ts` and `src/i18n/ui.ts` as `{ en, ar }` pairs. Edit the English and
Arabic strings together; the layout updates automatically. Replace the hero portrait at
`public/images/` and the CV at `public/cv/`.

## Deploy (GitHub Pages user site)

1. Create a GitHub repo named **`<username>.github.io`** and push this project to it.
2. Set `site` in `astro.config.mjs` to `https://<username>.github.io`.
3. In repo Settings → Pages, set Source = GitHub Actions.
4. Push to `main`; the `deploy.yml` workflow builds and publishes automatically.

> Later, to use a custom domain: add `public/CNAME`, point DNS, and change `site` — nothing else.
