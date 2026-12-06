import { NextResponse } from 'next/server';
import { demoRoster } from '@/lib/roster';

/**
 * Public roster feed. Returns the demo roster in GATEZERO shape so it can be
 * consumed by partner sites or a promoter's line-up planner.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get('genre');
  const platform = searchParams.get('platform');
  const availableOnly = searchParams.get('available') === 'true';

  const artists = demoRoster
    .filter((a) => {
      if (genre && a.genre.toLowerCase().replace(/[^a-z0-9]+/g, '-') !== genre) return false;
      if (platform && !a.platforms.some((p) => p.platform.toLowerCase().replace(/[^a-z0-9]+/g, '-') === platform)) {
        return false;
      }
      if (availableOnly && !a.availability) return false;
      return true;
    })
    .map((a) => ({
      id: a.id,
      code: a.code,
      name: a.name,
      genre: a.genre,
      city: a.city,
      headline: a.headline,
      draw: a.draw,
      feeMin: a.feeMin,
      feeMax: a.feeMax,
      availability: a.availability,
      platforms: a.platforms.map((p) => ({ platform: p.platform, handle: p.handle, followers: p.followers })),
      url: `/roster/${a.id}`,
    }));

  return NextResponse.json(
    { count: artists.length, artists },
    { headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600' } }
  );
}
