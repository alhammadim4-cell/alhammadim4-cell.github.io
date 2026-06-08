import type { CredentialEntry } from '../types';

export const credentials: CredentialEntry[] = [
  {
    id: 'gpm-diploma',
    kind: 'certification',
    title: { en: 'Professional Diploma in Government Performance Management', ar: 'دبلوم مهني في إدارة الأداء الحكومي' },
    issuer: {
      en: 'UAE Prime Minister’s Office × University of Melbourne',
      ar: 'مكتب رئاسة مجلس الوزراء بالتعاون مع جامعة ملبورن',
    },
    year: { en: '2019', ar: '2019' },
  },
  {
    id: 'cbo',
    kind: 'certification',
    title: { en: 'Certified Banking Operations (CBO)', ar: 'شهادة دولية في العمليات المصرفية (CBO)' },
    issuer: { en: 'Hong Kong Institute of Bankers', ar: 'معهد هونغ كونغ للمصرفيين' },
    year: { en: '2013', ar: '2013' },
  },
  {
    id: 'hct',
    kind: 'education',
    title: { en: 'Academic Diploma — Applied Commerce & Technology', ar: 'دبلوم أكاديمي — التجارة التطبيقية والتكنولوجيا' },
    issuer: { en: 'Higher Colleges of Technology', ar: 'كليات التقنية العليا' },
    year: { en: '2008', ar: '2008' },
  },
  {
    id: 'ba-pr',
    kind: 'education',
    title: { en: 'BA, Public Relations', ar: 'بكالوريوس، علاقات عامة' },
    issuer: { en: 'Al Madina University College, Ajman', ar: 'كلية المدينة الجامعية بعجمان' },
    year: { en: 'In progress', ar: 'قيد الإنجاز' },
  },
];
