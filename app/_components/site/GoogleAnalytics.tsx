import Script from 'next/script';
import { SITE } from '../../_lib/site';

/**
 * GA4, as on the current site, loaded after the page is interactive so it never blocks rendering.
 * No consent banner exists yet: see the open issues in the implementation notes.
 */
export default function GoogleAnalytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE.gaId}');`}
      </Script>
    </>
  );
}
