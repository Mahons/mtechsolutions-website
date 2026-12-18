import type { Metadata } from 'next';
import { SITE, absoluteUrl } from './site';

type PageMeta = {
  /** Page-specific part of the title; the layout template adds " | MTechSolutions". */
  title?: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: 'website' | 'article' | 'profile';
};

/** Unique title, description, canonical URL and Open Graph data for one page. */
export function pageMetadata({ title, description, path, noindex, type = 'website' }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | ${SITE.tagline.replace(/\.$/, '')}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      title: ogTitle,
      description,
      images: [{ url: absoluteUrl('/og-image.png'), width: 1200, height: 630, alt: `${SITE.name}: ${SITE.tagline}` }],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description, images: [absoluteUrl('/og-image.png')] },
  };
}

/** The business, as schema.org ProfessionalService. Only facts stated on the site. */
export const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#organisation`,
  name: SITE.legalName,
  alternateName: SITE.name,
  url: `${SITE.url}/`,
  logo: absoluteUrl('/logo.png'),
  image: absoluteUrl('/og-image.png'),
  email: SITE.email,
  foundingDate: '2007',
  identifier: { '@type': 'PropertyValue', propertyID: 'Companies Registration Office (Ireland) company number', value: '435501' },
  description: SITE.tagline,
  address: { '@type': 'PostalAddress', addressLocality: 'Dublin', addressCountry: 'IE' },
  areaServed: [{ '@type': 'Country', name: 'Ireland' }, { '@type': 'Place', name: 'Europe' }],
  founder: { '@id': `${SITE.url}/about/#stephen-mahon` },
  sameAs: [SITE.linkedinCompany],
  knowsAbout: ['Red Hat OpenShift', 'Platform engineering', 'DevSecOps', 'Software supply chain security', 'Enterprise architecture'],
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE.url}/about/#stephen-mahon`,
  name: 'Stephen Mahon',
  jobTitle: 'Principal Architect',
  url: absoluteUrl('/about/'),
  worksFor: { '@id': `${SITE.url}/#organisation` },
  sameAs: [SITE.linkedinPerson],
  award: [
    'Overall winner, Ireland eGovernment Awards 2017 (eVetting)',
    'Overall winner, Ireland eGovernment Awards 2011 (Criminal Justice Integration)',
  ],
};
