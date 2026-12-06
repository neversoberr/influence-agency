import { NextResponse } from 'next/server';
import { z } from 'zod';
import { search } from '@/lib/discovery/search';
import { sampleCreators, SAMPLE_SOURCE } from '@/lib/discovery/providers/sample';

/**
 * POST /api/v1/discovery/instagram/search
 *
 * Versioned search endpoint, shaped like the documented contract. Missing
 * metrics are returned as null rather than zero, and the response states which
 * source produced it.
 */

const bodySchema = z.object({
  platform: z.literal('instagram').default('instagram'),
  campaign: z
    .object({
      name: z.string().max(120).optional(),
      country: z.string().length(2).default('IN'),
      cities: z.array(z.string()).max(20).default([]),
      niches: z.array(z.string()).max(10).default(['Fashion']),
      followers: z
        .object({ min: z.number().int().min(0), max: z.number().int().min(1) })
        .default({ min: 50_000, max: 100_000 }),
      languages: z.array(z.string()).max(20).default([]),
      content_formats: z.array(z.enum(['REEL', 'CAROUSEL', 'POST', 'STORY'])).default(['REEL']),
      keywords: z.array(z.string().max(80)).max(40).default([]),
      hashtags: z.array(z.string().max(80)).max(20).default([]),
      lookback_days: z.number().int().min(1).max(365).default(180),
      engagement: z
        .object({ minimum: z.number().nullable().default(null), maximum: z.number().nullable().default(null) })
        .default({ minimum: null, maximum: null }),
    })
    .default({}),
  verification: z.enum(['all', 'profile_checked', 'performance_verified']).default('all'),
  sort: z.enum(['relevance', 'followers', 'engagement', 'recent']).default('relevance'),
  page: z.number().int().min(1).default(1),
  page_size: z.number().int().min(1).max(100).default(50),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { ok: false, error: issue ? `${issue.path.join('.')}: ${issue.message}` : 'Invalid request.' },
      { status: 422 }
    );
  }

  const input = parsed.data;
  const campaign = input.campaign;

  const summary = search({
    name: campaign.name ?? 'Untitled campaign',
    country: campaign.country as 'IN',
    cities: campaign.cities,
    niches: campaign.niches,
    followers: campaign.followers,
    languages: campaign.languages,
    contentFormats: campaign.content_formats,
    keywords: campaign.keywords,
    hashtags: campaign.hashtags,
    lookbackDays: campaign.lookback_days,
    engagement: campaign.engagement,
    verification: input.verification,
    sort: input.sort,
    page: input.page,
    pageSize: input.page_size,
  });

  return NextResponse.json({
    search_id: `srch_${Date.now().toString(36)}`,
    status: 'completed',
    campaign: summary.brief.name,
    source: {
      id: SAMPLE_SOURCE.id,
      label: SAMPLE_SOURCE.label,
      permission: SAMPLE_SOURCE.permission,
      illustrative: true,
      note: 'Sample dataset bundled with the product. Not live Instagram measurement.',
    },
    total_candidates: summary.totalCandidates,
    strong_matches: summary.strongMatches,
    results: summary.results.map((r) => ({
      creator_id: r.creator.id,
      username: r.creator.username,
      followers: r.latestMetric.followers,
      country: r.creator.country,
      city: r.creator.city,
      primary_niche: r.creator.primaryNiche,
      qualifying_reels: r.qualifyingReels,
      engagement_rate: r.latestMetric.engagementRate,
      avg_reel_views: r.latestMetric.avgReelViews,
      median_reel_views: r.latestMetric.medianReelViews,
      campaign_score: r.score.score,
      score_coverage: r.score.coverage,
      score_confidence: r.score.confidence,
      verification_level: r.creator.verification.level,
      data_freshness: r.freshness.tier,
      latest_post_at: r.latestReelAt,
      score_explanation: r.score.explanations,
    })),
    excluded: summary.excluded,
    filter_availability: summary.filterAvailability,
    next_page: summary.results.length === input.page_size ? input.page + 1 : null,
    generated_at: summary.generatedAt,
    pool: { size: sampleCreators.length },
  });
}

export async function GET() {
  return NextResponse.json({
    ok: false,
    error: 'Use POST with a JSON campaign body. See /api/v1/discovery/instagram/search.',
    example: {
      platform: 'instagram',
      campaign: {
        country: 'IN',
        niches: ['Fashion'],
        followers: { min: 50000, max: 100000 },
        content_formats: ['REEL'],
        keywords: ['affordable fashion', 'styling', 'outfit ideas'],
        lookback_days: 180,
      },
      sort: 'relevance',
      page: 1,
      page_size: 50,
    },
  }, { status: 405 });
}
