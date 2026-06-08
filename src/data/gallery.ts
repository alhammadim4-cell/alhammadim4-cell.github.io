import type { GalleryItem } from '../types';

// Curated professional photos. Captions are short and factual; alt text is
// descriptive for accessibility/SEO. Images are pre-optimized into
// public/images/gallery/ (long edge <= 1500px, quality 80) and lazy-loaded.
export const gallery: GalleryItem[] = [
  {
    id: 'portrait-formal',
    src: '/images/gallery/portrait-formal.jpg',
    width: 1000,
    height: 1500,
    caption: { en: 'Formal portrait', ar: 'صورة رسمية' },
    alt: {
      en: 'Mohammed Al Hammadi in a white kandura and ghutra, arms crossed, against a dark background.',
      ar: 'محمد الحمادي يرتدي الكندورة والغترة البيضاء، واضعاً ذراعيه متقاطعتين، أمام خلفية داكنة.',
    },
  },
  {
    id: 'office',
    src: '/images/gallery/office.jpg',
    width: 1500,
    height: 893,
    caption: { en: 'At work in the office', ar: 'أثناء العمل في المكتب' },
    alt: {
      en: 'Mohammed Al Hammadi at an office desk with a laptop, gesturing while in discussion.',
      ar: 'محمد الحمادي إلى مكتب العمل مع حاسوب محمول ويشير بيده أثناء النقاش.',
    },
  },
  {
    id: 'moe-stand',
    src: '/images/gallery/moe-stand.jpg',
    width: 960,
    height: 1280,
    caption: { en: 'Ministry of Education exhibition', ar: 'معرض وزارة التربية والتعليم' },
    alt: {
      en: 'Mohammed Al Hammadi in conversation with a colleague at a UAE Ministry of Education exhibition stand.',
      ar: 'محمد الحمادي في حوار مع زميل عند جناح معرض لوزارة التربية والتعليم الإماراتية.',
    },
  },
  {
    id: 'corridor',
    src: '/images/gallery/corridor.jpg',
    width: 1500,
    height: 936,
    caption: { en: 'At the workplace', ar: 'في مقر العمل' },
    alt: {
      en: 'Mohammed Al Hammadi walking and talking with a colleague along a bright institutional corridor.',
      ar: 'محمد الحمادي يسير ويتحدث مع زميل في ممر مضيء بالمؤسسة.',
    },
  },
  {
    id: 'speaking',
    src: '/images/gallery/speaking.jpg',
    width: 960,
    height: 1280,
    caption: { en: 'Presenting at the University of Melbourne', ar: 'تقديم عرض في جامعة ملبورن' },
    alt: {
      en: 'Mohammed Al Hammadi speaking and gesturing behind a University of Melbourne lectern.',
      ar: 'محمد الحمادي يتحدث ويشير بيده خلف منصة تحمل شعار جامعة ملبورن.',
    },
  },
  {
    id: 'melbourne-certificate',
    src: '/images/gallery/melbourne-certificate.jpg',
    width: 960,
    height: 1280,
    caption: { en: 'Receiving the programme certificate', ar: 'استلام شهادة البرنامج' },
    alt: {
      en: 'Mohammed Al Hammadi receiving a certificate of completion in front of University of Melbourne banners.',
      ar: 'محمد الحمادي يستلم شهادة إتمام البرنامج أمام لافتات جامعة ملبورن.',
    },
  },
  {
    id: 'melbourne-folder',
    src: '/images/gallery/melbourne-folder.jpg',
    width: 678,
    height: 904,
    caption: { en: 'University of Melbourne diploma', ar: 'دبلوم جامعة ملبورن' },
    alt: {
      en: 'Mohammed Al Hammadi holding a University of Melbourne folder beside a University of Melbourne banner.',
      ar: 'محمد الحمادي يحمل ملف جامعة ملبورن بجوار لافتة تحمل شعار الجامعة.',
    },
  },
  {
    id: 'melbourne-window',
    src: '/images/gallery/melbourne-window.jpg',
    width: 960,
    height: 1280,
    caption: { en: 'During the Melbourne programme', ar: 'خلال برنامج ملبورن' },
    alt: {
      en: 'Mohammed Al Hammadi in a charcoal suit beside a tall window overlooking a green park and city.',
      ar: 'محمد الحمادي يرتدي بدلة رمادية داكنة بجانب نافذة طويلة تطل على حديقة خضراء والمدينة.',
    },
  },
];
