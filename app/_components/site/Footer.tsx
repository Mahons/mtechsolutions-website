import Link from 'next/link';
import Logo from '../ui/Logo';
import CookieSettingsButton from './CookieSettingsButton';
import { PROFILE } from '../../_lib/content';
import { OFFER_NAV, SERVICE_NAV, SITE } from '../../_lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-ink-700 bg-ink-950 text-fg-muted">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="t-small mt-5 max-w-xs">{SITE.tagline}</p>
          <p className="t-meta mt-4 text-fg-subtle">Established 2007</p>
        </div>
        <nav className="lg:col-span-3" aria-labelledby="footer-services">
          <h2 id="footer-services" className="t-eyebrow text-fg-subtle">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {[...SERVICE_NAV, ...OFFER_NAV].map((s) => (
              <li key={s.href}><Link href={s.href} className="t-small hover:text-fg">{s.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav className="lg:col-span-2" aria-labelledby="footer-company">
          <h2 id="footer-company" className="t-eyebrow text-fg-subtle">Company</h2>
          <ul className="mt-4 space-y-2.5 t-small">
            <li><Link href="/case-studies/" className="hover:text-fg">Case Studies</Link></li>
            <li><Link href="/about/" className="hover:text-fg">About</Link></li>
            <li><Link href="/contact/" className="hover:text-fg">Contact</Link></li>
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h2 className="t-eyebrow text-fg-subtle">Contact</h2>
          <ul className="mt-4 space-y-2.5 t-small">
            <li><a href={`mailto:${SITE.email}`} className="hover:text-fg">{SITE.email}</a></li>
            <li><a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Book a 30-minute call<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={SITE.linkedinPerson} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Stephen Mahon on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={SITE.linkedinCompany} target="_blank" rel="noopener noreferrer" className="hover:text-fg">MTechSolutions on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li>Dublin, Ireland</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-700">
        <div className="container-x flex flex-col gap-2 py-6 t-small text-fg-subtle sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}, trading as {SITE.name}. Registered in Ireland, {PROFILE.companyNumber}. Red Hat Ready Partner.
          </p>
          <p className="flex gap-5"><Link href="/privacy/" className="hover:text-fg">Privacy notice</Link><CookieSettingsButton /></p>
        </div>
      </div>
    </footer>
  );
}
