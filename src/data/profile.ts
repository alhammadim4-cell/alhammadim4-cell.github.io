import type { Profile } from '../types';

export const profile: Profile = {
  displayName: { en: 'Mohammed Al Hammadi', ar: 'محمد الحمادي' },
  fullName: { en: 'Mohammed Ali Saeed Al Hammadi', ar: 'محمد علي سعيد الحمادي' },
  tagline: {
    en: 'Government Performance & Strategy Leader',
    ar: 'قيادي في إدارة الأداء المؤسسي والاستراتيجية',
  },
  bio: {
    en: [
      'I help UAE government and education institutions turn strategy into measurable results. As Acting Head of Institutional Performance Management at the Emirates Schools Establishment, I design and run the systems that define, measure, audit, and improve performance.',
      'Across 14+ years I moved from the banking and financial-education sector into national education strategy — building KPI frameworks, leading competitiveness challenges, founding project- and committee-management offices, and automating performance dashboards.',
    ],
    ar: [
      'أساعد المؤسسات الحكومية والتعليمية في دولة الإمارات على تحويل الاستراتيجية إلى نتائج قابلة للقياس. وبصفتي رئيس قسم إدارة الأداء المؤسسي بالإنابة في مؤسسة الإمارات للتعليم المدرسي، أُصمّم وأُدير الأنظمة التي تُعرّف الأداء وتقيسه وتدقّقه وتحسّنه.',
      'وعلى مدى أكثر من 14 عامًا انتقلتُ من قطاع الخدمات المصرفية والتعليم المالي إلى الاستراتيجية الوطنية للتعليم — ببناء أطر مؤشرات الأداء، وقيادة تحديات التنافسية، وتأسيس مكاتب إدارة المشاريع واللجان، وأتمتة لوحات الأداء.',
    ],
  },
  portrait: {
    src: '/images/portrait-placeholder.svg',
    alt: {
      en: 'Portrait of Mohammed Al Hammadi',
      ar: 'صورة محمد الحمادي',
    },
    width: 900,
    height: 1200,
  },
  email: 'alhammadim4@gmail.com',
  phone: '+971 55 500 00 68',
  phoneHref: 'tel:+971555000068',
  linkedin: 'https://www.linkedin.com/in/mohamed-al-hammadi-85121639/',
  cvHref: '/cv/mohammed-al-hammadi-cv.pdf',
};
