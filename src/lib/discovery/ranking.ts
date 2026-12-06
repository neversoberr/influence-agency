import type {
  CampaignBrief,
  ContentItem,
  Creator,
  DiscoveryResult,
  ScoreBreakdown,
  ScoreComponent,
  ScoreComponentKey,
} from './types';
import { freshnessOf } from './types';
import { affordabilitySignal, summariseRelevance } from './relevance';

/**
 * Explainable 100-point campaign score.
 *
 * Weights follow the specification: keyword 25, niche 20, content 10,
 * engagement 10, views 10, geography 10, verification 10, activity 5.
 *
 * Two rules matter more than the weights:
 *  1. Missing data is missing, never zero. A component with no usable input is
 *     excluded from both the numerator and the denominator, and the result
 *     carries a `coverage` figure so the UI can say how complete the score is.
 *  2. Performance is judged against peers, not the whole pool — engagement and
 *     views are converted to percentiles within the follower bracket and niche.
 */

export const WEIGHTS: Record<ScoreComponentKey, { label: string; weight: number }> = {
  keyword: { label: 'Campaign keyword relevance', weight: 25 },
  niche: { label: 'Fashion niche relevance', weight: 20 },
  content: { label: 'Content quality & consistency', weight: 10 },
  engagement: { label: 'Engagement performance', weight: 10 },
  views: { label: 'Reel views performance', weight: 10 },
  geography: { label: 'Audience & geographic relevance', weight: 10 },
  verification: { label: 'Verification confidence', weight: 10 },
  activity: { label: 'Recent activity', weight: 5 },
};

export const BANDS: { min: number; label: string; tone: ScoreBreakdown['band']['tone'] }[] = [
  { min: 90, label: 'Excellent match', tone: 'excellent' },
  { min: 80, label: 'Strong match', tone: 'strong' },
  { min: 70, label: 'Good match', tone: 'good' },
  { min: 50, label: 'Moderate match', tone: 'moderate' },
  { min: 0, label: 'Low match', tone: 'low' },
];

export function bandFor(score: number) {
  const band = BANDS.find((b) => score >= b.min) ?? BANDS[BANDS.length - 1];
  return { label: band.label, tone: band.tone };
}

/** Follower bracket used for like-for-like peer comparison. */
export function bracket(followers: number) {
  if (followers < 25_000) return 'nano (<25K)';
  if (followers < 50_000) return 'micro (25–50K)';
  if (followers < 100_000) return 'mid (50–100K)';
  if (followers < 250_000) return 'macro (100–250K)';
  return 'mega (250K+)';
}

/** Percentile rank of `value` within `peer`, 0–1. Null when the peer set is too thin. */
export function percentile(value: number | null, peer: (number | null)[], minPeers = 4): number | null {
  if (value === null) return null;
  const values = peer.filter((v): v is number => v !== null && Number.isFinite(v));
  if (values.length < minPeers) return null;
  const below = values.filter((v) => v < value).length;
  const equal = values.filter((v) => v === value).length;
  return (below + equal / 2) / values.length;
}

export type PeerGroup = {
  key: string;
  engagement: (number | null)[];
  views: (number | null)[];
};

export function buildPeerGroups(creators: Creator[]): Map<string, PeerGroup> {
  const groups = new Map<string, PeerGroup>();
  for (const creator of creators) {
    const latest = creator.metrics[0];
    if (!latest) continue;
    const key = `${creator.primaryNiche}|${bracket(latest.followers)}`;
    const existing = groups.get(key) ?? { key, engagement: [], views: [] };
    existing.engagement.push(latest.engagementRate);
    existing.views.push(latest.medianReelViews ?? latest.avgReelViews);
    groups.set(key, existing);
  }
  return groups;
}

const daysBetween = (a: string, b: Date = new Date()) =>
  Math.max(0, (b.getTime() - new Date(a).getTime()) / 86_400_000);

function qualifying(items: ContentItem[], formats: CampaignBrief['contentFormats'], lookbackDays: number) {
  const cutoff = Date.now() - lookbackDays * 86_400_000;
  return items.filter((i) => formats.includes(i.format) && new Date(i.publishedAt).getTime() >= cutoff);
}

function consistencyScore(items: ContentItem[]): number {
  if (items.length === 0) return 0;
  // Spread and cadence: how many distinct weeks carry content, capped at 8.
  const weeks = new Set(items.map((i) => Math.floor(daysBetween(i.publishedAt) / 7))).size;
  const cadence = Math.min(1, weeks / 8);
  const variety = Math.min(1, new Set(items.map((i) => i.style)).size / 3);
  const clarity = Math.min(1, items.reduce((s, i) => s + i.analysis.confidence, 0) / items.length);
  return 0.5 * cadence + 0.25 * variety + 0.25 * clarity;
}

export function scoreCreator(
  creator: Creator,
  brief: CampaignBrief,
  peers: Map<string, PeerGroup>,
  now: Date = new Date()
): DiscoveryResult {
  const latest = creator.metrics[0];
  const items = qualifying(creator.content, brief.contentFormats, brief.lookbackDays);
  const relevance = summariseRelevance(items, brief.keywords, brief.hashtags);
  const price = affordabilitySignal(items);
  const components: ScoreComponent[] = [];

  const push = (
    key: ScoreComponentKey,
    points: number | null,
    strength: number | null,
    explanation: string
  ) => {
    components.push({ key, ...WEIGHTS[key], points, strength, explanation });
  };

  /* 1. Keyword relevance — 25 */
  if (items.length === 0) {
    push('keyword', null, null, 'No qualifying content in the lookback window, so keyword relevance cannot be assessed.');
  } else if (relevance.hits.length === 0) {
    push('keyword', 0, 0, 'No campaign keyword, hashtag or topic overlap found in the qualifying content.');
  } else {
    const exact = relevance.hits.filter((h) => h.where === 'caption').length;
    const semantic = relevance.hits.filter((h) => h.where === 'semantic').length;
    const points = Math.round(relevance.score * WEIGHTS.keyword.weight);
    push(
      'keyword',
      points,
      relevance.score,
      `${relevance.matchedKeywords.length} of ${brief.keywords.length + brief.hashtags.length} campaign terms matched` +
        (exact ? `, ${exact} in captions` : '') +
        (semantic ? `, ${semantic} only semantically` : '') +
        (price.hasPrice ? `. Price references detected (median ₹${price.medianPrice?.toLocaleString('en-IN')}).` : '.')
    );
  }

  /* 2. Fashion niche relevance — 20 */
  const nicheMatch = brief.niches.some(
    (n) => n.toLowerCase() === creator.primaryNiche.toLowerCase()
  );
  const hasFashionContent = items.filter((i) => /fashion|styling|outfit|wear|ethnic|streetwear/i.test(`${i.subcategory} ${i.mainTopic}`)).length;
  if (creator.categoryConfidence <= 0) {
    push('niche', null, null, 'No category classification available for this creator.');
  } else {
    const depth = items.length ? hasFashionContent / items.length : 0;
    const strength = Math.min(1, creator.categoryConfidence * (nicheMatch ? 1 : 0.4) * (0.6 + 0.4 * depth));
    push(
      'niche',
      Math.round(strength * WEIGHTS.niche.weight),
      strength,
      nicheMatch
        ? `Primary niche is ${creator.primaryNiche} (${Math.round(creator.categoryConfidence * 100)}% classifier confidence) with ${hasFashionContent}/${items.length} qualifying posts in fashion subcategories.`
        : `Primary niche is ${creator.primaryNiche}, not ${brief.niches.join(' / ')}, so niche relevance is discounted.`
    );
  }

  /* 3. Content quality & consistency — 10 */
  if (items.length === 0) {
    push('content', null, null, 'No qualifying content to assess for consistency.');
  } else {
    const strength = consistencyScore(items);
    push(
      'content',
      Math.round(strength * WEIGHTS.content.weight),
      strength,
      `${items.length} qualifying ${brief.contentFormats.join('/').toLowerCase()} across ${new Set(items.map((i) => Math.floor(daysBetween(i.publishedAt) / 7))).size} weeks, ${new Set(items.map((i) => i.style)).size} distinct formats.`
    );
  }

  /* 4. Engagement — 10, peer-relative */
  const group = peers.get(`${creator.primaryNiche}|${bracket(latest?.followers ?? 0)}`);
  const engagementPct = percentile(latest?.engagementRate ?? null, group?.engagement ?? []);
  if (engagementPct === null) {
    push('engagement', null, null, 'Engagement is unavailable or the peer group is too small for a like-for-like comparison. Not scored as zero.');
  } else {
    push(
      'engagement',
      Math.round(engagementPct * WEIGHTS.engagement.weight),
      engagementPct,
      `${latest?.engagementRate}% engagement, better than ${Math.round(engagementPct * 100)}% of the ${group?.key} peer group.`
    );
  }

  /* 5. Reel views — 10, peer-relative */
  const viewsPct = percentile(latest?.medianReelViews ?? null, group?.views ?? []);
  if (viewsPct === null) {
    push('views', null, null, 'Reel view data is unavailable or the peer group is too small. Not scored as zero.');
  } else {
    push(
      'views',
      Math.round(viewsPct * WEIGHTS.views.weight),
      viewsPct,
      `Median ${latest?.medianReelViews?.toLocaleString('en-IN')} views per Reel, better than ${Math.round(viewsPct * 100)}% of the ${group?.key} peer group.`
    );
  }

  /* 6. Audience & geography — 10 */
  const geo = creator.audienceGeography;
  if (!geo) {
    push('geography', null, null, 'Audience geography is not available for this creator. Creator location is shown separately and is not treated as audience location.');
  } else {
    const countryOk = geo.country === brief.country;
    const cityOk = brief.cities.length === 0 || (creator.city ? brief.cities.includes(creator.city) : false);
    const strength = Math.min(1, (countryOk ? geo.countryShare : 0) * (cityOk ? 1 : 0.85));
    push(
      'geography',
      Math.round(strength * WEIGHTS.geography.weight),
      strength,
      `${Math.round(geo.countryShare * 100)}% of the audience is in ${geo.country}${geo.verified ? ' (creator-authorised)' : ' (provider-reported)'}` +
        (brief.cities.length ? `; creator city ${creator.city ?? 'unknown'}${cityOk ? ' matches' : ' is outside'} the requested city filter.` : '.')
    );
  }

  /* 7. Verification confidence — 10 */
  const fresh = latest ? freshnessOf(latest.capturedAt, undefined, now) : null;
  const levelScore = (creator.verification.level - 1) / 3;
  const freshPenalty = fresh ? (fresh.tier === 'fresh' ? 1 : fresh.tier === 'recent' ? 0.8 : fresh.tier === 'stale' ? 0.5 : 0.25) : 0.2;
  const anomalyPenalty = Math.min(0.5, creator.verification.anomalies.reduce(
    (s, a) => s + (a.severity === 'high' ? 0.35 : a.severity === 'medium' ? 0.2 : 0.08),
    0
  ));
  const verifyStrength = Math.max(0, Math.min(1, levelScore * freshPenalty + 0.25 * freshPenalty) - anomalyPenalty);
  push(
    'verification',
    Math.round(verifyStrength * WEIGHTS.verification.weight),
    verifyStrength,
    `Verification level ${creator.verification.level} of 4, metrics ${fresh?.label.toLowerCase() ?? 'missing'}` +
      (creator.verification.anomalies.length ? `, ${creator.verification.anomalies.length} anomaly flag(s) for manual review` : '') +
      '.'
  );

  /* 8. Recent activity — 5 */
  const lastPostDays = items.length ? Math.min(...items.map((i) => daysBetween(i.publishedAt, now))) : null;
  if (lastPostDays === null) {
    push('activity', 0, 0, 'No qualifying content inside the lookback window.');
  } else {
    const strength = lastPostDays <= 7 ? 1 : lastPostDays <= 14 ? 0.8 : lastPostDays <= 30 ? 0.6 : lastPostDays <= 60 ? 0.3 : 0.1;
    push(
      'activity',
      Math.round(strength * WEIGHTS.activity.weight),
      strength,
      `Most recent qualifying post was ${Math.round(lastPostDays)} day(s) ago.`
    );
  }

  const scored = components.filter((c) => c.points !== null);
  const earned = scored.reduce((s, c) => s + (c.points ?? 0), 0);
  const available = scored.reduce((s, c) => s + c.weight, 0);
  const score = available > 0 ? Math.round((earned / available) * 100) : 0;
  const coverage = available;
  const confidence: ScoreBreakdown['confidence'] = coverage >= 90 ? 'high' : coverage >= 65 ? 'medium' : 'low';

  const explanations = [...components]
    .filter((c) => c.strength !== null)
    .sort((a, b) => (b.strength ?? 0) * b.weight - (a.strength ?? 0) * a.weight)
    .slice(0, 4)
    .map((c) => c.explanation);

  return {
    creator,
    score: {
      score,
      coverage,
      confidence,
      band: bandFor(score),
      components,
      explanations,
    },
    qualifyingReels: items.length,
    latestReelAt: items.length
      ? items.reduce((latest, i) => (new Date(i.publishedAt) > new Date(latest) ? i.publishedAt : latest), items[0].publishedAt)
      : null,
    latestMetric: latest,
    freshness: fresh ?? { tier: 'outdated', days: 999, label: 'Outdated' },
    discoveryPaths: [],
    keywordHits: relevance.hits,
  };
}
