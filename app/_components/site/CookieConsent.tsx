'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../../_lib/analytics';
import { SITE } from '../../_lib/site';

/**
 * Cookie consent for Google Analytics.
 *
 * Nothing from Google Analytics loads, and no analytics cookie is set, until the visitor
 * chooses "Accept analytics". "Reject" is offered with equal weight. The choice is kept in
 * localStorage (not a cookie) for 12 months, and the footer's "Cookie settings" button
 * reopens the banner so it can be changed. Withdrawing consent deletes the GA cookies and
 * reloads the page so the GA script is no longer running.
 */

export const CONSENT_KEY = 'mts-analytics-consent';
export const OPEN_CONSENT_EVENT = 'mts:open-cookie-settings';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

type Choice = 'granted' | 'denied';

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as { choice?: Choice; at?: number };
    if ((saved.choice === 'granted' || saved.choice === 'denied') && typeof saved.at === 'number' && Date.now() - saved.at < MAX_AGE_MS) {
      return saved.choice;
    }
  } catch {
    /* storage blocked or malformed: treat as no choice */
  }
  return null;
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    /* storage blocked: the choice applies to this page view only */
  }
}

function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid') {
      for (const d of domains) {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
      }
    }
  }
}

export default function CookieConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const firstButton = useRef<HTMLButtonElement>(null);
  const banner = useRef<HTMLElement>(null);

  useEffect(() => {
    const saved = readChoice();
    setChoice(saved);
    setOpen(saved === null);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (open && choice !== null) firstButton.current?.focus();
  }, [open, choice]);

  // While the banner is open, keep keyboard focus and the end of the page clear of it (WCAG 2.4.11).
  useEffect(() => {
    if (!open || !banner.current) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      const height = `${banner.current?.offsetHeight ?? 0}px`;
      root.style.scrollPaddingBottom = `calc(${height} + 1rem)`;
      document.body.style.paddingBottom = height;
    });
    observer.observe(banner.current);
    return () => {
      observer.disconnect();
      root.style.scrollPaddingBottom = '';
      document.body.style.paddingBottom = '';
    };
  }, [open]);

  // Count clicks on Calendly and email links, only for visitors who accepted analytics.
  useEffect(() => {
    if (choice !== 'granted') return;
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? '';
      if (href.startsWith(SITE.calendly)) trackEvent('calendly_click');
      else if (href.startsWith('mailto:')) trackEvent('email_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [choice]);

  const decide = (next: Choice) => {
    const wasGranted = choice === 'granted';
    saveChoice(next);
    setChoice(next);
    setOpen(false);
    if (next === 'denied') {
      clearAnalyticsCookies();
      if (wasGranted) window.location.reload();
    }
  };

  return (
    <>
      {choice === 'granted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE.gaId}');`}
          </Script>
        </>
      )}
      {open && (
        <section
          ref={banner}
          role="region"
          aria-label="Cookie choice"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-ink-700 bg-ink-900 text-fg shadow-[0_-8px_24px_rgba(0,0,0,0.35)]"
        >
          <div className="container-x flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between md:gap-8">
            <p className="t-small max-w-2xl text-fg-muted">
              <span className="font-semibold text-fg">Can I use analytics cookies?</span> I use Google Analytics to see how many people visit, which
              pages they read and whether they get in touch. It only runs if you accept. <Link href="/privacy/" className="underline underline-offset-2 hover:text-fg">Privacy notice</Link>
            </p>
            <div className="grid shrink-0 grid-cols-2 gap-3">
              <button ref={firstButton} type="button" className="btn btn-sm btn-secondary-dark" onClick={() => decide('denied')}>
                Reject
              </button>
              <button type="button" className="btn btn-sm btn-secondary-dark" onClick={() => decide('granted')}>
                Accept analytics
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
