import type { MetadataRoute } from 'next';
import { procedureArticleList } from './procedureArticles';
import { procedurePagePresentation } from './procedurePagePresentation';
import { profileModifiedIso } from './seoIdentity';

const baseUrl = 'https://www.drjeremysun.com';
const updatedAt = '2026-10-03';
const latestModifiedPaths = new Map([
  ['/plastic-surgery-overseas-safety-singapore', '2026-10-09'],
  ['/blog', '2026-12-26'],
  ['/tummy-tuck-design', '2026-12-26'],
  ['', '2026-10-12'],
  ['/aesthetic-surgery', '2026-10-13'],
  ['/reconstructive-surgery', '2026-10-13'],
  ['/breast-reconstruction-singapore', '2026-10-16'],
  ['/compression-foam-lymphatic-massage-after-liposuction', '2026-10-18'],
  ['/gender-affirming-chest-reconstruction-singapore', '2026-10-10'],
  ['/head-neck-reconstruction-singapore', '2026-10-16'],
  ['/lower-limb-reconstruction-singapore', '2026-10-15'],
  ['/trauma-lacerations-singapore', '2026-10-10'],
  ['/facial-laceration-repair-singapore', '2026-10-14'],
  ['/asian-eyelid-surgery-singapore', '2026-10-14'],
  ['/lasers-injectables-singapore', '2026-10-15'],
  ['/scar-reconstruction-singapore', '2026-10-10'],
  ['/fat-grafting-singapore', '2026-10-14'],
  ['/thread-lifting-singapore', '2026-10-14'],
  ['/how-to-choose-lymphedema-surgeon-singapore', '2026-10-11'],
  ['/journey-to-lymphedema-surgery-japan', '2026-10-11'],
  ['/lymphedema-surgery-singapore', '2026-10-15'],
  ['/lymphovenous-bypass-lva-surgery-singapore', '2026-10-11'],
  ['/st-lukes-eldercare-symposium-lymphoedema-wound-care-2026', '2026-10-10'],
  ['/media', '2026-12-18'],
  ['/24-hour-rapid-recovery-breast-augmentation-singapore', '2026-11-24'],
  ['/asian-rhinoplasty-singapore', '2026-10-13'],
  ['/rib-rhinoplasty-singapore', '2026-10-13'],
  ['/breast-augmentation-singapore', '2026-11-24'],
  ['/breast-implant-illness-singapore-evidence', '2026-10-14'],
  ['/breast-aesthetic-surgery-singapore', '2026-10-14'],
  ['/body-contouring-liposuction-singapore', '2026-10-16'],
  ['/tummy-tuck-singapore', '2026-11-24'],
  ['/face-neck-lift-singapore', '2026-10-16'],
  ['/mommy-makeover-singapore', '2026-10-14'],
  ['/plastic-surgeon-singapore', profileModifiedIso],
  ['/publications', '2026-10-07'],
  ['/training-and-fellowships', '2026-10-04'],
    ['/eyebag-removal-lower-blepharoplasty-singapore', '2026-10-19'],
  ['/llms.txt', '2026-10-11'],
]);
const updatedPaths = new Set([
  '', '/aesthetic-surgery', '/reconstructive-surgery',
  '/asian-eyelid-surgery-singapore', '/eyebag-removal-lower-blepharoplasty-singapore',
  ...Object.keys(procedurePagePresentation).map((slug) => `/${slug}`)
]);

const coreRoutes = [
  { path: '/plastic-surgery-overseas-safety-singapore', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '', priority: 1, changeFrequency: 'weekly' as const },
  { path: '/plastic-surgeon-singapore', priority: 0.94, changeFrequency: 'monthly' as const },
  { path: '/how-to-choose-lymphedema-surgeon-singapore', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/journey-to-lymphedema-surgery-japan', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/aesthetic-surgery', priority: 0.86, changeFrequency: 'monthly' as const },
  { path: '/compression-foam-lymphatic-massage-after-liposuction', priority: 0.84, changeFrequency: 'monthly' as const },
  { path: '/breast-implant-illness-singapore-evidence', priority: 0.84, changeFrequency: 'monthly' as const },
  { path: '/breast-augmentation-singapore', priority: 0.94, changeFrequency: 'weekly' as const },
  { path: '/mommy-makeover-singapore', priority: 0.94, changeFrequency: 'weekly' as const },
  { path: '/tummy-tuck-singapore', priority: 0.94, changeFrequency: 'weekly' as const },
  { path: '/asian-rhinoplasty-singapore', priority: 0.94, changeFrequency: 'weekly' as const },
  { path: '/rib-rhinoplasty-singapore', priority: 0.94, changeFrequency: 'weekly' as const },
  { path: '/body-contouring-liposuction-singapore', priority: 0.94, changeFrequency: 'weekly' as const },
  { path: '/face-neck-lift-singapore', priority: 0.94, changeFrequency: 'weekly' as const },
  { path: '/24-hour-rapid-recovery-breast-augmentation-singapore', priority: 0.84, changeFrequency: 'monthly' as const },
  { path: '/reconstructive-surgery', priority: 0.86, changeFrequency: 'monthly' as const },
  { path: '/lymphedema-surgery-singapore', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/lymphovenous-bypass-lva-surgery-singapore', priority: 0.95, changeFrequency: 'weekly' as const },
  { path: '/breast-reconstruction-singapore', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/asian-eyelid-surgery-singapore', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/training-and-fellowships', priority: 0.75, changeFrequency: 'monthly' as const },
  { path: '/media', priority: 0.73, changeFrequency: 'monthly' as const },
  { path: '/st-lukes-eldercare-symposium-lymphoedema-wound-care-2026', priority: 0.71, changeFrequency: 'monthly' as const },
  { path: '/publications', priority: 0.72, changeFrequency: 'monthly' as const },
  { path: '/tummy-tuck-design', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/llms.txt', priority: 0.4, changeFrequency: 'monthly' as const }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const procedureRoutes = procedureArticleList.map((article) => ({
    url: `${baseUrl}/${article.slug}`,
    lastModified: article.modifiedIso ?? latestModifiedPaths.get(`/${article.slug}`) ?? updatedAt,
    changeFrequency: 'monthly' as const,
    priority: article.backHref.includes('aesthetic') ? 0.82 : 0.8
  }));

  const routes: MetadataRoute.Sitemap = [
    ...coreRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      ...(latestModifiedPaths.has(route.path)
        ? { lastModified: latestModifiedPaths.get(route.path) }
        : updatedPaths.has(route.path) ? { lastModified: updatedAt } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority
    })),
    ...procedureRoutes
  ];

  return Array.from(new Map(routes.map((route) => [route.url, route])).values());
}
