import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { demoCreators, rosterNiches, rosterPlatforms } from '@/lib/roster';
import { articles } from '@/lib/articles';
import { legalDocs } from '@/lib/legal';

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/creators', priority: 0.9, changeFrequency: 'daily' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/pricing', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/brief', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/planner', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/for-brands', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/for-creators', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/creators/apply', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/resources', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${site.url}${r.path === '/' ? '' : r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...demoCreators.map((c) => ({
      url: `${site.url}/creators/${c.id}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...rosterNiches.map((g) => ({
      url: `${site.url}/niches/${slug(g)}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...rosterPlatforms.map((p) => ({
      url: `${site.url}/platforms/${slug(p)}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${site.url}/resources/${a.slug}`,
      lastModified: new Date(a.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...legalDocs.map((d) => ({
      url: `${site.url}/legal/${d.slug}`,
      lastModified: new Date(d.updated),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
