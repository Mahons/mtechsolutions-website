// Site-wide constants. Every external link the site uses lives here.
export const SITE = {
  name: 'MTechSolutions',
  // MTechSolutions is a registered business name of this company (CRO).
  legalName: 'Mahon Technology Solutions Limited',
  url: 'https://www.mtechsolutions.ie',
  tagline: 'Pragmatic platform architecture, specialising in Red Hat OpenShift.',
  email: 'stephen@mtechsolutions.ie',
  calendly: 'https://calendly.com/stephen-mahon-mtechsolutions/30min',
  linkedinPerson: 'https://www.linkedin.com/in/stephenmahon/',
  linkedinCompany: 'https://www.linkedin.com/company/mtechsolutions/',
  // The ID that the live site actually loads (see GoogleAnalytics.tsx).
  gaId: 'G-JK6WYLH9WJ',
  // Formspark form "Website enquiries". The ID is public by design: it only accepts submissions.
  formEndpoint: 'https://submit-form.com/ahPuvbegv',
  locale: 'en_IE',
  // Launch date of this version of the site: the publish date in structured data and the
  // default last-modified date in the sitemap. Change it if the launch moves.
  published: '2027-01-07',
} as const;

export type NavItem = { href: string; label: string; children?: NavItem[] };

export const SERVICE_NAV: NavItem[] = [
  { href: '/services/openshift/', label: 'OpenShift Architecture and Consulting' },
  { href: '/services/platform-engineering/', label: 'Platform Engineering' },
  { href: '/services/devsecops/', label: 'DevSecOps and Supply Chain Security' },
  { href: '/services/enterprise-architecture/', label: 'Enterprise Architecture' },
];

/** Fixed-scope offers, linked from the footer. */
export const OFFER_NAV: NavItem[] = [
  { href: '/services/openshift-architecture-assessment/', label: 'OpenShift Architecture Assessment' },
  { href: '/services/3scale-migration/', label: '3scale Migration Assessment' },
];

export const MAIN_NAV: NavItem[] = [
  { href: '/services/', label: 'Services', children: SERVICE_NAV },
  { href: '/case-studies/', label: 'Case Studies' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

/** Absolute URL for a site path. Paths end with a slash (trailingSlash: true). */
export const absoluteUrl = (path = '/') => new URL(path, SITE.url).toString();
