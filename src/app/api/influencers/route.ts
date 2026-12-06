import { NextResponse } from 'next/server';
import { prisma, safeQuery } from '@/lib/db';
import { demoRoster } from '@/lib/roster';
import { platformLabels } from '@/lib/constants';

/** Public roster endpoint. Falls back to the demo roster without a database. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const niche = url.searchParams.get('niche');
  const platform = url.searchParams.get('platform');
  const limit = Math.min(Number(url.searchParams.get('limit') ?? 24), 100);

  const influencers = await safeQuery(async () => {
    const rows = await prisma.influencer.findMany({
      where: {
        availability: true,
        ...(niche ? { categories: { has: niche } } : {}),
        ...(platform
          ? { platforms: { some: { platform: platform.toUpperCase() as never } } }
          : {}),
      },
      include: { platforms: { orderBy: { isPrimary: 'desc' } } },
      orderBy: { totalFollowers: 'desc' },
      take: limit,
    });
    return rows.map((i) => ({
      id: i.id,
      name: i.stageName,
      headline: i.headline,
      niche: i.categories[0] ?? null,
      location: i.location,
      followers: i.totalFollowers,
      engagement: i.avgEngagement ? Number(i.avgEngagement) : null,
      rateMin: i.minRate ? Number(i.minRate) : null,
      rateMax: i.maxRate ? Number(i.maxRate) : null,
      platforms: i.platforms.map((p) => ({
        platform: platformLabels[p.platform] ?? p.platform,
        handle: p.handle,
        followers: p.followers,
      })),
    }));
  }, []);

  if (influencers.length > 0) {
    return NextResponse.json({ source: 'database', count: influencers.length, influencers });
  }

  const demo = demoRoster
    .filter((c) => (niche ? c.niche.toLowerCase() === niche.toLowerCase() : true))
    .filter((c) => (platform ? c.platforms.some((p) => p.platform.toLowerCase() === platform.toLowerCase()) : true))
    .slice(0, limit)
    .map((c) => ({
      id: c.id,
      name: c.name,
      headline: c.headline,
      niche: c.niche,
      location: c.location,
      followers: c.followers,
      engagement: c.engagement,
      rateMin: c.rateMin,
      rateMax: c.rateMax,
      platforms: c.platforms.map((p) => ({ platform: p.platform, handle: p.handle, followers: p.followers })),
    }));

  return NextResponse.json({ source: 'demo', count: demo.length, influencers: demo });
}
