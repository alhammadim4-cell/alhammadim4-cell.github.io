# Design Brief — Mohammed Al Hammadi · Personal Portfolio

**Date:** 2026-06-08
**Status:** Approved (verbal) — pending written-spec confirmation
**Owner:** Mohammed Ali Saeed Al Hammadi
**Purpose of this document:** The approved design brief. It is the source of truth that feeds the GitHub Spec Kit workflow (`/speckit.constitution`, `/speckit.specify`, `/speckit.plan`, `/speckit.tasks`).

---

## 1. Overview

A bilingual (English + Arabic) professional portfolio / personal-brand website for Mohammed Al Hammadi, a UAE government **performance-management and strategy leader** with ~14 years of experience across the banking/financial-education and government-education sectors. The site presents his profile, career, expertise, and signature initiatives in a premium, cinematic, dark aesthetic.

The visual language is taken **verbatim** from the existing design system: [`www.cristianoronaldo.com-DESIGN.md`](../../www.cristianoronaldo.com-DESIGN.md) — near-black backgrounds, white typography, a single bold orange accent (`#FF671F`) per section, generous spacing, and full-bleed imagery.

## 2. Goals & Non-Goals

### Goals
- Communicate professional identity and credibility at a glance.
- Showcase career arc, expertise, credentials, and key initiatives.
- Work flawlessly in **English (LTR)** and **Arabic (RTL)** with a language toggle.
- Be fast, accessible (WCAG 2.2 AA), and SEO-friendly.
- Deploy free to **GitHub Pages** as a static site.

### Non-Goals (YAGNI)
- No CMS / admin dashboard — content lives in the repo and is edited by hand.
- No blog (can be added later as a separate spec).
- No server-side backend. A working contact form is out of scope (mailto + links instead); a third-party form (Formspree/Netlify) is a future option.
- No user accounts, analytics dashboards, or e-commerce.

## 3. Target Audience
Recruiters and senior government/education leaders, potential collaborators, conference/committee contacts, and professional peers — bilingual (Arabic and English speakers).

## 4. Tech Stack (decided)
**Astro** (static site generator), self-hosted fonts, vanilla CSS (design tokens), minimal JS (only the language toggle and mobile nav).

**Rationale:**
- Ships zero JS by default → meets 2026 Core Web Vitals targets (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1).
- First-class i18n routing → per-locale URLs (`/` EN, `/ar/` AR) ideal for `hreflang`.
- Static output → free GitHub Pages hosting.
- Content collections keep CV data structured and editable.

**Rejected:** Next.js (more JS/config for static export), plain HTML/CSS/JS (bilingual duplication, no i18n routing).

## 5. Visual System
Source of truth: the CR7 design MD. Key tokens applied site-wide:
- **Colors:** background `#000000` / `#0B0B0B` / `#151515`; text `#FFFFFF`; accent `#FF671F` (hover `#E55A0A`, active `#CC4E09`); error `#F54F00`.
- **Buttons:** 30px radius pills; standard 32px / large 60px height; one orange primary action per section, ghost buttons for secondary.
- **Inputs:** `#151515` bg, white 1px border, 60px height, orange focus glow.
- **Spacing:** 4px base scale; 40–64px section padding; ≥24px gaps between clusters.
- **Layout:** full-bleed cinematic hero; centered 1200px contained content; generous whitespace.
- **Motion:** 200–300ms transitions only.

### Typography (free substitutes for paid Proxima Nova)
Proxima Nova / Proxima Nova Condensed are paid Adobe Fonts. Unless an Adobe Fonts license is provided, use self-hosted free fonts that match the condensed, commanding feel:
- **Latin display/headings:** Oswald (condensed, weight 600–700).
- **Latin body/UI:** Inter (weight 400/700).
- **Arabic headings & body:** Tajawal (or Cairo) — bold weights for headings, regular for body.
> If a Proxima Nova license is later provided, swap the Latin families via a single token change.

## 6. Information Architecture & Content

Single-page scroll (plus a downloadable CV PDF), nav anchors: Home · About · Experience · Initiatives · Contact. Language toggle in the nav.

### 6.1 Hero
- Name: **Mohammed Al Hammadi**
- Tagline (EN): *"Government Performance & Strategy Leader — driving institutional excellence in UAE education."*
- One orange CTA: **"View my work"** → smooth-scroll to Initiatives.
- Full-bleed dark background with a portrait + `rgba(0,0,0,0.3)` overlay. **TODO:** Mohammed to provide a high-quality portrait; tasteful placeholder until then.

### 6.2 About + Skills
- Short bio synthesized from the career arc: banking/financial-education (2008) → Ministry of Education Strategy & Future (2014) → Emirates Schools Establishment (2021); specialist in government performance management and strategic planning.
- **Expertise grid:** Government Performance Management (Adaa 3.0) · Strategic & Operational Planning (KPIs) · Performance Auditing & Reporting · Data Analysis, Dashboards & Automation · Project & Program Management (PMO) · International Competitiveness Indicators · Leadership & Team Building · Business Development & Emiratization.
- **Languages:** Arabic (native/excellent), English (excellent).

### 6.3 Experience timeline
| Period | Role | Organization |
|--------|------|--------------|
| 2021–present | Acting Head, Institutional Performance Management — Strategy & Future | Emirates Schools Establishment |
| 2014–2021 | Strategy & Future | Ministry of Education (UAE) |
| 2008–2014 | Business Development | Emirates Institute for Banking & Financial Studies |

**Selected current responsibilities:** define & measure strategic/operational KPIs and report on them; build and run the government performance system (Adaa 3.0) at institution level; lead auditing of national & strategic indicators; supervise executive-team achievement reports and national-agenda accelerators; drive 100% closure of improvement opportunities per PMO notes; monitor international-competitiveness indicator requirements; automate KPI calculation and build dashboards.

**Education & Certifications:**
- Professional Diploma in Government Performance Management — UAE PMO × University of Melbourne (2019)
- Certified Banking Operations (CBO) — Hong Kong Institute of Bankers (2013)
- Academic Diploma, Applied Commerce & Technology — Higher Colleges of Technology (2008, GPA 3.23)
- BA Public Relations — Al Madina University College, Ajman (in progress)
- Leadership: John Maxwell "5 Levels of Leadership" (2013); Inspirational Leadership (2012)

### 6.4 Key Initiatives & Achievements (the "portfolio")
Card grid; each card: title · organization · year · one-line impact.
- **10X10 Competitiveness Challenge** — Team Lead, with the Federal Competitiveness & Statistics Authority.
- **National Strategic Plans** — contributor, MOE (2017–2026) & Emirates Schools Establishment (2021–2026).
- **Government Data Maturity** — Deputy Team Lead (MOE).
- **PMO & Committees Management Office** — founding-team member/lead (MOE).
- **Adaa 3.0 rollout** — implemented the government performance system + KPI automation and dashboards.
- **BETT London 2019** — MOE delegation.
- **SDG-4 Roadmap review** — UAE delegation, Tunisia 2018.
- **Fifty Leaders programme** — member (MOE).
- **Government Excellence System 2018** — participation-file team.

### 6.5 Contact
- Email: alhammadim4@gmail.com (mailto)
- Phone: +971 55 500 00 68
- LinkedIn: https://www.linkedin.com/in/mohamed-al-hammadi-85121639/
- **"Download CV (PDF)"** button (CV hosted in the repo).
- Static host → links/mailto only (no server form).

## 7. Bilingual & RTL Behavior
- EN default at `/`; Arabic at `/ar/` with `<html lang="ar" dir="rtl">`.
- Layout mirrored via **CSS logical properties** (`margin-inline`, `padding-inline`, `inset-inline`) so one stylesheet serves both directions.
- Language toggle in nav using native labels (**العربية ⇄ English**); keeps the user on the same section when switching.
- Reciprocal `hreflang` alternates (`en`, `ar`, `x-default`) + correct `canonical` per page.
- Arabic copy sourced from the original Arabic CV.

## 8. Non-Functional Requirements (→ Spec Kit constitution)
1. **Design-system fidelity** — colors, type scale, spacing, and component styles match the CR7 design MD.
2. **Accessibility** — WCAG 2.2 AA: semantic HTML, landmarks, visible focus (≥3:1), ≥24×24px targets, keyboard + screen-reader friendly, `alt` on all images.
3. **Performance** — minimal JS; AVIF/WebP responsive images; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; self-hosted fonts with `font-display: swap`.
4. **Bilingual parity** — every piece of content and every UI control exists in both EN and AR with correct direction.
5. **SEO** — semantic markup, meta/OpenGraph, `hreflang`, sitemap, descriptive titles.
6. **Deployability** — static build; deploys to GitHub Pages via GitHub Actions.
7. **Maintainability** — content in structured files (Astro content collections / data files), not hard-coded in markup.

## 9. Deployment
- Repo: `mohammed-portfolio/` (its own git repo).
- Host: **GitHub Pages** via GitHub Actions (`astro build` → deploy `dist/`).
- Custom domain: optional, configurable later.

## 10. Open Items / TODO
- [ ] High-quality portrait photo for the hero (and optional secondary images).
- [ ] Confirm tagline wording (EN + AR).
- [ ] Decide whether to license Proxima Nova (else free substitutes stand).
- [ ] Provide the final CV PDF to host for download.
- [ ] Optional: custom domain.

## 11. Project Structure (target)
```
mohammed-portfolio/
├── docs/
│   └── portfolio-design-brief.md   ← this file
├── .specify/                       ← created by Spec Kit
├── specs/                          ← created by Spec Kit (spec.md, plan.md, tasks.md)
├── src/
│   ├── pages/        (index.astro, ar/index.astro)
│   ├── components/   (Hero, About, Experience, Initiatives, Contact, Nav, LangToggle)
│   ├── content/      (profile, experience, initiatives — EN + AR data)
│   ├── styles/       (tokens.css, global.css)
│   └── layouts/
├── public/           (fonts, images, cv.pdf)
└── astro.config.mjs
```
