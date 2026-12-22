import type { Metadata } from 'next';
import Link from 'next/link';
import { absoluteUrl } from '../_lib/site';

/*
 * Old URLs from the pre-2025 site. GitHub Pages cannot send server redirects, so each
 * old path gets a small static page that redirects with <meta http-equiv="refresh">,
 * and points its canonical at the new page. Google treats an instant refresh as a permanent
 * redirect. Do not add noindex: it would tell Google to drop the page instead of following it.
 */
const LEGACY: Record<string, { to: string; label: string }> = {
  'application-modernisation': { to: '/services/enterprise-architecture/', label: 'Enterprise Architecture' },
  'technology-consulting': { to: '/services/enterprise-architecture/', label: 'Enterprise Architecture' },
  'custom-development': { to: '/', label: 'the home page' },
};

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGACY).map((legacy) => ({ legacy }));

type Params = { params: Promise<{ legacy: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = LEGACY[(await params).legacy];
  return {
    title: 'This page has moved',
    alternates: { canonical: absoluteUrl(t.to) },
  };
}

export default async function LegacyRedirect({ params }: Params) {
  const t = LEGACY[(await params).legacy];
  return (
    <section className="section bg-white">
      {/* React hoists this into <head>. */}
      <meta httpEquiv="refresh" content={`0;url=${t.to}`} />
      <div className="container-x max-w-3xl">
        <h1 className="t-h2 text-text">This page has moved.</h1>
        <p className="t-lead mt-4 text-text-muted">
          Taking you to <Link href={t.to} className="text-brand-600 underline">{t.label}</Link>.
        </p>
      </div>
    </section>
  );
}
