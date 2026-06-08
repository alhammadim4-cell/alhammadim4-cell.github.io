// Content types — the contract between data (src/data, src/i18n) and presentation
// (src/components). See specs/001-bilingual-portfolio/contracts/content-schema.md.

export type Locale = 'en' | 'ar';

/** A value provided in both languages. en and ar must both be non-empty (SC-002 parity). */
export type Localized<T = string> = { en: T; ar: T };

export interface ImageRef {
  src: string;
  alt: Localized;
  width: number;
  height: number;
}

export interface Profile {
  displayName: Localized;
  fullName: Localized;
  tagline: Localized;
  bio: Localized<string[]>; // paragraphs
  portrait: ImageRef;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  cvHref: string;
}

export interface SkillsModule {
  expertise: { id: string; label: Localized }[];
  languages: { label: Localized; level: Localized }[];
}

export interface ExperienceEntry {
  id: string;
  period: Localized;
  startYear: number;
  title: Localized;
  organization: Localized;
  highlights?: Localized<string[]>;
}

export interface CredentialEntry {
  id: string;
  kind: 'education' | 'certification';
  title: Localized;
  issuer: Localized;
  year: Localized;
}

export interface Stat {
  id: string;
  /** The headline figure, e.g. "14+" or "100%". Kept locale-neutral where possible. */
  value: Localized;
  /** Short caption under the figure. */
  label: Localized;
}

export interface Initiative {
  id: string;
  title: Localized;
  organization: Localized;
  year: string;
  impact: Localized;
}

export interface NavItem {
  id: string;
  label: Localized;
}

export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption: Localized;
}
