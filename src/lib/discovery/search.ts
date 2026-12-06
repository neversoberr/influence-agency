import type { Creator } from './types';
import { sampleCreators } from './providers/sample';
import { buildPeerGroups, scoreCreator } from './ranking';
import type {
  CampaignBrief,
  DiscoveryPath,
  DiscoveryResult,
  FilterAvailability,
  SearchSummary,
} from './types';
import { freshnessOf } from './types';

/**
 * The discovery search.
 *
 * Pipeline: brief → provider candidates → eligibility filters → content
 * qualification → relevance → peer-relative scoring → freshness → explanation.
 *
 * Eligibility is deliberately separate from ranking. A creator is excluded only
 * for a stated, factual reason (outside the follower range, wrong country, no
 * content in the lookback window); weak keyword overlap never excludes anyone.
 */

export const DEFAULT_BRIEF: CampaignBrief = {
  name: 'Affordable Fashion India',
  platform: 'instagram',
  country: 'IN',
  cities: [],
  niches: ['Fashion'],
  followers: { min: 50_000, max: 100_000 },
  languages: [],
  contentFormats: ['REEL'],
  keywords: [
    'Affordable fashion',
    'Styling',
    'Outfit ideas',
    'Budget outfits',
    'Daily wear',
    'Fashion inspiration',
    'Outfit combinations',
    'Wardrobe essentials',
  ],
  hashtags: ['#affordablefashion', '#budgetfashion', '#outfitideas', '#ootdindia', '#stylingtips'],
  lookbackDays: 180,
  engagement: { minimum: null, maximum: null },
  sort: 'relevance',
  page: 1,
  pageSize: 50,
  verification: 'all',
};

const daysAgo = (iso: string) => (Date.now() - new Date(iso).getTime()) / 86_400_000;

export type SearchOptions = {
  brief?: Partial<CampaignBrief>;
  /** Restrict to a pool (used by "similar creators"). */
  pool?: Creator[];
  now?: Date;
};

export function search(briefInput: Partial<CampaignBrief> = {}, options: SearchOptions = {}): SearchSummary {
  const brief: CampaignBrief = { ...DEFAULT_BRIEF, ...briefInput };
  const pool = options.pool ?? sampleCreators;
  const now = options.now ?? new Date();

  const excluded: SearchSummary['excluded'] = [];
  const candidates: Creator[] = [];

  for (const creator of pool) {
    const latest = creator.metrics[0];
    if (!latest) {
      excluded.push({ creatorId: creator.id, username: creator.username, reason: 'No metric snapshot on record.' });
      continue;
    }
    if (creator.country !== brief.country) {
      excluded.push({ creatorId: creator.id, username: creator.username, reason: `Creator country is ${creator.country}, not ${brief.country}.` });
      continue;
    }
    if (latest.followers < brief.followers.min || latest.followers > brief.followers.max) {
      excluded.push({
        creatorId: creator.id,
        username: creator.username,
        reason: `${latest.followers.toLocaleString('en-IN')} followers is outside the ${brief.followers.min.toLocaleString('en-IN')}–${brief.followers.max.toLocaleString('en-IN')} range.`,
      });
      continue;
    }
    if (brief.cities.length > 0 && creator.city && !brief.cities.includes(creator.city)) {
      excluded.push({ creatorId: creator.id, username: creator.username, reason: `Based in ${creator.city}, outside the selected cities.` });
      continue;
    }
    if (brief.languages.length > 0 && !creator.languages.some((l) => brief.languages.includes(l))) {
      excluded.push({ creatorId: creator.id, username: creator.username, reason: `Content languages (${creator.languages.join(', ')}) do not match the language filter.` });
      continue;
    }
    const reelInsideWindow = creator.content.some(
      (i) => brief.contentFormats.includes(i.format) && daysAgo(i.publishedAt) <= brief.lookbackDays
    );
    if (!reelInsideWindow) {
      excluded.push({
        creatorId: creator.id,
        username: creator.username,
        reason: `No ${brief.contentFormats.join('/').toLowerCase()} published in the last ${brief.lookbackDays} days.`,
      });
      continue;
    }
    if (brief.engagement.minimum !== null) {
      if (latest.engagementRate === null) {
        excluded.push({ creatorId: creator.id, username: creator.username, reason: 'Engagement filter set but engagement is unavailable for this creator.' });
        continue;
      }
      if (latest.engagementRate < brief.engagement.minimum) {
        excluded.push({ creatorId: creator.id, username: creator.username, reason: `Engagement ${latest.engagementRate}% is below the ${brief.engagement.minimum}% minimum.` });
        continue;
      }
    }
    if (brief.verification === 'profile_checked' && creator.verification.level < 2) {
      excluded.push({ creatorId: creator.id, username: creator.username, reason: 'Below verification level 2 (profile checked).' });
      continue;
    }
    if (brief.verification === 'performance_verified' && creator.verification.level < 3) {
      excluded.push({ creatorId: creator.id, username: creator.username, reason: 'Below verification level 3 (performance verified).' });
      continue;
    }
    candidates.push(creator);
  }

  const peers = buildPeerGroups(candidates);
  const scored: DiscoveryResult[] = candidates.map((creator) => {
    const result = scoreCreator(creator, brief, peers, now);
    return { ...result, discoveryPaths: discoveryPaths(creator, result, brief) };
  });

  const sorted = sortResults(scored, brief.sort);
  const page = Math.max(1, brief.page);
  const pageSize = Math.min(100, Math.max(1, brief.pageSize));
  const results = sorted.slice((page - 1) * pageSize, page * pageSize);

  return {
    brief,
    totalCandidates: candidates.length,
    profileChecked: candidates.filter((c) => c.verification.level >= 2).length,
    strongMatches: scored.filter((r) => r.score.score >= 80).length,
    results,
    excluded,
    filterAvailability: availability(pool, now),
    generatedAt: now.toISOString(),
  };
}

function sortResults(results: DiscoveryResult[], sort: CampaignBrief['sort']): DiscoveryResult[] {
  const copy = [...results];
  switch (sort) {
    case 'followers':
      return copy.sort((a, b) => b.latestMetric.followers - a.latestMetric.followers);
    case 'engagement':
      return copy.sort((a, b) => (b.latestMetric.engagementRate ?? -1) - (a.latestMetric.engagementRate ?? -1));
    case 'recent':
      return copy.sort(
        (a, b) => new Date(b.latestReelAt ?? 0).getTime() - new Date(a.latestReelAt ?? 0).getTime()
      );
    default:
      return copy.sort((a, b) => b.score.score - a.score.score || b.latestMetric.followers - a.latestMetric.followers);
  }
}

function discoveryPaths(creator: Creator, result: DiscoveryResult, brief: CampaignBrief): DiscoveryPath[] {
  const paths: DiscoveryPath[] = [];
  const captionHit = result.keywordHits.find((h) => h.where === 'caption');
  const tagHit = result.keywordHits.find((h) => h.where === 'hashtag');
  const semantic = result.keywordHits.filter((h) => h.where === 'semantic' || h.where === 'topic');

  if (captionHit) paths.push({ method: 'keyword', detail: `Caption match on “${captionHit.keyword}”.` });
  if (tagHit) paths.push({ method: 'hashtag', detail: `Hashtag ${tagHit.keyword.startsWith('#') ? tagHit.keyword : `#${tagHit.keyword.replace(/\s+/g, '')}`} used in qualifying content.` });
  if (semantic.length) {
    paths.push({
      method: 'content',
      detail: `Content topics suggest ${semantic.slice(0, 2).map((s) => s.keyword).join(', ')} without an exact phrase match.`,
    });
  }
  if (creator.subcategories.some((s) => /budget|affordable/i.test(s))) {
    paths.push({ method: 'similar', detail: `Subcategory profile (${creator.subcategories.join(', ')}) matches the brief's affordability angle.` });
  }
  if (creator.collaborationBrands.length) {
    paths.push({ method: 'network', detail: `Brand collaborations on record: ${creator.collaborationBrands.join(', ')}. A discovery signal, not proof of audience overlap.` });
  }
  return paths;
}

/**
 * Filter availability. A filter is only enabled when the underlying metric exists
 * for enough of the pool — the UI must not present a creator's city as if it were
 * verified audience location.
 */
export function availability(pool: Creator[], now = new Date()): FilterAvailability[] {
  const total = pool.length;
  const count = (predicate: (c: Creator) => boolean) => pool.filter(predicate).length;
  const rows: { id: string; label: string; n: number; note: string }[] = [
    { id: 'city', label: 'Creator city', n: count((c) => Boolean(c.city)), note: 'Creator location, not audience location.' },
    { id: 'language', label: 'Content language', n: count((c) => c.languages.length > 0), note: 'Detected from captions and audio where available.' },
    { id: 'engagement', label: 'Engagement rate', n: count((c) => c.metrics[0]?.engagementRate !== null), note: 'Missing values are excluded, never treated as zero.' },
    { id: 'views', label: 'Reel views', n: count((c) => c.metrics[0]?.medianReelViews !== null), note: 'Median view count from the latest snapshot.' },
    { id: 'audience', label: 'Audience geography', n: count((c) => Boolean(c.audienceGeography)), note: 'Requires an authorised or licensed source.' },
    { id: 'contact', label: 'Contact available', n: count((c) => c.contact.available), note: 'Only where the creator has opted in.' },
    { id: 'rates', label: 'Creator rate', n: count((c) => Boolean(c.rate)), note: 'Creator-provided or provider-estimated, never a quote.' },
  ];
  return rows.map((row) => ({
    id: row.id,
    label: row.label,
    coverage: row.n,
    total,
    enabled: row.n > 0,
    note: row.n === total ? row.note : `${row.note} Available for ${row.n} of ${total} creators.`,
  }));
}

/** Similar creators: same niche, overlapping subcategory and follower bracket. */
export function similarCreators(creatorId: string, limit = 6): Creator[] {
  const base = sampleCreators.find((c) => c.id === creatorId);
  if (!base) return [];
  const followers = base.metrics[0]?.followers ?? 0;

  return sampleCreators
    .filter((c) => c.id !== base.id)
    .map((c) => {
      const theirs = c.metrics[0]?.followers ?? 0;
      const bracketGap = Math.abs(Math.log((theirs + 1) / (followers + 1)));
      const subOverlap = c.subcategories.filter((s) => base.subcategories.includes(s)).length;
      const langOverlap = c.languages.filter((l) => base.languages.includes(l)).length;
      return { creator: c, score: subOverlap * 2 + langOverlap + (c.state === base.state ? 1 : 0) - bracketGap };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.creator);
}

export function poolHealth(pool: Creator[] = sampleCreators, now = new Date()) {
  const tiers = { fresh: 0, recent: 0, stale: 0, outdated: 0 };
  for (const creator of pool) {
    const latest = creator.metrics[0];
    if (!latest) continue;
    tiers[freshnessOf(latest.capturedAt, undefined, now).tier] += 1;
  }
  return {
    total: pool.length,
    cities: Array.from(new Set(pool.map((c) => c.city).filter(Boolean))).length,
    states: Array.from(new Set(pool.map((c) => c.state))).length,
    languages: Array.from(new Set(pool.flatMap((c) => c.languages))).length,
    reels: pool.reduce((s, c) => s + c.content.length, 0),
    levels: {
      1: pool.filter((c) => c.verification.level === 1).length,
      2: pool.filter((c) => c.verification.level === 2).length,
      3: pool.filter((c) => c.verification.level === 3).length,
      4: pool.filter((c) => c.verification.level === 4).length,
    },
    freshness: tiers,
    flagged: pool.filter((c) => c.verification.anomalies.length > 0).length,
  };
}
