import type { MetadataRoute } from 'next';
import { CASE_STUDIES, FIXED_SCOPE_SERVICES, SERVICES } from './_lib/content';
import { SITE, absoluteUrl } from './_lib/site';

export const dynamic = 'force-static';

/** Pages whose content changed significantly after launch, for example { '/about/': '2027-02-23' }. */
const UPDATED: Record<string, string> = {};

// Insights, privacy and legacy redirect pages are deliberately left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/services/',
    ...[...SERVICES, ...FIXED_SCOPE_SERVICES].map((s) => s.path),
    '/case-studies/',
    ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}/`),
    '/about/',
    '/contact/',
  ];
  return paths.map((path) => ({ url: absoluteUrl(path), lastModified: UPDATED[path] ?? SITE.published }));
}
