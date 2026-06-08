import type { Stat } from '../types';

// Headline metrics for the impact strip. Keep to 3–4 high-signal figures.
// TODO(Mohammed): replace the placeholder figures (marked below) with verified
// numbers. The first three are grounded in existing content; the rest are
// editable placeholders — adjust the value/label or remove entries as needed.
export const stats: Stat[] = [
  {
    id: 'years',
    value: { en: '14+', ar: '+14' },
    label: { en: 'Years in performance & strategy', ar: 'عامًا في الأداء والاستراتيجية' },
  },
  {
    id: 'closure',
    value: { en: '100%', ar: '100%' },
    label: { en: 'Improvement opportunities closed', ar: 'من فرص التحسين تم إغلاقها' },
  },
  {
    id: 'institutions',
    value: { en: '3', ar: '3' },
    label: { en: 'National institutions served', ar: 'مؤسسات وطنية' },
  },
  {
    // TODO(Mohammed): replace with a real figure — e.g. KPIs automated, dashboards
    // shipped, or audits led. Remove this entry if you prefer a 3-stat strip.
    id: 'dashboards',
    value: { en: '20+', ar: '+20' },
    label: { en: 'Performance dashboards automated', ar: 'لوحة أداء مؤتمتة' },
  },
];
