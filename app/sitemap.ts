import type { MetadataRoute } from 'next';
import { CASE_STUDIES, SERVICES } from './_lib/content';
import { absoluteUrl } from './_lib/site';

export const dynamic = 'force-static';

// Insights, privacy and legacy redirect pages are deliberately left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/services/', priority: 0.9 },
    ...SERVICES.map((s) => ({ path: s.path, priority: 0.9 })),
    { path: '/case-studies/', priority: 0.7 },
    ...CASE_STUDIES.map((c) => ({ path: `/case-studies/${c.slug}/`, priority: 0.6 })),
    { path: '/about/', priority: 0.7 },
    { path: '/contact/', priority: 0.8 },
  ];
  return paths.map(({ path, priority }) => ({ url: absoluteUrl(path), changeFrequency: 'monthly', priority }));
}
