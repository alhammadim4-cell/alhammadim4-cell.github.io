import type { SkillsModule } from '../types';

export const skills: SkillsModule = {
  expertise: [
    { id: 'gpm', label: { en: 'Government Performance Management (Adaa 3.0)', ar: 'إدارة الأداء الحكومي (أداء 3.0)' } },
    { id: 'planning', label: { en: 'Strategic & Operational Planning (KPIs)', ar: 'التخطيط الاستراتيجي والتشغيلي (مؤشرات الأداء)' } },
    { id: 'audit', label: { en: 'Performance Auditing & Reporting', ar: 'تدقيق الأداء وإعداد التقارير' } },
    { id: 'data', label: { en: 'Data Analysis, Dashboards & Automation', ar: 'تحليل البيانات ولوحات المعلومات والأتمتة' } },
    { id: 'pmo', label: { en: 'Project & Programme Management (PMO)', ar: 'إدارة المشاريع والبرامج (مكتب إدارة المشاريع)' } },
    { id: 'competitiveness', label: { en: 'International Competitiveness Indicators', ar: 'مؤشرات التنافسية الدولية' } },
    { id: 'leadership', label: { en: 'Leadership & Team Building', ar: 'القيادة وبناء الفرق' } },
    { id: 'bizdev', label: { en: 'Business Development & Emiratisation', ar: 'تطوير الأعمال والتوطين' } },
  ],
  languages: [
    { label: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' } },
    { label: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'Fluent', ar: 'بطلاقة' } },
  ],
};
