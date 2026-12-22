import type { Metadata } from "next";
import "./globals.css";
import CookieConsent from "./components/CookieConsent";

export const metadata: Metadata = {
  title: "MTechSolutions | Enterprise Architecture Consulting",
  description: "Expert enterprise architecture consulting, application modernisation, and technical leadership for government and enterprise organisations.",
  keywords: ["enterprise architecture", "software architecture", "application modernisation", "API strategy", "technical consulting", "Ireland"],
  // Proves ownership to Google Search Console. Keep it: removing it ends the verification.
  verification: { google: '2Y4JvlkdzTsDCX4Bfba0dSzNrWBH5XpxPukof8pwg7U' },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
