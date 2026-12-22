type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void;

/**
 * Records an action in Google Analytics. Does nothing unless the visitor has accepted analytics,
 * because gtag only exists on the page after that. Never pass personal data or form contents.
 */
export function trackEvent(name: 'generate_lead' | 'calendly_click' | 'email_click') {
  (window as unknown as { gtag?: Gtag }).gtag?.('event', name);
}
