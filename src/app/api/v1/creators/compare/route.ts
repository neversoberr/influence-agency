import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sampleCreators } from '@/lib/discovery/providers/sample';
import { buildPeerGroups, scoreCreator } from '@/lib/discovery/ranking';
import { DEFAULT_BRIEF } from '@/lib/discovery/search';
import { freshnessOf } from '@/lib/discovery/types';

/** POST /api/v1/creators/compare — up to ten creators on the same brief. */

const schema = z.object({ creator_ids: z.array(z.string()).min(2).max(10) });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Provide 2–10 creator_ids.' }, { status: 422 });
  }

  const peers = buildPeerGroups(sampleCreators);
  const found = parsed.data.creator_ids
    .map((id) => sampleCreators.find((c) => c.id === id))
    .filter((c): c is (typeof sampleCreators)[number] => Boolean(c));

  const missing = parsed.data.creator_ids.filter((id) => !found.some((c) => c.id === id));

  return NextResponse.json({
    ok: true,
    source: 'sample_dataset',
    illustrative: true,
    creators: found.map((c) => {
      const r = scoreCreator(c, DEFAULT_BRIEF, peers);
      const fresh = freshnessOf(r.latestMetric.capturedAt);
      return {
        creator_id: c.id,
        username: c.username,
        display_name: c.displayName,
        followers: r.latestMetric.followers,
        engagement_rate: r.latestMetric.engagementRate,
        median_reel_views: r.latestMetric.medianReelViews,
        city: c.city,
        audience_country_share: c.audienceGeography?.countryShare ?? null,
        rate: c.rate,
        campaign_score: r.score.score,
        score_coverage: r.score.coverage,
        verification_level: c.verification.level,
        data_freshness: fresh.tier,
      };
    }),
    not_found: missing,
  });
}
