'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

/**
 * Cookie consent for Google Analytics.
 *
 * Nothing from Google Analytics loads, and no analytics cookie is set, until the visitor
 * chooses "Accept analytics". "Reject" has the same size and style. The choice is kept in
 * localStorage (not a cookie) for 12 months. The footer's "Cookie settings" button reopens
 * the banner. Withdrawing consent deletes the GA cookies and reloads the page so the GA
 * script stops running.
 */

const GA_ID = 'G-JK6WYLH9WJ';
const CONSENT_KEY = 'mts-analytics-consent';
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
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}
      {open && (
        <section
          role="region"
          aria-label="Cookie choice"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-700 bg-gray-900 text-gray-300 shadow-[0_-8px_24px_rgba(0,0,0,0.3)]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="text-sm max-w-3xl space-y-1">
              <p>
                <span className="font-semibold text-white">Can I use analytics cookies?</span> I use Google Analytics to count visits and see
                which pages are read. It only runs if you accept.
              </p>
              <p className="text-gray-400">
                If you accept, Google sets cookies (named _ga) that last up to two years, and Google processes the visit data. If you reject,
                nothing is sent to Google. You can change your choice with &ldquo;Cookie settings&rdquo; at the bottom of the page. Questions:{' '}
                <a href="mailto:stephen@mtechsolutions.ie" className="underline underline-offset-2 hover:text-white">stephen@mtechsolutions.ie</a>
              </p>
            </div>
            <div className="grid shrink-0 grid-cols-2 gap-3">
              <button
                ref={firstButton}
                type="button"
                onClick={() => decide('denied')}
                className="min-h-11 rounded-md border border-gray-400 px-5 font-semibold text-white hover:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => decide('granted')}
                className="min-h-11 rounded-md border border-gray-400 px-5 font-semibold text-white hover:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                Accept analytics
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
