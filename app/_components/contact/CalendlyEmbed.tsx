'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../../_lib/analytics';
import { SITE } from '../../_lib/site';

/**
 * Calendly booking, loaded only when the visitor asks for it. This keeps Calendly's
 * scripts and cookies off the page until then, and avoids layout shift (fixed height).
 * The plain link to the same Calendly page is always shown as a fallback.
 */
export default function CalendlyEmbed() {
  const [state, setState] = useState<'idle' | 'loading' | 'ready'>('idle');
  const frame = useRef<HTMLIFrameElement>(null);

  // The button that was pressed is gone, so move focus to the calendar that replaced it.
  useEffect(() => {
    if (state === 'loading') frame.current?.focus();
  }, [state]);

  // Calendly's own cookie banner is left on: this site's banner covers analytics only.
  const src = `${SITE.calendly}?embed_type=Inline&embed_domain=${encodeURIComponent(new URL(SITE.url).host)}`;

  return (
    <div className="rounded-[10px] border border-line bg-white">
      {state === 'idle' ? (
        <div className="flex flex-col items-start gap-4 p-7">
          <p className="t-body text-text-muted">Pick a time for a 30-minute call. The booking calendar is provided by Calendly.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn btn-primary" onClick={() => { trackEvent('calendly_click'); setState('loading'); }}>Show available times</button>
            <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-secondary-light">
              Open Calendly<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      ) : (
        <div>
          <div className="relative h-[700px] w-full">
            {state === 'loading' && (
              <div className="absolute inset-0 flex items-center justify-center gap-3 t-small text-text-muted" role="status">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-brand-600" aria-hidden="true" />
                Loading available times…
              </div>
            )}
            <iframe
              ref={frame}
              title="Book a 30-minute call with Stephen Mahon (Calendly)"
              src={src}
              className="relative h-full w-full rounded-t-[10px]"
              onLoad={() => setState('ready')}
            />
          </div>
          <p className="border-t border-line px-7 py-3 t-small text-text-subtle">
            Calendar not loading?{' '}
            <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-600 underline">
              Open Calendly in a new tab<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
