import type { Metadata } from 'next';
import ButtonLink from './_components/ui/ButtonLink';
import { SERVICE_NAV } from './_lib/site';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="section bg-white">
      <div className="container-x max-w-3xl">
        <p className="t-eyebrow text-brand-600">404</p>
        <h1 className="t-h1 mt-4 text-text">That page is not here.</h1>
        <p className="t-lead mt-5 text-text-muted">The site was reorganised for 2027, so an old link may point to a page that has moved. These are good places to start:</p>
        <ul className="mt-8 space-y-2">
          {SERVICE_NAV.map((s) => (
            <li key={s.href}><Link href={s.href} className="t-body text-brand-600 underline">{s.label}</Link></li>
          ))}
          <li><Link href="/case-studies/" className="t-body text-brand-600 underline">Case studies</Link></li>
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/contact/" variant="secondary-light">Contact me</ButtonLink>
        </div>
      </div>
    </section>
  );
}
