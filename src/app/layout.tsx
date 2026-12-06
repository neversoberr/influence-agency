import type { Metadata } from 'next';
import './globals.css';
import { site } from '@/lib/site';
import { organizationSchema, websiteSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Influencer Marketing Agency & Creator Platform`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  keywords: [
    'influencer marketing agency',
    'influencer agency UK',
    'talent management agency',
    'creator marketplace',
    'influencer campaign management',
    'micro-influencer agency',
    'TikTok influencer agency',
  ],
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_GB',
    url: site.url,
    title: `${site.name} — Influencer Marketing Agency & Creator Platform`,
    description: site.description,
  },
  twitter: { card: 'summary_large_image', creator: '@influenceagency' },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  category: 'Business',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
