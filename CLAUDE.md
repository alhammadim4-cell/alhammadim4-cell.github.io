<!-- SPECKIT START -->
# Mohammed Al Hammadi — Bilingual Portfolio

**Active feature**: `001-bilingual-portfolio`
**Plan (read this first)**: [specs/001-bilingual-portfolio/plan.md](specs/001-bilingual-portfolio/plan.md)
**Spec**: [specs/001-bilingual-portfolio/spec.md](specs/001-bilingual-portfolio/spec.md)
**Constitution**: [.specify/memory/constitution.md](.specify/memory/constitution.md)

## Stack
- Astro 5.x static site (zero JS by default), TypeScript, Node 24.
- Built-in i18n: English at `/`, Arabic at `/ar/` (`prefixDefaultLocale: false`).
- Vanilla CSS design tokens (from `www.cristianoronaldo.com-DESIGN.md`); self-hosted fonts
  (Oswald, Inter, Tajawal). `@astrojs/sitemap` + `sharp`.

## Non-negotiables (constitution)
- Design-system fidelity (dark palette, one orange `#FF671F` CTA per section).
- Full EN/AR parity + RTL via CSS **logical properties** only.
- WCAG 2.2 AA; performance budget (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, JS <10KB).
- Content in `src/data/*.ts` as `{ en, ar }`; presentation stays in components/CSS.

## Commands
`npm run dev` · `npm run build` · `npm run preview` · `npx astro check` · `npx playwright test`
<!-- SPECKIT END -->
