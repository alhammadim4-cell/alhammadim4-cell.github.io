import type { Locale, Localized } from '../types';

export const LOCALES: Locale[] = ['en', 'ar'];
export const DEFAULT_LOCALE: Locale = 'en';

/** Pick the active-language value out of a Localized<T>. */
export function t<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

/** Text direction for a locale. */
export function dir(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

/** BCP-47 lang attribute value. */
export function htmlLang(locale: Locale): string {
  return locale === 'ar' ? 'ar' : 'en';
}

/** Root-relative home path for a locale (en -> /, ar -> /ar/). */
export function localeHome(locale: Locale): string {
  return locale === 'ar' ? '/ar/' : '/';
}

/** The opposite locale (used by the language toggle). */
export function otherLocale(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}
