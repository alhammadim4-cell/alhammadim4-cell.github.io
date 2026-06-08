# Phase 1 Data Model: Bilingual Professional Portfolio

Content is build-time data (no runtime store). Every visitor-facing string is bilingual. A generic
wrapper keeps English and Arabic in parity:

```ts
// A value provided in both languages. Reviewers can see parity at a glance.
type Localized<T = string> = { en: T; ar: T };
type Locale = 'en' | 'ar';
```

Validation rule applying to ALL entities: **no field may be present in one language and absent in the
other** (enforces SC-002 parity). Empty Arabic strings are a build-time error in review.

## Entity: Profile  (`src/data/profile.ts`) — exactly one

| Field | Type | Notes / source |
|-------|------|----------------|
| displayName | `Localized` | "Mohammed Al Hammadi" / "محمد الحمادي" |
| fullName | `Localized` | "Mohammed Ali Saeed Al Hammadi" / "محمد علي سعيد الحمادي" |
| tagline | `Localized` | Hero tagline (editable). EN draft: "Government Performance & Strategy Leader" |
| bio | `Localized` | 2–4 sentence professional summary (banking → MOE → ESE) |
| portrait | `{ src; alt: Localized; width; height }` | Hero portrait; placeholder until supplied |
| email | `string` | `alhammadim4@gmail.com` (not localized) |
| phone | `string` | `+971 55 500 00 68` |
| phoneHref | `string` | `tel:+971555000068` |
| linkedin | `string` | `https://www.linkedin.com/in/mohamed-al-hammadi-85121639/` |
| cvHref | `Localized<string>` | path to the CV PDF (per-locale if a translated CV exists; else same file) |

## Entity: Skill / Expertise area  (`src/data/skills.ts`) — ordered list

| Field | Type | Notes |
|-------|------|-------|
| id | `string` | stable key |
| label | `Localized` | e.g. "Government Performance Management (Adaa 3.0)" |
| group | `Localized?` | optional grouping heading |

Plus a `languages` list: each `{ label: Localized; level: Localized }` (Arabic — native; English — fluent).

## Entity: ExperienceEntry  (`src/data/experience.ts`) — reverse-chronological

| Field | Type | Notes |
|-------|------|-------|
| id | `string` | stable key |
| period | `Localized` | "2021 – Present" / "٢٠٢١ – حتى الآن" |
| startYear | `number` | for sort (descending) |
| title | `Localized` | role title |
| organization | `Localized` | employer |
| highlights | `Localized<string[]>` | selected responsibilities (current role only, optional) |

Source rows: ESE Acting Head of Institutional Performance Management (2021–present); MOE Strategy &
Future (2014–2021); Emirates Institute for Banking & Financial Studies — Business Development (2008–2014).

## Entity: EducationOrCertification  (`src/data/education.ts`) — two groups

`kind: 'education' | 'certification'`

| Field | Type | Notes |
|-------|------|-------|
| id | `string` | stable key |
| kind | `'education' \| 'certification'` | grouping |
| title | `Localized` | qualification name |
| issuer | `Localized` | institution |
| year | `string` | e.g. "2019" / "in progress" |

Rows: Prof. Diploma Government Performance Management — UAE PMO × Univ. of Melbourne (2019); CBO — Hong
Kong Institute of Bankers (2013); HCT Diploma, Applied Commerce & Technology (2008); BA Public Relations
— Al Madina University College (in progress).

## Entity: Initiative / Achievement  (`src/data/initiatives.ts`) — ordered card list

| Field | Type | Notes |
|-------|------|-------|
| id | `string` | stable key |
| title | `Localized` | initiative name |
| organization | `Localized` | partner/owner body |
| year | `string` | e.g. "2019", "2017–2026" |
| impact | `Localized` | one-line outcome statement |

Rows (curated from CV §5): 10X10 Competitiveness Challenge (lead); MOE & ESE Strategic Plans 2017–2026;
Government Data Maturity (deputy lead); PMO & Committees Management Office (founding); Adaa 3.0 rollout +
dashboards; BETT London 2019; SDG-4 Roadmap (Tunisia 2018); Fifty Leaders; Government Excellence 2018.

## Entity: NavItem  (`src/data/nav.ts`) — ordered

| Field | Type | Notes |
|-------|------|-------|
| id | `string` | matches a section `id` anchor (`about`, `experience`, `initiatives`, `contact`) |
| label | `Localized` | nav text |

## UI strings  (`src/i18n/ui.ts`)

Static, non-content strings keyed by id, each `Localized`: e.g. `viewWork` ("View my work"/"شاهد أعمالي"),
`downloadCv`, `emailMe`, `menu`, `skipToContent`, `languageName` (`{en:'English', ar:'العربية'}`),
plus `aria.*` labels for the toggle, menu button, and external links.

## Relationships & rules

- Profile is a singleton; Skills, Experience, Education, Initiatives, Nav are ordered collections.
- Experience renders sorted by `startYear` descending.
- Education view splits on `kind`.
- Every `Localized` value MUST have non-empty `en` and `ar` (parity gate → SC-002).
- No entity carries layout/presentation data — styling lives only in components/CSS (Principle V).
