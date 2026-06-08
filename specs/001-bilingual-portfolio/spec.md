# Feature Specification: Bilingual Professional Portfolio

**Feature Branch**: `001-bilingual-portfolio`
**Created**: 2026-06-08
**Status**: Draft
**Input**: User description: "Bilingual EN/AR professional portfolio website for Mohammed Al Hammadi using the CR7-inspired dark design system"

## Clarifications

### Session 2026-06-08

- Q: How should the site's public web address be structured? → A: A GitHub Pages **user site** served at the **root path** (`https://<username>.github.io/`, base `/`). English lives at `/`, Arabic at `/ar/`. Absolute URLs (for `hreflang`, canonical, sitemap) resolve against that root. (The exact GitHub username — and therefore the absolute site origin — is supplied at deployment time; the build uses root-relative paths so it is origin-independent until then.)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover Mohammed's professional profile (Priority: P1)

A visitor (recruiter, government/education leader, or peer) arrives at the site and, within one
scroll-through, understands who Mohammed is, his expertise, his career, his signature achievements,
and how to reach him. The experience is cinematic and premium: a full-bleed hero introduces him,
and clearly separated sections present About & Skills, Experience, Key Initiatives, and Contact.

**Why this priority**: This is the core purpose of the site. Without it there is no product. It
delivers the full value — professional credibility at a glance — on its own.

**Independent Test**: Load the home page and scroll from top to bottom. The visitor can read the
name and tagline, reach each section via the navigation, and find at least one way to make contact —
all in a single language — without any other feature present.

**Acceptance Scenarios**:

1. **Given** a visitor on the home page, **When** the page loads, **Then** a full-bleed hero shows
   "Mohammed Al Hammadi", a professional tagline, and a single prominent "View my work" action.
2. **Given** a visitor in the hero, **When** they activate "View my work", **Then** the page smoothly
   scrolls to the Key Initiatives section.
3. **Given** a visitor using the navigation, **When** they choose any section (About, Experience,
   Initiatives, Contact), **Then** the page moves to that section and the active item is indicated.
4. **Given** a visitor reading Experience, **When** they review the timeline, **Then** roles, dates,
   organizations, and headline responsibilities are presented in reverse-chronological order.
5. **Given** a visitor reading Key Initiatives, **When** they scan the cards, **Then** each card shows
   a title, organization, year, and a one-line impact statement.

---

### User Story 2 - Read the site in English or Arabic with correct direction (Priority: P2)

A bilingual visitor switches the site between English and Arabic. All content and controls appear in
the chosen language, and when Arabic is selected the entire layout mirrors to right-to-left.

**Why this priority**: The audience is bilingual and the primary audience is Arabic-speaking. Language
parity is a defining, non-negotiable quality of the site, but the site still delivers value in a single
language (US1) if this were absent — hence P2 rather than P1.

**Independent Test**: From any section in English, switch to Arabic; confirm every visible string is
Arabic, the layout is right-to-left, and the visitor remains in the same section. Switch back and
confirm the reverse.

**Acceptance Scenarios**:

1. **Given** a visitor on the English site, **When** they choose "العربية", **Then** all content and
   navigation render in Arabic and the layout mirrors to right-to-left.
2. **Given** a visitor reading a section in one language, **When** they switch language, **Then** they
   stay on the same section rather than returning to the top.
3. **Given** the language toggle, **When** it is displayed, **Then** each language is labelled in its
   own script ("العربية" / "English").
4. **Given** a search engine or shared link, **When** a specific language URL is opened directly, **Then**
   that language version loads correctly with the correct reading direction.

---

### User Story 3 - Make contact and obtain the CV (Priority: P3)

A visitor who is convinced wants to act: email Mohammed, view his LinkedIn, or download his CV.

**Why this priority**: Conversion matters, but it depends on US1 having earned the visitor's interest.
It is a small, self-contained slice.

**Independent Test**: From the Contact section, confirm the email, phone, LinkedIn, and "Download CV"
actions are present and each opens the correct destination.

**Acceptance Scenarios**:

1. **Given** a visitor in Contact, **When** they activate the email action, **Then** their mail client
   opens a new message addressed to Mohammed.
2. **Given** a visitor in Contact, **When** they activate "Download CV", **Then** the CV document is
   downloaded or opened.
3. **Given** a visitor in Contact, **When** they activate the LinkedIn action, **Then** Mohammed's
   LinkedIn profile opens in a new tab.

---

### Edge Cases

- **Language persistence**: When a visitor returns, the site respects the language of the URL they open;
  a deliberate switch is always available and obvious.
- **Switching mid-page**: Switching language keeps the visitor in their current section, not the top.
- **Missing portrait**: If no portrait photo is supplied yet, the hero still renders a complete,
  on-brand composition using a tasteful placeholder (no broken image, no empty space).
- **No/slow scripting**: With scripting unavailable, content is still fully readable and each language
  remains reachable via its own URL; only progressive enhancements (smooth scroll, mobile menu) degrade.
- **Long Arabic strings**: Arabic headings/labels that are longer than their English equivalents wrap
  gracefully without breaking the layout or overflowing.
- **Small screens**: On narrow viewports the navigation collapses to a menu and sections stack to a
  single column while preserving reading order and direction.

## Requirements *(mandatory)*

### Functional Requirements

**Content & structure**
- **FR-001**: The site MUST present these sections in order: Hero, About & Skills, Experience (with
  Education & Certifications), Key Initiatives & Achievements, and Contact.
- **FR-002**: The Hero MUST display Mohammed's name, a professional tagline, and exactly one primary
  action ("View my work") that navigates to Key Initiatives.
- **FR-003**: About & Skills MUST present a short professional biography and a grouped list of areas of
  expertise drawn from his profile (government performance management, strategic & operational KPIs,
  performance auditing, data analysis & dashboards, project/programme management, international
  competitiveness indicators, leadership), plus spoken languages.
- **FR-004**: Experience MUST list roles in reverse-chronological order, each with period, title, and
  organization, and MUST include an Education & Certifications grouping.
- **FR-005**: Key Initiatives MUST present selected achievements as cards, each with title,
  organization, year, and a one-line impact statement.
- **FR-006**: Contact MUST provide an email action, the phone number, a link to the LinkedIn profile,
  and a "Download CV" action.

**Bilingual & direction**
- **FR-007**: Every piece of visitor-facing content and every control MUST be available in both English
  and Arabic.
- **FR-008**: The site MUST provide a language toggle, labelled in each language's own script, available
  from every section.
- **FR-009**: When Arabic is active, the entire layout MUST render right-to-left; when English is active,
  left-to-right.
- **FR-010**: Switching language MUST keep the visitor on their current section.
- **FR-011**: Each language version MUST be reachable at its own stable address so it can be linked,
  shared, and indexed independently, with search engines informed of the language alternates.

**Navigation & behavior**
- **FR-012**: The site MUST provide section navigation that indicates the visitor's current section and,
  on small screens, collapses into a compact menu.
- **FR-013**: Primary navigation and the hero action MUST move the visitor to the target section.

**Presentation & quality**
- **FR-014**: All screens MUST faithfully apply the approved design system (dark palette, single orange
  accent per section, typographic scale, spacing, rounded controls) as defined in the project's design
  reference.
- **FR-015**: The site MUST be fully responsive across mobile, tablet, and desktop, preserving reading
  order and direction at every breakpoint.
- **FR-016**: The site MUST be operable by keyboard alone and usable with assistive technology, with
  meaningful text alternatives for all images and a visible focus indicator.
- **FR-017**: Content MUST be authored as structured, editable data so Mohammed can update text without
  changing layout.

### Key Entities *(include if feature involves data)*

- **Profile**: Mohammed's identity — display name, full name, tagline, short bio, contact details
  (email, phone, LinkedIn), and portrait reference. Exists in English and Arabic.
- **Skill / Expertise area**: A named competency, optionally grouped. Bilingual label.
- **Experience entry**: A role — period, title, organization, and selected responsibilities. Bilingual.
- **Education / Certification entry**: A qualification — title, issuer, year. Bilingual.
- **Initiative / Achievement**: A signature piece of work — title, organization, year, one-line impact.
  Bilingual.
- **Localized content set**: The complete English and Arabic copy for every entity, kept in parity.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can identify Mohammed's current role, field, and at least three
  signature achievements within 60 seconds of landing, without scrolling past the defined sections.
- **SC-002**: 100% of visitor-facing text and controls are present in both English and Arabic (zero
  untranslated strings), verified by side-by-side review.
- **SC-003**: When Arabic is selected, 100% of directional layout (alignment, ordering, spacing) is
  mirrored correctly, with no left-to-right remnants, verified on the home page and every section.
- **SC-004**: The main content of the home page becomes visible within 2.5 seconds on a typical mobile
  connection, and the layout does not visibly shift while loading.
- **SC-005**: The site passes automated accessibility checks at the AA level and can be fully operated
  using only a keyboard from hero to contact.
- **SC-006**: A visitor can reach a contact method (email, LinkedIn, or CV download) from the Contact
  section in a single action, in either language.
- **SC-007**: The site renders correctly with no horizontal overflow across mobile, tablet, and desktop
  widths in both languages.

## Assumptions

- Content is sourced from Mohammed's CV (provided) and his LinkedIn profile
  (https://www.linkedin.com/in/mohamed-al-hammadi-85121639/); English copy is adapted from the CV and
  Arabic copy from the CV's original Arabic.
- A high-quality portrait photograph will be supplied; until then a tasteful placeholder stands in.
- The visual identity follows the approved CR7-inspired design reference; where the paid Proxima Nova
  typefaces are unavailable, approved free substitutes are used and are swappable later.
- The site is a single page per language with in-page section navigation; a separate blog is out of scope.
- Contact is via direct links (email, phone, LinkedIn) and a downloadable CV; a server-backed contact
  form is out of scope for this version.
- The site is publicly hosted as a static site; no user accounts, no back-end application, no analytics
  dashboard are in scope.
- The site is served at the root of a GitHub Pages user site (`<username>.github.io`, base `/`); English
  at `/` and Arabic at `/ar/`. The absolute origin (GitHub username or a future custom domain) is set at
  deployment time and does not block the build.
