import type { Metadata, Viewport } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { COMPANY_NAME, TAGLINE } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_NAME} | ${TAGLINE}`,
    template: `%s | ${COMPANY_NAME}`,
  },
  description: 'Level 3 Industrial provides rapid-response industrial support for manufacturing plants, warehouses, and industrial facilities across the Southeast.',
  keywords: ['industrial services', 'industrial support services', 'industrial services South Carolina', 'machine removal services', 'industrial trenching', 'industrial cleanup services', 'manufacturing facility support'],
  openGraph: {
    title: `${COMPANY_NAME} | ${TAGLINE}`,
    description: 'Rapid-response industrial support for manufacturing plants, warehouses, and industrial facilities.',
    url: 'https://www.level3industrial.com',
    siteName: COMPANY_NAME,
    images: [
      {
        url: 'https://www.level3industrial.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COMPANY_NAME} | ${TAGLINE}`,
    description: 'Rapid-response industrial support for manufacturing plants, warehouses, and industrial facilities.',
    images: ['https://www.level3industrial.com/og-image.jpg'],
  },
  metadataBase: new URL('https://www.level3industrial.com'),
};

export const viewport: Viewport = {
  themeColor: '#241E1F',
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
        <link rel="icon" href="/images/logo.svg" type="image/svg+xml" />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <div className="relative flex min-h-dvh flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
