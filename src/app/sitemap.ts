import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { demoRoster, rosterGenres, rosterPlatforms } from '@/lib/roster';
import { articles } from '@/lib/articles';
import { legalDocs } from '@/lib/legal';

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/roster', priority: 0.9, changeFrequency: 'daily' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/pricing', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/book', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/for-bookers', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/for-artists', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/artists/apply', priority: 0.7, changeFrequency: 'monthly' },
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
    ...demoRoster.map((c) => ({
      url: `${site.url}/roster/${c.id}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...rosterGenres.map((g) => ({
      url: `${site.url}/genres/${slug(g)}`,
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
