import type { ContentItem } from './types';

/**
 * Keyword relevance.
 *
 * Keywords rank results, they do not exclude them. A creator whose captions never
 * contain the exact phrase but whose Reels are plainly about affordable styling
 * still scores: semantic topic overlap carries weight, exact matches carry more.
 */

export type KeywordHit = {
  keyword: string;
  where: 'caption' | 'hashtag' | 'topic' | 'semantic';
  strength: number;
  contentId: string;
};

const normalise = (value: string) => value.toLowerCase().replace(/[#₹,]/g, ' ').replace(/\s+/g, ' ').trim();

/** Loose token overlap used for the semantic tier. */
const STOP = new Set(['the', 'a', 'an', 'and', 'for', 'of', 'to', 'in', 'on', 'with', 'my', 'this', 'that', 'is', 'are']);

function tokens(value: string) {
  return normalise(value)
    .split(' ')
    .filter((t) => t.length > 2 && !STOP.has(t));
}

function semanticScore(keyword: string, haystack: string) {
  const want = tokens(keyword);
  if (want.length === 0) return 0;
  const have = new Set(tokens(haystack));
  const hits = want.filter((t) => have.has(t)).length;
  return hits / want.length;
}

/**
 * Scores one content item against the campaign keywords.
 * Strength: 1 = exact phrase in caption, 0.9 = exact in hashtag,
 * 0.75 = phrase in detected topic, otherwise token overlap × 0.7.
 */
export function scoreContent(item: ContentItem, keywords: string[], campaignHashtags: string[]): KeywordHit[] {
  const caption = normalise(item.caption);
  const topics = normalise([item.mainTopic, item.subcategory, ...item.secondaryTopics].join(' '));
  const tags = item.hashtags.map((h) => normalise(h));
  const tagBlob = tags.join(' ');

  const hits: KeywordHit[] = [];

  for (const keyword of keywords) {
    const k = normalise(keyword);
    if (!k) continue;

    if (caption.includes(k)) {
      hits.push({ keyword, where: 'caption', strength: 1, contentId: item.id });
      continue;
    }
    if (tagBlob.includes(k) || tags.some((t) => t.includes(k.replace(/\s+/g, '')))) {
      hits.push({ keyword, where: 'hashtag', strength: 0.9, contentId: item.id });
      continue;
    }
    if (topics.includes(k)) {
      hits.push({ keyword, where: 'topic', strength: 0.75, contentId: item.id });
      continue;
    }
    const semantic = semanticScore(k, `${caption} ${topics}`);
    if (semantic >= 0.5) {
      hits.push({ keyword, where: 'semantic', strength: 0.7 * semantic, contentId: item.id });
    }
  }

  for (const tag of campaignHashtags) {
    const t = normalise(tag);
    if (!t) continue;
    if (tagBlob.includes(t)) hits.push({ keyword: tag, where: 'hashtag', strength: 0.85, contentId: item.id });
  }

  return hits;
}

export type RelevanceSummary = {
  /** 0–1, saturating: more distinct keywords matched, and matched more strongly. */
  score: number;
  hits: KeywordHit[];
  matchedKeywords: string[];
};

export function summariseRelevance(items: ContentItem[], keywords: string[], hashtags: string[]): RelevanceSummary {
  const all = items.flatMap((item) => scoreContent(item, keywords, hashtags));
  const best = new Map<string, KeywordHit>();
  for (const hit of all) {
    const existing = best.get(hit.keyword);
    if (!existing || hit.strength > existing.strength) best.set(hit.keyword, hit);
  }
  const matchedKeywords = Array.from(best.keys());
  const total = keywords.length + hashtags.length;
  const raw = total
    ? Array.from(best.values()).reduce((sum, hit) => sum + hit.strength, 0) / total
    : 0;

  return {
    // Square-root curve: matching half the keywords strongly is a good result.
    score: Math.min(1, Math.sqrt(raw)),
    hits: Array.from(best.values()).sort((a, b) => b.strength - a.strength),
    matchedKeywords,
  };
}

/** Price signalling — an affordability clue the ranking can lean on. */
export function affordabilitySignal(items: ContentItem[]): { hasPrice: boolean; medianPrice: number | null } {
  const prices = items.flatMap((i) => i.priceRefs).filter((n) => n > 0).sort((a, b) => a - b);
  if (prices.length === 0) return { hasPrice: false, medianPrice: null };
  const mid = Math.floor(prices.length / 2);
  const median = prices.length % 2 ? prices[mid] : Math.round((prices[mid - 1] + prices[mid]) / 2);
  return { hasPrice: true, medianPrice: median };
}
