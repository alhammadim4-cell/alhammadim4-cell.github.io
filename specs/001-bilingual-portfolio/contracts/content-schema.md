# Contract: Content Schema

The interface between content (`src/data`, `src/i18n`) and presentation (`src/components`). Components
MUST consume only these shapes; content modules MUST satisfy them. This is the project's primary
internal contract (a UI/data contract, since there is no external API).

```ts
export type Locale = 'en' | 'ar';
export type Localized<T = string> = { en: T; ar: T };

export interface Image {
  src: string;                 // path under /public or imported asset
  alt: Localized;              // required, meaningful (WCAG)
  width: number;               // required (prevents CLS)
  height: number;              // required (prevents CLS)
}

export interface Profile {
  displayName: Localized;
  fullName: Localized;
  tagline: Localized;
  bio: Localized;
  portrait: Image;
  email: string;
  phone: string;
  phoneHref: string;           // tel:
  linkedin: string;            // absolute URL
  cvHref: Localized<string>;
}

export interface SkillsModule {
  expertise: { id: string; label: Localized; group?: Localized }[];
  languages: { label: Localized; level: Localized }[];
}

export interface ExperienceEntry {
  id: string;
  period: Localized;
  startYear: number;           // sort key, descending
  title: Localized;
  organization: Localized;
  highlights?: Localized<string[]>;
}

export interface CredentialEntry {
  id: string;
  kind: 'education' | 'certification';
  title: Localized;
  issuer: Localized;
  year: string;
}

export interface Initiative {
  id: string;
  title: Localized;
  organization: Localized;
  year: string;
  impact: Localized;
}

export interface NavItem { id: string; label: Localized }

// helper contract
export function t<T>(value: Localized<T>, locale: Locale): T;   // selects en|ar
export function dir(locale: Locale): 'ltr' | 'rtl';             // 'ar' -> 'rtl'
export function altPath(currentPath: string, target: Locale): string; // EN<->AR URL of same page
```

**Invariants**
- For every `Localized` value, `en` and `ar` are both present and non-empty (parity → SC-002).
- No presentation fields (class names, colors, sizes) appear in any content module (Principle V).
- `Image.alt` is never empty; decorative-only images are not used in content.
