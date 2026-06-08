import type { Localized } from '../types';

// Static, non-content UI strings. Every entry is bilingual (SC-002).
export const ui = {
  viewWork: { en: 'View my work', ar: 'استعرض أعمالي' },
  downloadCv: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
  emailMe: { en: 'Email me', ar: 'راسلني' },
  getInTouch: { en: 'Get in touch', ar: 'تواصل معي' },
  menu: { en: 'Menu', ar: 'القائمة' },
  closeMenu: { en: 'Close menu', ar: 'إغلاق القائمة' },
  skipToContent: { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' },
  languageName: { en: 'English', ar: 'العربية' },
  switchToOther: { en: 'العربية', ar: 'English' }, // label shown ON the toggle = the OTHER language
  switchLangAria: { en: 'التبديل إلى العربية', ar: 'Switch to English' },
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  phone: { en: 'Phone', ar: 'الهاتف' },
  linkedin: { en: 'LinkedIn', ar: 'لينكدإن' },
  opensNewTab: { en: '(opens in a new tab)', ar: '(يفتح في علامة تبويب جديدة)' },
  education: { en: 'Education', ar: 'المؤهلات العلمية' },
  certifications: { en: 'Certifications', ar: 'الشهادات المهنية' },
  languages: { en: 'Languages', ar: 'اللغات' },
  expertise: { en: 'Areas of expertise', ar: 'مجالات الخبرة' },
  builtWith: { en: 'Built with care.', ar: 'صُمم بعناية.' },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof ui;
