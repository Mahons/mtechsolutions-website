'use client';

import { OPEN_CONSENT_EVENT } from './CookieConsent';

export default function CookieSettingsButton() {
  return (
    <button type="button" className="hover:text-fg" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Cookie settings
    </button>
  );
}
