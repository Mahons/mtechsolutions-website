import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from './_components/site/Header';
import Footer from './_components/site/Footer';
import CookieConsent from './_components/site/CookieConsent';
import JsonLd from './_components/seo/JsonLd';
import { SITE } from './_lib/site';
import { organisationSchema } from './_lib/seo';

// Self-hosted at build time by next/font: visitors' browsers make no requests to Google Fonts.
const display = Inter_Tight({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-display-face', display: 'swap' });
const body = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body-face', display: 'swap' });
const code = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-code-face', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `OpenShift Consultant and Platform Architect | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: 'Red Hat OpenShift consultant and platform architect in Dublin. Assessments, design and advisory for teams in Ireland, the UK, Europe and worldwide.',
  applicationName: SITE.name,
  authors: [{ name: 'Stephen Mahon', url: `${SITE.url}/about/` }],
  // Proves ownership to Google Search Console. Keep it: removing it ends the verification.
  verification: { google: '2Y4JvlkdzTsDCX4Bfba0dSzNrWBH5XpxPukof8pwg7U' },
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#070B14',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IE" className={`${display.variable} ${body.variable} ${code.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-[100] rounded-md bg-white font-semibold text-text focus:not-sr-only focus:fixed focus:px-4 focus:py-3 focus:left-4 focus:top-4">
          Skip to content
        </a>
        {/* Early in the page so that keyboard and screen reader users reach the choice first. */}
        <CookieConsent />
        <Header />
        <main id="main" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <JsonLd data={organisationSchema} />
      </body>
    </html>
  );
}
