import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://tailcast.vercel.app'),
  title: {
    default: 'WriteMate AI',
    template: '%s | WriteMate AI',
  },
  description:
    'Your all-in-one AI writing platform — generate copy, summarize PDFs, write emails, and transform tone instantly.',
  icons: { icon: '/favicon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-bgDark2">
      <body className="overflow-x-hidden bg-black">
        <main aria-label="Main content">{children}</main>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
