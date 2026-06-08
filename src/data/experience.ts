import type { ExperienceEntry } from '../types';

export const experience: ExperienceEntry[] = [
  {
    id: 'ese',
    period: { en: '2021 – Present', ar: '2021 – حتى الآن' },
    startYear: 2021,
    title: {
      en: 'Acting Head, Institutional Performance Management',
      ar: 'رئيس قسم إدارة الأداء المؤسسي بالإنابة',
    },
    organization: {
      en: 'Emirates Schools Establishment — Strategy & Future',
      ar: 'مؤسسة الإمارات للتعليم المدرسي — إدارة الاستراتيجية والمستقبل',
    },
    highlights: {
      en: [
        'Define and measure strategic and operational KPIs and report performance against the strategic plan.',
        'Build and run the federal government performance system (Adaa 3.0) at the institution level.',
        'Lead auditing of national and strategic performance indicators and prepare periodic reports.',
        'Drive 100% closure of improvement opportunities in line with Prime Minister’s Office findings.',
        'Automate KPI calculation and develop performance dashboards.',
      ],
      ar: [
        'وضع وقياس مؤشرات الأداء الاستراتيجية والتشغيلية ورفع تقارير الأداء وفق الخطة الاستراتيجية.',
        'بناء وإدارة نظام الأداء الحكومي الاتحادي (أداء 3.0) على مستوى المؤسسة.',
        'قيادة عمليات التدقيق على مؤشرات الأداء الوطنية والاستراتيجية وإعداد التقارير الدورية.',
        'الإشراف على إغلاق فرص التحسين بنسبة 100% وفق ملاحظات مكتب رئاسة مجلس الوزراء.',
        'أتمتة احتساب مؤشرات الأداء وتطوير لوحات عرض الأداء.',
      ],
    },
  },
  {
    id: 'moe',
    period: { en: '2014 – 2021', ar: '2014 – 2021' },
    startYear: 2014,
    title: { en: 'Strategy & Future', ar: 'إدارة الاستراتيجية والمستقبل' },
    organization: { en: 'Ministry of Education (UAE)', ar: 'وزارة التربية والتعليم' },
  },
  {
    id: 'eibfs',
    period: { en: '2008 – 2014', ar: '2008 – 2014' },
    startYear: 2008,
    title: { en: 'Business Development', ar: 'تطوير الأعمال' },
    organization: {
      en: 'Emirates Institute for Banking & Financial Studies',
      ar: 'معهد الإمارات للدراسات المصرفية والمالية',
    },
  },
];
