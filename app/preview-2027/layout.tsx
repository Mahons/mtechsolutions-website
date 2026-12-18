import type { Metadata } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';

// Fonts are self-hosted at build time by next/font: no runtime calls to Google.
const display = Inter_Tight({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-display-face', display: 'swap' });
const body = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body-face', display: 'swap' });
const code = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-code-face', display: 'swap' });

export const metadata: Metadata = {
  title: 'Prototype 2027 | MTechSolutions',
  description: 'Design prototype. Not the live site.',
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <div className={`mts ${display.variable} ${body.variable} ${code.variable}`}>{children}</div>;
}
