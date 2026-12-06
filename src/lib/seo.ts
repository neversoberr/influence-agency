import type { Metadata } from 'next';
import { site, faqs } from '@/lib/site';

type MetaInput = {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  keywords?: string[];
};

/** Builds page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({ title, description, path = '/', noIndex, keywords }: MetaInput): Metadata {
  const url = `${site.url}${path === '/' ? '' : path}`;
  const fullTitle = `${title} | ${site.name}`;
  return {
    // The root layout template appends the brand suffix.
    title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    areaServed: ['GB', 'EU'],
    sameAs: Object.values(site.social),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: site.url,
    name: site.name,
    publisher: { '@id': orgId },
    inLanguage: 'en-GB',
  };
}

export function serviceSchema(services: { name: string; description: string; slug: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Influencer marketing and creator campaigns',
    serviceType: 'Influencer marketing agency',
    provider: { '@id': orgId },
    areaServed: ['GB', 'EU'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'GATEZERO services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          description: s.description,
          url: `${site.url}/services#${s.slug}`,
        },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[] = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function productSchema(plans: { name: string; summary: string; priceMonthly: number }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${site.name} booking desk`,
    description: site.description,
    brand: { '@id': orgId },
    offers: plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.summary,
      price: p.priceMonthly,
      priceCurrency: 'GBP',
      availability: 'https://schema.org/InStock',
    })),
  };
}

export function profileSchema(creator: {
  name: string;
  headline?: string | null;
  bio?: string | null;
  url: string;
  niche?: string | null;
  platforms?: { platform: string; handle: string; url?: string | null }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: creator.name,
      description: creator.headline ?? creator.bio ?? undefined,
      knowsAbout: creator.niche ?? undefined,
      url: creator.url,
      sameAs: creator.platforms?.map((p) => p.url).filter(Boolean) as string[] | undefined,
    },
  };
}

/** Music event schema — used for booking/event pages. */
export function eventSchema(event: {
  name: string;
  startDate: string;
  location: string;
  url: string;
  performers: string[];
  price?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: event.name,
    startDate: event.startDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: event.location },
    performer: event.performers.map((p) => ({ '@type': 'MusicGroup', name: p })),
    organizer: { '@id': orgId },
    url: event.url,
    ...(event.price
      ? {
          offers: {
            '@type': 'Offer',
            price: event.price,
            priceCurrency: 'GBP',
            availability: 'https://schema.org/InStock',
            url: event.url,
          },
        }
      : {}),
  };
}
