# Mohammed Al Hammadi — Personal Portfolio

A bilingual (English / Arabic) professional portfolio built with **Astro**. Dark, cinematic design
system; zero JavaScript by default; full right-to-left support; deploys free to GitHub Pages.

Built spec-first with **GitHub Spec Kit** — see [`specs/001-bilingual-portfolio/`](specs/001-bilingual-portfolio/)
for the constitution, specification, plan, and tasks.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321  (Arabic at /ar/)
npm run build      # static output -> dist/
npm run preview    # preview the production build
npm run check      # type-check
npm run test:e2e   # Playwright: toggle, RTL, contact, no-overflow
```

Requires Node 20+ (developed on Node 24).

## Editing your content — no coding needed

All text lives in [`src/data/`](src/data/) and [`src/i18n/ui.ts`](src/i18n/ui.ts) as `{ en, ar }` pairs.
Edit the English and Arabic together and the page updates automatically:

| File | What it holds |
|------|---------------|
| `src/data/profile.ts` | name, tagline, bio, contact details, portrait + CV paths |
| `src/data/skills.ts` | areas of expertise + languages |
| `src/data/experience.ts` | roles (reverse-chronological) |
| `src/data/education.ts` | education + certifications |
| `src/data/initiatives.ts` | key initiatives / achievements |
| `src/i18n/ui.ts` | button and label text |

Replace the hero photo at `public/images/` (update `portrait` in `profile.ts`) and the CV at
`public/cv/mohammed-al-hammadi-cv.pdf`.

## Design system

Colours, type, spacing, and components are tokenised in [`src/styles/tokens.css`](src/styles/tokens.css),
transcribed from `../www.cristianoronaldo.com-DESIGN.md`. Fonts are self-hosted free substitutes for the
paid Proxima Nova (Oswald + Inter for Latin, Tajawal for Arabic); swap them in one place if you license
Proxima Nova.

## Deploy (GitHub Pages user site)

1. Create a repo named **`<your-username>.github.io`** and push this project.
2. Set `site` in [`astro.config.mjs`](astro.config.mjs) to `https://<your-username>.github.io` (and the
   `Sitemap:` line in `public/robots.txt`).
3. Repo **Settings → Pages → Source = GitHub Actions**.
4. Push to the default branch — [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and
   publishes automatically.

To use a custom domain later: add `public/CNAME`, point DNS, and change `site` — nothing else.

## Accessibility & performance

WCAG 2.2 AA, semantic HTML, visible focus, full keyboard support, and a tight performance budget
(LCP ≤2.5s, INP ≤200ms, CLS ≤0.1) are enforced as project principles
([`.specify/memory/constitution.md`](.specify/memory/constitution.md)) and checked in CI
([`.github/workflows/quality.yml`](.github/workflows/quality.yml)).
