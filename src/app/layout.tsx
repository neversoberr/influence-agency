import type { Metadata } from 'next';
import './globals.css';
import { site } from '@/lib/site';
import { organizationSchema, websiteSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Underground artist booking & management`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  keywords: [
    'underground artist booking',
    'hard techno booking agency',
    'DJ booking agency UK',
    'electronic music talent agency',
    'underground music management',
    'warehouse event booking',
  ],
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_GB',
    url: site.url,
    title: `${site.name} — Underground artist booking & management`,
    description: site.description,
  },
  twitter: { card: 'summary_large_image', creator: '@gatezero' },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  category: 'Music',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-acid focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-void"
        >
          Skip to content
        </a>
        {children}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
